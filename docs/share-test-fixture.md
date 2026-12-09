# Share a calculation with synthetic inputs

When asking someone to reproduce a discrepancy from the
[ScapeProfit OSRS tools](https://scapeprofit.com/), share the part of the input
that exercises the behavior. For an XP difference, a fixture needs skill
names, ranked status and experience values. Your player name, saved browser
storage and unrelated trades can stay private.

Here is a minimal fixture for a threshold case. Save it as
`confidence.json` and run `node cli.mjs confidence.json` from the tagged
example repository.

```json
[
  {
    "id": "fair-drop-threshold",
    "model": "confidence",
    "input": {"denominator": 2, "confidence": 0.875}
  }
]
```

The output for `fair-drop-threshold` is 3. Two attempts reach 75%, three
reach 87.5%. This sample can catch a rounding mistake while revealing
nothing about a particular game account or activity.

Add the expected result and the version identifier. For a screen-derived
result, note any active settings in words so readers can rerun the scenario
without a screenshot or an export of your browser state.
