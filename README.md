# ScapeProfit examples

Reproduce small OSRS account, trading, probability and combat calculations
with a versioned JSON input. The package runs offline through Node.js 22 or
later and uses synthetic fixtures.

Run without installing the package from a checkout of the v0.3.0 tag.

```sh
node cli.mjs fixtures/scenarios.json
node cli.mjs fixtures/planning.json
node cli.mjs fixtures/validation.json
npm test
```

You can also import the functions from `examples.mjs` to run individual
scenarios. Each [worked example](https://jiankn.github.io/scapeprofit-examples/)
explains which inputs need to stay fixed and which assumptions the model makes.
Issues and reproducible cases are welcome in the source repository.
