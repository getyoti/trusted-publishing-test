# @getyoti/trusted-publishing-test

Throwaway package used to validate npm trusted publishing at Yoti ([INF-47760](https://lampkicking.atlassian.net/browse/INF-47760)).
**Do not depend on it.** It will be deprecated once the test is complete.

The workflow in [`.github/workflows/publish.yaml`](.github/workflows/publish.yaml) is the reference for moving a package to trusted publishing.
It is the same as [getyoti/yoti-node-sdk#616](https://github.com/getyoti/yoti-node-sdk/pull/616), with two differences:

* it reads the package name from `package.json`
* it does not pass `--provenance`, because this repo is **private** and npm rejects provenance from private repos.
  Public repos should keep `--provenance`.

The package itself is public on npmjs; only the source repo is private.

## Setting up a package

1. **First publish (once, by hand).** npm can only configure a trusted publisher on a package that already exists.
   An npm org owner publishes the first version interactively with 2FA, without creating a token.
2. **GitHub environment.** In the repo, go to Settings → Environments → New environment `npm`:
   * Required reviewers: the owning team, with **Prevent self-review** ticked
   * Deployment branches and tags: tags matching `v*` only
3. **npmjs trusted publisher.** On npmjs.com, go to the package's Settings → Trusted Publisher → GitHub Actions:
   * Organization: `getyoti`
   * Repository: `<repo>`
   * Workflow filename: `publish.yaml`
   * Environment: `npm`
4. **Lock down.** In the same settings page, set Publishing access to **Require two-factor authentication and disallow tokens**.

## Releasing

1. Bump the version in a PR (`npm version patch --no-git-tag-version`) and merge it.
2. Create a GitHub release with tag `v<version>`. Tick **Set as a pre-release** only for versions with a suffix such as `-rc.0`.
3. Approve the deployment from the workflow run (**Review deployments**).
4. Check the version on npmjs.com. Public repos show a provenance badge; private repos like this one do not.

Stable versions go to the `latest` dist-tag and pre-releases go to `next`.
Deprecating, unpublishing and changing dist-tags are not covered by trusted publishing; an npm org owner does them by hand.
