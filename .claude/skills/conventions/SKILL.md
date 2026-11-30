---
name: conventions
description: >-
  Load this repo's writing rules before adding or changing code in it — choosing a
  layer or slice, adding a component, hook, entity, feature or widget, touching
  styles, modals or routing, or answering "where should this go?" / "куди це
  покласти?". Use it when about to write code here, not only when asked about
  conventions. Points at CONVENTIONS.md (the rules) and CLAUDE.md (the
  architecture and the reasons).
---

# Conventions

Read **[`CONVENTIONS.md`](../../../CONVENTIONS.md)** now, before writing. It is short and
prescriptive. The parts that decide most of the work:

- **§1.3 — "Where does this go?"** A six-step decision list. Run it before creating any file.
- **Appendix — "to write X, copy Y."** Every pattern mapped to a file already in the tree. Open the
  reference and match its shape rather than inventing one.
- **§13 — the pre-PR checklist.** Go through it before saying the work is done.

Read **[`CLAUDE.md`](../../../CLAUDE.md)** for the architecture as it actually is and the bug behind
any rule that looks arbitrary.

## Before writing

1. **Assume it already exists.** This is a template: the kit, the hooks and the modal manager are
   pre-built, and the dominant failure is rewriting one of them because searching was harder than
   typing. Search by *behaviour*, not by name — whoever reinvents a thing also renames it.
2. **A component that looks unused is inventory, not dead code.** Fix it in place; never delete a
   pre-built kit component to "clean up".
3. **Place it with §1.3**, then open the appendix entry for that kind of thing and copy its shape.

## After writing

Run `npm run check:conventions`, `npm run lint` and `npm run build`. All three also run on
`pre-commit` and in CI, so a failure here is a failure there.

The script owns what ESLint cannot see — the `undefined` class, `enum`, `100vh`, an inline
`dynamic()`, a file at slice root, a hook under `model/`, a slice with no barrel. **If you find
yourself writing a rule that a script could prove, put it in `scripts/check-conventions.mjs` instead
of in prose.**

## Keeping the docs true

If the work changed how code should be written here — a new convention, a rule that turned out
wrong, a new reference implementation, a changed lint or CI policy — **propose the doc update in the
same turn**: name the file, the section, and what is now false. Do not wait to be asked.

When a documented claim is contradicted by the code, say so out loud rather than quietly working
around it. A stale rule is worse than a missing one, because it gets defended.

**This repo is a template**, so a rule proven in a project built from it belongs back here — the
rule in `CONVENTIONS.md`, the incident that produced it in `CLAUDE.md`.
