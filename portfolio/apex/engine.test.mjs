import test from 'node:test';import assert from 'node:assert/strict';import {makeTrack,nearest,advanceProgress,createRace,step,rivalPose,STEPS} from './engine.mjs';
test('three valid closed circuits',()=>{for(let i=0;i<3;i++){const t=makeTrack(i);assert.equal(t.length,STEPS);assert.ok(t.every(p=>Number.isFinite(p.angle)&&Number.isFinite(p.x)&&Number.isFinite(p.y)));assert.equal(nearest(t,t[0].x,t[0].y).index,0);}});
test('lap crossing forward and reverse',()=>{assert.equal(advanceProgress(359,0),1);assert.equal(advanceProgress(0,359),-1);assert.equal(advanceProgress(0,120),0);});
test('accelerates and boost depletes',()=>{const r=createRace();for(let i=0;i<10;i++)step(r,{gas:true,boost:true},.05);assert.ok(r.player.speed>0);assert.ok(r.player.boost<100);});
test('brake slows car',()=>{const r=createRace();r.player.speed=100;step(r,{brake:true},.05);assert.ok(r.player.speed<100);});
test('rival pose interpolates on closed track',()=>{const r=createRace();const p=rivalPose(r.track,{progress:359.5,lane:0});assert.ok(Number.isFinite(p.x)&&Number.isFinite(p.y));});
test('finish requires three laps',()=>{const r=createRace();r.player.progress=STEPS*3;step(r,{},.01);assert.equal(r.finished,true);});

import {cameraPoint,clipNear,project} from './chase.mjs';
test('car choices affect acceleration and speed',()=>{const a=createRace(0,0),b=createRace(0,2);step(a,{gas:true},.05);step(b,{gas:true},.05);assert.ok(b.player.speed>a.player.speed);});
test('perspective projection and near plane clipping',()=>{const camera={x:0,y:0,angle:0,height:57};const p=cameraPoint(camera,100,0);assert.equal(p.z,100);assert.equal(project(p,300,300).x,150);const clipped=clipNear([{x:-1,y:1,z:2},{x:1,y:1,z:20},{x:2,y:2,z:20}]);assert.ok(clipped.length>=3);assert.ok(clipped.every(v=>v.z>=8));});
test('rivals travel consistently in world distance',()=>{const r=createRace();for(let i=0;i<50;i++)step(r,{},.05);assert.ok(r.opponents.every(o=>o.progress>3&&o.progress<STEPS));});
