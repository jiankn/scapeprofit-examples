# Calculate the smallest break-even sale price

A taxable GE sale has a whole-coin fee per item. This example uses 2%,
rounding down, with a 5 million GP cap. For an interactive check, use the
[2% GE tax break-even calculator](https://scapeprofit.com/ge-tax/).

At a 1,000 GP entry price, selling at 1,019 GP leaves 999 GP after a
20 GP fee. A sale at 1,020 GP leaves 1,000 GP. Using whole-coin arithmetic
matters near the rounding and fee-cap boundaries.

```js
import { breakEvenSale, exchangeTax } from './examples.mjs';

const price = breakEvenSale({ buy: 1000 });
console.log({ price, proceeds: price - exchangeTax(price) });
// { price: 1020, proceeds: 1000 }
```

For a tax-exempt item, pass `exempt: true` and check the classification
before applying the result. When the required sale price is above the
maximum offer price, the function returns `null`. The [GE rules](https://oldschool.runescape.wiki/w/Grand_Exchange)
document the fee and exemptions.
