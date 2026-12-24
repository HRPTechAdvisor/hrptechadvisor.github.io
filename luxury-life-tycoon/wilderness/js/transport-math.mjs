export function steering(f,s){f=Number.isFinite(f)?f:0;s=Number.isFinite(s)?s:0;const n=Math.max(1,Math.hypot(f,s));return [f/n,s/n];}
export function smoothing(dt,rate=3){return 1-Math.exp(-Math.max(0,Math.min(.1,Number.isFinite(dt)?dt:0))*rate);}
export function targetDistance(x,y,z,dx,dy,dz,radius,range){const t=x*dx+y*dy+z*dz;return t>0&&t<=range&&Math.hypot(x-dx*t,y-dy*t,z-dz*t)<=radius?t:Infinity;}
