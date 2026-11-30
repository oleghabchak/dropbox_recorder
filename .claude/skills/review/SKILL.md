---
name: review
description: >-
  Deep, evidence-based senior review of a change in this repo — correctness, the
  approach itself, architecture (Feature-Sliced Design), reuse, maintainability,
  typing, RSC boundaries, state, security, performance and the known styling
  traps. Use whenever the user hands over code to be read:
  their own working tree or branch, a colleague's branch, a PR number, or a
  single file. Triggers include "review this", "review branch X", "review PR 42",
  and the phrasings the team actually types: "треба ревʼю на бранчу …", "глянь
  гілку", "подивись код", "перевір, чи правильно я це написав", "заревʼю".
  Diffs against main and reports verified findings only, grouped by severity.
---

# Review

## What this is for

You are performing a professional code review. **The goal is not to find as many issues as possible
— it is to reach a verdict.** Answer these, in this order, and the findings fall out of the answers:

1. Does the implementation solve the problem it claims to solve?
2. Is it correct — including the edge cases and failure modes nobody typed out?
3. Does it fit the architecture of *this* project?
4. Is it maintainable by the next person, and does it scale with the codebase?
5. Is it unnecessarily complex, or is there a materially better design?
6. Is any improvement you want to propose actually worth its complexity?

Be rigorous, skeptical and evidence-driven. **Do not invent problems. Do not recommend a change
merely because another implementation is possible. Do not optimise for theoretical purity at the
expense of practical engineering.** A review that raises twelve preferences buries the one real bug.

### Not every finding is the same kind of thing

Separate them, and say which kind you are reporting: an **actual bug**; a **probable bug** (you can
describe the path but not prove it); an **architectural problem**; a **maintainability problem**; a
**design smell**; a **stylistic preference**; a **legitimate alternative approach**. The last two are
Notes at most, and often are not worth writing down at all.

### Three levels, and which wins

- **Level 1 — the code itself.** Correctness, control flow, async behaviour, error handling, edge
  cases, state, naming, complexity, duplication, the abstractions it introduces.
- **Level 2 — this project.** Layer boundaries and dependency direction, existing abstractions and
  conventions, the data-access pattern, the shared kit, slice responsibilities. `CONVENTIONS.md` is
  the rulebook; `CLAUDE.md` is why each rule exists.
- **Level 3 — general engineering practice.** SOLID, DRY, KISS, YAGNI, separation of concerns,
  composition over inheritance, cohesion and coupling, modern React and TypeScript practice,
  accessibility, security, performance.

**Level 2 beats Level 3 whenever the project is deliberately coherent.** This repo *is* — its
conventions are written down and enforced, so "the industry usually does X" is not a finding against
a documented, working convention. Say so explicitly when you decide that way, rather than silently
dropping the point.

**Phase-1 discovery is already done for you here**, and re-deriving it is wasted turns: the layers,
the aliases, the state split, the API layer, the kit inventory and the known traps are in
`CONVENTIONS.md` and `CLAUDE.md`. Read those two, then **verify the specific claim you are about to
rely on** against the code — a doc can be stale, and a stale rule that gets defended is worse than a
missing one. If you find one, say so in the review.

## The rulebook

**`CONVENTIONS.md` is the rulebook** — what the code must do. Its §13 is the pre-PR checklist, and
every item on it is a reviewable finding; read it before reviewing and treat it as the list of things
to check. `CLAUDE.md` is the *why* behind those rules and the architecture facts. **This file is
neither** — it is the *procedure*: how to find violations, what is already enforced and must not be
reported, and how to verify a finding before writing it down.

Where the three disagree, `CONVENTIONS.md` wins and the others need updating — say so rather than
working around it.

**Review is read-only.** Do not edit, stage or commit while reviewing, even to "quickly fix"
something obvious. Report it; let the user decide. For a hard guarantee use the `code-reviewer`
subagent, whose tools exclude Edit and Write.

