// Research diagnostics, not a trading recommendation or execution engine.
export function diagnostics(base,stress){
 const trades=base.trades;const sum=k=>trades.reduce((s,t)=>s+t[k],0);const wins=trades.filter(t=>t.net>0).reduce((s,t)=>s+t.net,0),losses=-trades.filter(t=>t.net<0).reduce((s,t)=>s+t.net,0);
 const attribution={midGross:sum('midGross'),spread:sum('spreadCost'),slippage:sum('slippageCost'),fees:sum('fees'),net:sum('net')};const residual=attribution.midGross-attribution.spread-attribution.slippage-attribution.fees-attribution.net;
 if(!Number.isFinite(residual)||Math.abs(residual)>1e-7)throw Error('Execution cost attribution does not reconcile');
 const drawdownFraction=base.maxDrawdown/base.assumptions.capital;
 const checks=[{name:'Sample size (minimum 30 closed paper trades)',pass:trades.length>=30},{name:'Positive simulated net after costs',pass:base.net>0},{name:'Positive higher-cost scenario',pass:stress.net>0},{name:'Probability forecast beats training-frequency baseline',pass:base.calibration.brier!==null&&base.calibration.brier<base.calibration.baselineBrier},{name:'Realized drawdown below 5% of starting paper balance',pass:drawdownFraction<.05}];
 return {attribution,profitFactor:losses>0?wins/losses:null,averageTrade:trades.length?attribution.net/trades.length:null,drawdownFraction,checks,researchGate:checks.every(c=>c.pass)?'Preliminary checks passed; independent real-data validation required':'Preliminary checks failed; do not promote strategy',execution:'DISABLED — research only',limits:'Illustrative research thresholds, not statistical proof. Overlapping prediction labels, serial dependence, liquidity, latency, execution and exchange terms remain unvalidated.'};
}
