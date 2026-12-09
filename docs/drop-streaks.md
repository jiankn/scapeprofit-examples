# Calculate the chance of a dry streak

For independent attempts with fixed drop probability `p`, the chance of
zero drops after `n` attempts is `(1 - p)^n`. Open the
[OSRS dry calculator](https://scapeprofit.com/dry-calculator/) to compare
other streaks in the browser.

The `drop-500` scenario uses 500 attempts at a 1-in-500 rate. The chance of
no drop is approximately 36.75%. The chance of one or more drops is
approximately 63.25%. The expectation of one drop describes the mean across
many sets of attempts.

```js
import { dryStreak } from './examples.mjs';
console.log(dryStreak({ attempts: 500, denominator: 500 }));
```

When `p` is small, evaluating the complement with `expm1` preserves
precision. If attempts have different rates but are still independent,
multiply their separate failure probabilities. A mechanic that changes odds
based on earlier outcomes needs a model of that mechanic.
