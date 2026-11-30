## What

<!-- One or two sentences: what this changes, assembled from the commit messages rather than the diff. -->

## Why

<!-- The problem, the bug, or the decision behind it. Link an issue if there is one. -->

## How it was verified

<!-- What you actually ran or clicked. "npm run build", "opened and closed the modal twice", "typed a
scratch file against tsc". An unchecked claim belongs under Open questions instead. -->

## Checklist

- [ ] `npm run check:conventions`, `npm run lint` and `npm run build` are clean — zero errors, zero warnings
- [ ] Nothing new duplicates something in `shared/` or an entity (searched by behaviour, not by name)
- [ ] Layers, segments and barrels follow `CONVENTIONS.md` §1–§2; no cross-slice import
- [ ] Docs updated if this changes how the next person should write code (`CONVENTIONS.md` §14)
- [ ] No real personal data, credential or token anywhere in the diff

## Open questions

<!-- Anything you want a reviewer to decide, or could not verify. Delete the heading if empty. -->
