# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> **Read [`CONVENTIONS.md`](CONVENTIONS.md) before writing or reviewing code here** — the `/conventions` skill loads it for you, and `/review` is the review procedure on top of it.
>
> **`npm run check:conventions`** enforces the part of it a script can prove (the `undefined` class above all) and runs on `pre-commit` and in CI. A rule a script can prove belongs in `scripts/check-conventions.mjs`, not in prose.
>
> It covers layers, slice anatomy, typing, components, hooks, data, RSC, styling, routing and git, and ends with the pre-PR checklist plus an appendix mapping every pattern to a file to copy. **Where the two disagree, `CONVENTIONS.md` is the rule and this file is what needs updating.**
>
> This file is the *why*: the architecture as it actually is, and the bugs that produced each rule. Read it when a rule looks arbitrary, or when you need a fact rather than an instruction.

**Keeping both current is part of the work.** After any change that alters how code should be written here — a new convention, a rule that turned out wrong, a new reference implementation, a changed lint or CI policy — propose the doc update in the same turn, naming the file and section and what is now false. Do not wait to be asked. If a documented claim is contradicted by the code, say so out loud instead of quietly working around it: a stale rule is worse than a missing one, because it gets defended. See `CONVENTIONS.md` §14.

**This repository is a template.** Everything here is copied into new projects, so a rule written down badly is copied too. Write facts, not aspirations: if something has not happened yet, it does not belong in this file.

## Commands

```bash
npm run dev                # start Next.js dev server (Turbopack)
npm run build              # production build (Turbopack) — also type-checks
npm run start              # serve the production build
npm run lint               # ESLint check
npm run lint:fix           # ESLint auto-fix
npm run check:conventions  # the rules ESLint cannot see (scripts/check-conventions.mjs)
npm run prepare            # husky install (runs automatically on npm install)
```

Node **24** is required (`.nvmrc` is `24`; `engines.node` is `24.x`, not `>=24` — a greater-than range makes Vercel jump to the next major the day it ships). Run `nvm use` in the project root before installing or committing — the git hooks call `node`/`npx`, so a shell without Node 24 on `PATH` (e.g. a GUI git client) will fail them.

Git hooks (husky v9): `pre-commit` first refuses staged files that look like secrets, then runs `npm run check:conventions` + `npm run lint` + `npm run build`; `commit-msg` runs commitlint. Both fire on every commit, so a commit on a large diff takes a minute or two — that pause is expected, not a hang.

**Secret files are blocked from the agent too, and the two checks share one pattern list.** `scripts/sensitive-patterns.sh` exports `SENSITIVE_PATH_RE` (staged paths, read by `pre-commit`) and `SENSITIVE_CMD_RE` (shell command lines, read by the `PreToolUse` Bash hook in `.claude/hooks/block-secret-file-access.sh`); adding a new kind of secret is one edit there. **The hook exists because `permissions.deny` in `.claude/settings.json` binds only the file tools** — `Read(.env)` genuinely refuses the Read tool, and an agent then reaches the same bytes with `cat`, `sed`, `grep`, `cp` or a redirect, which is governed by `Bash(...)` rules instead. There is no `Write(...)` deny rule on purpose: `Edit(...)` rules cover every built-in tool that edits files, Write included, and Claude Code warns at startup that a `Write(...)` rule never matches. A prefix allowlist cannot enumerate every binary that reads a file, so the hook inspects the whole command line; `printenv` and a bare `env` are in that regex because dumping the process environment discloses exactly what the file holds. The command form is deliberately greedier than the path form — over-blocking costs one rephrase, under-blocking costs a credential. Measured against the hook as written: all sixteen reaching variants are denied (`cat .env`, `grep API_URL .env`, `sed -n 1p .env`, `cp .env /tmp/x`, `printenv`, `env > /tmp/dump`, `cat ~/.ssh/id_rsa`, `openssl x509 -in cert.pem`, …), and `cat src/shared/config/env/env.config.ts`, `next-env.d.ts`, `env NODE_ENV=production npm run start` and `grep -rn envConfig src` still pass. One consequence: a commit message that mentions a blocked filename cannot be passed with `-m`; use `git commit -F <file>`. Another: the variable template is **`example.env`, not `.env.example`** — the conventional name matches `.gitignore`'s `.env*`, `SENSITIVE_PATH_RE` and the `Edit(.env.*)` deny rule, so it could be neither written by the agent nor committed without weakening all three.

