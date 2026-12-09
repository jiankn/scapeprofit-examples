# Compare two Hiscores snapshots

Overall rank can improve without revealing which skill moved. To track a
skill, keep two snapshots for the same account and Hiscores mode and compare
their XP values by skill name. For a current account view, open the
[OSRS account profit analyzer](https://scapeprofit.com/).

The sample `account-delta` uses synthetic values. Fishing goes from
210,000 to 220,000 XP, so the result is 10,000 XP. Sailing was absent from
the rankings before the first capture, so its delta is `null`. Use zero
for a confirmed unchanged value and `null` when either side is unavailable.

```js
import { xpChanges } from './examples.mjs';

const result = xpChanges({
  before: { skills: [{ name: 'Fishing', rank: 1200, xp: 210000 }] },
  after: { skills: [{ name: 'Fishing', rank: 1196, xp: 220000 }] },
});
console.log(result); // [{ name: 'Fishing', xpChange: 10000 }]
```

Record the capture time alongside each file. For a skill appearing on both
snapshots, declining XP indicates a mixed account, reversed snapshot order
or a data correction. Review the original captures before reporting a delta.
