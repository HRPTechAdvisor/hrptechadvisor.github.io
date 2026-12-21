import * as THREE from 'three';
// Additive orbital layer: original terrain, saves, inventory and controls remain intact.
export function createOrbit(game){
 const group=new THREE.Group();group.visible=false;game.scene.add(group);
 const mat=c=>new THREE.MeshBasicMaterial({color:c});
 const mesh=(geo,c,parent=group)=>{const m=new THREE.Mesh(geo,mat(c));parent.add(m);return m};
 const stars=new Float32Array(1800);for(let i=0;i<600;i++){const a=i*2.399963,b=1-2*(i+.5)/600,r=Math.sqrt(1-b*b);stars.set([450*r*Math.cos(a),450*b,450*r*Math.sin(a)],i*3)}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(stars,3));const star=new THREE.Points(sg,new THREE.PointsMaterial({color:0xddeeff,size:1.2,sizeAttenuation:false}));group.add(star);
 const planet=mesh(new THREE.SphereGeometry(65,24,16),0x376cba);planet.position.set(160,520,-240);
 const station=mesh(new THREE.TorusGeometry(14,2,8,32),0x79b8ca);station.position.set(0,350,0);
 // Voxel frontier islands: layered rock, alien vegetation and settlement silhouettes.
 const islands=new THREE.Group();group.add(islands);
 const blocks=[], surfaces=new Map(), pads=[]; const key=(x,z)=>Math.round(x/4)+','+Math.round(z/4);
 function block(x,y,z,c,size=4){blocks.push({x,y,z,c,size})}
 for(let n=0;n<18;n++){
   const angle=n*2.399963,dist=n===0?35:95+n*22;
   const cx=Math.round(Math.cos(angle)*dist/4)*4,cz=Math.round(Math.sin(angle)*dist/4)*4,cy=344+(n%5)*24;
   const radius=5+n%4;
   for(let x=-radius;x<=radius;x++)for(let z=-radius;z<=radius;z++){
     const d=Math.hypot(x,z);if(d>radius+.4*Math.sin(x*3+z*2))continue;
     const h=Math.floor(1.5*Math.sin(x*.7+n)+1.2*Math.cos(z*.8-n));
     const top=cy+h*4; surfaces.set(key(cx+x*4,cz+z*4),top+2);
     block(cx+x*4,top,cz+z*4,[0x477f91,0x7958a4,0x459a85][n%3]);
     for(let k=1;k<=Math.max(1,Math.floor((radius-d)*.8));k++)block(cx+x*4,top-k*4,cz+z*4,k===1?0x554961:0x343c58);
     if((x*17+z*31+n*13)%19===0&&d<radius-1){
       for(let k=1;k<=3;k++)block(cx+x*4,top+k*4,cz+z*4,0x766084,2);
       for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)block(cx+x*4+a*3,top+13,cz+z*4+b*3, n%2?0xb987e9:0x62d9c9,3);
     }
   }
   const px=cx+radius*4-8,pz=cz;const py=cy+12;
 for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++){block(px+x*4,py,pz+z*4,Math.abs(x)===1||Math.abs(z)===1?0x4fe0ef:0x43556d);surfaces.set(key(px+x*4,pz+z*4),py+2)}
 pads.push(new THREE.Vector3(px,py+2,pz));
 // Small modular outposts on selected islands.
   if(n%3===0){for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++){block(cx+x*4,cy+16,cz+z*4,0x8095a8);if(Math.abs(x)===2||Math.abs(z)===2)block(cx+x*4,cy+20,cz+z*4,0x526c88)}for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++)block(cx+x*4,cy+24,cz+z*4,0x9cb7cb)}
 }
 // Three extensive explorable planetary surface zones, with distinct terrain and settlements.
 const worlds=[{name:'Verdant Prime',x:0,z:-850,y:400,colors:[0x416c65,0x658e75,0x354c59]},{name:'Ember Reach',x:850,z:0,y:440,colors:[0xa45d49,0xd49b65,0x573d48]},{name:'Cryon',x:-850,z:0,y:480,colors:[0x83b6cf,0xc5e4e8,0x4a6588]}];
 for(const w of worlds){
 for(let x=-25;x<=25;x++)for(let z=-25;z<=25;z++){if(Math.hypot(x,z)>25)continue;const h=Math.round(2*Math.sin(x*.22)+2*Math.cos(z*.24)+Math.sin((x+z)*.55));const bx=w.x+x*4,bz=w.z+z*4,by=w.y+h*4;block(bx,by,bz,w.colors[(Math.abs(x*7+z*11))%3]);block(bx,by-4,bz,w.colors[2]);surfaces.set(key(bx,bz),by+2);if((x*31+z*17)%37===0){block(bx,by+4,bz,w.colors[2],2);block(bx,by+8,bz,w.colors[1],3);}}
 const py=w.y+20;for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++){block(w.x+x*4,py,w.z+z*4,Math.abs(x)===2||Math.abs(z)===2?0x61e8ff:0x4d6179);surfaces.set(key(w.x+x*4,w.z+z*4),py+2);}
 // Connect the raised arrival platform to the natural surface by stepped ramps.
 for(let z=3;z<=8;z++){const k=key(w.x,w.z+z*4),ground=surfaces.get(k);const top=Math.max(ground??w.y,py+2-(z-2)*4);block(w.x,top-2,w.z+z*4,0x607d8f);surfaces.set(k,top);}
 pads.push(new THREE.Vector3(w.x,py+2,w.z));
 }
 const voxelMesh=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial({color:0xffffff}),blocks.length);
 const ambient=new THREE.AmbientLight(0xbacfff,1.5);group.add(ambient);const sun=new THREE.DirectionalLight(0xffe4c4,2);sun.position.set(100,200,70);group.add(sun);const dummy=new THREE.Object3D();for(let i=0;i<blocks.length;i++){const b=blocks[i];dummy.position.set(b.x,b.y,b.z);dummy.scale.setScalar(b.size);dummy.updateMatrix();voxelMesh.setMatrixAt(i,dummy.matrix);voxelMesh.setColorAt(i,new THREE.Color(b.c))}voxelMesh.instanceMatrix.needsUpdate=true;islands.add(voxelMesh);
 // Original procedural deep-space scenery, no external assets required.
 const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const ctx=cv.getContext('2d');ctx.fillStyle='#030612';ctx.fillRect(0,0,1024,512);
 for(let i=0;i<42;i++){const x=(i*137.51)%1024,y=256+Math.sin(i*.53)*130,r=55+i%7*12;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,i%2?'rgba(92,45,155,.22)':'rgba(22,110,150,.22)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
 for(let i=0;i<1400;i++){const x=(i*137.508)%1024,y=(i*83.173)%512;ctx.fillStyle=i%7===0?'#b9d9ff':'#8792ac';ctx.fillRect(x,y,i%19===0?2:1,1)}
 const nebula=new THREE.Mesh(new THREE.SphereGeometry(470,32,20),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),side:THREE.BackSide,depthWrite:false}));nebula.renderOrder=-8;group.add(nebula);
 // Procedural planet surface with layered continents and cloud bands.
 const pc=document.createElement('canvas');pc.width=1024;pc.height=512;const px=pc.getContext('2d');const im=px.createImageData(1024,512);
 for(let y=0;y<512;y++)for(let x=0;x<1024;x++){const u=x/1024*Math.PI*2,v=y/512*Math.PI;const n=Math.sin(u*3+Math.sin(v*5)*2)+.55*Math.cos(u*7-v*8)+.24*Math.sin(u*19+v*23);const ice=Math.abs(Math.cos(v))>.88;const cloud=Math.sin(u*11+v*17+Math.sin(u*5)*2)+Math.cos(v*29-u*4)>.95;const c=ice?[190,218,231]:cloud?[145,188,208]:n>.25?[58+n*22,104+n*25,89+n*12]:[15,48+n*8,105+n*15];const i=(y*1024+x)*4;im.data.set([c[0],c[1],c[2],255],i)}
 px.putImageData(im,0,0);const pt=new THREE.CanvasTexture(pc);pt.colorSpace=THREE.SRGBColorSpace;planet.material=new THREE.MeshPhongMaterial({map:pt,shininess:8});
 const atmosphere=new THREE.Mesh(new THREE.SphereGeometry(67,40,24),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.BackSide,uniforms:{},vertexShader:'varying vec3 n; varying vec3 v; void main(){vec4 p=modelViewMatrix*vec4(position,1.0);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n; varying vec3 v; void main(){float a=pow(1.0-abs(dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(0.22,0.65,1.0,a*0.65);}'}));atmosphere.position.copy(planet.position);group.add(atmosphere);
 const ring=mesh(new THREE.RingGeometry(85,120,64),0xbaa18d);ring.material.side=THREE.DoubleSide;ring.material.transparent=true;ring.material.opacity=.65;ring.position.copy(planet.position);ring.rotation.set(1.05,.3,.2);
 const moon=mesh(new THREE.SphereGeometry(24,24,16),0x998da9);moon.position.set(-170,460,-200);
 const glow=new THREE.MeshBasicMaterial({color:0x66eaff});
 for(let i=0;i<12;i++){const a=i*Math.PI/6;const tower=mesh(new THREE.BoxGeometry(3,10,3),0x34465e);tower.position.set(Math.cos(a)*18,350,Math.sin(a)*18);const cap=new THREE.Mesh(new THREE.BoxGeometry(3.4,1,3.4),glow);cap.position.copy(tower.position);cap.position.y+=5;group.add(cap)}
 for(let i=0;i<7;i++){const a=i*2.4;const crystal=mesh(new THREE.OctahedronGeometry(5+i%3,0),i%2?0x69e9dc:0xbb83fa);crystal.position.set(Math.cos(a)*65,365+i%3*12,Math.sin(a)*65);crystal.scale.y=2.5;}
 const targets=[];for(let i=0;i<24;i++){const pirate=i%3===0,m=mesh(new THREE.IcosahedronGeometry(pirate?3:5,0),pirate?0xf05268:0x9c8776);m.position.set(Math.cos(i*2.4)*(70+i*12),350+(i%5)*35,Math.sin(i*2.4)*(70+i*12));targets.push({m,pirate,hp:3})}
 const ship=new THREE.Group();group.add(ship);const body=mesh(new THREE.ConeGeometry(1.3,5,4),0xabc9dc,ship);const cockpit=mesh(new THREE.SphereGeometry(.8,12,8),0x43b9e8,ship);cockpit.scale.set(.8,.5,1.6);cockpit.position.set(0,.65,-.4);for(const x of [-1.1,1.1]){const engine=mesh(new THREE.CylinderGeometry(.35,.55,1.8,10),0x52687e,ship);engine.rotation.x=Math.PI/2;engine.position.set(x,0,1.7);const exhaust=mesh(new THREE.ConeGeometry(.28,1.6,8),0x66ddff,ship);exhaust.rotation.x=Math.PI/2;exhaust.position.set(x,0,3);}body.rotation.x=-Math.PI/2;for(const x of [-1.8,1.8]){const wing=mesh(new THREE.BoxGeometry(2,.3,2.4),0x497b99,ship);wing.position.set(x,0,1)}
 const hud=document.createElement('div');hud.style.cssText='position:fixed;left:10px;top:48px;z-index:19;background:#10243ddd;color:#d9faff;padding:8px;border-radius:8px;display:none;font:12px system-ui;max-width:220px';document.body.append(hud);
 const info=document.createElement('div');hud.append(info);let credits=500,ore=0,hull=100,level=1,active=false,cool=0,notice='';
 const pos=()=>new THREE.Vector3(game.player.x,game.player.y,game.player.z);
 function nearest(pirate){return targets.filter(t=>t.pirate===pirate&&t.m.position.distanceTo(pos())<75).sort((a,b)=>a.m.position.distanceTo(pos())-b.m.position.distanceTo(pos()))[0]}
 function action(a){if(!active||game.paused||game.ui.isOpen)return;if(a==='Fire'||a==='Mine'){if(cool>0)return;cool=.35;const t=nearest(a==='Fire');if(!t){notice='Approach a target within 75 blocks';return}if(--t.hp===0){t.hp=3;t.m.position.x+=60;if(t.pirate)credits+=150;else ore+=5;notice=t.pirate?'Bounty +150':'Ore +5'}else notice='Target hit: '+t.hp}else if(pos().distanceTo(station.position)>40)notice='Dock near Aster Gate (0,350,0)';else if(a==='Sell'){credits+=ore*25;ore=0;notice='Cargo sold'}else if(credits>=level*500&&level<5){credits-=level*500;level++;hull=fleet[selected].armor;notice='Scout upgraded'}}
 for(const a of ['Fire','Mine','Sell','Upgrade']){const b=document.createElement('button');b.textContent=a;b.style.cssText='margin:3px;padding:7px;background:#254e68;color:white;border:1px solid #8bbdc8;border-radius:5px';b.onclick=()=>action(a);hud.append(b)}
 let damage=0,landed=false;
 const fauna=[], specimens=[];let samples=0;
 for(let i=0;i<pads.length;i++){const pad=pads[i];const creature=new THREE.Group();group.add(creature);const torso=mesh(new THREE.BoxGeometry(1.4,.8,.8),i%2?0xb875e9:0x63d8a7,creature);torso.position.y=.8;const head=mesh(new THREE.BoxGeometry(.65,.65,.65),0x9bdedc,creature);head.position.set(0,1.1,-.65);for(const x of [-.5,.5])for(const z of [-.25,.25]){const leg=mesh(new THREE.BoxGeometry(.22,.65,.22),0x586a92,creature);leg.position.set(x,.35,z)}fauna.push({creature,pad,phase:i*2.4});
 const crystal=mesh(new THREE.OctahedronGeometry(.7),0x7affef);crystal.position.copy(pad).add(new THREE.Vector3(3,1,0));specimens.push(crystal);}
 let faunaTime=0;
 const baseGroup=new THREE.Group();group.add(baseGroup);const built=new Map();let structures=0;
 const buildButton=document.createElement('button');buildButton.textContent='Build habitat (100 cr)';buildButton.style.cssText='margin:3px;padding:8px;background:#315675;color:white;border:1px solid #9ff;border-radius:5px';hud.append(buildButton);
 buildButton.onclick=()=>{if(!landed||game.paused||game.ui.isOpen)return;const p=game.player,x=Math.round((p.x-Math.sin(p.yaw)*4)/4)*4,z=Math.round((p.z-Math.cos(p.yaw)*4)/4)*4,k=key(x,z),y=surfaces.get(k);if(y===undefined||Math.abs(y-p.y)>4||built.has(k)){notice='Find a clear nearby surface';return}if(credits<100){notice='Need 100 credits';return}credits-=100;structures++;const habitat=new THREE.Group();baseGroup.add(habitat);habitat.position.set(x,y,z);const floor=mesh(new THREE.BoxGeometry(3.6,.25,3.6),0x8baec1,habitat);floor.position.y=.125;for(const side of [-1,1]){const wall=mesh(new THREE.BoxGeometry(.2,2.5,3.6),0x547e9b,habitat);wall.position.set(side*1.7,1.4,0)}const roof=mesh(new THREE.BoxGeometry(3.6,.25,3.6),0xa4c4d8,habitat);roof.position.y=2.8;const light=mesh(new THREE.BoxGeometry(2,.12,.2),0x66ffff,habitat);light.position.set(0,2.6,-1.8);built.set(k,habitat);notice='Habitat constructed'};
 const beacon=document.createElement('button');beacon.textContent='Find landing zone';beacon.style.cssText=buildButton.style.cssText;hud.append(beacon);beacon.onclick=()=>{if(!active)return;const p=pads.reduce((a,b)=>a.distanceTo(pos())<b.distanceTo(pos())?a:b);notice='Nearest pad: X '+Math.round(p.x)+' Y '+Math.round(p.y)+' Z '+Math.round(p.z)+' • '+Math.round(p.distanceTo(pos()))+' blocks'};
 const markers=[];for(const p of pads){const marker=mesh(new THREE.CylinderGeometry(.12,.12,12,8),0x64efff);marker.position.copy(p).add(new THREE.Vector3(0,6,0));markers.push(marker)}
 
 const scan=document.createElement('button');scan.textContent='Collect crystal';scan.style.cssText='margin:3px;padding:8px;background:#315675;color:white;border:1px solid #9ff;border-radius:5px';hud.append(scan);scan.onclick=()=>{if(!landed||game.paused||game.ui.isOpen)return;const t=specimens.find(m=>m.visible&&m.position.distanceTo(pos())<5);if(t){t.visible=false;samples++;credits+=75;notice='Crystal collected • +75 credits'}else notice='Move within 5 blocks of a glowing crystal'};
 
 const suit=new THREE.Group();group.add(suit);
 for(const side of [-1,1]){const glove=mesh(new THREE.BoxGeometry(.34,.42,.75),0xd8e8f0,suit);glove.position.set(side*.62,-.52,-1.05);const cuff=mesh(new THREE.BoxGeometry(.38,.45,.18),0x38b9d7,suit);cuff.position.set(side*.62,-.52,-.72)}
 const landButton=document.createElement('button');landButton.textContent='Land / EVA';landButton.style.cssText='margin:3px;padding:8px;background:#16788a;color:white;border:1px solid #9ff;border-radius:5px';hud.append(landButton);
 landButton.onclick=()=>{if(!active||game.paused||game.ui.isOpen)return;const p=game.player;if(landed){landed=false;p.flying=true;p.y+=3;notice='Scout launched';return}const pad=pads.reduce((a,b)=>a.distanceTo(pos())<b.distanceTo(pos())?a:b);if(pad.distanceTo(pos())>100){notice='Approach a cyan landing pad within 100 blocks';return}p.x=pad.x;p.y=pad.y+.02;p.z=pad.z;p.vx=p.vy=p.vz=0;p.flying=false;landed=true;notice='EVA suit equipped — explore on foot'};
 // Lightweight exploration progression and navigational HUD.
 let discovered=new Set(),lastDiscovery=-1;
 const radar=document.createElement('canvas');radar.width=160;radar.height=110;radar.style.cssText='display:block;width:128px;height:88px;margin-top:5px;border:1px solid #467a9b;border-radius:8px';hud.append(radar);
 const rc=radar.getContext('2d');
 function drawRadar(){const p=game.player;rc.fillStyle='#071321';rc.fillRect(0,0,160,110);rc.strokeStyle='#25485c';for(const radius of [18,36,52]){rc.beginPath();rc.arc(80,55,radius,0,Math.PI*2);rc.stroke()}for(let i=0;i<pads.length;i++){const q=pads[i],dx=q.x-p.x,dz=q.z-p.z;const x=80+dx*.15,z=55+dz*.15;if(x<3||x>157||z<3||z>107)continue;rc.fillStyle=discovered.has(i)?'#6dffb3':'#67dfff';rc.fillRect(x-2,z-2,4,4);if(Math.hypot(dx,dz)<18&&Math.abs(q.y-p.y)<20&&landed&&!discovered.has(i)){discovered.add(i);credits+=100;lastDiscovery=i;notice='New sector '+(i+1)+' discovered • +100 credits'}}rc.fillStyle='#fff';rc.beginPath();rc.moveTo(80-Math.sin(p.yaw)*7,55-Math.cos(p.yaw)*7);rc.lineTo(76,59);rc.lineTo(84,59);rc.fill();rc.font='10px system-ui';rc.fillText('SECTORS '+discovered.size+'/'+pads.length,5,12)}
 const travel=document.createElement('select');travel.style.cssText='display:block;width:100%;margin-top:5px;background:#172d48;color:white;padding:7px';travel.append(new Option('Select destination',''));for(let i=0;i<worlds.length;i++)travel.append(new Option(worlds[i].name,String(i)));travel.append(new Option('Aster Gate','home'));hud.append(travel);
 const warp=document.createElement('button');warp.textContent='Jump to system';warp.style.cssText='margin:3px;padding:8px;background:#5a3c92;color:white;border:1px solid #c9aaff;border-radius:5px';hud.append(warp);
 warp.onclick=()=>{if(!active||game.paused||game.ui.isOpen||travel.value==='')return;const p=game.player;const w=travel.value==='home'?{x:0,y:350,z:0,name:'Aster Gate'}:worlds[Number(travel.value)];landed=false;p.flying=true;p.x=w.x;p.y=w.y+45;p.z=w.z;p.vx=p.vy=p.vz=0;notice='Arrived at '+w.name;};
 // Planetary expeditions: settlements, hostile drones, shield upgrades and contracts.
 const settlements=[], drones=[];let kills=0,contracts=0,shield=100,combatClock=0;
 for(const w of worlds){const town=new THREE.Group();group.add(town);for(let i=0;i<8;i++){const x=w.x+(i%4-1.5)*12,z=w.z+32+Math.floor(i/4)*16,y=surfaces.get(key(x,z))??w.y;const building=new THREE.Group();town.add(building);building.position.set(x,y,z);const tower=mesh(new THREE.BoxGeometry(7,6+i%3*3,7),w.colors[2],building);tower.position.y=3+i%3*1.5;for(let j=0;j<3;j++){const window=mesh(new THREE.BoxGeometry(5,.35,.12),0x76eaff,building);window.position.set(0,1.5+j*1.4,3.56)}const roof=mesh(new THREE.BoxGeometry(8,.4,8),w.colors[1],building);roof.position.y=6+i%3*3;}const q=new THREE.Vector3(w.x,w.y+22,w.z);settlements.push({w,q,claimed:false});for(let i=0;i<6;i++){const d=new THREE.Group();group.add(d);const core=mesh(new THREE.OctahedronGeometry(1.1),0xff765a,d);const wings=mesh(new THREE.BoxGeometry(3,.22,.65),0x57667c,d);d.position.set(w.x+Math.cos(i)*30,w.y+18,w.z+Math.sin(i)*30);drones.push({d,w,hp:3,phase:i,dead:false});}}
 const contract=document.createElement('button');contract.textContent='Claim expedition reward';contract.style.cssText=buildButton.style.cssText;hud.append(contract);contract.onclick=()=>{if(!landed||game.paused||game.ui.isOpen)return;const t=settlements.find(t=>!t.claimed&&t.q.distanceTo(pos())<35);if(!t){notice='Visit a new planetary landing zone';return}t.claimed=true;contracts++;credits+=350;notice=t.w.name+' expedition complete • +350 credits'};
 const repair=document.createElement('button');repair.textContent='Recharge shield (50 cr)';repair.style.cssText=buildButton.style.cssText;hud.append(repair);repair.onclick=()=>{if(!landed||credits<50||shield>=100)return;credits-=50;shield=100;notice='Shield restored'};
 function expeditionTick(dt,input){contract.style.display=repair.style.display=landed?'inline-block':'none';if(game.paused||game.ui.isOpen)return;combatClock=Math.max(0,combatClock-dt);const p=game.player;for(const t of drones){if(t.dead)continue;const dx=p.x-t.d.position.x,dz=p.z-t.d.position.z,dist=Math.hypot(dx,dz);if(landed&&dist<38&&Math.abs(p.y-t.d.position.y)<25){t.d.position.x+=dx/Math.max(dist,1)*dt*2;t.d.position.z+=dz/Math.max(dist,1)*dt*2;t.d.position.y+=(p.y+2-t.d.position.y)*Math.min(1,dt);if(dist<5)shield=Math.max(0,shield-dt*9);}else{t.d.position.x=t.w.x+Math.cos(faunaTime*.25+t.phase)*30;t.d.position.z=t.w.z+Math.sin(faunaTime*.25+t.phase)*30;}t.d.rotation.y+=dt;if(landed&&input.left&&combatClock===0&&dist<12&&Math.abs(p.y-t.d.position.y)<5){combatClock=.4;if(--t.hp<=0){t.dead=true;t.d.visible=false;kills++;credits+=120;notice='Sentinel defeated • +120 credits';}}}if(shield<=0){shield=100;landed=false;p.flying=true;p.x=0;p.y=350;p.z=20;notice='Emergency evacuation to Aster Gate';}}
 // Fleet progression and persistent expedition profile.
 const fleet=[{name:'Pathfinder',cost:0,boost:1,armor:100},{name:'Vanguard',cost:900,boost:1.35,armor:150},{name:'Tempest',cost:1800,boost:1.8,armor:220},{name:'Leviathan',cost:3500,boost:2.3,armor:320}];let owned=new Set([0]),selected=0;
 const fleetMenu=document.createElement('select');fleetMenu.style.cssText=travel.style.cssText;fleet.forEach((f,i)=>fleetMenu.append(new Option(f.name+' • '+f.cost+' cr',String(i))));hud.append(fleetMenu);
 const equip=document.createElement('button');equip.textContent='Buy / equip ship';equip.style.cssText=buildButton.style.cssText;hud.append(equip);equip.onclick=()=>{if(!active||game.paused||game.ui.isOpen)return;if(!landed&&pos().distanceTo(station.position)>50){notice='Land or dock to change ship';return}const i=Number(fleetMenu.value),f=fleet[i];if(!owned.has(i)){if(credits<f.cost){notice='Insufficient credits';return}credits-=f.cost;owned.add(i)}selected=i;hull=f.armor;ship.scale.setScalar(1+i*.15);notice=f.name+' equipped';saveProfile()};
 const profileKey='wilderness_galactic_profile_v16';
 function saveProfile(){try{localStorage.setItem(profileKey,JSON.stringify({credits,ore,level,hull,rock,samples,kills,contracts,shield,selected,owned:[...owned],discovered:[...discovered],collected:specimens.map(m=>!m.visible),claimed:settlements.map(t=>t.claimed),defeated:drones.map(t=>t.dead)}))}catch(e){}}
 let saveClock=0;
 function profileTick(dt){saveClock+=dt;if(saveClock>=5){saveClock=0;saveProfile()}}
 const ray=new THREE.Raycaster();let editCooldown=0,rock=0;const placed=new Map();
 try{const v=JSON.parse(localStorage.getItem(profileKey)||'null');if(v){const n=(x,d)=>Number.isFinite(x)&&x>=0?x:d;credits=n(v.credits,500);ore=n(v.ore,0);level=Math.min(5,Math.max(1,n(v.level,1)));rock=n(v.rock,0);samples=n(v.samples,0);kills=n(v.kills,0);contracts=n(v.contracts,0);shield=Math.min(100,n(v.shield,100));owned=new Set([0,...(Array.isArray(v.owned)?v.owned.filter(i=>Number.isInteger(i)&&fleet[i]):[])]);selected=owned.has(v.selected)?v.selected:0;hull=Math.min(fleet[selected].armor,n(v.hull,fleet[selected].armor));discovered=new Set(Array.isArray(v.discovered)?v.discovered.filter(i=>Number.isInteger(i)&&pads[i]):[]);specimens.forEach((m,i)=>{if(v.collected?.[i])m.visible=false});settlements.forEach((t,i)=>{t.claimed=!!v.claimed?.[i]});drones.forEach((t,i)=>{t.dead=!!v.defeated?.[i];t.d.visible=!t.dead});fleetMenu.value=String(selected);ship.scale.setScalar(1+selected*.15)}}catch(e){}
 window.addEventListener('pagehide',saveProfile);
 
 function walk(dt,input){
 const p=game.player;const sy=Math.sin(p.yaw),cy=Math.cos(p.yaw),speed=input.sneak?1.6:input.sprint?5.7:4.3;
 let f=input.fwd||0,t=input.strafe||0;const len=Math.max(1,Math.hypot(f,t));f/=len;t/=len;
 const k=Math.min(1,dt*14);p.vx+=((-sy*f+cy*t)*speed-p.vx)*k;p.vz+=((-cy*f-sy*t)*speed-p.vz)*k;
 const floorAt=(x,z)=>surfaces.get(key(x,z));
 const floor=floorAt(p.x,p.z);const grounded=floor!==undefined&&p.y<=floor+.08&&p.vy<=0;
 if(grounded){p.y=floor+.02;p.vy=input.jump?9:0;}else p.vy=Math.max(-30,p.vy-32*dt);
 const ny=p.y+p.vy*dt;
 for(const axis of ['x','z']){const x=p.x+(axis==='x'?p.vx*dt:0),z=p.z+(axis==='z'?p.vz*dt:0),h=floorAt(x,z);if(h!==undefined&&h<=Math.max(p.y,ny)+.6){p[axis]=axis==='x'?x:z;}else p[axis==='x'?'vx':'vz']=0;}
 const next=floorAt(p.x,p.z);p.y=next!==undefined&&ny<=next+.02&&p.vy<=0?next+.02:ny;if(next!==undefined&&p.y<=next+.03&&p.vy<=0)p.vy=0;
 p.onGround=next!==undefined&&p.y<=next+.08;p.sneaking=!!input.sneak;p.sprinting=!!input.sprint;p.flying=false;p.fallDist=0;
 // Aim-based voxel editing with the existing attack and placement controls.
 editCooldown=Math.max(0,editCooldown-dt);
 if(editCooldown<=0&&(input.left||input.rightPressed)){
 const origin=new THREE.Vector3(p.x,p.eyeY,p.z),direction=new THREE.Vector3(-Math.sin(p.yaw)*Math.cos(p.pitch),Math.sin(p.pitch),-Math.cos(p.yaw)*Math.cos(p.pitch));
 ray.set(origin,direction);const hit=ray.intersectObjects([voxelMesh,...placed.values()],false)[0];
 if(hit&&hit.distance<=7){
 if(input.left&&hit.object===voxelMesh&&hit.instanceId!==undefined){const i=hit.instanceId,b=blocks[i],k=key(b.x,b.z);if(b.size===4&&Math.abs(b.y+2-(surfaces.get(k)??-999))<.01&&Math.hypot(p.x-b.x,p.z-b.z)>2.4){dummy.position.set(b.x,-10000,b.z);dummy.scale.setScalar(.001);dummy.updateMatrix();voxelMesh.setMatrixAt(i,dummy.matrix);voxelMesh.instanceMatrix.needsUpdate=true;surfaces.delete(k);for(const other of blocks){if(other!==b&&!other.removed&&other.size===4&&other.x===b.x&&other.z===b.z&&other.y<b.y)surfaces.set(k,Math.max(surfaces.get(k)??-999,other.y+2));}b.removed=true;rock++;notice='Alien rock mined • '+rock;editCooldown=.35;}}
 else if(input.left&&hit.object!==voxelMesh){const k=hit.object.userData.cell;surfaces.set(k,hit.object.userData.previous);group.remove(hit.object);placed.delete(k);rock++;editCooldown=.35;}
 else if(input.rightPressed&&rock>0&&hit.face){const q=hit.point.clone().addScaledVector(hit.face.normal,.1),x=Math.round(q.x/4)*4,z=Math.round(q.z/4)*4,k=key(x,z),floor=surfaces.get(k);if(floor!==undefined&&!placed.has(k)&&Math.hypot(p.x-x,p.z-z)>3){const b=mesh(new THREE.BoxGeometry(4,4,4),0x627e98);b.position.set(x,floor+2,z);b.userData.cell=k;b.userData.previous=floor;placed.set(k,b);surfaces.set(k,floor+4);rock--;notice='Alien rock placed';editCooldown=.3;}}
 }else if(input.rightPressed)scan.onclick();
 }
 
 }
  return {get active(){return active},get landed(){return landed},walk,launch(){landed=false},update(dt,input){const p=game.player;const on=game.state==='play'&&!p.dead&&p.y>=320;if(on&&!active){notice='Orbit reached — scout equipped';p.flying=true}active=on;if(!on)landed=false;group.visible=on;hud.style.display=on&&!game.paused&&!game.ui.isOpen?'block':'none';if(!on)return;travel.style.display=landed?'none':'block';warp.style.display=landed?'none':'inline-block';drawRadar();expeditionTick(dt,input);profileTick(dt);landButton.textContent=landed?'Launch scout':'Land / EVA';scan.style.display=landed?'inline-block':'none';buildButton.style.display=landed?'inline-block':'none';beacon.style.display=landed?'none':'inline-block';if(!game.paused&&!game.ui.isOpen){faunaTime+=dt;for(const f of fauna){const a=faunaTime*.45+f.phase;f.creature.position.copy(f.pad).add(new THREE.Vector3(Math.cos(a)*3,0,Math.sin(a)*3));f.creature.rotation.y=-a;f.creature.position.y+=Math.abs(Math.sin(faunaTime*4+f.phase))*.12;}for(const m of specimens)m.rotation.y+=dt;}if(landed){info.textContent='EVA • Shield '+Math.ceil(shield)+'% | Contracts '+contracts+'/3 | Kills '+kills+' | Rock '+rock+' | Samples '+samples+' | Credits '+credits+' | Habitats '+structures+' | '+notice;return}p.flying=true;cool=Math.max(0,cool-dt);if(!game.paused&&!game.ui.isOpen){const boost=(1+level*.8)*fleet[selected].boost;p.x+=p.vx*dt*boost;p.z+=p.vz*dt*boost;p.y=Math.max(300,p.y+p.vy*dt*boost);damage+=dt;if(damage>1){damage=0;const t=nearest(true);if(t&&t.m.position.distanceTo(pos())<30){hull-=8;if(hull<=0){hull=fleet[selected].armor;p.x=0;p.y=350;p.z=20;notice='Scout recovered at Aster Gate'}}}if(input.left)action('Fire');if(input.rightPressed)action('Mine')}info.textContent='ORBIT • '+fleet[selected].name+' Mk '+level+' | Alt '+Math.floor(p.y)+' | Credits '+credits+' | Ore '+ore+' | Hull '+Math.ceil(hull/fleet[selected].armor*100)+'% | '+notice},render(camera,sky,mats){const f=THREE.MathUtils.smoothstep(game.player.y,124,220);sky.uniforms.uZenith.value.lerp(new THREE.Vector3(.002,.004,.012),f);sky.uniforms.uHorizon.value.lerp(new THREE.Vector3(.003,.006,.018),f);sky.uniforms.uNight.value=Math.max(sky.uniforms.uNight.value,f);sky.clouds.visible=f<1;sky.cloudU.uAlpha.value*=1-f;sky.uniforms.uCloudy.value*=1-f;sky.uniforms.uSunset.value*=1-f;sky.fog=sky.fog.map(v=>v*(1-f)+.008*f);if(!active)return;planet.rotation.y+=.0005;star.position.copy(camera.position);nebula.position.copy(camera.position);ship.visible=!landed;suit.visible=landed;suit.position.copy(camera.position);suit.quaternion.copy(camera.quaternion);ship.position.copy(camera.position).add(new THREE.Vector3(0,-2,-6).applyQuaternion(camera.quaternion));ship.quaternion.copy(camera.quaternion);mats.shared.uFogColor.value.set(.003,.006,.018)}};
}
