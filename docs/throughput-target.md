# Find how many batches a money-making method needs

Use the [live OSRS money making calculator](https://scapeprofit.com/money-making/)
to compare current methods and input costs. This fixture solves the inverse
question for fixed prices: how many completed batches reach a target?

At 180 GP net per batch, 333 batches earn 59,940 GP. The first whole
count that meets a 60,000 GP target is 334, earning 60,120 GP. Run
`node cli.mjs fixtures/planning.json` and check `hourly-target`.
For a real route, time a representative run and compare its sustainable
throughput against the calculated count.

| Net gain per batch | Target | Minimum batches |
|---:|---:|---:|
| 180 GP | 60,000 GP | 334 |
| 150 GP | 60,000 GP | 400 |
| 0 GP | 60,000 GP | No finite positive-throughput solution |

Input, output and sale fee calculations are the same as in the
[net profit example](gp-per-hour.md). The inverse uses integer
division rounded up, and the CLI emits the count as a string.
