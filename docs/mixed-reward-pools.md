# Combine the odds from separate reward pools

Use the [OSRS dry calculator](https://scapeprofit.com/dry-calculator/) to
check a pool with one drop rate. When a session spans multiple pools, track how
many independent attempts used each rate. Multiply their no-drop probabilities
to find the chance the entire session ends without the selected reward.

Suppose the first pool offered two independent attempts at 1 in 4 and the second
offered one at 1 in 2. The probability of no reward is `(3/4)^2 × (1/2)`, or
28.125%. The probability of one or more is 71.875%.

Run `node cli.mjs fixtures/validation.json` in the v0.3.0 checkout and read
`two-reward-pools`. A pool with zero attempts contributes a multiplier of 1.
Treat protection counters or linked rolls separately if attempts influence each
other. For those mechanics, use the probability conditional on the previous
outcomes at each attempt.
