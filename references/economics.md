# Economics method

Every number gets a source tag: **measured** (logs, invoices), **given** (by the user), **assumed** (placeholder, must be confirmed).

## Inputs
| Input | Typical source |
|---|---|
| One-off cost (build hours × rate, setup fees) | given |
| Running cost per month (hosting, licences) | invoices |
| Cost per run (tokens, API calls) | measured from logs, with number of runs |
| Runs per month | given or measured |
| Minutes saved per run | measured in pilot, else assumed |
| Hourly rate | given |
| Avoided follow-up cost (e.g. missed deadline, wrong invoice) × frequency | given, else assumed |

## Calculation
```
monthly_cost    = running_cost + cost_per_run × runs_per_month
monthly_benefit = runs_per_month × minutes_saved / 60 × hourly_rate
                  + avoided_costs_per_month
monthly_net     = monthly_benefit − monthly_cost
break_even_months = one_off_cost / monthly_net   (only if monthly_net > 0)
```
Do the arithmetic in code or show the steps; don't estimate it in your head.

## Three scenarios
| | Cautious | Normal | Optimistic |
|---|---|---|---|
| Minutes saved | low | pilot value | high |
| Runs per month | low | expected | high |
| Cost per run | high | measured | low |

If monthly_net ≤ 0 in a scenario, write "does not pay off at these inputs" for it instead of a break-even.

## Missing inputs
Don't fill gaps with invented values. List them as questions. If the user wants a rough picture anyway, use clearly labelled assumptions and show which one changes the result the most.

## Plain-language framing
For each key number add one everyday comparison (e.g. "saves about one working day per month").