CI (`.github/workflows/ci.yml`) runs commitlint (PR only) + `check:conventions` + lint + build on PRs and pushes to `main`, on Node 24 (`node-version-file: .nvmrc`). **It lints the PR's commit range rather than the PR title, because this repo merges by rebase — the commits are what land, one by one, with no merge commit around them.** Rebase is the only merge method enabled in the GitHub settings, and the head branch is deleted on merge. Since every commit reaches `main` as written, tidy a "fix review" commit into the one it fixes before merging. Switch to linting `github.event.pull_request.title` if the repo ever moves to squash-merge, and add `edited` to the trigger's `types` at the same time, or a title fixed after a failure leaves the check red until an unrelated push. `npm audit --audit-level=high` runs **last**, so an advisory nobody can fix yet cannot hide a real lint or build failure behind a red check — but a red run still needs opening to see *which* step failed. The step was red from 2026-10-05 to 2026-10-26 on advisories in the ESLint toolchain (`handlebars@4.7.9`, pinned exactly by `eslint-plugin-boundaries@7.2.0`, and `braces` via `micromatch`), and went green through Dependabot alone: `eslint-plugin-boundaries@7.2.1` moved to `handlebars@4.7.10` and `braces` is no longer flagged. No `overrides` entry was added, so `package.json` carries nothing to remove later. **Actions are pinned by commit SHA with a trailing `# v7` comment**, because a tag is mutable and a re-pointed action would run with this workflow's token; Dependabot updates the SHA and the comment together. Dependabot (`.github/dependabot.yml`) opens weekly grouped dependency/actions PRs (minor+patch grouped, prod and dev separate, each major its own PR) — reviewed and merged manually, so avoid hand-bumping dependencies unless intentional.

## Architecture

Next.js 16 (App Router, Turbopack) + React 19 + TypeScript, following **Feature-Sliced Design (FSD)** with custom layer naming.

```
src/
├── core/           # highest layer: providers (react-query, modals), global SCSS, ambient types
├── app/            # Next App Router — FSD "pages" layer (routes, layouts, error/loading files, `api/` Route Handlers, `manifest.webmanifest`, `apple-icon.png`)
├── widgets/        # composite UI blocks (header, exampleBar, appFallback)
├── features/       # cross-entity business logic (exampleModal, recordMessage — the recorder on the home page, receiveShare — the `/share` page for photos from the Android share sheet, heicTest — the temporary `/heic-test` page)
├── entities/       # domain models (app — example entity; recording — the upload contract shared by client and Route Handler)
├── shared/         # api (request helper, server-only Dropbox client), config (axios/react-query/env/router), const, lib (hooks, utils, modal manager), types, UI kit, assets
└── proxy.ts        # Next.js proxy (auth gate) — see Routing & auth
public/             # PWA icons referenced by the manifest (icon-192.png, icon-512.png) and the service worker (sw.js)
```

**Custom naming vs standard FSD:** `pages → app`, `app → core`. So `core` is the top layer and Next's routing directory `src/app` is the "pages" layer.

The dependency direction and the slice-isolation rule are [`CONVENTIONS.md` §1](CONVENTIONS.md). What is worth knowing about the enforcement: `boundaries/elements` declares `widgets`, `features` and `entities` **per slice** (`pattern: 'src/widgets/*'` with `capture: ['slice']`), so the plugin can tell `widgets/header` from `widgets/exampleBar` and a cross-slice import is a policy violation rather than an invisible self-import. `shared`, `app` and `core` stay whole (`**`), which is why `shared → shared` is free and why intra-slice relative imports are never checked — they are the same element. Measured: an `@widgets/header` import inside `widgets/exampleBar` fails with *"no policy allowing dependencies from elements of type "widgets" and captured values: slice="exampleBar" to … slice="header""*.

> **Next collision note:** Next reserves `src/app` for routing, which here doubles as the FSD "pages" layer. The root layout (`src/app/layout.tsx`) is the composition root and must wire providers from `core` — an unavoidable upward `app → core` import. Those few lines carry a documented `// eslint-disable-next-line boundaries/dependencies -- …`. Do not add new upward imports without the same justification.

### Path aliases

Defined **only** in `tsconfig.json` `paths` — Next reads them natively, and there is no `vite.config` or second alias list to keep in step. The one place that needs the map repeated is `scripts/check-conventions.mjs`, because sass resolves `@use '@/core/styles/…'` through the bundler's alias and knows nothing about `tsconfig`. The alias list and the barrel rule are in [`CONVENTIONS.md` §3](CONVENTIONS.md).

