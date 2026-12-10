# Calculate a maximum purchase price for a minimum gain

Use the [2% GE tax break-even calculator](https://scapeprofit.com/ge-tax/)
to verify the deduction for a sale quote. If your minimum gain is fixed, work
backwards from the after-tax sale proceeds to set a purchase limit per item.

| Sale price | Standard fee | Required gain | Maximum buy price |
|---:|---:|---:|---:|
| 1,050 GP | 21 GP | 100 GP | 929 GP |

Run `node cli.mjs fixtures/validation.json` from the v0.3.0 checkout and check
`purchase-ceiling`. Buying at 929 GP gives exactly 100 GP after the modeled fee.
A fill at 930 GP would give 99 GP. If the after-tax proceeds fall below the
required gain, the calculation returns `null` because even a zero-cost purchase
would miss the goal.

Use each achievable sale price separately if you expect fills at several prices.
When committing to one maximum bid, check it against the lowest sale price you
are willing to accept and apply the correct exemption and fee cap for the item.
