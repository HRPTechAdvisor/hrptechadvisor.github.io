import test from 'node:test';
import assert from 'node:assert/strict';
import {steering,smoothing,targetDistance} from '../js/transport-math.mjs';
test('diagonal steering is normalized',()=>assert.ok(Math.abs(Math.hypot(...steering(1,1))-1)<1e-12));
test('invalid controls are neutral',()=>assert.deepEqual(steering(NaN,Infinity),[0,0]));
test('smoothing is bounded and handles invalid frame times',()=>{assert.equal(smoothing(NaN),0);assert.equal(smoothing(-1),0);assert.ok(smoothing(100)<1);});
test('target lock rejects rear and distant targets',()=>{assert.equal(targetDistance(0,0,10,0,0,-1,3,90),Infinity);assert.equal(targetDistance(0,0,-100,0,0,-1,3,90),Infinity);});
test('target lock accepts aligned targets and rejects misses',()=>{assert.equal(targetDistance(0,0,-20,0,0,-1,3,90),20);assert.equal(targetDistance(4,0,-20,0,0,-1,3,90),Infinity);});
