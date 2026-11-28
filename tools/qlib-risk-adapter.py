"""Run the exact pinned Qlib risk_analysis function in a narrow namespace.

Upstream function: Microsoft Qlib, MIT, qlib/contrib/evaluate.py.
License/notice files are retained with the upstream acquisition evidence.
This is a function-level integration, not the full Qlib package.
"""
import ast
import json
import math
import pathlib
import statistics
import subprocess
import sys
import warnings
from typing import Literal
import numpy as np
import pandas as pd

root = pathlib.Path(sys.argv[1])
report = json.loads(pathlib.Path(sys.argv[2]).read_text())
lock = json.loads((pathlib.Path(__file__).resolve().parents[1] / "portfolio/minute-lab/foundations.json").read_text())
revision = next(x["revision"] for x in lock if x["source"] == "microsoft/qlib")
source = subprocess.check_output(["git", "-C", str(root / "microsoft--qlib"), "show", revision + ":qlib/contrib/evaluate.py"], text=True, timeout=120)
function = next(n for n in ast.parse(source).body if isinstance(n, ast.FunctionDef) and n.name == "risk_analysis")
# Avoid importing Qlib's backtest stack, exchange adapters or initialization.
module = ast.fix_missing_locations(ast.Module(body=[function], type_ignores=[]))
namespace = {"np": np, "pd": pd, "warnings": warnings, "Literal": Literal}
exec(compile(module, "pinned-qlib-risk-analysis", "exec"), namespace)
risk_analysis = namespace["risk_analysis"]
base = report["base"]
capital = base["assumptions"]["capital"]
# Fixed-capital normalized, realized minute P/L, including minutes with no trade.
# Explicit zero observation precedes the first close so drawdown includes initial equity.
start = pd.Timestamp(base["splitTime"])
index = pd.date_range(start, periods=base["observations"] - int(base["observations"] * .7), freq="min")
returns = pd.Series(0.0, index=index)
for trade in base["trades"]:
    when = pd.Timestamp(trade["exitTime"])
    if when not in returns.index:
        raise ValueError("Exit outside synthetic contiguous holdout")
    returns.loc[when] += trade["net"] / capital
# N=1 disables annualization; mode=sum is appropriate for fixed starting capital.
result = risk_analysis(returns, N=1, freq=None, mode="sum")["risk"].to_dict()
values = returns.tolist()
curve = 0.0
peak = 0.0
drawdown = 0.0
for value in values:
    curve += value
    peak = max(peak, curve)
    drawdown = min(drawdown, curve - peak)
expected = {"mean": statistics.mean(values), "std": statistics.stdev(values), "max_drawdown": drawdown}
for key, value in expected.items():
    if not math.isclose(float(result[key]), value, rel_tol=1e-9, abs_tol=1e-12):
        raise AssertionError(f"Qlib mismatch: {key}")
if not math.isclose(sum(values), base["net"] / capital, rel_tol=1e-9, abs_tol=1e-12):
    raise AssertionError("Net P/L reconciliation failed")
# Constant zero series can have undefined ratio; serialize as null, not NaN.
safe = {k: float(v) if math.isfinite(float(v)) else None for k, v in result.items()}
safe["unannualized_mean"] = safe.pop("annualized_return")
safe["unscaled_mean_to_std_ratio"] = safe.pop("information_ratio")
out = {"source": "Synthetic data only", "upstream": "microsoft/qlib", "revision": revision, "function": "qlib/contrib/evaluate.py:risk_analysis", "mode": "sum, N=1 (no annualization)", "observations": len(values), "normalized_total_net": sum(values), "metrics": safe, "independent_crosscheck": "PASS", "execution": "DISABLED", "limitations": "Realized paper P/L only; no live prices, fills, full Qlib package, or profit validation."}
print(json.dumps(out, indent=2, allow_nan=False))
