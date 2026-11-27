// Original perspective renderer for Neon Apex. All geometry is generated at runtime.
import {ROAD,rivalPose} from './engine.mjs';
export function cameraPoint(camera,x,y,height=0){
 const dx=x-camera.x,dy=y-camera.y;
 return {x:-Math.sin(camera.angle)*dx+Math.cos(camera.angle)*dy,z:Math.cos(camera.angle)*dx+Math.sin(camera.angle)*dy,y:camera.height-height};
}
export function clipNear(poly,near=8){
 const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],inside=a.z>=near,next=b.z>=near;if(inside)out.push(a);if(inside!==next){const t=(near-a.z)/(b.z-a.z);out.push({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:near});}}return out;
}
export function project(p,w,h){const f=Math.min(w*.83,h*1.3);return {x:w/2+p.x*f/p.z,y:h*.37+p.y*f/p.z};}
export function renderChase(ctx,w,h,race){
 const p=race.player,cam={x:p.x-Math.cos(p.angle)*110,y:p.y-Math.sin(p.angle)*110,angle:p.angle,height:57};
 const sky=ctx.createLinearGradient(0,0,0,h*.54);sky.addColorStop(0,'#100d2e');sky.addColorStop(.65,'#3b205e');sky.addColorStop(1,'#ed36a0');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
 ctx.fillStyle='#101827';ctx.fillRect(0,h*.37,w,h);
 for(let i=0;i<34;i++){const bw=w/22,bx=((i*bw-p.angle*47)%(w+bw)+w+bw)%(w+bw)-bw,bh=15+(Math.sin(i*27.3)*.5+.5)*h*.13;ctx.fillStyle=i%3?'#141a35':'#242549';ctx.fillRect(bx,h*.37-bh,bw-2,bh);ctx.fillStyle='#42baff66';for(let j=0;j<bh-6;j+=12)ctx.fillRect(bx+4,h*.37-bh+j+3,3,4);}
 const queue=[];const add=(verts,color)=>{const poly=clipNear(verts.map(v=>cameraPoint(cam,v.x,v.y,v.height||0)));if(poly.length<3||poly.every(v=>v.z>1600))return;queue.push({z:poly.reduce((s,v)=>s+v.z,0)/poly.length,poly,color});};
 const offset=(v,l,height=0)=>({x:v.x-Math.sin(v.angle)*l,y:v.y+Math.cos(v.angle)*l,height});
 const band=(a,b,l,r,color,height=0)=>add([offset(a,l,height),offset(a,r,height),offset(b,r,height),offset(b,l,height)],color);
 for(let i=0;i<race.track.length;i++){const a=race.track[i],b=race.track[(i+1)%race.track.length];
   band(a,b,-ROAD/2-12,ROAD/2+12,i%2?'#252a53':'#292c56');
   band(a,b,-ROAD/2,ROAD/2,i%2?'#303849':'#2c3443',.2);
   for(const side of [-1,1]){band(a,b,side*(ROAD/2-4),side*(ROAD/2+4),i%4<2?'#ed36a0':'#e5ecfa',.5);}
   if(i%5<2)band(a,b,-.8,.8,'#98a7c0',.7);
   if(i===0)for(let k=0;k<10;k++)band(a,b,-ROAD/2+k*ROAD/10,-ROAD/2+(k+1)*ROAD/10,k%2?'#f5f7fa':'#090b12',1);
   if(i%14===0)for(const side of [-1,1]){const q=offset(a,side*(ROAD/2+14)),s=offset(a,side*(ROAD/2+18));add([{...q,height:0},{...s,height:0},{...s,height:27},{...q,height:27}],side===1?'#42baff':'#ed36a0');}
 }
 function vehicle(v,color){const point=(forward,side,height)=>({x:v.x+Math.cos(v.angle)*forward-Math.sin(v.angle)*side,y:v.y+Math.sin(v.angle)*forward+Math.cos(v.angle)*side,height});const face=(coords,c)=>add(coords.map(k=>point(...k)),c);
 const front=20,rear=-20,l=-11,r=11;
 face([[rear,l,2],[rear,r,2],[rear,r,11],[rear,l,11]],color);
 face([[front,l,2],[front,r,2],[front,r,9],[front,l,9]],color);
 face([[rear,l,2],[front,l,2],[front,l,9],[rear,l,11]],'#24283f');
 face([[rear,r,2],[front,r,2],[front,r,9],[rear,r,11]],'#24283f');
 face([[rear,l,11],[rear,r,11],[front,r,9],[front,l,9]],color);
 face([[-10,-8,12],[-10,8,12],[7,8,19],[7,-8,19]],'#141d33');
 face([[-20,-10,7],[-20,-5,7],[-20,-5,9],[-20,-10,9]],'#ff386d');
 face([[-20,5,7],[-20,10,7],[-20,10,9],[-20,5,9]],'#ff386d');
 }
 for(const o of race.opponents)vehicle(rivalPose(race.track,o),o.color);vehicle(p,p.color||'#39efb5');
 queue.sort((a,b)=>b.z-a.z);
 for(const item of queue){const pts=item.poly.map(v=>project(v,w,h));ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(const q of pts.slice(1))ctx.lineTo(q.x,q.y);ctx.closePath();ctx.fillStyle=item.color;ctx.fill();}
}
