# Conventions

How code is written in this repository. Prescriptive and short on purpose: each rule says what to do, and the appendix maps every pattern to a file already in the tree that shows its shape.

The **reasons** — and the bugs that produced these rules — live in [`CLAUDE.md`](CLAUDE.md). Read that when a rule here looks arbitrary. **Where the two disagree, this file is the rule and `CLAUDE.md` is what needs updating.**

`npm run check:conventions`, `npm run lint` and `npm run build` enforce part of this — all three run on `pre-commit` and in CI. The script (`scripts/check-conventions.mjs`) owns the rules ESLint cannot see: the `undefined` class, `enum`, `100vh`, an inline `dynamic()`, a file at slice root, a hook under `model/`, a slice with no barrel. **A rule that a script can prove belongs in the script, not here** — when you add one, move it.

The rest is enforced by review, which is why it is written down.

**This is a template.** Sections for things the template does not ship — forms, i18n, tests, stories — are deliberately absent rather than guessed at. Add one when the project grows the thing, in the same PR.

---

## 1. Layers

Feature-Sliced Design with two renamed layers: FSD `pages` is our `app` (Next's routing directory), FSD `app` is our `core`.

```
core → app → widgets → features → entities → shared        (high → low)
```

**A layer imports from itself and from layers below it, never above.** `eslint-plugin-boundaries` fails lint on an upward import. The one permitted exception is the root layout wiring `core` providers, and each of those lines carries a justified `eslint-disable-next-line boundaries/dependencies`. Do not add another.

**Slices of the same layer do not import each other**, and this is lint-enforced too: `boundaries/elements` declares `widgets`, `features` and `entities` per slice (`pattern: 'src/widgets/*'`, `capture: ['slice']`).

| Direction | Lint | What to do instead |
| --- | --- | --- |
| `shared → shared` | allowed | `Input` uses `Icon`; `Typography` uses `Stack`. |
| `entity → entity` | **error** | Inject from above — the widget passes the other entity's data or formatter down as a prop. |
| `feature → feature` | **error** | Lift the composition to a widget, which may import both. |
| `widget → widget` | **error** | Compose in the page: the widget offers a `children` slot, the page fills it. |

Imports *inside* a slice are relative and never checked — the slice is one element.

### 1.1 What each layer owns

| Layer | Owns | Must not |
| --- | --- | --- |
| **`core`** | Providers (`ReactQueryProvider`, `ModalProvider`), global SCSS, ambient types. | Hold a page or a domain. |
| **`app`** | Routes, layouts, `loading`/`error`/`not-found`, one-line pages, route-param validation, composition of widgets. | Own data (`useQuery`), hold business decisions, carry breakpoints. A page is glue. |
| **`widgets`** | A page block: owns its query, composes entities and features, handles its own pending/error/empty branches. | Import another widget. |
| **`features`** | A user action that changes something: mutation hooks, forms, scenario state, and the components that fire them. | Import another feature, own an entity's `useGet*` or API module. |
| **`entities`** | The domain model: types, `xApi`, `xKeys`, `useGet*`, mappers, domain stores, and **prop-driven** components that render the domain. | Mutations, another entity, page layout. |
| **`shared`** | The kit (`ui`), DOM/React hooks, utils, configs, consts, types, the modal manager. | Know what a card, a user or a price *is*. |

### 1.2 Where business logic goes

"Business logic" means anything that knows the domain, or encodes a product decision.

- **`shared` has none.** It may hold *configuration data* — `appRoutes`, `endpoints`, `routerConfig` — because every layer reads them downward. It may not hold a domain type, a mapper, a query hook, or a component that knows what it renders.
- **`entities` model the domain.** Reads live here, and so does API → view mapping.
- **`features` act on it.** Writes, forms, scenario state. A component that fires a mutation is a feature however small.
- **`widgets` decide what a block shows** — which entity hook, which layout, which copy.
- **`app` decides nothing.** Validate a param, pick a page component, place widgets.

### 1.3 "Where does this go?" — decision list

Run it before creating any file; the first matching step wins.

1. Reads from the API? → an entity: `model/api` + `model/const/*.keys.ts` + `lib/hooks/useGetX.ts`.
2. Writes to the API, or is a multi-step user scenario? → a feature.
3. Renders domain data but fetches nothing? → the entity's `ui/`.
4. Fetches and composes a page block? → a widget.
5. Knows no domain at all:
   - props configure a *capability* (`variant`, `size`, `value` + `onChange`) → `shared/ui`
   - hook → `shared/lib/hooks/<useX>/`; util → `shared/lib/utils/<name>/`; config → `shared/config`; constant → `shared/const`; type → `shared/types`
6. A primitive pre-filled with nothing added → not a component. A new `variant` or `size` on the primitive.

---

## 2. Slice anatomy

```
<slice>/
├── index.ts          # the public contract — the only entry point
├── lib/
│   ├── hooks/        # useX.ts (.tsx when it returns JSX)
│   └── utils/        # *.util.ts
├── model/
│   ├── api/          # *.api.ts, built on shared/api `request`
│   ├── config/       # *.config.ts
│   ├── const/        # *.const.ts, *.keys.ts
│   ├── data/         # static content lists (*.data.ts | .tsx)
│   ├── selectors/    # *.selectors.ts
│   ├── store/        # *.store.ts
│   └── types/        # *.types.ts
├── assets/           # slice-specific assets
└── ui/               # X.tsx | X/X.tsx + X.module.scss
```

- **One component in a slice → `ui/X.tsx`; several → a folder each, `ui/X/X.tsx`.** Sub-components of one component may share its folder and stylesheet.
- **Cross-slice imports go through the barrel** (`@entities/app`, `@shared/ui/Button`), never a deep path. Inside a slice, relative.
- **The barrel exports only what has a consumer outside the slice.** Group with `// ui`, `// hooks`, `// types` comments.
- **A file at slice root is wrong** — it belongs in a segment. So is a hook under `model/`, or a domain type inline in `ui/*.tsx`. Both are script-enforced.
- **A component's own props type lives in the component file**, above the component — including when the barrel exports it. `model/types/` is for *vocabulary*: variant unions, domain shapes, API contracts.
- **No constant, helper or static list inline in a component or hook file.**
- Lazy component: `X.async.tsx` re-exporting `dynamic(() => import('./X'))`. Never an inline `dynamic()` at a call site — it is a new component identity per render.

---

## 3. Naming

- Components `PascalCase`, hooks `useX`, utils `camelCase` + `.util.ts`, stores `*.store.ts`, keys `*.keys.ts`, configs `*.config.ts`, constants `*.const.ts`.
- The CSS-module import identifier is `cls` — the only exception is a file importing **two** stylesheets, which names both (`Stack`'s `stackStyles` + `flexStyles`).
- No `enum` — a `const` object plus a union type of the same name, `UPPER_CASE` keys.
- Aliases: `@/`, `@core/`, `@app/`, `@widgets/`, `@features/`, `@entities/`, `@shared/`. They are declared **only** in `tsconfig.json`; SCSS uses the same spelling (`@use '@/core/styles/…'`).

---

## 4. TypeScript

- **No `any`**, explicit or implicit. `unknown` + narrowing, or a generic.
- **No `enum`** (§3).
- **A cast that a library boundary forces lives in one named place**, not at every call site.
- `Pick` for a constrained wrapper, `Omit` for a real passthrough. A long `Omit` list means it is not a passthrough.
- **A polymorphic component omits what it re-declares**: `Omit<ComponentPropsWithRef<T>, 'as' | 'color' | 'className' | 'children'>`. `color` is the one that bites — `<p>`/`<span>` carry a legacy HTML `color` attribute typed `string`, and without the omit a token union collapses to `string`.
- **Props derived from Headless UI must derive from its `*Props` types.** Two traps: `className` is `string | ((bag) => string)` and `children` is `ReactNode | ((bag) => ReactElement)`, so anything feeding `classNames()` re-declares those two.
- **A wrapper supporting a subset of a kit prop derives it** — `Extract<TextProps['size'], 'm' | 'l'>` — rather than restating the literals.

---

## 5. Components

### 5.1 Shape

```tsx
'use client';                                  // only if this file is the boundary

import … ;                                     // sorted by simple-import-sort

type XProps = {                                // props type here, above the component
	className?: string;
	…
};

const X = ({ className, … }: XProps) => { … };

export default X;                              // named export for sub-components
```

- **Aim for ~500 lines max.** Past that, extract subcomponents, hooks or `lib/utils/*.util.ts`.
- **Polymorphic components** take `as` + native `ref` via `Omit<ComponentPropsWithRef<T>, 'as'>`. React 19 — no `forwardRef`.
- **`className` is honoured in every branch.** A component that returns `<Loader />` early and only passes `className` on the happy path is a bug: keep the outer wrapper and swap the body.
- **Variants are data, not branching.** A new visual case extends a token union and its class, it does not add an `if`.

### 5.2 Effects — the action is the trigger

Before writing `useEffect`, name what it reacts to. Usually the answer is "an action" or "another value", and neither needs an effect.

- **Something happens because the user did something → do it in the handler**, or in the mutation's `onSuccess`. Never an effect watching `isSuccess`.
- **A value follows from other values → derive it in render.** Never an effect that copies one hook's flag into another hook's state.
- **Library state is the state.** `useMutation`'s `data` *is* the value — do not mirror it into `useState`.
- **A cleanup belongs to the value it releases**, so key the effect on that value.

Legitimately an effect: subscribing to the outside world, a timer keyed on a value, a one-time kick-off on mount (ref-guarded — StrictMode runs it twice in dev), and a side effect following data nobody clicked for.

### 5.3 Modals

**Modals open through `modalApi.open(Component, props)`** — never local `useState` + `{isOpen && <Modal>}`, and never a `modalProps` bag the caller must remember to render. `ModalProvider` (core) renders every entry and injects `isOpen`/`onClose`; **the modal owns its own mutation**. Make it lazy (`X.async.tsx`) so it stays out of the bundle until opened, and declare the `dynamic()` at module level.

An overlay must call `useModalDismiss()` when its **leave animation ends**, never on close — that is what unmounts the modal with its state. If you find yourself adding a `reset()` on close, that chain is broken.

---

## 6. Hooks

- **Reads in the entity, writes in the feature.** An entity owns `useGet*`; a `useMutation` is a user scenario and belongs to the feature, built on the entity's exported API.
- **A hook's guard lives in the hook, not in each caller.**
- **A hook shared by several slices moves one layer down**, to `shared/lib/hooks/<useX>/` with its own barrel.
- Client-only hooks (`useMedia`, `useToggle`, `useDebounce`) carry `'use client'` themselves.

---

## 7. Data layer

- Entity API modules build on `shared/api/request`, never the raw axios instance — **except** a call to a same-origin Route Handler or to a third-party pre-signed URL, which uses `fetch` in the same entity API module (`entities/recording/model/api/recording.api.ts`; the reasons are in `CLAUDE.md` "API layer").
- Server secrets are read only in `shared/config/env/serverEnv.config.ts` (`import 'server-only'`, read per call) — never in `envConfig`, never with a `NEXT_PUBLIC_` prefix.
- A Route Handler is glue: parse the body with the entity's validator, call a `server-only` client, return `Response.json`. `/api` is outside the proxy, so the handler is its own guard.
- Endpoints in `shared/const/endpoints.const.ts`, query keys per entity in `model/const/*.keys.ts`.
- **No file in `shared/const` imports another.** Each is one flat theme; a constant that needs two of them is policy and belongs with its consumer.
- Cookies and tokens are read **server-side only** — `proxy.ts` via `req.cookies`, Server Components via `next/headers`. No `js-cookie`, no client route guard.
- **Server-side events go through `serverLog`** (`shared/lib/utils/serverLog`), one JSON line each — never a request body, a token, an IP address or a user agent.
- **Never log an error object that may carry a request.** `console.error(axiosError)` serialises `config.data`, i.e. the request body — a plaintext password on a failed sign-in. Log a projection: status, method, url.
- Per the org rules: no real personal data in code, fixtures, logs or examples. Synthetic placeholders only.

---

## 8. RSC boundaries

- Server Components by default. `'use client'` marks the **boundary of a subtree**, not every leaf in it.
- Anything on `@headlessui/react`, browser APIs, React state or a store needs the boundary.
- A component reading `window` during render needs an explicit `typeof window !== 'undefined'`.
- A file that only passes props through does not need the directive — check whether a parent already is the boundary.

---

## 9. Styling

Reach for a kit primitive before writing CSS. A `*.module.scss` holds only what props cannot express: `grid-template-columns`, media queries, `min-width: 0`, positioning, backgrounds.

- **Layout is `Stack`** (`FlexH`/`FlexV`/`Grid`), spacing through the `gap` token prop — never `display: flex` + `gap` in a module. **Text is `Typography`** — never `font-size`/`font-weight`/`color`/`text-align` in a module for text it renders.
- **`size={'custom'}` on `Typography` and `Button` emits no size class** — the escape hatch for a value off the token scale, so a module does not have to out-specify one. Reach for it instead of adding a one-off token.
- **Every `cls.x` must have an emitted selector.** A SCSS block containing only nested `&__x` rules never emits the parent class, and `classNames()` does not filter its first argument — so `classNames(cls.parent, …)` renders the literal `undefined`. Build the class list in `additional` and pass `''` first. Script-enforced for the `cls.x` and `cls['x']` forms; a computed `cls[\`w-${weight}\`]` is still yours.
- **Moving `display`/`gap`/font CSS out of a module can delete the class.** If the emptied block had no other own declarations, `cls.<block>` stops existing — drop `className={cls.block}` from the JSX in the same edit.
- **Overriding a kit component:** a *variant* class (`.btn.primary`, `.modal.size-m`) is `0-2-0` and beats a single class regardless of order — pass the prop that removes the competing rule instead. A *base* single-class rule (`.flex { display: flex }`) only ties with your module class, and a tie is decided by `<link>` order, which changes with the import graph — double the class (`.x.x`). Prefer a property that cannot collide at all (`max-width` over `width`).
- Design tokens are CSS custom properties in `core/styles/variables/global.scss` — use `var(--token)` directly, no import.
- **No hex greys.** The palette is black and white; a grey is a token (`--fg-muted`, `--fg-faint`, `--line`, `--surface`, `--surface-strong`), and secondary text is `Text color='muted'`.
- Fixed and full-height UI pads with `env(safe-area-inset-*)` — the Home Screen app draws under the status bar.
- `100dvh`, not `100vh` (script-enforced).
- `@use` is module-scoped: import helpers in every `*.module.scss` that uses them, never once in `index.scss`.
- Global offset utilities (`mt-12`, `ml-a`) are a last resort — a `Stack` prop or a module rule first.
- A transition the modal manager depends on must be a real CSS transition on `[data-closed]`; `prefers-reduced-motion` sets `transition: none` rather than removing the mechanism.

---

## 10. Pages and routing

- A page is `page.tsx` (one line) over `ui/<Name>Page/<Name>Page.tsx`.
- Route groups are **layout separation only** — invisible in the URL, so they never drive access.
- **Secure by default:** a route not listed in `routerConfig.public` or `guestOnly` is private. Redirect targets must point at a reachable route.
- Route paths live in `shared/const/routes.const.ts` (`appRoutes`); never hardcode a path string.
- Validate a route param in `page.tsx` and `notFound()` on garbage.

---

## 11. Comments

Near-zero by design. The code says what it does; `CLAUDE.md` says why the repository does it that way.

Write a comment only when a reader would otherwise call the code a mistake: a doubled CSS class, an `eslint-disable` reason, a deliberate `disabled`, a non-obvious library constraint. **A comment that argues for a shortcut is a signal to remove the shortcut, not to keep the comment.** TODOs are fine and should name the feature that will own the work.

---

## 12. Git

- **Conventional Commits:** `type(scope): subject`, header ≤ 100 characters. `commit-msg` runs commitlint; CI lints the whole PR commit range.
- `type` ∈ config-conventional's set; `scope` ∈ `core app widgets features entities shared config ci deps deps-dev`. A cross-layer change may omit the scope.
- A commit body is optional but expected for anything a reviewer would ask "why" about.
- Never commit a secret-bearing file. `pre-commit` refuses staged `.env*`, `*.pem`, `*.key`, `id_rsa`, `secrets.json`, service-account and AWS credential files. If one was already pushed, rotate the credential.

---

## 13. Before opening a PR

- [ ] `npm run check:conventions`, `npm run lint` and `npm run build` are clean — zero errors, zero **warnings**. All three also run on `pre-commit` and in CI.
- [ ] Nothing new duplicates something in `shared/` or an entity — searched **by behaviour, not by name**.
- [ ] Everything sits in the right layer and segment (§1.3, §2); the barrel exports only what has an outside consumer; no cross-slice import.
- [ ] `className` honoured in every branch; no font or layout CSS on kit text/stack; no single-class override of a kit base rule.
- [ ] `'use client'` only where the file is the boundary; no effect reacting to an action's result or syncing derivable state.
- [ ] Modals open through `modalApi`; lazy modal in `X.async.tsx`.
- [ ] No constant, helper or static list inline in a component or hook file.
- [ ] No real personal data, credential or token anywhere in the diff.
- [ ] Docs updated — see §14.

---

## 14. Maintaining these docs

Two files, one job each:

| | |
| --- | --- |
| **`CONVENTIONS.md`** (this file) | What to do. Prescriptive, checkable, short. |
| **`CLAUDE.md`** | Why. Architecture facts, and the bugs that produced the rules. |

A rule belongs here; the story behind it belongs there. Do not write the same thing twice — link instead.

**When to update:** a new shared component or hook, a new layer/segment rule, a changed lint or CI policy, a convention discovered during review. The trigger is *merging something that changes how the next person should write code* — not every PR.

> **Rule for Claude:** after any change that alters how code should be written here — a new convention, a rule that turned out to be wrong, a new reference implementation, a changed lint policy — **propose the doc update in the same turn**, name the file and the section, and state what is now false. Do not wait to be asked. When a documented claim is contradicted by the code, say so out loud rather than silently working around it — a stale rule is worse than a missing one, because it gets defended.

**This repository is a template.** A rule proven in a project built from it belongs back here, with the incident that produced it in `CLAUDE.md`.

---

## Appendix — to write X, copy Y

| You are writing… | Copy |
| --- | --- |
| A kit primitive with variants | `shared/ui/Button` (`variant`/`size` + `as`) |
| A polymorphic layout primitive | `shared/ui/Stack/ui/Flex/Flex.tsx` |
| A token-driven text component | `shared/ui/Typography/ui/Text/Text.tsx` + its flat `Text.module.scss` |
| A component built on Headless UI | `shared/ui/Modal/ui/Modal.tsx` |
| A variant/token union | `shared/ui/Button/model/types/button.types.ts`, `shared/ui/Typography/model/types/typography.types.ts` |
| A per-element prop resolver | `shared/ui/Typography/lib/utils/getSizeClass.util.ts` |
| A shared store with a non-React API | `shared/lib/modal` (store + `modalApi` + context + selectors) |
| A shared hook | `shared/lib/hooks/useToggle`, `shared/lib/hooks/useMedia` |
| A shared util | `shared/lib/utils/classNames` |
| A core provider | `core/providers/modalProvider` (+ its one line in `src/app/layout.tsx`) |
| An entity store + selectors | `entities/app` |
| A generic data hook over React Query | `entities/app/lib/hooks/useGetData.ts` |
| An entity API module | `entities/app/model/api/app.api.ts` (built on `shared/api/request`) |
| A feature with a modal | `features/exampleModal` (`X.tsx` + `X.async.tsx` + a button that only calls `modalApi.open`) |
| A modal with required props | `features/exampleModal/ui/ExampleStateModal` |
| A widget composing a feature | `widgets/exampleBar/ui/ExampleButtons` |
| A static content list | `widgets/exampleBar/model/data/example.data.tsx` |
| A page | `src/app/(pages)/(public)/(home)/page.tsx` over `ui/HomePage/HomePage.tsx` |
| A Route Handler | `src/app/api/recordings/upload-link/route.ts` |
| A server-only third-party client | `shared/api/dropbox.api.ts` + `shared/config/env/serverEnv.config.ts` |
| A request contract shared by client and server | `entities/recording` (`parseUploadLinkRequest` + types + const) |
| A canvas visualiser over a media stream | `features/recordMessage/ui/LevelMeter` (rAF loop keyed on the analyser) |
| A hook over a media element | `features/recordMessage/lib/hooks/useMediaPlayback.ts` |
| A feature store with a non-React API | `features/recordMessage/model/{store,selectors,api}/activityLog.*` |
| A client-only value without a hydration mismatch | `features/recordMessage/ui/InstallHint` (`useSyncExternalStore`) |
| A route-group layout | `src/app/(pages)/(public)/layout.tsx` |
