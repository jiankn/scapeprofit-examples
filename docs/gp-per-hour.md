# Separate GP per batch from GP per hour

For a repeatable activity, record units consumed and sold per batch. Use
purchase costs for inputs and calculate the fee on each sold item. Then
multiply net GP per batch by the number of batches you expect to complete
per hour. Compare methods with current quote inputs in the
[live OSRS money making calculator](https://scapeprofit.com/money-making/).

The `hypothetical-batch` fixture buys two inputs at 400 GP each, sells one
output for 1,000 GP and completes 360 batches an hour. Sale proceeds after
the modeled fee are 980 GP. Subtracting 800 GP of inputs gives 180 GP
per batch and 64,800 GP per hour.

| Batches in an hour | Gross sales | Input cost | Sale fees | Net GP |
|---:|---:|---:|---:|---:|
| 270 | 270,000 | 216,000 | 5,400 | 48,600 |
| 360 | 360,000 | 288,000 | 7,200 | 64,800 |
| 450 | 450,000 | 360,000 | 9,000 | 81,000 |

Change the input prices and throughput independently when comparing
scenarios. If an output is exempt from the GE fee, set `"exempt": true`
for that line after checking the item. If a method requires untradeable
supplies or produces unsellable outputs, account for those separately.
