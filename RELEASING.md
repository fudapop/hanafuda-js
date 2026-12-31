# Releasing

Releases are published from a `v*` tag after the version bump lands on `main`. Direct pushes to `main` are blocked, so do not use `npm version` or the old `release:*` scripts.

## One-time setup

These steps are required once, before the first trusted publish.

### npm trusted publisher

1. Sign in to [npmjs.com](https://www.npmjs.com/) as a maintainer of `@fudapop/hanafuda-js`.
2. Open the package, then **Settings** → **Trusted Publisher**.
3. Choose **GitHub Actions** and enter:
   - Organization or user: `fudapop`
   - Repository: `hanafuda-js`
   - Workflow filename: `publish.yml`
4. Allow direct publishing with `npm publish`. Trusted publisher configs created after 3 September 2026 default to staged publishing (`npm stage publish`) only. This repository publishes with `npm publish --provenance --access public`, so `npm publish` must be allowed.
5. Save the publisher. npm does not validate the values until the first publish.
6. Complete that first successful publish within 2 days, or the unused trusted publisher config expires.

The publish workflow authenticates with GitHub OIDC. Do not add an `NPM_TOKEN` secret.

After trusted publishing works, restrict token access on the package: **Settings** → **Publishing access** → require two-factor authentication and disallow tokens.

### JSR repository link

1. Open [jsr.io/@fudapop/hanafuda-js](https://jsr.io/@fudapop/hanafuda-js).
2. Open **Settings**.
3. Confirm the package is linked to the GitHub repository `fudapop/hanafuda-js`. If it is not linked, enter that repository name and click **Link**.

JSR publishing from GitHub Actions uses OIDC. No JSR token is required once the repository is linked.

## Release flow

1. Create a branch and bump the version in `package.json`, `deno.json`, and `CHANGELOG.md`. Keep those versions identical.
2. Open a pull request. CI runs typecheck, tests, build, and `npx jsr publish --dry-run`.
3. Squash-merge the pull request into `main`.
4. Check out the merge commit on `main` and push a matching tag:

```bash
git checkout main
git pull origin main
git tag vX.Y.Z
git push origin vX.Y.Z
```

Use the same `X.Y.Z` value that is already in `package.json` and `deno.json`. For example, version `0.4.0` is tagged `v0.4.0`.

5. The **Publish** workflow then:
   - checks that the tag matches both `package.json` and `deno.json`
   - runs typecheck, tests, and build
   - publishes to npm with trusted publishing and provenance
   - publishes to JSR with OIDC

Each registry job fails clearly if that version is already published there, and does not publish it again. npm and JSR publish independently, so if one registry fails, re-run the failed job to publish the missing registry.

If the tag and package versions differ, the workflow fails and does not publish.

## Consumer Node support

`engines.node` stays at `>=18.0.0`. Node 24 is the CI and publish toolchain: npm trusted publishing requires Node `>=22.14.0` and npm `>=11.5.1`. The published library does not need Node 24 APIs, so consumers on Node 18 and later remain supported.
