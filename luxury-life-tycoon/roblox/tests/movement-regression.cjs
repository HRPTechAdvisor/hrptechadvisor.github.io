// Original HRP Game Studios regression model; run: node --test tests/movement-regression.cjs
// Models the Luau sampleTravel function; does not execute Roblox or Luau.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../src/server/Tycoon.server.lua'),'utf8');
function sample(route,position,now){
 const elapsed=now-route.lastSample, distance=Math.abs(position-route.lastPosition);
 const credit=route.movementCredit??12;
 if(!Number.isFinite(elapsed) || elapsed<0 || !Number.isFinite(distance) || distance>65*elapsed+credit)return false;
 route.movementCredit=Math.min(12,credit+65*elapsed-distance);
 route.travel+=distance;route.lastPosition=position;route.lastSample=now;return true;
}
const fresh=()=>({lastSample:0,lastPosition:0,travel:0});
test('production constants and shared function match model',()=>{
 assert.match(source,/local function sampleTravel\(/);
 assert.match(source,/distance>65\*elapsed\+credit/);
 assert.match(source,/math\.min\(12,credit\+65\*elapsed-distance\)/);
 assert.match(source,/local sampleTour=sampleTravel/);
});
test('fastest ordinary vehicle remains valid',()=>{const r=fresh();for(let i=1;i<=120;i++)assert.equal(sample(r,58*i,i),true);assert.equal(r.travel,6960)});
test('initial burst consumes tolerance',()=>{const r=fresh();assert.equal(sample(r,77,1),true);assert.equal(r.movementCredit,0);assert.equal(sample(r,143,2),false)});
test('rejected movement leaves route unchanged',()=>{const r=fresh(),before={...r};assert.equal(sample(r,500,1),false);assert.deepEqual(r,before)});
test('idle recovery is capped',()=>{const r=fresh();sample(r,77,1);sample(r,77,100);assert.equal(r.movementCredit,12)});
test('same timestamp cannot repeatedly grant credit',()=>{const r=fresh();assert.equal(sample(r,12,0),true);assert.equal(sample(r,13,0),false)});
test('backwards time and NaN are rejected',()=>{const r=fresh();assert.equal(sample(r,0,-1),false);assert.equal(sample(r,NaN,1),false)});
test('ten-second maximum cumulative distance is 662',()=>{const r=fresh();assert.equal(sample(r,77,1),true);for(let i=2;i<=10;i++)assert.equal(sample(r,12+65*i,i),true);assert.equal(r.travel,662);assert.equal(sample(r,663,10),false)});

test('variable sampling intervals preserve cumulative speed budget',()=>{
 const r=fresh(); let t=0;
 for(let i=1;i<=200;i++){t+=i%2===0?.75:.25;assert.equal(sample(r,58*t,t),true);}
 assert.equal(r.travel,5800);
});
test('reversing direction consumes distance rather than net displacement',()=>{
 const r=fresh();assert.equal(sample(r,58,1),true);assert.equal(sample(r,0,2),true);
 assert.equal(r.travel,116);
});
test('rejected jump does not replenish movement credit',()=>{
 const r=fresh();assert.equal(sample(r,77,1),true);
 assert.equal(sample(r,1000,2),false);assert.equal(r.movementCredit,0);
 assert.equal(sample(r,142,2),true);
});
test('fractional time cannot repeatedly grant extra movement',()=>{
 const r=fresh();assert.equal(sample(r,12,0),true);
 for(let i=1;i<=20;i++)assert.equal(sample(r,12+65*i/4,i/4),true);
 assert.equal(r.travel,337);assert.equal(sample(r,338,5),false);
});

test('both careers use shared validation',()=>{
 assert.match(source,/local sampleTour=sampleTravel/);
 assert.ok((source.match(/sampleTravel\(/g)||[]).length>=2);
 assert.ok((source.match(/sampleTour\(/g)||[]).length>=1);
});
test('long idle cannot bank unlimited burst distance',()=>{
 const r=fresh();assert.equal(sample(r,0,3600),true);
 assert.equal(sample(r,13,3600),false);
 assert.equal(sample(r,12,3600),true);
});
test('vertical-equivalent reversal cannot restore spent credit',()=>{
 const r=fresh();assert.equal(sample(r,77,1),true);
 assert.equal(sample(r,12,2),true);
 assert.equal(r.movementCredit,0);
 assert.equal(sample(r,11,2),false);
});

test('non-finite samples cannot poison route state',()=>{
 for(const [position,now] of [[0,NaN],[0,Infinity],[0,-Infinity],[Infinity,1],[-Infinity,1],[Infinity,Infinity]]){
  const r=fresh(),before={...r};
  assert.equal(sample(r,position,now),false);
  assert.deepEqual(r,before);
  assert.equal(sample(r,58,1),true);
 }
});
test('production rejects non-finite elapsed time and distance before mutation',()=>{
 const body=source.slice(source.indexOf('local function sampleTravel('),source.indexOf('local sampleTour=sampleTravel'));
 const guard=body.indexOf('if elapsed~=elapsed or elapsed==math.huge or elapsed<0 or distance~=distance or distance==math.huge');
 assert.ok(guard>=0 && guard<body.indexOf('route.movementCredit='));
});

test('career help desk requires an active nearby living player before mutation',()=>{
 const body=source.slice(source.indexOf('local cancelPad='),source.indexOf('jobPrompt(depot,"Accept delivery"'));
 assert.match(body,/if not active\(s\) or not nearby\(p,cancelPad.Position,12\) then return end/);
 assert.ok(body.indexOf('humanoid.Health<=0 then return end')<body.indexOf('s.delivery=nil'));
 assert.match(body,/s.delivery=nil;s.nextDelivery=now\+5/);
 for(const attr of ['DeliveryDeadline','DeliveryTargetPosition','DeliveryTarget'])assert.ok(body.includes('p:SetAttribute("'+attr+'",nil)'));
 assert.match(body,/cancelTour\(p,s,now,/);
 assert.doesNotMatch(body,/s\.cash\s*[+=]/);
});
test('rejected final courier leg clears route before payout',()=>{
 const body=source.slice(source.indexOf('-- Cancel immediately'),source.indexOf('task.spawn(function()',source.indexOf('-- Cancel immediately')));
 assert.match(body,/s.delivery=nil;s.nextDelivery=now\+5/);
 for(const attr of ['DeliveryDeadline','DeliveryTargetPosition','DeliveryTarget'])assert.ok(body.includes('p:SetAttribute("'+attr+'",nil)'));
 assert.ok(body.indexOf('return')>=0 && body.indexOf('return')<body.indexOf('s.cash='));
});

test('business rewards require ownership, proximity, life and cooldown before payout',()=>{
 const body=source.slice(source.indexOf('local function manageBusiness('),source.indexOf('local workPrompt='));
 const payout=body.indexOf('s.cash=math.min');
 assert.ok(payout>0);
 for(const guard of ['not active(s)','not s.owned[tostring(id)]','not nearby(player,locations[id]+Vector3.new(0,-1.8,6),10)','humanoid.Health<=0','if now<(s.nextManagement or 0)','s.nextManagement=now+60']) {
  const index=body.indexOf(guard);assert.ok(index>=0 && index<payout,guard);
 }
 assert.ok(body.indexOf('return',body.indexOf('if now<'))<payout);
});
test('management deadline is saved and bounded on load',()=>{
 assert.ok(source.includes('nextManagement=s.nextManagement or 0'));
 assert.ok(source.includes('local managementDeadline=data.nextManagement'));
 assert.ok(source.includes('managementDeadline==managementDeadline'));
 assert.ok(source.includes('managementDeadline<math.huge'));
 assert.ok(source.includes('s.nextManagement=math.min(wallNow+60,math.floor(managementDeadline))'));
});

test('management validation matches physical pad and prompt radius',()=>{
 const guard=source.match(/nearby\(player,locations\[id\]\+Vector3\.new\(([^)]+)\),(\d+)\)/);
 const pad=source.match(/local managementPad=part\("Manage "\.\.item\[1\],entrance\+Vector3\.new\(([^)]+)\)/);
 const prompt=source.match(/managementPrompt\.MaxActivationDistance=(\d+)/);
 assert.ok(guard && pad && prompt);
 assert.equal(guard[1],pad[1]);
 assert.equal(Number(guard[2]),Number(prompt[1])+2);
 assert.match(source,/locations\[i\]=entrance/);
});

test('purchase settles old ownership income before charging and granting asset',()=>{
 const body=source.slice(source.indexOf('local function purchase('),source.indexOf('local function save('));
 const ordered=['not active(s)','not nearby(p,locations[id],12)','s.owned[tostring(id)] then return false','applySessionBonus(p,s)','settleIncome(s,os.clock())','if s.cash<item[2] then return false','s.cash-=item[2]','s.owned[tostring(id)]=true'];
 let previous=-1;
 for(const token of ordered){const index=body.indexOf(token);assert.ok(index>previous,token);previous=index;}
});
test('shared proximity guard rejects dead or missing characters',()=>{
 const body=source.slice(source.indexOf('local function nearby('),source.indexOf('local DataStoreService='));
 assert.match(body,/if not root or not humanoid or humanoid\.Health<=0 then return false end/);
 assert.match(body,/local distance=\(root\.Position-pos\)\.Magnitude/);
});
test('shared proximity guard rejects malformed and non-finite positions',()=>{
 const body=source.slice(source.indexOf('local function nearby('),source.indexOf('local DataStoreService='));
 assert.match(body,/if typeof\(pos\)~="Vector3" then return false end/);
 assert.match(body,/return distance==distance and distance<math\.huge and distance<=radius/);
});
test('save captures settled income and fractional remainder before yielding',()=>{
 const body=source.slice(source.indexOf('local function save('));
 const settle=body.indexOf('settleIncome(s,os.clock())'), snapshot=body.indexOf('local snapshot='), write=body.indexOf('store:UpdateAsync');
 assert.ok(settle>=0 && settle<snapshot && snapshot<write);
 assert.match(body.slice(snapshot,write),/incomeRemainder=s.incomeRemainder or 0/);
});


test('business upgrade settles old rate before charging and advancing level',()=>{
 const body=source.slice(source.indexOf('local function upgradeBusiness('),source.indexOf('local function save('));
 const ordered=['not active(s)','not s.owned[tostring(id)]','not nearby(p,pos,10)','if level>=#multipliers','local cost=catalog[id][2]*level*5','settleIncome(s,os.clock())','if s.cash<cost','s.cash-=cost','s.upgrades[tostring(id)]=level+1'];
 let previous=-1;
 for(const token of ordered){const index=body.indexOf(token);assert.ok(index>previous,token);previous=index;}
});
test('business upgrades are bounded, owned and persisted',()=>{
 assert.match(source,/local multipliers=\{1,1\.5,2,3,5\}/);
 assert.ok(source.includes('multipliers[businessLevel(s,id)]'));
 assert.ok(source.includes('upgrades=table.clone(s.upgrades)'));
 assert.ok(source.includes('index>=1 and index<=4 and s.owned[id]'));
 assert.ok(source.includes('level>=2 and level<=5 and level%1==0'));
 assert.ok(source.includes('upgradeBusiness(player,businessId,upgradePad.Position)'));
});
