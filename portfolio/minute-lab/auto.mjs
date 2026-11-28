import {backtest,parseQuotes,sampleCsv} from './model.mjs';
import {diagnostics} from './institutional.mjs';
// Fixed stress tests; no threshold search or retrospective selection of winners.
export function evaluate(csv,options={}) {
 const q=parseQuotes(csv), base=backtest(q,options);
 const stress=backtest(q,{...base.assumptions,fee:Math.min(.2,base.assumptions.fee+.01),slippage:Math.min(.2,base.assumptions.slippage+.01)});
 return {base,diagnostics:diagnostics(base,stress),stress:{net:stress.net,trades:stress.trades.length,maxDrawdown:stress.maxDrawdown,fee:stress.assumptions.fee,slippage:stress.assumptions.slippage},benchmark:{net:0,label:'No-trade cash benchmark'},assessment:base.trades.length<30?'Insufficient paper trade count':base.net<=0?'Negative or zero simulated return':stress.net<=0?'Positive base case, fails cost stress':'Positive in this simulation only; independent validation required'};
}
export function syntheticReport(){return {source:'Synthetic deterministic sample; not market data',...evaluate(sampleCsv())};}
