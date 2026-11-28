// ORIGIN — original grid simulation, independent of presentation.
export const COLS=20,ROWS=24,MAX_ENERGY=5;
export const DIR={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const same=(a,b)=>a.x===b.x&&a.y===b.y;
const inside=p=>p.x>=0&&p.x<COLS&&p.y>=0&&p.y<ROWS;
const occupied=(list,p)=>list.some(q=>same(q,p));
function random(s){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return s.seed/4294967296;}
function free(s,avoid=[]){const choices=[];for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const p={x,y};if(!occupied(s.body,p)&&!occupied(s.rocks,p)&&!occupied(s.gates,p)&&!occupied(avoid,p))choices.push(p);}return choices.length?choices[Math.floor(random(s)*choices.length)]:null;}
export function create(seed=Date.now(),mode='rift'){if(!['classic','rift','daily'].includes(mode))throw Error('Invalid mode');const s={mode,seed:seed>>>0,body:[{x:10,y:12},{x:9,y:12},{x:8,y:12}],direction:'right',queue:null,rocks:[],gates:[],food:null,score:0,eaten:0,energy:0,sector:1,slow:0,tick:0,status:'playing',reason:'',events:[]};if(mode!=='classic'){s.gates=[{x:2,y:4},{x:17,y:19}];for(let i=0;i<5;i++){const p=free(s,[{x:11,y:12},{x:12,y:12},{x:13,y:12}]);if(p)s.rocks.push(p);}}s.food=free(s);return s;}
export function turn(s,dir){if(s.status!=='playing'||!Object.hasOwn(DIR,dir)||s.queue!==null)return false;const a=DIR[s.direction],b=DIR[dir];if(a[0]===-b[0]&&a[1]===-b[1]||dir===s.direction)return false;s.queue=dir;return true;}
export function pulse(s){if(s.mode==='classic'||s.status!=='playing'||s.energy<MAX_ENERGY||s.slow)return false;s.energy=0;s.slow=12;s.events.push({kind:'pulse',at:{...s.body[0]}});return true;}
export function interval(s){return Math.max(78,184-(s.sector-1)*13)*(s.slow?1.65:1);}
export function step(s){if(s.status!=='playing')return false;s.tick++;if(s.queue){s.direction=s.queue;s.queue=null;}const [dx,dy]=DIR[s.direction],head=s.body[0],entry={x:head.x+dx,y:head.y+dy};let next=entry;const gate=s.gates.findIndex(p=>same(p,entry));if(gate>=0&&s.gates.length===2){next={...s.gates[1-gate]};s.events.push({kind:'warp',at:entry,to:next});}const grows=s.food&&same(next,s.food);const collision=s.body.slice(0,grows?s.body.length:s.body.length-1);
if(!inside(next)||occupied(s.rocks,next)||occupied(collision,next)||gate>=0&&occupied(collision,entry)){s.status='over';s.reason=!inside(next)?'Boundary collision':occupied(s.rocks,next)?'Asteroid collision':'Coil collision';s.events.push({kind:'crash',at:{...head}});return false;}
s.body.unshift(next);if(s.slow>0)s.slow--;if(grows){s.eaten++;s.score+=100+25*(s.sector-1);s.energy=Math.min(MAX_ENERGY,s.energy+(s.mode==='classic'?0:1));s.events.push({kind:'collect',at:next});const sector=1+Math.floor(s.eaten/5);if(sector>s.sector){s.sector=sector;s.events.push({kind:'sector',at:next});if(s.mode!=='classic'&&s.rocks.length<18){const avoid=[];for(const [x,y] of Object.values(DIR))avoid.push({x:next.x+x,y:next.y+y});const rock=free(s,avoid);if(rock)s.rocks.push(rock);}}s.food=free(s);if(!s.food){s.status='won';s.reason='Sector fully occupied';}}else s.body.pop();return true;}
export function dailySeed(date){let n=2166136261;for(const ch of date)n=Math.imul(n^ch.charCodeAt(0),16777619);return n>>>0;}
