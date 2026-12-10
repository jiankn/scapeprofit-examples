# Reproduce OSRS calculations from fixed inputs

[ScapeProfit](https://scapeprofit.com/) provides interactive OSRS account and
market tools. This companion repository contains small, offline examples for
people who want to rerun a scenario or add it to a regression test.

Get the code and run the same fixtures used in the guides. Use Node.js 22 or
later.

```sh
git clone --branch v0.1.0 https://github.com/jiankn/scapeprofit-examples.git
cd scapeprofit-examples
node cli.mjs fixtures/scenarios.json
```

The output keys identify scenarios. Each scenario provides an `id`, a
`model` and an `input` object. Give new scenarios unique IDs. The command
returns an error before writing a report when an input cannot be processed.
Check a formula change with `npm test`.

For inverse goals such as required attempts, required throughput, and
phase-limited combat, use the [v0.2.0 planning workflows](planning-releases.md).

The [v0.3.0 validation workflows](replay-baseline.md) add observed XP and
damage rates, mixed reward pools, alternative market quotes and purchase limits.

| Goal | Worked example |
|---|---|
| Compare XP when one skill was previously unranked | [Account snapshots](account-snapshots.md) |
| Apply purchase costs and per-item fees before scaling by throughput | [GP per hour](gp-per-hour.md) |
| Calculate the odds of zero successes | [Drop streaks](drop-streaks.md) |
| Compare two attack intervals using measured or modeled mean hits | [Sustained DPS](sustained-dps.md) |
| Find the lowest sale price that covers a purchase | [GE break-even](ge-break-even.md) |
