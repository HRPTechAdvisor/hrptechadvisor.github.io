// CC0 recorded foley with synthesized fallback; no background audio.
export const DEFAULT_VOLUME=.5;
export function normalizeVolume(v){return typeof v==='number'&&Number.isFinite(v)?Math.max(0,Math.min(1,v)):DEFAULT_VOLUME;}
export function createSound({contextFactory=()=>{const C=globalThis.AudioContext||globalThis.webkitAudioContext;return C?new C():null;},isHidden=()=>globalThis.document?.hidden===true}={}){
 let ctx=null,master=null,noise=null,enabled=false,volume=DEFAULT_VOLUME;const samples=new Map(),sampleNames={card:'card-slide',dice:'dice-throw',select:'chip-lay',settle:'chips-collide'};let loading=false;function loadSamples(){if(loading||!ctx||typeof fetch!=='function')return;loading=true;for(const [key,file] of Object.entries(sampleNames)){void fetch(new URL('./vendor/'+file+'.ogg',import.meta.url)).then(r=>{if(!r.ok)throw Error('sample');return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).then(b=>samples.set(key,b)).catch(()=>{});}}function sample(name,t){const b=samples.get(name);if(!b)return false;try{const n=ctx.createBufferSource(),g=ctx.createGain();n.buffer=b;g.gain.value=.65;n.connect(g);g.connect(master);n.start(t);return true;}catch{return false;}}
 function config(on,v){enabled=on===true;volume=normalizeVolume(v);if(master&&ctx){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(enabled?volume*.24:0,ctx.currentTime,.015);}}
 async function unlock(){if(!enabled||isHidden())return false;try{if(!ctx){ctx=contextFactory();if(!ctx)return false;master=ctx.createGain();master.gain.value=volume*.24;const compressor=ctx.createDynamicsCompressor();compressor.threshold.value=-12;compressor.ratio.value=6;master.connect(compressor);compressor.connect(ctx.destination);noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.4),ctx.sampleRate);const data=noise.getChannelData(0);let seed=73451;for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=seed/2147483648-1;}}if(ctx.state==='suspended')await ctx.resume();if(ctx.state==='running')loadSamples();return ctx.state==='running';}catch{return false;}}
 function tone(t,f,d,a,type='sine',end=f){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,end),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0001,a),t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.01);}
 function texture(t,d,a,freq=1800,type='bandpass'){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;f.type=type;f.frequency.value=freq;f.Q.value=.75;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(a,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+d+.01);}
 function tick(t,a=.2){texture(t,.045,a,3200);tone(t,830,.04,a*.3,'triangle',310);}
 function play(name){if(!enabled||volume===0||!ctx||ctx.state!=='running'||isHidden())return false;try{const t=ctx.currentTime+.008;if(sample(name,t))return true;switch(name){
 case 'select':tick(t,.14);break;
 case 'reels':for(let i=0;i<5;i++){tick(t+i*.055,.13);tone(t+i*.055,170+i*10,.06,.10,'triangle',100);}break;
 case 'wheel':for(let i=0;i<6;i++)tick(t+i*.025+i*i*.006,.16);break;
 case 'dice':for(let i=0;i<4;i++){texture(t+i*.055,.09,.20,1150+i*260);tone(t+i*.055,210-i*20,.05,.09,'triangle',90);}break;
 case 'card':texture(t,.13,.20,2400,'highpass');texture(t+.085,.065,.11,650);break;
 case 'settle':tone(t,390,.11,.10,'sine',310);break;
 default:return false;}return true;}catch{return false;}}
 function suspend(){try{if(ctx?.state==='running')void ctx.suspend().catch(()=>{});}catch{}}
 return {config,unlock,play,suspend};
}