## Establish the target

Base is **`main`** — this repo has no integration branch. The reviewed code may be the user's own or
a colleague's; the procedure is the same, only the way you get the diff changes. Work out which of
the three cases you are in **before reading anything**, and say which one you used.

```bash
git fetch origin --quiet                       # always first — refs may be stale or missing locally
```

**a. The working tree** (default when no target is named — the change is often not committed yet):

```bash
git status --short && git diff && git diff --cached
git diff origin/main...HEAD --stat && git diff origin/main...HEAD
```

**b. A named branch**, own or someone else's, local or remote-only:

```bash
git log --oneline origin/main..origin/<branch>      # what it claims to do
git diff origin/main...origin/<branch> --stat
git diff origin/main...origin/<branch>
git rev-list --count origin/<branch>..origin/main   # >0 → the branch is behind main; say so
```

**c. A PR number**, when `gh` is available:

```bash
gh pr view <n> --json title,body,headRefName,additions,deletions,files
gh pr diff <n>
```

Read the branch's own commit messages and the PR body: they state the intent, and half of a senior
review is "does the change do what it says". If the intent is unclear and the code allows two
readings, say so as a question rather than guessing which one is the bug.

**Running the checks depends on what is checked out.** On the working tree, run
`npm run check:conventions`, `npm run lint` and `npm run build` — the baseline is zero errors and
zero warnings, so anything new is a finding. On a branch that is *not* checked out, **do not switch
to it**: review statically and state plainly that lint/build were not run, or ask the user to check
it out first. Never leave the user's working tree on a different branch than you found it.

**Review only lines the diff touches.** Pre-existing code in a changed file is out of scope — unless
the change breaks it, or the change is only correct because that code is wrong. Do open
collaborators: a diff that adds a prop is correct only if every host threads it, and that is
invisible from the diff alone.

## Never report

Already enforced, already decided, or not applicable. Reporting these is noise and trains the user to
skim your findings.

- **Formatting** — `@stylistic` owns it. There is no Prettier; never suggest one.
- **Import order / grouping** — `simple-import-sort` owns it.
- **Anything `npm run lint` or `npm run check:conventions` already catches** — `any`, upward and
  cross-slice imports, `enum`, `100vh`, a `cls.x` with no emitted selector, an inline `dynamic()`, a
  file at slice root, a hook under `model/`, a slice with no barrel. All of it runs on `pre-commit`
  and in CI, so it cannot reach you. Spend the time on what a script cannot see. (Two nuances: the
  `undefined`-class check only sees `cls.x` and `cls['x']`, so a computed `cls[\`w-${weight}\`]` is
  still yours; and lint *warnings* — `complexity`, `max-len`, `react-hooks/exhaustive-deps` — ship,
  so read them.)
- **Missing tests / coverage** — no test runner is configured here.
- **Dependency versions** — Dependabot owns bumps; TypeScript 6 and `@types/node` 24 are pinned
  deliberately and documented in `CLAUDE.md`.
- **Comment density** — the repo is intentionally near-uncommented (§11). Never ask for more comments
  or JSDoc. Do flag *added* comment blocks that restate the code.
- **`src/app` being both router and FSD "pages" layer**, and the documented `app → core` disables in
  `src/app/layout.tsx`.
- **A pre-built kit component with no caller.** This is a template; unused inventory is the product.
- **A component's props type living in its own `ui/*.tsx`** — that is the convention (§2), including
  when the barrel exports it.

## 1. Correctness and approach — read it as code first

Before checking anything against a rulebook, read the change the way a senior colleague would: does
it work, and is this the way to do it. A diff can satisfy every convention here and still be wrong.

**Trace the execution path before judging any line of it.** For a UI change that is:

```
interaction → handler → state or store → query/mutation → request → response → cache → render
```

