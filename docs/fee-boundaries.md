# Check a sale fee near its boundaries

Use the [2% GE tax break-even calculator](https://scapeprofit.com/ge-tax/)
for an interactive quote comparison. These fixtures keep purchase price fixed
and vary the fee classification. The standard case applies the rounded,
capped fee to each taxable item sold.

| Condition | Entry price | Minimum sell price |
|---|---:|---:|
| Taxable, below the cap | 1,000 GP | 1,020 GP |
| Taxable, fee capped | 250,000,000 GP | 255,000,000 GP |
| Exempt | 250,000,000 GP | 250,000,000 GP |

Run `node cli.mjs fixtures/planning.json` and compare `normal-sale`
and `exempt-sale`. The fee is assessed per item. For example, two items
sold at 49 GP each incur zero fee under the rounding rule. Applying the
rate to the combined 98 GP would instead add a coin.

Check the item independently before selecting the exemption flag. Keep
fees and gross gain in separate columns when reconciling an exported
ledger.
