# Tell missing skill history from zero XP gained

Two captures of the same game mode can have different sets of ranked skills.
Open the [OSRS account profit analyzer](https://scapeprofit.com/) for the
current view, then compare saved snapshots only for skills with valid
observations at both times.

| Earlier skill | Later skill | Reported XP change |
|---|---|---|
| Ranked at 12,000 XP | Ranked at 15,000 XP | 3,000 |
| Ranked at 12,000 XP | Ranked at 12,000 XP | 0 |
| Unranked | Ranked at 15,000 XP | Unknown |

Run `node cli.mjs fixtures/scenarios.json` and inspect `account-delta`.
The synthetic Fishing record has 10,000 XP of gain. Sailing shows
`null` because only the later capture was ranked. Preserve that
distinction if you turn the JSON into a table or add up observations.

For a progress report over a fixed date range, use the two captures that
bound the range. If an older ranking is missing, mark the affected skill as
unknown. If a known XP value decreases, confirm the account name, game mode
and capture order with the original records.

Keep the observation count when aggregating multiple samples. If Fishing,
Cooking and Sailing have deltas of 10,000, 0 and unknown, report
`10,000 XP observed across 2 of 3 skills`. If all three deltas are unknown,
report that coverage is zero and leave the total blank. This makes it easier
to compare snapshots whose ranking coverage changes over time.
