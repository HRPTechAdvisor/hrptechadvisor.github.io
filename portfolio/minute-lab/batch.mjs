import {evaluate} from './auto.mjs';
// Predeclared synthetic regimes and seeds. Never select a winner on the evaluation data.
export const scenarios=Object.freeze(['trend','reversion','noise','wide-spread'].flatMap(regime=>[17,43,101,227].map(seed=>Object.freeze({regime,seed}))));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function scenarioCsv({regime,seed},n=720){
 if(!['trend','reversion','noise','wide-spread'].includes(regime)||!Number.isInteger(seed)||!Number.isInteger(n)||n<120||n>20000)throw Error('Invalid synthetic scenario');
 let state=seed>>>0,p=.5,v=0;const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
 const rows=['timestamp,yes_bid,yes_ask'];
 for(let i=0;i<n;i++){const shock=(random()-.5)*.06;v=regime==='trend'?.78*v+shock:regime==='reversion'?-.22*(p-.5)+shock:shock;p=clamp(p+v,.12,.88);const spread=(regime==='wide-spread'?.09:.02)+(i%11===0?.025:0);rows.push(new Date(Date.UTC(2026,0,1,0,i)).toISOString()+','+(p-spread/2).toFixed(4)+','+(p+spread/2).toFixed(4));}
 return rows.join('\n');
}
export function runScenario(scenario){const r=evaluate(scenarioCsv(scenario));return {...scenario,observations:r.base.observations,trades:r.base.trades.length,net:r.base.net,stressNet:r.stress.net,drawdown:r.base.maxDrawdown,accuracy:r.base.accuracy,assessment:r.assessment};}
export function aggregate(results){
 if(results.length!==scenarios.length||new Set(results.map(r=>r.regime+':'+r.seed)).size!==scenarios.length||!scenarios.every(s=>results.some(r=>r.seed===s.seed&&r.regime===s.regime)))throw Error('Incomplete or duplicate scenario batch');
 const finite=results.every(r=>[r.net,r.stressNet,r.drawdown,r.trades].every(Number.isFinite));if(!finite)throw Error('Invalid scenario result');
 const groups=['trend','reversion','noise','wide-spread'].map(regime=>{const a=results.filter(r=>r.regime===regime);return {regime,runs:a.length,trades:a.reduce((s,r)=>s+r.trades,0),net:a.reduce((s,r)=>s+r.net,0),stressNet:a.reduce((s,r)=>s+r.stressNet,0),worstDrawdown:Math.max(...a.map(r=>r.drawdown))};});
 return {source:'Synthetic scenarios ONLY; no real market data',scenarios:results.length,observations:results.reduce((s,r)=>s+r.observations,0),positiveRuns:results.filter(r=>r.net>0).length,stressPositiveRuns:results.filter(r=>r.stressNet>0).length,groups,results,decision:'RESEARCH ONLY — no real-money execution',reason:'Synthetic scenarios cannot establish a live trading edge. All results are reported, including losses.'};
}
export function runBatch(){return aggregate(scenarios.map(runScenario));}
