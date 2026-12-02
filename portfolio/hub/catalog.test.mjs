import test from 'node:test';import assert from 'node:assert/strict';import {projects,archivedProjects,filterProjects,paginate,relatedProjects} from './catalog.mjs';
test('catalog identifiers and links',()=>{assert.equal(new Set(projects.map(p=>p.id)).size,projects.length);for(const p of projects){assert.ok(p.name&&p.category&&p.status&&p.release);for(const l of p.links)assert.ok(l.url.startsWith('/')||l.url.startsWith('https://'))}});
test('search is case insensitive and multiword',()=>{assert.ok(filterProjects(projects,{q:'GRAPH DIJKSTRA'}).some(p=>p.id==='p2'));assert.equal(filterProjects(projects,{q:'unmatchable123456'}).length,0)});
test('combined filters and order',()=>{const a=filterProjects(projects,{category:'Systems & infrastructure',release:'V4',sort:'name'});assert.ok(a.length>=3);assert.ok(a.every(p=>[p,...(p.variants||[])].some(v=>v.release==='V4')&&p.category==='Systems & infrastructure'));assert.deepEqual(a.map(p=>p.name),a.map(p=>p.name).sort((a,b)=>a.localeCompare(b)))});
test('all entries retained',()=>assert.equal(filterProjects(projects).length,projects.length));

test('technology tags are searchable',()=>assert.ok(filterProjects(projects,{q:'Rust'}).some(p=>p.id==='p50')));
test('saved-only mode uses explicit IDs',()=>{assert.deepEqual(filterProjects(projects,{savedOnly:true,saved:['p2']}).map(p=>p.id),['p2']);assert.equal(filterProjects(projects,{savedOnly:true}).length,0)});
test('pagination clamps and retains all entries',()=>{const a=paginate(projects,999);assert.equal(a.current,a.count);assert.ok(a.items.length<=12);assert.equal(Array.from({length:a.count},(_,i)=>paginate(projects,i+1).items).flat().length,projects.length)});
test('related projects share category and exclude current',()=>{const p=projects[0];const related=relatedProjects(projects,p);assert.ok(related.length>0&&related.length<=4);assert.ok(related.every(x=>x.id!==p.id&&x.category===p.category))});

test('consolidated project families preserve routing variants and unique ids',()=>{const p=projects.find(x=>x.id==='p2');assert.ok(p.variants.some(v=>v.id==='p81'));assert.ok(p.variants.some(v=>v.id==='p82'));assert.equal(projects.some(x=>x.id==='p81'),false);assert.ok(filterProjects(projects,{q:'C++'}).some(x=>x.id==='p2'));});

test('release filtering includes grouped implementations without duplicates',()=>{const a=filterProjects(projects,{release:'Polyglot laboratory'});assert.ok(a.some(p=>p.id==='p2'));assert.ok(a.some(p=>p.id==='p50'));assert.equal(new Set(a.map(p=>p.id)).size,a.length);assert.ok(a.every(p=>[p,...(p.variants||[])].some(v=>v.release==='Polyglot laboratory')));});

test('professional catalog is curated and archive is disjoint',()=>{assert.equal(projects.length,20);assert.equal(archivedProjects.length,44);assert.equal(new Set([...projects,...archivedProjects].map(p=>p.id)).size,64);assert.ok(archivedProjects.some(p=>p.id==='p32'));});