### RSC / "use client"

The rule is [`CONVENTIONS.md` §8](CONVENTIONS.md). The facts: the axios + react-query + zustand stack is client-side, `ReactQueryProvider` and `ModalProvider` are both `'use client'` boundaries mounted in the root layout, and the kit primitives that are inherently client-side (`Modal`, `Portal`, `BugButton`, the browser hooks) carry the directive themselves. Putting the directive one level too high drags every static import below it into the client bundle for nothing.

### Routing & auth

Next.js **App Router** — routes derive from `src/app`. Route groups `(pages)/(public)` and `(pages)/(private)` exist for **layout separation only**: they are invisible in the URL, so they never drive access. That is what makes moving a section between groups a free operation — `proxy.ts` matches on the path, not on the folder.

Access is gated by **`src/proxy.ts`** (Next 16 "proxy" convention — the renamed `middleware`) reading its policy from **`src/shared/config/router/router.config.ts`**:

- `routerConfig.public` / `routerConfig.guestOnly` — path allowlists (prefix-aware: `/dashboard` also covers `/dashboard/*`, `/` matches only `/`).
- **Secure-by-default:** any route not listed as `public` or `guestOnly` is **private**. Add a private page → it is protected automatically; add a public/guest page → list its path.
- Redirect targets (`redirectUnauthenticated`/`redirectAuthenticated`) must point to a reachable (`public`/`guestOnly`) route to avoid loops.
- **The matcher skips `/api`, Next internals, metadata files and image extensions.** `manifest.webmanifest` is in that list because the proxy otherwise answered it with a 307 to `/`, so "Add to Home Screen" received HTML instead of a manifest. A metadata file without an image extension needs the same entry: `sw.js` is in the list because a redirect answer makes the service worker registration fail, and a generated `/icon` would need it too. The other side of it: **a Route Handler under `src/app/api` is never gated**, so it validates and protects itself.

**Auth model:** the session is an **httpOnly cookie set by the backend** on login; the browser sends it automatically (axios `withCredentials: true`). It is only ever read **server-side** — in `proxy.ts` via `req.cookies`, and in Server Components/Route Handlers via `next/headers`. There is **no client-side token reading (no `js-cookie`) and no client route guard**. Proxy is an *optimistic* pre-filter; enforce real authorization close to the data.

### State management

- **Zustand** v5 — client/UI state. `src/entities/app/model/store/app.store.ts` is an **example** counter store; access via selectors in `model/selectors/`, never an inline `useAppStore(state => …)`, so the selector reference is stable.
- **TanStack Query** v5 — server state. `queryClient` is configured in `src/shared/config/reactQuery/queryClient.config.ts` and provided by `ReactQueryProvider` (core). Note it is a module-level client, which is safe only while nothing prefetches during an SSR render; the day a Server Component prefetches, this has to become a `getQueryClient()` that returns a fresh client on the server and a browser singleton, or one user's cache is handed to another.

### Modals

The rule is [`CONVENTIONS.md` §5.3](CONVENTIONS.md). The manager is `src/shared/lib/modal` (store + `modalApi` + `ModalDismissContext` + selectors) and `src/core/providers/modalProvider` (the one renderer, mounted once in the root layout as a **sibling** of the page tree, so a route change cannot unmount an open modal).

**What it cost to learn.** The template used to open its example modal with `useToggle` + `{isOpen && <ExampleModal>}`, and both animations were dead: on close the component unmounted in the same frame, so the leave transition never ran, and on open it mounted with `show` already true, which Headless UI skips unless `appear` is set (`skip = initial && !appear` in its own source). The CSS was correct the whole time — `[data-closed]`, `opacity .25s`, `scale(.96) translateY(8px)` — and nothing about the CSS was the problem.

Three things the design does that are easy to undo:

- **`close` and `remove` are two steps.** `onClose` only flips `isOpen` so the leave animation can run; the overlay then calls `useModalDismiss()` from `afterLeave` and the manager drops the entry, which is what unmounts the modal *with its state*. Collapse them and the modal either vanishes without animating or keeps its old form data on the next open — that is the bug this exists to prevent, and a `reset()` on close is the symptom.
- **`Transition` is the only source of `afterLeave`.** `Dialog` has none of its own; nested in a `Transition` it takes its open state from it (`useOpenClosed`), which is why `show` goes on the `Transition` and the `Dialog` gets nothing.
- **`remove` ignores an entry that is open again** (`modal.id !== id || modal.isOpen`), so a late `afterLeave` from a modal the user reopened mid-leave cannot drop the one they are looking at.

