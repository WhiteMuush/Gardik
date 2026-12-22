# About the security automation

Gardik watches other people's exposure, so its own supply chain is watched
continuously too. This page explains what is checked, how a fix reaches `main`
and the published image without waiting for the maintainer, and what never
changes without a human. To set it up on a repository, see
[How to set up the security automation](security-automation-setup.md).

## What is watched

Three things are checked, on a schedule and on every change:

- Dependencies: Dependabot raises an alert as soon as an advisory is published
  for a package in the lockfile. `npm audit` blocks every push and pull request
  on a high or critical production advisory. Every day it runs again on
  `main` over the whole tree, development dependencies included, and fails on
  any moderate or worse advisory, so one that Dependabot cannot patch (for
  example a version pinned by an `overrides` entry) still reaches the agent.
- Code: CodeQL static analysis, Gitleaks and TruffleHog secret scanning, and a
  dependency review that rejects a pull request adding a package with a high
  or critical advisory.
- Published image: Trivy scans every image before it is pushed, and rescans
  `whitemuush/gardik:latest` every day. Findings appear in the repository's
  Security tab.

## How a fix gets out

The work is split in three layers, cheapest first. Each layer only acts when
the one before it could not.

The first layer is free and deterministic. Dependabot opens a pull request for
every security advisory, grouped so that one advisory touching several packages
gives one pull request. Dependabot runs no script, so a small
[job](../.github/workflows/dependabot-notices.yml) regenerates the license
notices on its branch from the lockfile, without installing anything, runs CI
and the security checks again on the new commit, and hands it to the merge step
below once they pass. The image is rebuilt from the latest release every
Monday, and also on the morning the daily scan finds a high or critical
vulnerability that has a fix. A rebuild takes the newest Alpine packages, which is how operating system
advisories (OpenSSL, BusyBox) are closed between two releases. The rebuilt
image goes through the same Trivy gate as a release before anything is pushed,
and the workflow checks that the registries serve exactly the layers that were
scanned.

The second layer merges what is safe to merge. When every check on a
Dependabot security or patch pull request has passed, the
[auto-merge workflow](../.github/workflows/auto-merge.yml) squash-merges it. It
refuses if the pull request touches anything other than `package.json`,
`package-lock.json`, `Dockerfile` or `THIRD-PARTY-NOTICES.md`, if its author
does not match its branch, or if a commit was pushed after the checks ran. When a
ruleset requires a review, it leaves the pull request to the maintainer.

The third layer is an agent. When the free automation fails (the daily audit
is red, a rebuilt image still fails its scan, or the CI of a Dependabot
security pull request breaks), the
[security agent](../.github/workflows/security-agent.yml) asks Claude to
investigate. Claude reads the failed logs, researches the advisory and the
first patched version, and proposes the smallest dependency change: a patch
bump, or an `overrides` entry. It pushes the fix to the Dependabot pull
request, or opens its own pull request. That pull request then goes through the
same checks and the same auto-merge rules as any other. When the only way out
is a code change, a major upgrade, or the failure is not a vulnerability at
all, the agent changes nothing and opens an issue labelled `security-agent` for
the maintainer instead. While such an issue is open, the agent does not react
to scheduled failures again, so it does not spend a run every day on a
decision only a human can make.

## How pull requests are reviewed

Every pull request, forks and Dependabot included, goes through the
[review workflow](../.github/workflows/pr-review.yml). Its
report lists the files it analyzed, what checked each of them and what it
found. The report is always in the summary of the workflow run. It is also
posted as a comment that mentions the maintainer, but only when something needs
a look, so a clean pull request sends no email. A file identical to the one on
`main` is not sent to the model again. Its check turns red on an alert, or when
part of the change could not be reviewed. It never approves.

Fixed rules run first and cannot be talked out of a finding: invisible
characters, packages downloaded from outside the npm registry or without an
integrity hash, new install scripts, and sensitive files changed by an outside
contributor. A language model then looks for what rules cannot describe, such
as a backdoor or a stolen credential.

A pull request can carry text written to manipulate that model, so the model is
given nothing worth hijacking:

- it has no tools, and the job that calls it cannot write to the repository;
- it never sees the title, the description or the comments, only the diff,
  encoded as JSON;
- it can only answer with a category from a fixed list, a file number and a
  line number. Every published sentence comes from
  [`rules.mjs`](../scripts/pr-review/rules.mjs), never from the model;
- code from the pull request is never checked out, installed or run.

A successful manipulation can therefore hide or invent a finding, but it cannot
act or speak. A silent review is not proof that a change is safe.

The model runs on the free tier of Groq, which receives the public diff. A diff
of more than about 70,000 characters is only partly reviewed, and the report
says so. The lockfile and the license notices are not sent to the model.

When the checks of a pull request opened by someone else fail, the
[failure notice](../.github/workflows/pr-failure-notice.yml) mentions the
maintainer in a comment, once per commit. GitHub already emails the author of a
failed run, so the maintainer's own pull requests get no comment.

## What always needs a human

The automation only ever changes dependency versions. These always wait for
the maintainer:

- minor and major version updates, which can change behaviour;
- any change to application code or to anything under `.github/`, including
  the workflows described here;
- a release: cutting a version tag, and publishing it through the `dockerhub`
  environment, which requires a manual approval;
- a second attempt: if a fix from the agent still fails, the agent does not
  try again on the same pull request.

## Why the agent is safe to run

An agent with write access to a repository is a target, so it is boxed in on
several sides.

The text it reads is not trusted. Release notes, advisories and CI logs are
written by strangers and could carry instructions aimed at the agent. The
agent is told to treat them as data, but the real protection is what it is
allowed to do. Its tools are an explicit allow list: reading and editing files,
`npm install --package-lock-only --ignore-scripts`, read-only `npm` and `gh`
commands, `git`, and opening a pull request or an issue. Because installs only
rewrite the lockfile and never run install scripts, no dependency code executes
in the job that holds the tokens. The code is built and tested later by the
normal CI, which holds no secret.

What it produces is checked like anything else. Its changes reach `main` only
through the auto-merge rules above, so a change outside the dependency files
waits for a human. The Claude GitHub App has no permission on workflow files,
so the agent cannot weaken the checks that judge it.

Its credentials are short-lived and narrow. The GitHub token Claude works with
is minted per run and scoped to this repository. The workflows grant their
`GITHUB_TOKEN` only the permissions each job needs, and every third-party
action is pinned to a full commit SHA.

Its cost is bounded. It only runs when the free layers failed, at most one
fix or one of its issues is open at a time, and each run is capped at 25
turns.

## Limits

A rebuild republishes the code of the latest release. A vulnerable npm package
inside the image is therefore fixed on `main` by the automation, but reaches
the image only with the next release.

Merges made by the auto-merge workflow do not start a new CI run on `main`:
GitHub never triggers workflows from its own workflow token. The pull request's
own checks, run on the exact commit that is merged, are what gate it.

When an advisory has no fixed version anywhere, nothing can patch it. The image
scan ignores unfixed findings so it stays actionable, and the agent opens an
issue describing the exposure.
