// Original offline minute-contract research simulator. No live API or order submission.
export function parseQuotes(input){
 if(typeof input!=='string'||input.length>2000000)throw Error('CSV too large');
 const lines=input.trim().split(/\r?\n/);if(lines.shift()?.trim()!=='timestamp,yes_bid,yes_ask')throw Error('Expected timestamp,yes_bid,yes_ask header');
 if(lines.length<120||lines.length>20000)throw Error('Provide 120–20,000 minute observations for one contract');
 return lines.map((line,i)=>{const cells=line.split(',').map(x=>x.trim());if(cells.length!==3||cells.some(x=>!x))throw Error('Invalid row '+(i+2));
 const [stamp,b,a]=cells,t=Date.parse(stamp),bid=Number(b),ask=Number(a);
 if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00(?:\.000)?Z$/.test(stamp)||!Number.isFinite(t)||!Number.isFinite(bid)||!Number.isFinite(ask)||bid<0||ask>1||bid>ask)throw Error('Invalid minute or quote at row '+(i+2));
 return {t,bid,ask,mid:(bid+ask)/2};}).map((q,i,all)=>{if(i&&q.t<=all[i-1].t)throw Error('Timestamps must be strictly increasing');return q;});
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const sigmoid=x=>1/(1+Math.exp(-clamp(x,-30,30)));
function contiguous(q,a,b){return a>=0&&b<q.length&&q[b].t-q[a].t===60000*(b-a);}
function features(q,i){if(!contiguous(q,i-5,i))return null;const m=q[i].mid,mean=q.slice(i-5,i+1).reduce((s,v)=>s+v.mid,0)/6;return [1,clamp((m-q[i-1].mid)*20,-2,2),clamp((m-q[i-3].mid)*10,-2,2),clamp((m-mean)*15,-2,2),m*2-1,clamp((q[i].ask-q[i].bid)*10,0,1)];}
export function backtest(q,{fee=.02,slippage=.01,confidence=.58,capital=100}={}){
 if(![fee,slippage,confidence,capital].every(Number.isFinite)||fee<0||fee>.2||slippage<0||slippage>.2||confidence<.5||confidence>.95||capital<=0||capital>1000000)throw Error('Invalid scenario settings');
 if(q.length<120)throw Error('Insufficient observations');
 const split=Math.floor(q.length*.7),w=Array(6).fill(0),rate=.08;
 let trained=0,trainingUp=0;
 // Fit only on labels whose exit timestamp precedes the holdout period.
 for(let i=5;i+2<split;i++){const x=features(q,i);if(!x||!contiguous(q,i,i+2))continue;const change=q[i+2].mid-q[i+1].mid;if(Math.abs(change)<1e-9)continue;const y=change>0?1:0,p=sigmoid(x.reduce((s,v,j)=>s+v*w[j],0));for(let j=0;j<w.length;j++)w[j]+=rate*((y-p)*x[j]-(j?.002*w[j]:0));trained++;trainingUp+=y;}
 if(trained<30)throw Error('Fewer than 30 usable training labels; need more contiguous moving quotes');
 let balance=capital,peak=capital,drawdown=0,wins=0,correct=0,scored=0,skipped=0,losses=0,lastExit=-1;
 const trades=[],predictions=[];let brierSum=0,baselineBrier=0,baselineCorrect=0;const prior=trainingUp/trained;
 // Freeze model at split. Observe minute i; enter at i+1; exit at i+2.
 for(let i=split;i+2<q.length;i++){
  const x=features(q,i);if(!x||!contiguous(q,i,i+2)){skipped++;continue;}
  const probability=sigmoid(x.reduce((s,v,j)=>s+v*w[j],0));const side=probability>=confidence?'YES':probability<=1-confidence?'NO':null;
  const a=q[i+1],z=q[i+2],delta=z.mid-a.mid;
  if(Math.abs(delta)>1e-9){const y=delta>0?1:0;scored++;if((probability>=.5)===(delta>0))correct++;if((prior>=.5)===(delta>0))baselineCorrect++;brierSum+=(probability-y)**2;baselineBrier+=(prior-y)**2;}
  predictions.push({time:q[i].t,probability,side});
  if(!side||i+1<=lastExit){skipped++;continue;}
  const entry=side==='YES'?a.ask:1-a.bid,exit=side==='YES'?z.bid:1-z.ask;
  if(entry<=0||entry>=1||exit<0||exit>1||balance<Math.min(1,entry+slippage)+2*fee){skipped++;continue;}
  const buy=Math.min(1,entry+slippage),sell=Math.max(0,exit-slippage),net=sell-buy-2*fee;
  balance+=net;peak=Math.max(peak,balance);drawdown=Math.max(drawdown,peak-balance);lastExit=i+2;
  if(net>0)wins++;else if(net<0)losses++;
  trades.push({signal:new Date(q[i].t).toISOString(),entryTime:new Date(a.t).toISOString(),exitTime:new Date(z.t).toISOString(),side,probability,buy,sell,net,balance,midGross:side==='YES'?z.mid-a.mid:a.mid-z.mid,spreadCost:(a.ask-a.bid+z.ask-z.bid)/2,slippageCost:buy-entry+exit-sell,fees:2*fee});
 }
 return {calibration:{brier:scored?brierSum/scored:null,baselineBrier:scored?baselineBrier/scored:null,baselineAccuracy:scored?baselineCorrect/scored:null,trainingUpRate:prior},trainingLabels:trained,splitTime:new Date(q[split].t).toISOString(),observations:q.length,accuracy:scored?correct/scored:null,scored,skipped,trades,wins,losses,net:balance-capital,endingBalance:balance,maxDrawdown:drawdown,predictions,assumptions:{fee,slippage,confidence,capital,holdMinutes:1,contractsPerTrade:1}};
}
export function sampleCsv(n=480){let s=4313,price=.5,velocity=0;const rand=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};const rows=['timestamp,yes_bid,yes_ask'];for(let i=0;i<n;i++){velocity=.65*velocity+(rand()-.5)*.04;price=clamp(price+velocity,.12,.88);const spread=.02+(i%7===0?.02:0);rows.push(new Date(Date.UTC(2026,0,1,0,i)).toISOString()+','+(price-spread/2).toFixed(4)+','+(price+spread/2).toFixed(4));}return rows.join('\n');}
