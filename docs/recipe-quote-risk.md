# Stress-test crafting income across price quotes

Record your first price set in the [live OSRS money making calculator](https://scapeprofit.com/money-making/).
Keep the recipe, output per batch, fee treatment, and throughput fixed while
testing alternate input and output prices. Use the same units for each quote.

The v0.3.0 fixture runs 300 batches per hour against three quote sets.
Run `node cli.mjs fixtures/validation.json` and read `recipe-quote-risk`.

| Quote set | GP per batch | GP per hour |
|---|---:|---:|
| Base | 180 | 54,000 |
| Higher input cost and lower sale price | 72 | 21,600 |
| Sale price too low | −28 | −8,400 |

Use quotes available at the quantity you intend to buy or sell. If the lowest
buy quote covers only a few batches, add another scenario priced for the rest
of the quantity. Multiply the after-fee gain per batch by the expected number
of batches at that quote. GP fields in the fixture are decimal strings and can
be read as `BigInt` when comparing totals in JavaScript.
