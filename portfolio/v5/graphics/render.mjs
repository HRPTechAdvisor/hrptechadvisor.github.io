const canvas=document.querySelector("canvas"),status=document.querySelector("#status");
const gl=canvas.getContext("webgl");
if(!gl){status.textContent="WebGL is unavailable";throw Error("WebGL unavailable")}
function shader(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const program=gl.createProgram();
gl.attachShader(program,shader(gl.VERTEX_SHADER,`attribute vec3 pos;attribute vec3 normal;uniform mat3 rotation;uniform float aspect;varying float light;void main(){vec3 p=rotation*pos;vec3 n=rotation*normal;light=0.25+0.75*max(dot(n,normalize(vec3(0.4,0.8,1.0))),0.0);float z=4.0-p.z;gl_Position=vec4(p.x*1.7/aspect,p.y*1.7,1.02*z-0.202,z);}`));
gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`precision mediump float;varying float light;void main(){gl_FragColor=vec4(vec3(0.20,0.83,0.68)*light,1.0);}`));
gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
const vertices=[],indices=[];
const faces=[[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]]];
for(const [n,u,v] of faces){const k=vertices.length/6;for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]])vertices.push(...n.map((x,i)=>x+a*u[i]+b*v[i]),...n);indices.push(k,k+1,k+2,k,k+2,k+3)}
const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
for(const [name,offset] of [["pos",0],["normal",12]]){const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,gl.FLOAT,false,24,offset)}
const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
gl.enable(gl.DEPTH_TEST);const rotation=gl.getUniformLocation(program,"rotation"),aspect=gl.getUniformLocation(program,"aspect");
let angle=0,last=0,paused=false;document.querySelector("#toggle").onclick=e=>{paused=!paused;e.target.textContent=paused?"Resume":"Pause"};
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!paused)angle+=dt*Number(document.querySelector("#speed").value);const w=Math.max(1,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2))),h=Math.max(1,Math.round(w*9/16));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);gl.clearColor(.035,.065,.11,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const c=Math.cos(angle),s=Math.sin(angle),a=Math.cos(.45),b=Math.sin(.45);gl.uniformMatrix3fv(rotation,false,new Float32Array([c,b*s,-a*s,0,a,b,s,-b*c,a*c]));gl.uniform1f(aspect,w/h);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);requestAnimationFrame(frame)}
status.textContent="24 vertices · 12 triangles · WebGL GPU pipeline";requestAnimationFrame(frame);
