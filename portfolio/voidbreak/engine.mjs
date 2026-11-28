// VOIDBREAK: original deterministic arena-survival simulation.
export const W=420,H=700,STEP=1/60;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const upgrades=[
 {id:'rapid',name:'Hyperdrive',desc:'Fire 18% faster'},
 {id:'power',name:'Starbreaker',desc:'Deal +8 damage per projectile'},
 {id:'split',name:'Prism Array',desc:'Add one projectile, up to five'},
 {id:'shield',name:'Aegis',desc:'Increase maximum hull by 20 and repair 25'},
 {id:'speed',name:'Slipstream',desc:'Move 15% faster'},
 {id:'magnet',name:'Gravity Well',desc:'Increase salvage attraction range by 55'},
 {id:'repair',name:'Nanoforge',desc:'Repair 45 hull'},
 {id:'pulse',name:'Nova Reactor',desc:'Recharge Nova 22% faster'}
];
export function create(seed=Date.now(),kit='vanguard'){
 const p={x:W/2,y:H*.75,hp:100,maxHp:100,speed:235,damage:22,rate:.48,shots:1,magnet:100,novaRate:1,fire:0,inv:0,nova:1};
 if(kit==='phantom'){p.speed=285;p.rate=.39;p.hp=p.maxHp=75;p.damage=18;}else if(kit==='titan'){p.hp=p.maxHp=145;p.speed=195;p.damage=30;p.rate=.62;}
 return {seed:seed>>>0,p,kit,time:0,score:0,kills:0,wave:1,level:1,xp:0,need:5,spawn:.5,bossWave:0,enemies:[],shots:[],hostile:[],gems:[],events:[],mode:'playing',choices:[],nextId:1};
}
function random(s){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return s.seed/4294967296;}
function event(s,type,x,y,extra={}){if(s.events.length<160)s.events.push({type,x,y,...extra});}
export function spawnEnemy(s,kind){
 const side=Math.floor(random(s)*4),t=random(s),x=side===0?-22:side===1?W+22:t*W,y=side===2?-22:side===3?H+22:t*H;
 const wave=s.wave,base={scout:[20,82,11,10,1],brute:[75,46,19,22,3],sniper:[40,55,13,15,2],swarm:[12,145,8,7,1],boss:[340,34,34,35,12]}[kind]||[20,82,11,10,1];
 const hp=Math.round(base[0]*(1+(wave-1)*.14));
 const e={id:s.nextId++,kind,x:kind==='boss'?W/2:x,y:kind==='boss'?-38:y,hp,maxHp:hp,speed:base[1]+Math.min(45,wave*2),r:base[2],touch:base[3],xp:base[4],fire:1+random(s),phase:random(s)*Math.PI*2};
 s.enemies.push(e);return e;
}
function kill(s,e){if(e.dead)return;e.dead=true;s.kills++;s.score+=e.kind==='boss'?1000:Math.round(e.maxHp*2);if(s.gems.length<220)s.gems.push({x:e.x,y:e.y,value:e.xp});else s.xp+=e.xp;event(s,'burst',e.x,e.y,{kind:e.kind});if(e.kind==='boss')event(s,'bossDown',e.x,e.y);}
function hurt(s,amount){const p=s.p;if(p.inv>0)return;p.hp=Math.max(0,p.hp-amount);p.inv=.75;event(s,'hurt',p.x,p.y);if(!p.hp){s.mode='over';event(s,'over',p.x,p.y);}}
function nearest(s){let best=null,d=Infinity;for(const e of s.enemies){if(e.dead)continue;const n=dist(s.p,e);if(n<d){best=e;d=n;}}return best;}
function fire(s){const p=s.p,e=nearest(s);if(!e||s.shots.length>280)return;const a=Math.atan2(e.y-p.y,e.x-p.x);for(let i=0;i<p.shots;i++){const angle=a+(i-(p.shots-1)/2)*.15;s.shots.push({x:p.x,y:p.y,vx:Math.cos(angle)*570,vy:Math.sin(angle)*570,damage:p.damage,life:1.5});}event(s,'fire',p.x,p.y);}
export function nova(s){if(s.mode!=='playing'||s.p.nova<1)return false;s.p.nova=0;s.p.inv=Math.max(s.p.inv,.35);for(const e of s.enemies){if(e.dead)continue;e.hp-=105+s.level*5;if(e.hp<=0)kill(s,e);}s.hostile=[];event(s,'nova',s.p.x,s.p.y);return true;}
function levelUp(s){if(s.xp<s.need||s.mode!=='playing')return;s.xp-=s.need;s.level++;s.need=Math.ceil(s.need*1.2+2);const available=upgrades.filter(u=>u.id!=='split'||s.p.shots<5);const pool=[...available],choices=[];while(choices.length<3&&pool.length)choices.push(pool.splice(Math.floor(random(s)*pool.length),1)[0]);s.choices=choices;s.mode='upgrade';event(s,'level',s.p.x,s.p.y);}
export function choose(s,id){if(s.mode!=='upgrade'||!s.choices.some(u=>u.id===id))return false;const p=s.p;switch(id){case'rapid':p.rate=Math.max(.09,p.rate*.82);break;case'power':p.damage+=8;break;case'split':p.shots=Math.min(5,p.shots+1);break;case'shield':p.maxHp+=20;p.hp=Math.min(p.maxHp,p.hp+25);break;case'speed':p.speed=Math.min(460,p.speed*1.15);break;case'magnet':p.magnet=Math.min(550,p.magnet+55);break;case'repair':p.hp=Math.min(p.maxHp,p.hp+45);break;case'pulse':p.novaRate=Math.min(4,p.novaRate*1.22);break;}s.choices=[];s.mode='playing';levelUp(s);return true;}
export function step(s,dt=STEP,input={}){
 if(s.mode!=='playing'||!Number.isFinite(dt)||dt<=0||dt>.05)return;
 const p=s.p;s.time+=dt;s.wave=1+Math.floor(s.time/24);p.inv=Math.max(0,p.inv-dt);p.nova=Math.min(1,p.nova+dt*p.novaRate/28);
 let dx=Number.isFinite(input.x)?input.x:0,dy=Number.isFinite(input.y)?input.y:0;const len=Math.hypot(dx,dy);if(len>1){dx/=len;dy/=len;}
 p.x=clamp(p.x+dx*p.speed*dt,14,W-14);p.y=clamp(p.y+dy*p.speed*dt,14,H-14);
 if(input.nova)nova(s);
 s.spawn-=dt;if(s.spawn<=0){s.spawn=Math.max(.22,1.1-s.wave*.065);if(s.enemies.length<100){const r=random(s);spawnEnemy(s,s.wave>=4&&r<.18?'sniper':s.wave>=3&&r<.38?'brute':s.wave>=2&&r<.62?'swarm':'scout');}}
 if(s.wave%5===0&&s.bossWave!==s.wave){s.bossWave=s.wave;spawnEnemy(s,'boss');event(s,'boss',W/2,30);}
 p.fire-=dt;if(p.fire<=0){p.fire=p.rate;fire(s);}
 for(const e of s.enemies){if(e.dead)continue;const a=Math.atan2(p.y-e.y,p.x-e.x),d=dist(e,p);const retreat=e.kind==='sniper'&&d<150?-1:1;const velocity=e.kind==='sniper'&&d<235&&d>=150?0:e.speed*retreat;e.x+=Math.cos(a)*velocity*dt;e.y+=Math.sin(a)*velocity*dt;if(d<e.r+11)hurt(s,e.touch);
 if(e.kind==='sniper'||e.kind==='boss'){e.fire-=dt;if(e.fire<=0&&s.hostile.length<180){e.fire=e.kind==='boss'?1.35:2.3;const count=e.kind==='boss'?9:1;for(let j=0;j<count;j++){const theta=count===1?a:a+j*Math.PI*2/count;s.hostile.push({x:e.x,y:e.y,vx:Math.cos(theta)*155,vy:Math.sin(theta)*155,life:5});}}}}
 for(const b of s.shots){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;for(const e of s.enemies){if(e.dead||b.life<=0)continue;if(dist(b,e)<e.r+4){e.hp-=b.damage;b.life=0;event(s,'hit',b.x,b.y);if(e.hp<=0)kill(s,e);break;}}}
 for(const b of s.hostile){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(b.life>0&&dist(b,p)<15){b.life=0;hurt(s,14);}}
 for(const g of s.gems){const d=dist(g,p);if(d<15){s.xp+=g.value;g.dead=true;event(s,'gem',g.x,g.y);}else if(d<p.magnet){const a=Math.atan2(p.y-g.y,p.x-g.x),v=90+250*(1-d/p.magnet);g.x+=Math.cos(a)*v*dt;g.y+=Math.sin(a)*v*dt;}}
 s.enemies=s.enemies.filter(e=>!e.dead);s.shots=s.shots.filter(b=>b.life>0&&b.x>-40&&b.x<W+40&&b.y>-40&&b.y<H+40);s.hostile=s.hostile.filter(b=>b.life>0&&b.x>-60&&b.x<W+60&&b.y>-60&&b.y<H+60);s.gems=s.gems.filter(g=>!g.dead);
 if(s.mode==='playing')levelUp(s);
}
export function rank(score){return score>=15000?'S':score>=7000?'A':score>=2500?'B':score>=750?'C':'D';}
