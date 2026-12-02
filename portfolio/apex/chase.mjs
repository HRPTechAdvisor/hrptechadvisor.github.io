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
 const sky=ctx.createLinearGradient(0,0,0,h*.54);sky.addColorStop(0,'#040917');sky.addColorStop(.65,'#17213d');sky.addColorStop(1,'#5d284d');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
 const ground=ctx.createLinearGradient(0,h*.37,0,h);ground.addColorStop(0,'#202b40');ground.addColorStop(1,'#050a12');ctx.fillStyle=ground;ctx.fillRect(0,h*.37,w,h);
 const halo=ctx.createRadialGradient(w*.55,h*.37,0,w*.55,h*.37,h*.45);halo.addColorStop(0,'#ee69a02b');halo.addColorStop(1,'#ee69a000');ctx.fillStyle=halo;ctx.fillRect(0,0,w,h*.6);
 for(let layer=0;layer<3;layer++){const count=25+layer*8;for(let i=0;i<count;i++){const bw=w/count*(1.05+layer*.12),bx=((i*w/count-p.angle*(21+layer*30))%(w+bw)+w+bw)%(w+bw)-bw,bh=(.07+(.5+.5*Math.sin(i*27.3+layer*19))*(.13+layer*.11))*h,base=h*.37;const wall=ctx.createLinearGradient(bx,0,bx+bw,0);wall.addColorStop(0,['#101529','#101829','#0b1425'][layer]);wall.addColorStop(1,['#28334b','#25344c','#283652'][layer]);ctx.fillStyle=wall;ctx.fillRect(bx,base-bh,bw-2,bh);for(let y=base-bh+7;y<base-4;y+=10+layer*2)for(let x=bx+4;x<bx+bw-4;x+=7){if(Math.sin(x*2.3+y*7.1+i)>-.22){ctx.fillStyle=(i+layer)%4===0?'#f5bb7970':'#6bbde95e';ctx.fillRect(x,y,2+layer*.6,3)}}if(i%5===0){ctx.fillStyle=i%2?'#fc599c':'#57c5ff';ctx.fillRect(bx+bw*.65,base-bh+5,2,bh*.72);}}}
 const queue=[];const add=(verts,color)=>{const poly=clipNear(verts.map(v=>cameraPoint(cam,v.x,v.y,v.height||0)));if(poly.length<3||poly.every(v=>v.z>1600))return;queue.push({z:poly.reduce((s,v)=>s+v.z,0)/poly.length,poly,color});};
 const offset=(v,l,height=0)=>({x:v.x-Math.sin(v.angle)*l,y:v.y+Math.cos(v.angle)*l,height});
 const band=(a,b,l,r,color,height=0)=>add([offset(a,l,height),offset(a,r,height),offset(b,r,height),offset(b,l,height)],color);
 for(let i=0;i<race.track.length;i++){const a=race.track[i],b=race.track[(i+1)%race.track.length];
   band(a,b,-ROAD/2-12,ROAD/2+12,i%2?'#252a53':'#292c56');
   band(a,b,-ROAD/2,ROAD/2,i%2?'#222b38':'#252e3c',.2);
   for(const side of [-1,1]){band(a,b,side*(ROAD/2-4),side*(ROAD/2+4),i%4<2?'#ed36a0':'#e5ecfa',.5);}
   if(i%5<2)band(a,b,-.75,.75,'#8f9eb0',.7);
   for(const side of [-1,1]){const l=side*(ROAD/2-7);band(a,b,l-1.8,l+1.8,side===1?'#2c729d':'#803452',.85);if(i%4<2){const r=side*(ROAD/2-15);band(a,b,r-2.3,r+2.3,side===1?'#26445b':'#553044',.7);}}
   if(i===0)for(let k=0;k<10;k++)band(a,b,-ROAD/2+k*ROAD/10,-ROAD/2+(k+1)*ROAD/10,k%2?'#f5f7fa':'#090b12',1);
   if(i%9===0)for(const side of [-1,1]){const q=offset(a,side*(ROAD/2+16)),s=offset(a,side*(ROAD/2+18));add([{...q,height:0},{...s,height:0},{...s,height:38},{...q,height:38}],'#39475d');add([{...q,height:36},{...s,height:36},{...s,height:40},{...q,height:40}],side===1?'#73d4ff':'#ff75b4');}
   if(i%3===0)for(const side of [-1,1]){const l=side*(ROAD/2+5);band(a,b,l-2,l+2,side===1?'#48bfff':'#f957a0',5);}
   if(i%25===0){for(const side of [-1,1]){const l=side*(ROAD/2+80),q=offset(a,l),u=offset(a,l+side*42),v=offset(b,l+side*42),z=offset(b,l),height=65+(i%7)*21;add([{...q,height:0},{...u,height:0},{...u,height},{...q,height}],'#172438');add([{...q,height},{...u,height},{...v,height},{...z,height}],'#28354d');for(let k=10;k<height-8;k+=13)add([{...q,height:k},{...u,height:k},{...u,height:k+2},{...q,height:k+2}],side===1?'#336581':'#5e365c');}}
 }
 function vehicle(v,color){const point=(forward,side,height)=>({x:v.x+Math.cos(v.angle)*forward-Math.sin(v.angle)*side,y:v.y+Math.sin(v.angle)*forward+Math.cos(v.angle)*side,height});const face=(coords,c)=>add(coords.map(k=>point(...k)),c);
 const front=23,rear=-23,l=-12,r=12;
 face([[-25,-15,.3],[-25,15,.3],[24,15,.3],[24,-15,.3]],'#0a0d17');
 for(const side of [-1,1])for(const x of [-14,14]){face([[x-5,side*13,1],[x+5,side*13,1],[x+5,side*13,9],[x-5,side*13,9]],'#050910');face([[x-3,side*13.1,3],[x+3,side*13.1,3],[x+3,side*13.1,7],[x-3,side*13.1,7]],'#778494');}
 face([[rear,-13,5],[rear,13,5],[rear,13,8],[rear,-13,8]],'#101520');
 face([[rear,l,2],[rear,r,2],[rear,r,11],[rear,l,11]],color);
 face([[front,l,2],[front,r,2],[front,r,9],[front,l,9]],color);
 face([[rear,l,2],[front,l,2],[front,l,9],[rear,l,11]],'#24283f');
 face([[rear,r,2],[front,r,2],[front,r,9],[rear,r,11]],'#24283f');
 face([[rear,l,11],[rear,r,11],[front,r,9],[front,l,9]],color);
 face([[-13,-9,11],[-13,9,11],[-5,7,19],[-5,-7,19]],'#101d33');face([[-5,-7,19],[-5,7,19],[8,7,19],[8,-7,19]],color);face([[8,-7,19],[8,7,19],[15,10,10],[15,-10,10]],'#192d45');face([[-13,-9,11],[-5,-7,19],[8,-7,19],[15,-10,10]],'#244059');face([[-13,9,11],[-5,7,19],[8,7,19],[15,10,10]],'#244059');face([[-24,-13,14],[-24,13,14],[-19,13,14],[-19,-13,14]],'#303b52');for(const side of [-1,1]){face([[-24,side*8,6],[-24,side*12,6],[-24,side*12,10],[-24,side*8,10]],'#ff427d');face([[-23,side*2,4],[-23,side*5,4],[-23,side*5,6],[-23,side*2,6]],'#788a9c');}face([[-23,-8,7],[-23,8,7],[-23,8,8],[-23,-8,8]],'#ff6090');
 face([[-20,-10,7],[-20,-5,7],[-20,-5,9],[-20,-10,9]],'#ff386d');
 face([[-20,5,7],[-20,10,7],[-20,10,9],[-20,5,9]],'#ff386d');
 }
 for(const o of race.opponents)vehicle(rivalPose(race.track,o),o.color);vehicle(p,p.color||'#39efb5');
 queue.sort((a,b)=>b.z-a.z);
 for(const item of queue){const pts=item.poly.map(v=>project(v,w,h));ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(const q of pts.slice(1))ctx.lineTo(q.x,q.y);ctx.closePath();ctx.fillStyle=item.color;ctx.fill();}
 const vignette=ctx.createRadialGradient(w/2,h*.45,h*.17,w/2,h*.5,Math.max(w,h)*.68);vignette.addColorStop(0,'#00000000');vignette.addColorStop(1,'#02050db0');ctx.fillStyle=vignette;ctx.fillRect(0,0,w,h);
}