**Typing.** `open` is typed so props are required exactly when the component has required props. Two details, both measured against this repo's TypeScript: the `DeclaredKeys` helper exists because a modal with no own props leaves `P` at an index signature, which would otherwise read as one required key; and the generic is constrained to `object`, **not** `Record<string, unknown>` — an `interface` has no implicit index signature, so the record constraint fails to infer `P` and `modalApi.open(SomeModal, { … })` stops compiling for any modal whose props are declared with one (`TS2345`).

**Accepted limits:** one entry per component type (a second `open` re-opens the existing entry with new props), `close` takes the component rather than an id, there is no promise-based `confirm`, and the store is a module singleton — so never call `modalApi.open` during render or from server code.

### API layer

The HTTP stack is split by responsibility (all in `shared`, so no upward imports):

- `src/shared/config/axios/axiosClient.config.ts` — the configured Axios instance (`axiosClient`), `baseURL` from `envConfig.BASE_URL` (`NEXT_PUBLIC_API_BASE_URL`, see `src/shared/config/env/env.config.ts`), `withCredentials: true`. Response interceptor: on **401** clears the React Query cache and redirects to `appRoutes.HOME` (the httpOnly cookie is backend-managed, not cleared from JS).
- `src/shared/api/request.ts` — a thin typed `request` wrapper (`get`/`post`/`put`/`patch`/`delete`) over the instance. **Entity/feature API modules build on `request`, not on the raw instance.**
- `src/shared/config/env/serverEnv.config.ts` — server secrets (`DROPBOX_APP_KEY`, `DROPBOX_APP_SECRET`, `DROPBOX_REFRESH_TOKEN`), behind `import 'server-only'` and read **per call**, so `next build` needs none of them. They never go into `envConfig`, which client code imports. `server-only` needs no package: Next declares the module in `next/types/global.d.ts`.
- `src/shared/api/dropbox.api.ts` — the server-only Dropbox client. `src/app/api/recordings/upload-link/route.ts` uses it to mint a **single-use temporary upload link** (`/2/files/get_temporary_upload_link`, server-chosen path, 300 s), and the browser POSTs the file straight to Dropbox. The token never reaches the browser, and a video never passes through a Vercel Function, whose request body is capped at about 4.5 MB.

**Where `request` is the wrong tool.** `entities/recording/model/api/recording.api.ts` uses `fetch` for the link and `XMLHttpRequest` for the upload, because `request` carries three things that are wrong there: the external `baseURL` (a same-origin Route Handler is not on that host), `withCredentials` (cookies must not go to a cross-origin pre-signed upload URL), and the 401 reload (it would drop a recording held only in memory). The upload is XHR rather than `fetch` because `fetch` exposes no upload progress, and the UI shows a percentage.

**The upload contract is wider than the recorder.** `UploadKind` is the two `RecordingKind`s plus `photo` (used by `/heic-test`, with an optional picker `variant` that goes into the file name). `photo` is not a `RecordingKind` because `ModeSwitch` renders every value of that enum, so the recorder's `Recording.kind` stays `RecordingKind`. `getUploadContext()` in the entity is the one place that reads the platform and display mode for a file name; the recorder adds only its browser detection on top.

**Server logs** go through `shared/lib/utils/serverLog` — one JSON line per event (`upload_link.issued`, `.invalid`, `.failed`), so Vercel's log search can filter on `event`. It holds the single `eslint-disable no-console` for `console.info`, because the lint config allows only `warn`/`error`.

Endpoints are centralized in `src/shared/const/endpoints.const.ts`; query keys live per-entity in `model/const/*.keys.ts` (e.g. `appKeys`). Generic data hooks (`useGetData`, `useGetInfiniteData`, `usePostData`) wrap React Query in `src/entities/app/lib/hooks/`, and `src/entities/app/model/api/app.api.ts` shows the entity-API pattern.

### Shared UI kit

`src/shared/ui/` holds the design system: `Button`, `BugButton`, `Container`, `Icon`, `Image`, `Loader` (Default/Fluid/Overlay), `Logo`, `Modal`, `Portal`, `Stack` (`Flex`/`FlexH`/`FlexV`/`Grid`), `Typography` (`Text`/`Heading`/`TextBlock`). Components with variant logic keep helpers in `lib/` and their token unions in `model/types/`; the props type itself stays in the component file. Polymorphic components take `as` + native `ref` via `Omit<ComponentPropsWithRef<T>, 'as'>` (React 19 — no `forwardRef`).

