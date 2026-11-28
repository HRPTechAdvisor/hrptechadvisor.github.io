// AURUM Social: virtual-credit simulation only. No monetary ledger or redemption.
export const START=1000, MAX=1000000000, STAKES=[10,20,50,100];
export const SYMBOLS=['Crown','Diamond','Star','Moon','Emerald','Sun'];
export const TRIPLES=[30,20,18,16,14,12];
export const RED=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
export function secureInt(n){if(!Number.isInteger(n)||n<1||n>0x100000000)throw Error('Invalid random bound');const limit=Math.floor(0x100000000/n)*n,a=new Uint32Array(1);do{globalThis.crypto.getRandomValues(a);}while(a[0]>=limit);return a[0]%n;}
function draw(rng,n){const v=rng(n);if(!Number.isInteger(v)||v<0||v>=n)throw Error('Invalid random result');return v;}
export function create(){return {balance:START,rounds:0,spent:0,returned:0,history:[],hand:null};}
function validate(s,bet){if(s.hand)throw Error('Finish your card hand first');if(!STAKES.includes(bet)||s.balance<bet)throw Error('Choose an affordable credit amount');if(s.balance>MAX-3000)throw Error('Reset demo credits to continue');}
function record(s,game,bet,returned,label){s.balance+=returned;s.rounds++;s.spent+=bet;s.returned+=returned;const result={game,bet,returned,net:returned-bet,label,balance:s.balance};s.history.unshift(result);if(s.history.length>40)s.history.pop();return result;}
export function slotMultiplier(reels){if(!Array.isArray(reels)||reels.length!==3||reels.some(x=>!Number.isInteger(x)||x<0||x>5))throw Error('Invalid reels');const [a,b,c]=reels;return a===b&&b===c?TRIPLES[a]:a===b||b===c||a===c?1:0;}
export function spin(s,bet,rng=secureInt){validate(s,bet);const reels=Array.from({length:3},()=>draw(rng,6)),mult=slotMultiplier(reels);s.balance-=bet;return {...record(s,'Crown Reels',bet,bet*mult,mult>1?'Triple match':mult===1?'Pair · credits returned':'No match'),reels,mult};}
export function roulette(s,bet,pick,rng=secureInt){validate(s,bet);if(!['red','black','green'].includes(pick))throw Error('Choose a color');const number=draw(rng,37),color=number===0?'green':RED.includes(number)?'red':'black';s.balance-=bet;return {...record(s,'Orbit Roulette',bet,bet*(color===pick?(pick==='green'?36:2):0),number+' '+color),number,color};}
export function dice(s,bet,pick,rng=secureInt){validate(s,bet);if(!['low','high','seven'].includes(pick))throw Error('Choose a result');const dice=[draw(rng,6)+1,draw(rng,6)+1],sum=dice[0]+dice[1],actual=sum===7?'seven':sum<7?'low':'high';s.balance-=bet;return {...record(s,'Twin Dice',bet,bet*(actual===pick?(pick==='seven'?5:2):0),'Total '+sum),dice,sum};}
export function handValue(cards){let total=0,aces=0;for(const c of cards){const n=c%13+1;total+=n===1?11:Math.min(n,10);if(n===1)aces++;}while(total>21&&aces){total-=10;aces--;}return total;}
function deck(rng){const a=Array.from({length:52},(_,i)=>i);for(let i=51;i>0;i--){const j=draw(rng,i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function resolve(s,outcome,returned){const hand=s.hand;s.hand=null;return {...record(s,'Blackjack',hand.bet,returned,outcome),player:hand.player,dealer:hand.dealer,done:true};}
export function deal(s,bet,rng=secureInt){validate(s,bet);const d=deck(rng),player=[d.pop(),d.pop()],dealer=[d.pop(),d.pop()];s.balance-=bet;s.hand={deck:d,player,dealer,bet};const p=handValue(player),q=handValue(dealer);if(p===21||q===21)return p===q?resolve(s,'Both blackjack · push',bet):p===21?resolve(s,'Natural blackjack',bet*2.5):resolve(s,'Dealer blackjack',0);return {done:false};}
export function hit(s){if(!s.hand)throw Error('Deal a hand first');s.hand.player.push(s.hand.deck.pop());const v=handValue(s.hand.player);if(v>21)return resolve(s,'Player bust',0);if(v===21)return stand(s);return {done:false};}
export function stand(s){if(!s.hand)throw Error('Deal a hand first');const h=s.hand;while(handValue(h.dealer)<17)h.dealer.push(h.deck.pop());const p=handValue(h.player),d=handValue(h.dealer);return d>21||p>d?resolve(s,'Player wins',h.bet*2):p===d?resolve(s,'Push',h.bet):resolve(s,'Dealer wins',0);}
export function cardName(c){const ranks=['A','2','3','4','5','6','7','8','9','10','J','Q','K'],suits=['♠','♥','♣','♦'];return ranks[c%13]+suits[Math.floor(c/13)];}