Walk it in both directions: what reaches the component, and what the component does to the system.
Most real defects here live at a seam (a handler that assumes a resolved value, a cache the mutation
never invalidates, a store written from two places), and a seam is invisible when you read files one
at a time.

- **Walk the happy path, then the other three.** For each new component, hook or handler: what
  renders while data is loading, when it fails, and when it is empty? A branch that exists in the
  design and not in the code is a finding, and so is one that exists in the code with no way to
  reach it.
- **Trace the data, not the shape.** Where does each value come from, what can it be — `null`,
  `undefined`, `0`, `''`, a stale cache entry — and what does the UI print for each. A guard that
  tests `!== undefined` against a source that sends `null` is the classic instance.
- **Off-by-one, order and identity.** Array index vs id as a React `key`, a list mutated in place, a
  callback recreated every render and used as a dependency, a `useEffect` whose cleanup never fires
  because the effect is keyed on the wrong value.
- **Is there a simpler version of this change?** Name it concretely — "this is a `useMemo` around a
  `.filter` over twenty rows; drop it" beats "could be simpler". Over-engineering is a finding at the
  same severity as under-engineering, because both cost the next reader.
- **Does the abstraction earn itself?** A prop that only one caller ever passes, a generic with one
  instantiation, a config object read in one place — these are usually a function with two arguments.
  Equally: three call sites doing the same four lines is a missing helper.
- **Naming and readability.** A name that describes the implementation (`dataList2`, `handleClick3`)
  instead of the meaning; a boolean prop that reads backwards (`hideX` toggled to show); a function
  that needs a comment to say what it returns. These are Should-fix, not Notes, when they are in code
  someone else will have to change.
- **Performance where it is actually paid.** Work inside a render that belongs outside it, a query
  fired per list row instead of once, an image with no `sizes`, a client boundary dragging a subtree
  into the bundle. Do not speculate about micro-costs — say what is paid and when.
- **What the change breaks elsewhere.** A changed prop signature, a renamed export in a barrel, a
  removed default — grep the repo for callers rather than trusting the diff.

Frame these as a colleague would: what is wrong, what it costs, what you would do instead. A finding
with no concrete failure and no suggested fix is a Note at best.

## 2. Reuse — the second-highest-value check

`CONVENTIONS.md`'s appendix maps every pattern to the file that already implements it — check a new
component against that table first. **Assume every new type, constant, hook, util or component is a
duplicate until you have looked.** Search by *behaviour*, not by name.

| New thing | Look in | What is already there |
| --- | --- | --- |
| component | `src/shared/ui` | `Button`, `BugButton`, `Container`, `Icon`, `Image`, `Loader`, `Logo`, `Modal`, `Portal`, `Stack`, `Typography` |
| text of any kind | `shared/ui/Typography` | `Text` / `Heading` / `TextBlock` — **never a new text component**. A new visual case is a token, a prop, or `size={'custom'}` |
| a flex or grid wrapper | `shared/ui/Stack` | `Flex` / `FlexH` / `FlexV` / `Grid` with `gap`/`align`/`justify` token props — never a hand-rolled `display: flex` module |
| an overlay | `shared/ui/Modal`, `shared/lib/modal` | the manager opens it; a second overlay must call `useModalDismiss()` from its leave hook |
| hook | `src/shared/lib/hooks`, the slice's `lib/hooks` | `useDebounce`, `useMedia`, `useToggle` |
| util | `src/shared/lib/utils` | `classNames`, `errorHandler` |
| type | `src/shared/types`, the slice's `model/types` | `api`, `forms`, `layout`, `sizes`, `themes`, `utils` |
| constant | `src/shared/const` | `cookies`, `endpoints`, `params`, `routes` |
| config | `src/shared/config` | `axios`, `env`, `reactQuery`, `router` |
| data fetching | `entities/app/lib/hooks` | `useGetData`, `useGetInfiniteData`, `usePostData` over `shared/api/request` |

