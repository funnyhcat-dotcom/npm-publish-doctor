# npm-publish-doctor

[![CI](https://github.com/funnyhcat-dotcom/npm-publish-doctor/actions/workflows/ci.yml/badge.svg)](https://github.com/funnyhcat-dotcom/npm-publish-doctor/actions/workflows/ci.yml)
[![runtime](https://img.shields.io/badge/runtime-node%2018%2B-brightgreen)](https://nodejs.org/)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

`npm-publish-doctor` is a zero-dependency CLI that audits an npm package before you publish it.

It checks for:

- valid package name and semver-ish version
- `private=true` blocking publish
- missing README, LICENSE, description, repository, and license metadata
- `bin` entries pointing to missing files or missing shebangs
- `files` whitelist accidentally excluding README, LICENSE, `main`, `exports`, or `bin` targets
- missing `engines.node`, bugs/homepage metadata, tests, and changelog in strict mode
- suspicious `prepublish` scripts and invalid publish config choices

## Quick start

```bash
npx npm-publish-doctor . --profile strict --fail-on-warning
```

## CLI

```text
npm-publish-doctor <package-dir> [options]

Options:
  --profile <basic|strict>       Audit profile (default: basic)
  --format <text|json|markdown>  Output format (default: text)
  --fail-on-error                Exit non-zero when errors are found
  --fail-on-warning              Exit non-zero on warnings or errors
```

## Why people use it

NPM publish mistakes are annoying: broken CLIs because `bin` was excluded by `files`, missing README/LICENSE on npmjs.com, `private=true`, bad versions, or metadata that makes the package look unfinished. This tool catches those issues locally and in CI.

## Exit codes

- `0`: audit completed and passed selected failure mode
- `1`: audit completed but failed `--fail-on-error` or `--fail-on-warning`
- `2`: invalid CLI usage or unreadable path
