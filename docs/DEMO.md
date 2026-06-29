# Demo

```bash
node bin/npm-publish-doctor.js examples/good --profile strict
```

Expected result: grade A.

```bash
node bin/npm-publish-doctor.js examples/bad --format markdown
```

Expected result: findings for invalid name/version, private package, missing README, missing bin target, and metadata gaps.