**These are pre-built on purpose.** A component that looks unused in a fresh project is inventory for the project built from it — fix it in place, never delete it as dead code.

### Typography — what it cost to learn

The rule is [`CONVENTIONS.md` §9](CONVENTIONS.md). `src/shared/ui/Typography/` is three components over **one stylesheet**, and each of those words is load-bearing:

- **`Heading` imports `Text`'s module rather than owning a copy.** Two sheets emitting `.l` and `.w-700` would be two CSS chunks with identical class names at identical specificity, and which one applies would be decided by `<link>` order — which changes with the import graph on client navigation. One sheet cannot tie with itself.
- **A size class carries `font-size` *and* `line-height`.** A token that set only the size would inherit the line height from whatever ancestor, and vertical rhythm dies quietly.
- **`size={'custom'}` emits no class because there is no `.custom` rule.** That is the escape hatch for a value off the scale: the caller's own module owns it with nothing to out-specify. The cost to accept is that an off-scale size is invisible to a future scale change.
- **The `color` prop only works because of the `Omit`.** `<p>` and `<span>` carry the legacy HTML `color` attribute in React's types, typed `string`; without omitting it the token union unions with `string`, collapses to `string`, and every colour typo compiles. Verified in this repo: `<Text color={'tomato'}>` fails to compile, as do `weight={'800'}` and `size={'xl'}`.
- **`weight` is narrowed to what the sheet emits.** The shared `Weight` type allows `800`/`900`, for which there are no rules — `cls['w-800']` would be `undefined`, get filtered out of `additional`, and the element would silently keep its inherited weight. `TextWeightPreset` is `Extract<Weight, '400' | '500' | '600' | '700'>` so the mistake cannot be made.

### Share target (`features/receiveShare`) — Android only

The manifest's `share_target` puts the installed app in the Android share sheet; Safari on iOS does not implement `share_target`, so an iPhone Home Screen app can never appear there. The share is a multipart `POST` to `/api/share-target`, which **`public/sw.js` answers on the device**: it puts the photo in Cache Storage and redirects (303) to `/share`, which reads it once and deletes it. The photo is never uploaded, and a large phone photo never meets the Vercel Function body cap. The Route Handler at the same path only runs when no worker controls the page (the first launch before registration); it redirects to `/share?status=no-worker` without reading the body. Chrome lists the app only after a real install ("Install app"), not for a plain shortcut. `ServiceWorkerProvider` (core) registers the worker with `updateViaCache: 'none'`, so a changed `sw.js` needs no cache headers. `sw.js` cannot import TypeScript, so its cache name and key are repeated in `receiveShare/model/const/shareInbox.const.ts`.

### Recorder (`features/recordMessage`) — what is easy to undo

The home page is one state-driven screen: capture → review → uploading → placed / failed, with an activity log under it. Four things in it look arbitrary and are not:

- **The AudioContext is created synchronously inside the Record tap**, before the first `await`, because iOS starts audio only from a user gesture; `startRecorder` calls `resume()` again once the microphone is open, because browsers also allow audio while capture is live. Measured in headless Chrome: a context created before capture, outside a real gesture, stays `suspended` and the level meter draws nothing.
- **Stop releases everything at once** — tracks stopped, AudioContext closed (`useCaptureResources.releaseCapture`). While either is open, iOS routes playback to the earpiece at low volume, which breaks "play it with sound".
- **The analyser is never connected to the destination**, so the microphone is not played back. `ffprobe` on recordings made with the meter running shows the same codecs and levels as without it.
- **The activity log is a feature store with a plain-function API** (`model/api/activityLog.api.ts`, the `modalApi` pattern), so hooks and mutation callbacks log from outside render. It holds no personal data: events, MIME types, sizes, server-built file names.

`NEXT_PUBLIC_DROPBOX_FOLDER_URL` (read through `envConfig`) shows an "Open folder" link after an upload. The page has no login, so anyone who uploads once can see that link and play every file in the folder — leave it unset outside a short-lived test with test content.

### Styling — the `undefined` class