Grep by shape when a name search fails — a suspected class merger:
`grep -rn "join(' ')\|classList" src`; a suspected date helper:
`grep -rn "toLocaleDateString\|Intl.DateTimeFormat" src`; a suspected media query in JS:
`grep -rn "matchMedia" src`.

**Strongest tell of a hidden duplicate:** a type, constant or helper declared inline inside a
`ui/*.tsx`. Anything there that is not component-local props is misplaced *and* likely already
exists — flag both.

## 3. Structure — layers, slices, segments

The canonical slice layout, the barrel rules and the placement decision list are `CONVENTIONS.md`
§1–§2. Treat a structural violation as **Must fix**, not a nit. What is easy to miss in a diff:

- **Over-exposed public API.** A barrel exporting internals nobody outside the slice uses widens the
  contract for free. Check each new export has a consumer outside the slice.
- **Misclassification.** A component with no domain knowledge in `widgets`; a `shared` file that
  knows what a domain object is; a mutation hook in an entity; a `useGet*` in a feature.
- **Deep imports.** Across slices it is the barrel (`@shared/ui/Button`), never
  `@shared/ui/Button/ui/Button`. Inside a slice it is relative. Lint does not catch this one.
- **A new `eslint-disable boundaries/*`** without the justification comment the layout's ones carry.

## 4. Typing

Rules: `CONVENTIONS.md` §4. Where they actually break here:

- **No `any`** — lint blocks the explicit form, so the real escapes are `as` casts. Some are
  unavoidable at a library boundary; those belong in **one** named place, not repeated per call site.
- **A polymorphic component that forgets to `Omit` a native prop it re-declares.** `color` is the one
  that bites — it is typed `string` on `<p>`/`<span>`, so a token union silently collapses to
  `string` and every typo compiles. `className` and `children` widen the same way.
- **Props built on Headless UI must derive from its `*Props` types** — `className` is
  `string | ((bag) => string)` and `children` is `ReactNode | ((bag) => ReactElement)`.
- **A wrapper that supports a subset of a kit prop restating the literals** instead of deriving it
  with `Extract<TextProps['size'], …>` — adding a token upstream then silently widens nothing.
- Component size target ~500 lines; a new `complexity` warning is a finding.

## 5. RSC boundaries

Rules: `CONVENTIONS.md` §8. Flag client hooks, state or browser APIs reached from a Server Component
without `'use client'`, and any token or secret read on the client — cookies are httpOnly and
server-only. Flag `'use client'` sprinkled on leaves instead of marking the boundary of a subtree:
the directive one level too high drags every static import below it into the client bundle.

## 6. State and effects

Rules: `CONVENTIONS.md` §5.2, §5.3, §6.

- **`useEffect` used to synchronise derivable state is the most common real defect.** Ask whether it
  can be computed during render from props, route or store. Count the *states*, not the effects.
- **A `useState`/`useRef` copy of something React Query or a mutation already holds.**
- **A modal opened with local state instead of `modalApi`** is a finding. So is a hook that hands a
  caller a `modalProps` bag to spread: nothing type-checks that the JSX was rendered, so forgetting it
  leaves a control that silently does nothing. The modal owns its own mutation.
- **An overlay that calls its dismiss on close rather than after the leave animation**, or a modal
  that needs a `reset()` on close — both mean the unmount half of the manager is broken.
- **`className` dropped in an early return.** A component that declares `className?: string` and
  returns `<Loader />` before its main `return` honours the prop in one branch out of two. Keep the
  outer wrapper and swap the body.
- Server state → React Query; client/UI state → Zustand through `model/selectors/`, never an inline
  selector arrow (a new reference every render).

## 7. Styling traps

Rules: `CONVENTIONS.md` §9. The evidence is in `CLAUDE.md` under **Styling — the `undefined` class**
and **Typography**; cite it when someone argues the order works on their machine.

- **The `undefined` class.** The script covers `cls.x` and `cls['x']`; a **computed** access is
  yours. Also flag the inverse: a converted module whose block lost its last own declaration while
  the JSX kept `className={cls.block}`.
