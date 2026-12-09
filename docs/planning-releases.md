# Reproduce a calculation from a tagged release

[ScapeProfit](https://scapeprofit.com/) gives a current view of OSRS accounts,
markets and calculators. A repeatable comparison also needs the input file and
the exact version used to compute its results.

1. Install Node.js 22 or later and check out tag `v0.2.0`.
2. Install nothing from the registry. The fixture runner uses the standard
   library, so executing it reads the local JSON only.
3. Save the output separately and keep the input in version control if it uses
   synthetic data.

```sh
git clone --branch v0.2.0 https://github.com/jiankn/scapeprofit-examples.git
cd scapeprofit-examples
node cli.mjs fixtures/planning.json > planning-report.json
npm test
```

Record the revision with `git rev-parse HEAD`. On a later run, change either
the version or the inputs first. Holding one of them fixed tells you whether a
change came from the calculation or from your scenario. The release includes
the same planning fixture in the packaged archive.

If results will be shared, follow the
[public fixture checklist](share-test-fixture.md) before attaching data.