**SCSS + CSS Modules** (`*.module.scss`), compiled by `sass` (built into Turbopack). Global styles, variables, resets and breakpoints live in `src/core/styles/`. No Tailwind, no CSS-in-JS, **no Prettier** — formatting is `@stylistic` via ESLint. The conventions are [`CONVENTIONS.md` §9](CONVENTIONS.md).

**The theme is dark black-and-white.** `global.scss` sets a black background, and the only greys are white at an alpha over it (`--fg-muted` 60 %, `--fg-faint` 40 %, `--line` 14 %, `--surface` 8 %, `--surface-strong` 16 %). The kit carries the matching tokens: `Button variant='outline'` (transparent, `--line` hairline) and `Text color='muted'`. Safe-area insets are part of the layout because the Home Screen app runs `viewport-fit=cover` with a `black-translucent` status bar.

**Why the script exists at all.** Two facts combine into a bug neither lint nor the build can see:

- A SCSS block containing **only** nested `&__x` rules never emits the parent class. `.home { &__container { … } }` compiles to `.home__container` alone, so `cls.home` is `undefined`.
- `classNames(cls, mods, additional)` filters `mods` and `additional` but **not its first argument** — so `classNames(cls.home, {}, [className])` renders `class="undefined …"`.

`npm run check:conventions` compiles every module and diffs the emitted selectors against every `cls.X` in the importing file. **On its first run it found exactly that in `SectionIntro`**, plus two `100vh` declarations in the global styles. It is still a partial check: a computed access (`cls[\`w-${weight}\`]`, `cls[size]`) is invisible to it, so that case stays the reviewer's.

### SVG

`@svgr/webpack` wired through Turbopack in `next.config.ts`: `import Icon from './x.svg'` → React component; `import url from './x.svg?url'` → `StaticImageData` for `next/image`.

### Key libraries

| Concern       | Library                                             |
| ------------- | --------------------------------------------------- |
| Framework     | Next.js 16 (App Router, Turbopack)                  |
| UI            | React 19 + TypeScript                               |
| Server state  | @tanstack/react-query v5 (+ devtools)               |
| Client state  | zustand v5                                          |
| HTTP          | axios (`withCredentials`, cookie-based auth)        |
| Headless UI   | @headlessui/react (used by `Modal`)                 |
| Styling       | sass (SCSS Modules, `cls`)                          |
| SVG as React  | @svgr/webpack (via Turbopack)                       |
| Lint / format | ESLint 10 flat config + `eslint-config-next` + typescript-eslint, `@stylistic` (formatting — no Prettier), `eslint-plugin-boundaries` (FSD), `simple-import-sort` |
| Commits       | commitlint (Conventional Commits) via `commit-msg` hook + CI |

### Version pins (intentional — don't "upgrade" without checking)

These majors are held back on purpose and blocked in Dependabot `ignore`. **Verify empirically** (`npm install` + `npm run lint`/`build`) before touching them.

- **TypeScript stays on 6** (not 7 / the native "tsgo"). Installs, but `npm run lint` crashes (`typescript-estree` reads TS internals removed in TS 7; `typescript-eslint` peers `typescript <6.1.0`). Revisit when `typescript-eslint` supports TS 7.
- **`@types/node` pinned to major 24** to match the Node 24 runtime (newer majors expose APIs not present in Node 24).

### Commit convention

The format is in [`CONVENTIONS.md` §12](CONVENTIONS.md). The enforcement: `commitlint.config.cjs` extends `@commitlint/config-conventional` with `header-max-length: 100` and a `scope-enum` limited to FSD layers + `config`/`ci`/`deps`/`deps-dev`, which makes the scope a structural claim rather than a free-text label. Enforced by the `commit-msg` hook and, for the whole PR commit range, by CI.

## Code review

Run reviews through the **`/review` skill** — it is the procedure (how to establish the target, how to find violations, what is already enforced and must not be reported, how to verify a finding before writing it down). `CONVENTIONS.md` is the rulebook it checks against, and its §13 is the pre-PR checklist. For a hard read-only guarantee use the **`code-reviewer` subagent**, whose tool list excludes Edit and Write.

It reads a change the way a senior colleague would — correctness and the approach first, then reuse, structure, typing, RSC, state and the styling traps — and it takes three kinds of target: the **working tree** (the default, since work here is often uncommitted), a **branch** (`git diff origin/main...origin/<branch>` — your own or someone else's, no checkout required), or a **PR number** through `gh`. Base is **`main`**; there is no integration branch here. A branch that is not checked out cannot be linted or built, so the review says so instead of switching to it.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
