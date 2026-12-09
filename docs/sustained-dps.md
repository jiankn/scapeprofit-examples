# Compare sustained DPS using explicit hit inputs

When comparing setups, keep the target the same and separate your accuracy,
mean damage on a successful roll and attack interval. The
[OSRS DPS calculator](https://scapeprofit.com/dps-calculator/) estimates
these inputs for supported setups and targets.

In the `four-tick-dps` example, a 60% hit rate and a mean successful hit of
16 produce 9.6 damage per attack. Four ticks at 0.6 seconds each gives
2.4 seconds per attack, for 4 sustained DPS.

| Setup | Hit chance | Mean successful hit | Attack interval | Sustained DPS |
|---|---:|---:|---:|---:|
| A | 60% | 16 | 4 ticks | 4.0 |
| B | 75% | 18 | 5 ticks | 4.5 |

The mean successful hit should reflect special rules for the specific weapon.
For a short encounter with downtime or invulnerability, keep separate
measurements for damage during active combat and total wall-clock time.
