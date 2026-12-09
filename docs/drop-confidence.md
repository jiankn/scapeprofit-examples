# Work backwards from a target probability

With independent attempts at a fixed chance, choose a confidence goal and
calculate the fewest attempts needed to reach it. The
[OSRS dry calculator](https://scapeprofit.com/dry-calculator/) is useful for
checking the probability at that count and one roll earlier.

For a permanent 1-in-500 rate and a 90% goal, the planning fixture returns
1,151 attempts. Use the named case `rarity-goal` in
`node cli.mjs fixtures/planning.json`. The calculation divides
`log(1 - confidence)` by `log(1 - chance)`, then rounds up.

- At 0% the goal is met before the first attempt.
- A guaranteed drop reaches every positive target in one attempt.
- Under a rate strictly below 100%, a finite number of attempts can reach
  99% but cannot reach a mathematical certainty. That input returns null.

Use the rate for the eligible attempt, such as an eligible reward roll,
rather than counting encounters that cannot award the item. If the chance
depends on prior attempts, review that mechanic before using a fixed-rate
calculation.
