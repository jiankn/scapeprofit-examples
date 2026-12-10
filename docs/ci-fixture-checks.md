# Run a calculation fixture in CI

Use fixed inputs from a scenario you ran in the [ScapeProfit OSRS tools](https://scapeprofit.com/)
when you need a repeatable check in another project. The v0.3.0 fixture includes
rate, probability, and price examples with known outputs.

With Node.js 22 or later and the v0.3.0 checkout, verify two results in a
single check. The command reads JSON and exits nonzero if either value changes.

```sh
node cli.mjs fixtures/validation.json > validation-report.json
node --input-type=module -e 'import {readFileSync} from "node:fs"; import assert from "node:assert/strict"; const report = JSON.parse(readFileSync("validation-report.json", "utf8")); assert.equal(report["purchase-ceiling"], 929); assert.equal(report["encounter-observed"].damagePerSecond, 3);'
```

Pin the release or commit your CI uses. Keep cases small and synthetic so
the fixture can be shared with a failing run. If you assert probabilities,
use a tolerance for floating-point values. Compare integer thresholds exactly.
The package workflow installs the archive in a clean directory and runs its
bundled fixture on Linux and Windows.
