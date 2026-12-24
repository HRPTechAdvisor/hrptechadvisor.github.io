import test from 'node:test';
import assert from 'node:assert/strict';
import {validPose} from '../js/multiplayer.mjs';
const pose={type:'pose',x:1,y:2,z:3,yaw:0,seed:42};
test('accept finite pose',()=>assert.equal(validPose(pose),true));
test('reject malformed messages',()=>{for(const p of [null,undefined,{}, {...pose,type:'chat'}, {...pose,x:NaN},{...pose,y:Infinity},{...pose,z:1e10},{...pose,seed:'42'}])assert.equal(validPose(p),false);});
