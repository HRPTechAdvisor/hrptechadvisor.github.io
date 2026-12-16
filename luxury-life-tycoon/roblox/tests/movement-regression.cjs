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
 if(elapsed<0 || Number.isNaN(distance) || distance>65*elapsed+credit)return false;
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
