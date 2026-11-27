// Independent procedural arcade simulation. No borrowed engine or assets.
export const TAU=2*Math.PI, STEPS=360, ROAD=112;
export const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export function makeTrack(id=0){
 const p=Array.from({length:STEPS},(_,i)=>{const t=i*TAU/STEPS;const r=1+(.12+.035*id)*Math.cos((3+id)*t+.6)+.055*Math.sin(5*t);return {x:Math.cos(t)*(540+40*id)*r,y:Math.sin(t)*(335+30*id)*r};});
 return p.map((v,i)=>{const q=p[(i+1)%STEPS];const angle=Math.atan2(q.y-v.y,q.x-v.x);return {...v,angle};});
}
export function nearest(track,x,y){let best=Infinity,index=0;for(let i=0;i<track.length;i++){const p=track[i],d=(x-p.x)**2+(y-p.y)**2;if(d<best){best=d;index=i;}}return {index,distance:Math.sqrt(best)};}
export function wrap(v,n=STEPS){return ((v%n)+n)%n;}
export function advanceProgress(previous,current){let d=current-previous;if(d>STEPS/2)d-=STEPS;if(d< -STEPS/2)d+=STEPS;return Math.abs(d)>20?0:d;}
export const CARS=[{name:'Vector GT',max:310,accel:160,steer:2.65,color:'#39efb5'},{name:'Diamond R',max:335,accel:145,steer:2.4,color:'#ed36a0'},{name:'Pulse RS',max:295,accel:180,steer:2.95,color:'#42baff'}];
export function createRace(id=0,car=0,difficulty=1){
 const track=makeTrack(id),p=track[0];
 return {track,difficulty:clamp(difficulty,0,2),lapTimes:[],lapStart:0,player:{x:p.x,y:p.y,angle:p.angle,speed:0,boost:100,progress:0,last:0,car:CARS[car]||CARS[0],color:(CARS[car]||CARS[0]).color},opponents:Array.from({length:5},(_,i)=>({progress:3+i*2,speed:0,pace:200+i*12,lane:i%2?24:-24,color:['#42baff','#ed36a0','#8863ff','#ffd36b','#e8f2ff'][i]})),elapsed:0,finished:false,place:6};
}
export function step(r,input,dt){
 if(r.finished)return r;
 dt=clamp(dt,0,.05);r.elapsed+=dt;
 const p=r.player,near=nearest(r.track,p.x,p.y),onRoad=near.distance<ROAD/2;
 const accelerating=!!input.gas, boosting=!!input.boost&&accelerating&&p.boost>0;
 const accel=(accelerating?p.car.accel:0)-(input.brake?270:0)-(accelerating?16:46);
 p.speed=clamp(p.speed+(accel+(boosting?175:0))*dt,0,boosting&&onRoad?p.car.max+105:onRoad?p.car.max:145);
 if(!onRoad)p.speed=Math.max(0,p.speed-65*dt);
 p.boost=clamp(p.boost+(boosting?-31:9)*dt,0,100);
 const steer=(input.right?1:0)-(input.left?1:0);
 p.angle+=steer*p.car.steer*clamp(p.speed/95,0,1)*dt;
 p.x+=Math.cos(p.angle)*p.speed*dt;p.y+=Math.sin(p.angle)*p.speed*dt;
 const after=nearest(r.track,p.x,p.y);
 if(after.distance>190){const q=r.track[after.index];p.x=q.x;p.y=q.y;p.angle=q.angle;p.speed=35;}
 const idx=nearest(r.track,p.x,p.y).index;p.progress+=advanceProgress(p.last,idx);p.last=idx;while(r.lapTimes.length<3&&p.progress>=(r.lapTimes.length+1)*STEPS){r.lapTimes.push(r.elapsed-r.lapStart);r.lapStart=r.elapsed;}
 for(const o of r.opponents){const i=Math.floor(wrap(o.progress)),a=r.track[i],b=r.track[(i+1)%STEPS];const segment=Math.max(1,Math.hypot(b.x-a.x,b.y-a.y));const target=o.pace*[.78,1,1.17][r.difficulty];o.speed=Math.min(target,o.speed+100*dt);o.progress=Math.min(STEPS*3,o.progress+o.speed*dt/segment);}
 r.place=1+r.opponents.filter(o=>o.progress>p.progress).length;
 if(p.progress>=STEPS*3){r.finished=true;r.place=1+r.opponents.filter(o=>o.progress>=STEPS*3).length;}
 return r;
}
export function rivalPose(track,rival){const a=wrap(rival.progress),i=Math.floor(a),f=a-i,p=track[i],q=track[(i+1)%STEPS];return {x:p.x+(q.x-p.x)*f-Math.sin(p.angle)*rival.lane,y:p.y+(q.y-p.y)*f+Math.cos(p.angle)*rival.lane,angle:p.angle};}
