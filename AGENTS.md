# koczancraft-web

## Implementation and review

Use the current date in Asia/Tokyo at the start of each task.

- Through January 19, 2027 inclusive, Codex implements and Claude reviews.
- From January 20, 2027, Claude implements and Codex reviews.

Follow explicit user assignments. The reviewer reports findings only and never
launches another reviewer. The implementer owns edits, validation, fixes and
any authorized commits or pushes.

Before committing, stage only the intended changes, including new files.
Check the staged diff for secrets and run `git diff --cached --check`.
For Claude review, run the following from the repository root.

```sh
git diff --cached --no-ext-diff | claude -p --tools "" --no-session-persistence \
  "Review this staged patch only. Report actionable regressions with file and line, or say no findings. Flag any missing context."
```

For Codex review, run `codex review --uncommitted` and distinguish unrelated
local edits from the intended patch. Address valid findings and repeat checks
and review for changed work. If review fails, report the gap explicitly.

## Site checks

Read README.md for deployment and routing conventions. Each site deploys
independently from main. For affected pages, check English and Japanese,
language switching, relative assets and links on both subdomains and short
paths. Check changed Vercel JSON and preserve existing store and privacy URLs.
After a push, verify the remote branch matches the intended commit.
