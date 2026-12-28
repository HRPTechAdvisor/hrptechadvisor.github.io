import assert from 'node:assert/strict';
import {blendPose} from '../js/animation-math.mjs';
assert.equal(blendPose(0,1,0),0);
assert.equal(blendPose(0,1,-1),0);
assert.equal(blendPose(NaN,1,.1),0);
const a=blendPose(0,1,.1);
assert(a>0&&a<1);
assert(Math.abs(a-blendPose(blendPose(0,1,.05),1,.05))<1e-12);
console.log('5 animation checks passed');
