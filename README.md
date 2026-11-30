# @getyoti/trusted-publishing-test

Throwaway package used to validate npm trusted publishing at Yoti ([INF-47760](https://lampkicking.atlassian.net/browse/INF-47760)).
**Do not depend on it.** It will be deprecated once the test is complete.

The workflow in [`.github/workflows/publish.yaml`](.github/workflows/publish.yaml) is the reference for moving a package to trusted publishing.
It is the same as [getyoti/yoti-node-sdk#617](https://github.com/getyoti/yoti-node-sdk/pull/617), except that it reads the package name from `package.json`.
**Merging a version bump to `main` is the release.** The tag and GitHub release are created by the workflow, after npm has accepted the package.

**Private repos** must drop `--provenance` from the publish step, because npm rejects provenance from private repos.
Private repos in an organization on GitHub Free also get no environment protection (required reviewers, tag rules),
so check the organization's plan before relying on the approval gate.

## Setting up a package

1. **First publish (once, by hand).** npm can only configure a trusted publisher on a package that already exists.
   An npm org owner publishes the first version interactively with 2FA, without creating a token.
2. **GitHub environment.** In the repo, go to Settings → Environments → New environment `npm`:
   * Required reviewers: the owning team, with **Prevent self-review** ticked
   * Deployment branches and tags: the `main` branch only
3. **npmjs trusted publisher.** On npmjs.com, go to the package's Settings → Trusted Publisher → GitHub Actions:
   * Organization: `getyoti`
   * Repository: `<repo>`
   * Workflow filename: `publish.yaml`
   * Environment: `npm`
4. **Lock down.** In the same settings page, set Publishing access to **Require two-factor authentication and disallow tokens**.

## Releasing

1. Bump the version in a PR (`npm version patch --no-git-tag-version`, or `prerelease --preid=rc`) and merge it to `main`.
   Don't create a tag or GitHub release yourself.
2. Approve the deployment from the workflow run (**Review deployments**).
3. The workflow publishes to npm, then creates tag `v<version>` and the GitHub release, with the published tarball attached.
4. Check the version on npmjs.com for the provenance badge.

If the build fails or the deployment is rejected, nothing is published or tagged.
Fix it with a new commit, or re-run from **Actions > Publish > Run workflow** on `main`.

Stable versions go to the `latest` dist-tag and pre-releases go to `next`.
Deprecating, unpublishing and changing dist-tags are not covered by trusted publishing; an npm org owner does them by hand.
