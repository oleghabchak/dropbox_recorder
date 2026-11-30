# Kevych Solutions Next Template

**Kevych Solutions Next Template** is a production-ready starter for building scalable front-end applications with **Next.js 16** (App Router).
It follows a **Feature-Sliced Design (FSD)** architecture with a focus on stability, maintainability, and a clear, lint-enforced structure.

## 🛠️ Tech Stack

- **Core**:
  - [`Next.js 16`](https://nextjs.org/) (App Router, Turbopack) + [`React 19`](https://react.dev/) + [`TypeScript`](https://www.typescriptlang.org/).
  - [`Zustand`](https://zustand-demo.pmnd.rs/) — lightweight client state.
  - [`TanStack Query`](https://tanstack.com/query/latest) — server state & caching.
  - [`Axios`](https://axios-http.com/) — HTTP client (cookie-based auth).
  - [`Headless UI`](https://headlessui.com/) — accessible UI primitives.
- **Tooling**:
  - [`Sass`](https://sass-lang.com/) — SCSS Modules (no Tailwind, no CSS-in-JS).
  - [`ESLint 10`](https://eslint.org/) flat config — `@stylistic` (formatting, **no Prettier**), `eslint-plugin-boundaries` (FSD), `simple-import-sort`.
  - [`commitlint`](https://commitlint.js.org/) — Conventional Commits.
  - [`Husky`](https://typicode.github.io/husky) — Git hooks.
  - `GitHub Actions` CI + `Dependabot`.

## ⚙️ Requirements

- **Node.js >= 24** (see `.nvmrc` / `engines`).

```bash
nvm use          # picks up .nvmrc (Node 24)
npm install
npm run dev
```

> The git hooks call `node`/`npx`, so commit from a shell that has Node 24 on `PATH`. If you commit from a GUI client and hooks fail with `command not found`, add a one-time `~/.config/husky/init.sh` that sources nvm (husky v9 auto-sources it) — don't hardcode nvm in the repo hooks.

## 📂 Directory Structure

Feature-Sliced Design — docs: [feature-sliced.design](https://feature-sliced.design/docs/get-started/overview).

⚡ Naming differs slightly for consistency across our templates:
 - `pages → app`
 - `app → core`

```bash
src/
├── core/           # highest layer: providers (react-query), global SCSS, ambient types
├── app/            # Next App Router — the "pages" layer (routes, layouts, error/loading)
├── widgets/        # composite UI blocks (header, exampleBar, appFallback)
├── features/       # cross-entity business logic (exampleModal)
├── entities/       # domain models (app — example entity)
├── shared/         # api, config, const, lib, types, UI kit, assets
└── proxy.ts        # auth gate (Next.js proxy)
```

Dependency direction (low → high): `shared → entities → features → widgets → app → core`.
A layer may import only from itself and lower layers — **enforced by `eslint-plugin-boundaries`**, so upward/sideways imports fail lint.

On the home page you'll find usage examples of the UI-kit components (delete the `example*` widgets/features when you start your own app).

## 📡 API & Data Fetching

The HTTP stack is split by responsibility:

- **Axios instance** — `src/shared/config/axios/axiosClient.config.ts` (base URL, `withCredentials`, 401 handling).
- **Typed `request` helper** — `src/shared/api/request.ts` (`get`/`post`/`put`/`patch`/`delete`). Entity/feature APIs build on `request`, not on the raw instance.
- **Query client** — `src/shared/config/reactQuery/queryClient.config.ts`, provided by `ReactQueryProvider`.

Set your API base URL in `.env`:

```
NEXT_PUBLIC_API_BASE_URL=<your_api_url>
```

Configure endpoints in `src/shared/const/endpoints.const.ts`. Example query/mutation/infinite hooks live in `src/entities/app/lib/hooks`.

## 🗃️ State Management

**Zustand** for client state — example store & selectors:

```bash
src/entities/app/model
├── store/                    # Zustand store
├── selectors/                # selector functions
└── types/store.types.ts      # state & actions types
```

## 🚦 Routing & Auth

Uses the **Next.js App Router** — routes derive from `src/app`. The route groups `(pages)/(public)` and `(pages)/(private)` are for **layout separation only** (they don't appear in the URL, so they don't drive access).

Access is gated by **`src/proxy.ts`** using the policy in **`src/shared/config/router/router.config.ts`**:

```ts
export const routerConfig = {
  public: [appRoutes.HOME],   // reachable by anyone
  guestOnly: [],              // e.g. /login — authenticated users are redirected away
  redirectUnauthenticated: appRoutes.HOME,
  redirectAuthenticated: appRoutes.HOME,
};
```

**Secure-by-default** — every route not listed in `public`/`guestOnly` is private:

- **public** page (landing, marketing) → create it + add its path to `public`.
- **private** page (dashboard, account) → just create it under `(private)`, it's protected automatically.
- **guest-only** page (login, sign-up) → create it + add its path to `guestOnly`.

> `redirectUnauthenticated` / `redirectAuthenticated` must point to a reachable (`public`/`guestOnly`) route, or you create a redirect loop.

**Auth model:** the session is an **httpOnly cookie set by your backend** on login; the browser sends it automatically (axios `withCredentials`). It's read **server-side only** — in `proxy.ts` (`req.cookies`) and in Server Components / Route Handlers (`next/headers`). There is no client-side token access and no client route guard. Proxy is an optimistic pre-filter — enforce real authorization close to your data (Data Access Layer).

## 🎨 Styling

**SCSS + CSS Modules** (`*.module.scss`), imported as `cls`. Global styles, variables, resets and breakpoints live in `src/core/styles/`. Formatting is handled by `@stylistic` via ESLint — **there is no Prettier**.

## 🖼️ SVG

- `import Icon from './icon.svg'` → SVG as a **React component** (SVGR).
- `import url from './icon.svg?url'` → asset URL for `next/image`.

Configured via Turbopack in `next.config.ts`.

## 💄 Headless UI

Supports [Headless UI](https://headlessui.com/) — unstyled, accessible primitives (`Dialog`, `Listbox`, `Menu`, …). Used by the `Modal` component.

## 📦 Scripts

- `npm run dev` — start dev server (Turbopack).
- `npm run build` — production build (also type-checks).
- `npm run start` — serve the production build.
- `npm run lint` / `npm run lint:fix` — lint / auto-fix.

## ✅ CI & Git Hooks

- **Husky** — `pre-commit` runs `lint` + `build`; `commit-msg` runs **commitlint** (Conventional Commits, `header-max-length` 100, `scope-enum` of FSD layers + `config`/`ci`/`deps`/`deps-dev`).
- **GitHub Actions** (`.github/workflows/ci.yml`) — commitlint (PR only) → `check:conventions` → lint → build → `npm audit --audit-level=high`, on Node 24.
- **Dependabot** (`.github/dependabot.yml`) — weekly npm + GitHub-Actions PRs (minor+patch grouped; prod and dev separate; each major its own PR). Reviewed and merged manually.

> **Version pins:** TypeScript is held on **6** (`typescript-eslint` doesn't support TS 7 yet) and `@types/node` tracks Node **24**. These are intentional and blocked in Dependabot.

---

Built by [**Kevych Solutions**](https://kevychsolutions.com/ua), originally created by [Vladyslav Poliakov](https://github.com/Vlad-Polyakov-24).