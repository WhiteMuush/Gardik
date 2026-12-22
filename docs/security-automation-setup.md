# How to set up the security automation

The workflows ship with the repository, but a few settings live in GitHub and
must be set once per repository by an administrator. For what the automation
does and why, see [About the security automation](security-automation.md).

1. In `Settings > Advanced Security`, turn on **Dependabot alerts** and
   **Dependabot security updates**. Without them, the `npm-security` group in
   [`dependabot.yml`](../.github/dependabot.yml) never opens a pull request.
2. In `Settings > Environments`, create the `dockerhub-rebuild` environment
   with no required reviewer and `main` as its only deployment branch. Add the
   `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` secrets to it. This is the
   environment used by scheduled rebuilds; releases keep the gated `dockerhub`
   environment.
3. Install the Claude GitHub App on the repository:
   <https://github.com/apps/claude>.
4. On a machine where Claude Code is logged in to the subscription that should
   pay for the agent, run `claude setup-token`.
5. Add the printed token as `CLAUDE_CODE_OAUTH_TOKEN` twice: in
   `Settings > Secrets and variables > Actions`, and in
   `Settings > Secrets and variables > Dependabot`. Runs that follow a
   Dependabot pull request only see Dependabot secrets.
6. Create a free API key on <https://console.groq.com/keys> and add it as
   `GROQ_API_KEY` in the same two secret stores. Without it, only the fixed
   rules of the pull request review run, and it reports itself as incomplete.
7. In `Settings > Actions > Policies`, add an active policy that targets only
   `.github/workflows/pr-review.yml` and allows the `pull_request_target`
   event. GitHub blocks this event by default on public repositories, because a
   workflow using it can leak its secrets if it runs code from the pull
   request. Never extend the policy to a workflow that does.
8. Once the workflow is on `main`, add a ruleset on `main` and `develop` that
   requires one approval from a code owner and the `PR review (publish)` check.
   Let the repository admin bypass it for pull requests only, since GitHub does
   not let anyone approve their own.

## Check that it works

Run the image scan by hand with `gh workflow run "Image scan"`. If the
published image has a fixable vulnerability, the scan fails and a
`Docker image` run starts within a minute, in the `dockerhub-rebuild`
environment.

To rebuild and republish the highest version tag without waiting, run
`gh workflow run docker-publish.yml -f rebuild=true`.

The first time the agent runs, open its run in the Actions tab and check the
`Fix with Claude` step: an authentication error means the token from step 4 is
missing from one of the two secret stores of step 5.

If `PR review` ends with a startup failure on a pull request, the policy from
step 7 is missing.

## If you want to turn a layer off

To stop the agent, disable the `Security agent` workflow in the Actions tab.
To stop automatic merges, disable `Auto-merge`. To stop pull request reviews,
disable `PR review`. To stop rebuilds, remove the
`dockerhub-rebuild` environment: rebuild runs then fail at login and publish
nothing.
