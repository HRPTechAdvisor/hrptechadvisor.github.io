let magnitude=Math.hypot;
try {const m=new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,7,1,96,2,124,124,1,124,3,2,1,0,7,9,1,5,115,112,101,101,100,0,0,10,16,1,14,0,32,0,32,0,162,32,1,32,1,162,160,159,11]));magnitude=new WebAssembly.Instance(m).exports.speed;}catch{}
export function movementSpeed(x,z){return Number.isFinite(x)&&Number.isFinite(z)?magnitude(x,z):0;}
