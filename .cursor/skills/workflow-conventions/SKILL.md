---
name: workflow-conventions
description: Stable git, branch, pull request, versioning, and README conventions for this public portfolio site. Use whenever creating or pushing a branch, opening or merging a pull request, bumping the version, or updating README.
---

# Workflow conventions

Long-lived process rules for `web-profolio` (package `felix-siu-profolio`). Do not put version-specific request or response shapes, or one-off UX, into this skill. Those belong in `README.md` or the current task brief.

## Git and pull requests

- Start from the latest `main`, then do the work on your own branch.
- New branches use a short name like `cursor/xxx-xxx`, with no more than three hyphens in the whole branch name (for example `cursor/site-skills`).
- Continue an existing feature on its current branch unless the user asks to rename it.
- When the work is done, push the branch only. Do not open a pull request until the user explicitly asks to open one.
- Do not merge a pull request unless the user explicitly asks to merge.

## Version and docs (before a pull request)

Complete both of these on the feature branch before opening a pull request:

1. Bump the project version in `package.json` (and the root version in `package-lock.json`) to that work's frontend target version.
2. Update `README.md` so it documents the change, including any new or changed API contract.

Do not bump to an invented version. Use the target version given for that work.

## What does not belong here

- Per-version endpoint contracts (paths, request bodies, VO field shapes). Put those in `README.md`, and update `README.md` when they change.
- One-off task scope or UX (which screens this change may touch, button labels, section copy). Put those in the task brief.
