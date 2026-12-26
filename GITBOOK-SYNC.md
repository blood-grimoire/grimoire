# GitBook sync — the publishing surface

This file is an operations note for the court's own use. It is not listed in SUMMARY.md and does not publish.

## The site

- Site: https://terramike369.gitbook.io/blood-grimoire/
- Created by Mike on 2026-12-25. The Git Sync connection itself is made in the GitBook UI with the GitHub App. That step is Mike's click. No agent performs it.

## The sync settings

- Repository: blood-grimoire/grimoire
- Branch: main
- Root directory: the repository root (no subdirectory). SUMMARY.md stands at the root and its paths are repo-root-relative.
- Direction: GitHub to GitBook. The repo is the source. Edits land in the repo and publish on push.

## The structure source

SUMMARY.md at the repo root is the table of contents. GitBook builds its navigation from it. A page that is not listed in SUMMARY.md does not appear on the site. The template/ folder stands unlisted on purpose: it is spell scaffolding with placeholder text, not reader pages.

## The count caution

Count-bearing lines in the book (the census in the README, COVERAGE.md, GRIMOIRE.md, STRATEGY.md, the MCP README, and the welcome greeting literal) are guarded by tools/check_registry.py against agents.json. GitBook is a publishing surface. It is never a source of truth. A count is edited in the repo, the checker runs, and the push publishes. No count is ever edited on the GitBook side.

## The known losses

The README's opening design uses raw HTML (centered emblem, divider, badge images). GitBook does not carry that markup the way GitHub does. The site will show the words plainly and lose some of the dress. The book accepts this. The README is not rewritten for GitBook.
