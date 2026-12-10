# Forecast remaining training time from measured XP

Start with two ranked snapshots from the [OSRS account profit analyzer](https://scapeprofit.com/).
Use the same skill in both and record how long you trained between them.
The fixture moves from 210,000 XP to 220,000 XP in 30 minutes, then checks
an XP target of 280,000.

| Quantity | Value |
|---|---:|
| Observed gain | 10,000 XP |
| Observed rate | 20,000 XP per hour |
| Remaining gain | 60,000 XP |
| Projected time | 3 hours |

Run `node cli.mjs fixtures/validation.json` from the v0.3.0 checkout and
read `skill-forecast`. An already reached target returns zero hours. An
unreached target with zero measured gain has an unknown forecast.

Choose elapsed time that matches what you want to predict. Include banking and
interruptions to forecast time at the keyboard. For a rate limited to active
training, record active minutes and estimate interruptions separately.
