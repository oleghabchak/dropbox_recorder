---
name: pr-helper
description: >-
  Pull request rules for this repo — title, description, size, what CI will run.
  Use whenever the user wants to open, create or prepare a pull request, write or
  review a PR title or description, run `gh pr create`, or asks how a PR should
  look here (including "зроби пр", "відкрий пулл реквест").
---

# PR helper

## 0. Local overrides

<!-- LOCAL: next-template. Additive on purpose — if a company-wide PR standard is adopted later,
paste it below as its own section and this block keeps winning, because it is what CI here actually
runs. -->

- **Base branch is `main`.** There is no integration branch in this repo.
- **CI lints the PR's commit range, not the title** — rebase is the only merge method enabled, so
  the commits are what land on `main`, each as written. Every commit in the range must pass
  `commitlint` (see the `commit-helper` skill), and a "fix review" commit should be folded into the
  one it fixes before merging. A title that reads like a commit subject is still the convention, it
  is just not enforced.
- **The head branch is deleted on merge** (repo setting), so do not reuse a merged branch.
- **CI runs, in order:** commitlint (PR only) → `check:conventions` → `lint` → `build` → `npm audit
  --audit-level=high`. The audit is last on purpose, so an unfixable advisory cannot hide a real
  failure. Everything except the audit also runs on `pre-commit`, so a green local commit means a
  green pipeline unless a dependency advisory appeared.

## Writing the PR

**Read `.github/PULL_REQUEST_TEMPLATE.md` and fill it** — do not reproduce the structure from memory,
and do not invent extra headings. The template is the single source of truth for the description.

- **Derive the body from the commit messages, not from the diff.** That is why commit bodies matter:
  a PR description assembled from a diff lists files, one assembled from commits explains changes.
- **Title:** `type(scope): subject`, same vocabulary as a commit (§0 of `commit-helper` for the
  allowed scopes), ≤ 100 characters.
- **Keep it reviewable.** A PR that touches more than ~400 changed lines outside generated files
  should be split, or its description must say why it could not be.
- **Say what was verified and how.** "Ran `npm run build`", "clicked through the modal open/close
  twice", "typed a scratch file against `tsc`". A claim nobody checked belongs in the description as
  an open question, not as a fact.
- **Call out anything security- or privacy-relevant explicitly** so a human reviews it: a new
  dependency, a new env var, anything touching cookies, auth, logging or user data.
- **Never paste a secret, token or real personal data** into a title, description or comment.

## Before opening

Go through `CONVENTIONS.md` §13 — it is the pre-PR checklist, and every item on it is something a
reviewer will otherwise raise. Then run the three checks locally.

Offer to run the `review` skill (or the `code-reviewer` subagent) over the branch before opening
the PR; finding it yourself is cheaper than a review round trip.

## Opening it

```bash
gh pr create --base main --title "<type(scope): subject>" --body-file <file>
```

Use `--body-file` rather than `--body` with a long inline string, and never inline a body that
mentions a secret-bearing filename — the agent's Bash hook denies such a command.
