# Measure damage across a complete combat window

Use the [OSRS DPS calculator](https://scapeprofit.com/dps-calculator/) as a
modeled reference. For an observed rate, write down the damage from each attack
and the full elapsed time, including missed hits and time spent waiting to
attack. Include downtime in the elapsed tick count.

The `encounter-observed` row from `node cli.mjs fixtures/validation.json`
represents three attacks over 20 ticks in v0.3.0. Their damage totals 36.
At 0.6 seconds per tick, the window lasts 12 seconds and the observed rate is
3 damage per second.

When comparing two setups, pick the same start and stop events and use the
same target. If a fight ends after a partial window, decide whether your goal
is to measure health removed or damage dealt. Use the same definition in
each run before comparing results with the model.
