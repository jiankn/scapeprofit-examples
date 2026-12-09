# Compare short attack windows

[OSRS DPS calculator](https://scapeprofit.com/dps-calculator/) can help estimate
hit chance and damage for the same opponent. In a short phase, count legal
attack starts in each active window before converting the result to damage.

Run `node cli.mjs fixtures/planning.json` and inspect `phase-a` and
`phase-b`. The synthetic opponent is vulnerable for windows of 8, 5
and 2 ticks. Both cases assume a first attack at tick zero of each window.

| Setup | Attack interval | Attack counts per window | Expected total damage |
|---|---:|---|---:|
| A | 4 ticks | 2, 2, 1 | 50 |
| B | 5 ticks | 2, 1, 1 | 52 |

The model treats each window separately. If the game carries cooldown over
between phases, set the first attack offset separately for each affected
window or simulate that cooldown. The window end is exclusive, so an attack
exactly at its end belongs outside the window. A zero-length window gives
zero attacks.
