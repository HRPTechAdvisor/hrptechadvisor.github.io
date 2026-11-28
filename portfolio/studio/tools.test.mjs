import test from 'node:test';import assert from 'node:assert/strict';import {rankNotes,parseCsv,numericSummary,inspectJson,transform,rentalEstimate} from './tools.mjs';
test('keyword search ranks relevant passages',()=>assert.equal(rankNotes('database backup',['marketing','database backup','database'])[0].index,1));
test('CSV handles quoted commas, embedded newlines, escaped quotes',()=>assert.deepEqual(parseCsv('name,value\r\n"a,b",2\r\n"a""b\nc",3'),[['name','value'],['a,b','2'],['a"b\nc','3']]));
test('reject invalid CSV',()=>{assert.throws(()=>parseCsv('a,b\n1'));assert.throws(()=>parseCsv('a,b\n"1,2'));});
test('numeric summary omits missing values',()=>assert.deepEqual(numericSummary(parseCsv('a,b\nx,2\ny,\nz,4'),1),{records:3,numeric:2,sum:6,mean:3,min:2,max:4}));
test('JSON validation',()=>{assert.equal(inspectJson('[1,2]').kind,'array');assert.throws(()=>inspectJson('{bad}'));});
test('ordered workflow',()=>assert.equal(transform(' a \na\n\nb',['trim','remove-empty','unique','uppercase']),'A\nB'));
test('rent estimate',()=>{assert.deepEqual(rentalEstimate(900,50,900,12),{monthly:950,moveIn:1850,total:12300,deposit:900});assert.throws(()=>rentalEstimate(-1,0,0,12));});

test('analytics report retains signed values and excluded counts',async()=>{const {analyticsReport}=await import('./results.mjs');const r=analyticsReport('label,value\na,-2\nb,4\nc,\nd,8',1);assert.equal(r.median,4);assert.equal(r.excluded,1);assert.equal(r.preview[0].value,-2);assert.equal(r.summary.sum,10);});
test('JSON outline reports nested objects and primitive types',async()=>{const {jsonOutline}=await import('./results.mjs');assert.deepEqual(jsonOutline('{"a":[1,null,true,"x"]}'),{objects:1,arrays:1,strings:1,numbers:1,booleans:1,nulls:1,maxDepth:2});});
