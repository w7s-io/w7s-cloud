# W7S Cloud Action Runbook

## Verification

```sh
node --check scripts/read-application-name.cjs
node --check scripts/write-usage-summary.cjs
node --check scripts/write-logs-summary.cjs
git diff --check
```

Test manifest identity by running:

```sh
node scripts/read-application-name.cjs /path/to/deployable-folder
```

The command prints the normalized manifest name or nothing for a legacy manifest without `name`.
