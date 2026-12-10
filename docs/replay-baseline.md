# Save a calculation you can replay

When you compare a change to [ScapeProfit](https://scapeprofit.com/), record the
inputs you supplied and the output you observed. Market prices and observed
rates can change between runs. Use fixed inputs for the baseline, and note the
observation time if prices came from the market.

```sh
git clone --branch v0.3.0 https://github.com/jiankn/scapeprofit-examples.git
cd scapeprofit-examples
node cli.mjs fixtures/validation.json > baseline.json
git rev-parse HEAD
node --version
```

Save `validation.json`, `baseline.json`, the commit hash and the Node version
together. The example records a ceiling of 929 GP for `purchase-ceiling`
and 3 damage per second for `encounter-observed`. If a later change affects
only the market assumptions, compare those rows by ID and check that the
combat result stays at 3.

For a custom fixture, give each case a stable ID. If you intentionally change
an assumption, write it down alongside the new output. The old baseline then
stays available for comparison.