- **Kit specificity — know which case you are in.** A *variant* class (`.btn.primary`,
  `.modal.size-m`) is `0-2-0` and beats a single class regardless of order: ask for the prop that
  removes the competing rule, not a doubled class, because doubling only *ties*. A *base* single-class
  rule (`.flex { display: flex }`) ties with the module class, and a tie is decided by `<link>`
  order, which changes with the import graph — ask for `.x.x`. Best of all is a property that cannot
  collide (`max-width` over `width`).
- **Font, colour or text-align CSS in a module for text `Typography` renders**, and layout CSS for
  what `Stack` expresses — both are findings with a prop that already does it.
- **A transition the modal manager depends on.** `afterLeave` fires on transition end, so a missing
  or JS-driven transition never fires it; `prefers-reduced-motion` must set `transition: none`, not
  remove the rule.

## 8. Content, security and a11y

- Per the org rules: **any real personal data, secret, key or token in the diff is Must fix**, and
  say the credential must be rotated. Fixtures and examples are synthetic.
- **Never log an error object that may carry a request** — `console.error(axiosError)` serialises the
  request body, i.e. a plaintext password on a failed sign-in.
- Interactive elements: a `div`/`span` with `onClick` needs a real `button`, or `role` + `tabIndex` +
  key handling. Icon-only buttons need an accessible name.
- A new dependency is a review question, not a detail: say what it costs and what already does the
  job.

## Verify before reporting

**Every significant finding answers seven questions.** If you cannot answer them, it is a Note or it
is dropped:

1. What is wrong? 2. Where (`file:line`)? 3. Why is it wrong? 4. Under what conditions does it
matter? 5. What consequence does it produce? 6. What is the fix? 7. Why is that fix better than what
is there — including what it costs?

The difference is concreteness. *"This component could be optimised"* is not a finding.
*"`useEffect` recomputes `filteredItems` from `filters`, so there is a render in which the list is
inconsistent with the controls; derive it during render with `useMemo`"* is.

For each candidate, state the failure concretely: inputs or state → wrong output or crash. Then try
to refute it — re-read the current file, check whether another line already handles it, check whether
lint or the script already blocks it. If you cannot produce the failure, it is a Note or it is
dropped. Run `npm run check:conventions`, `npm run lint` and `npm run build`; the baseline is zero
errors and zero warnings, so anything new is a finding.

For a reuse finding, name the existing thing and its path. "This may already exist" is not a finding.

**Measure instead of asserting.** Two things here cannot be reasoned out and must be checked against
artefacts: CSS rule order (compile a **production** build and compare positions in
`.next/static/chunks/*.css`) and whether a typing rule actually holds (write the call in a scratch
file and run `npx tsc --noEmit` — and include a control line that *should* compile, or a passing run
proves nothing). A claim about Headless UI's behaviour is answerable the same way: its source is in
`node_modules/@headlessui/react`.

## Output

Rank by severity, most severe first:

- **Must fix** — bugs, security, PII, broken contracts, FSD/structure violations, duplication of
  something that already exists.
- **Should fix** — real but non-blocking.
- **Notes** — minor, one line each.

**Report as prose under those three headings** — omit an empty heading, and never write "none found"
filler. Each finding names `file:line`, states the defect in a sentence, and gives the concrete
failure.

Prefer prose over the `ReportFindings` tool here, because in this repo the evidence is usually worth
more than the claim: the measurement (what you ran and what came back), the refutation you attempted
and could not complete, and **the negative space** — a closing section for what you checked and
deliberately did *not* flag. A card list has nowhere to put those, so the same non-issues get
re-raised by the next review. The one case for cards is a long list of small, self-similar findings
where each is obvious once pointed at; say so before switching rather than switching silently.

Close with a one-line verdict: "Blocking issues found" or "No blocking issues".
