import assert from 'node:assert/strict';
import {cameraDistance,movementPhase} from '../js/movement-math.mjs';
assert.equal(cameraDistance(null),4);
assert.equal(cameraDistance(.1),.25);
assert.equal(cameraDistance(10),4);
assert.equal(movementPhase(0,0,.1),0);
assert(Math.abs(movementPhase(0,1,.05)-.6)<1e-9);
