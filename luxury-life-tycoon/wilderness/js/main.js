import {movementSpeed} from './movement-wasm.mjs';
import {cameraDistance} from './movement-math.mjs';
import {blendPose} from './animation-math.mjs';
import {multiplayer} from './multiplayer.mjs';
import {steering,smoothing,targetDistance} from './transport-math.mjs';
import { schoolVector, predatorDamage } from './marine-ecology.js?v=87';
import { marineIntent, turnToward, currentAt } from './marine-physics.js?v=86';
import * as THREE from 'three';
import { createOrbit } from './orbit.js?v=survey124';
import * as B from './blocks.js';
import { World, CH, SEA } from './world.js?v=abyss104';
import { BIOME_NAMES } from './worldgen.js?v=abyss60';
import { createAtlasTexture, createMaterials, Sky, Particles, makeItemMesh, setItemLight } from './render.js?v=71';
import { Sound } from './audio.js?v=104';
import { Player } from './player.js?v=abyss114';
import { UI } from './ui.js?v=inventory111';
import { Mob } from './mobs.js?v=native102';
import { ItemEntity, FallingBlock, PrimedTNT, disposeEntityMesh } from './entities.js?v=103';
import { Weather } from './weather.js';
import { initTouch } from './touch.js?v=jump126';

const $ = (id) => document.getElementById(id);
const SAVE_KEY = 'llt_wilderness_save_v1', SET_KEY = 'llt_wilderness_settings_v1';
// Temporary first-person stability mode: re-enable only after a replacement local character asset passes QA.
// Player physics, remote multiplayer entities, tools, vehicles, combat and world saves remain independent.
const LOCAL_AVATAR_ENABLED = false;
const canvas = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, (('ontouchstart' in window) || navigator.maxTouchPoints > 1) ? 1.25 : 1.75));
renderer.autoClear = false; renderer.info.autoReset = false;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 1, 0.05, 2400);
const handScene = new THREE.Scene(), handCam = new THREE.PerspectiveCamera(60, 1, 0.02, 10);
const atlas = createAtlasTexture();
const mats = createMaterials(atlas);
const sky = new Sky(scene);
const particles = new Particles(scene, 700);
const sound = new Sound();
const weather = new Weather(scene, null);

const touchMode = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window || navigator.maxTouchPoints > 1;
const settings = Object.assign({ render: touchMode ? 5 : 7, fov: 110, vol: 70, music: 1, sens: 250, mode: 's', diff: 1 }, (() => { try { return JSON.parse(localStorage.getItem(SET_KEY) || '{}'); } catch (e) { return {}; } })());
const saveSettings = () => { try { localStorage.setItem(SET_KEY, JSON.stringify(settings)); } catch (e) {} };

// ---------------------------------------------------------------- game object
const game = window.game = {
  tp(x, y, z, yaw, pitch) { player.x = x; player.y = y; player.z = z; if (yaw !== undefined) player.yaw = yaw; if (pitch !== undefined) player.pitch = pitch; player.vy = 0; },
  scene, camera, sound, particles, mobs: [], items: [], projectiles: [], falling: [], world: null, player: null, ui: null,
  env: { day: 1, tod: 0.08, dayLight: 1 }, difficulty: 1, raining: false, paused: false, state: 'menu', time: 0, settings,
  lightAt(x, y, z) {
    const v = this.world.getLight(Math.floor(x), Math.floor(y), Math.floor(z));
    const sk = Math.pow((v >> 4) / 15, 1.55) * this.env.dayLight, bk = Math.pow((v & 15) / 15, 1.7);
    return Math.min(1, 0.06 + Math.max(sk, bk) * 0.94);
  },
  spawnItem(id, n, x, y, z, d, vel) {
    if (!id || n <= 0) return;
    const v = vel || [(Math.random() - 0.5) * 2.4, 3 + Math.random() * 2, (Math.random() - 0.5) * 2.4];
    this.items.push(new ItemEntity(this, id, n, x, y, z, v[0], v[1], v[2], d));
    if (this.items.length > 260) this.items.shift().remove();
  },
  releasePointer() { if (document.pointerLockElement) document.exitPointerLock(); },
  requestPointer() { if (touchMode) return; setTimeout(() => { if (!locked() && game.state === 'play' && !ui.isOpen && !game.paused && !lockFail) { lockFail = true; ui.toast('Mouse capture blocked by this browser' + (window.isSecureContext ? '' : ' (page is not HTTPS)') + ': steer by moving the cursor left/right/up/down of screen centre'); } }, 700); try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) {} },
  supported(x, y, z, id) {
    const w = this.world;
    if (B.SOLID[w.getBlock(x, y - 1, z)]) return true;
    if (id === B.TORCH) for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (B.SOLID[w.getBlock(x + a, y, z + c)]) return true;
    return false;
  },
  checkSupport(x, y, z, side) {
    const w = this.world, b = w.getBlock(x, y, z);
    if (B.SHAPE[b] === 1 || b === B.TORCH) {
      if (!this.supported(x, y, z, b)) {
        const d = B.BLOCKS[b]; w.setBlock(x, y, z, 0); if (d.drop && !this.player.creative) this.spawnItem(d.drop, 1, x + 0.5, y + 0.5, z + 0.5);
        particles.burst(x + 0.5, y + 0.5, z + 0.5, B.tileAvg(d.tiles.top), 6, 2); this.checkSupport(x, y + 1, z);
      }
    }
    if (b === B.CACTUS && !side) { const below = w.getBlock(x, y - 1, z); if (below !== B.SAND && below !== B.CACTUS) { w.setBlock(x, y, z, 0); this.spawnItem(B.CACTUS, 1, x + 0.5, y + 0.5, z + 0.5); this.checkSupport(x, y + 1, z); } }
  },
  igniteTNT(x, y, z, fuse) {
    if (this.world.getBlock(x, y, z) !== B.TNT) return;
    this.world.setBlock(x, y, z, 0); this.falling.push(new PrimedTNT(this, x, y, z, fuse || 3.2)); if (!fuse) this.achieve('boom');
  },
  explode(x, y, z, r) {
    const w = this.world; sound.play('explode', { pos: { x, y, z } });
    const R = Math.ceil(r + 1);
    for (let dy = -R; dy <= R; dy++) for (let dz = -R; dz <= R; dz++) for (let dx = -R; dx <= R; dx++) {
      const d = Math.hypot(dx, dy, dz); if (d > r * (0.8 + Math.random() * 0.4)) continue;
      const bx = Math.floor(x) + dx, by = Math.floor(y) + dy, bz = Math.floor(z) + dz;
      const b = w.getBlock(bx, by, bz); if (!b || b === B.BEDROCK || b === B.WATER) continue;
      if (b === B.TNT) { this.igniteTNT(bx, by, bz, 0.4 + Math.random() * 0.8); continue; }
      const def = B.BLOCKS[b];
      if (Math.random() < 0.28 && def.drop) this.spawnItem(def.drop, def.dropN, bx + 0.5, by + 0.5, bz + 0.5);
      if (b === B.CHEST || b === B.FURNACE) this.ui.dropContainer(bx, by, bz, b);
      w.setBlock(bx, by, bz, 0);
    }
    for (let i = 0; i < 60; i++) { const a = Math.random() * 6.28, e = (Math.random() - 0.3) * 2, s = 3 + Math.random() * 8; particles.spawn(x, y, z, Math.cos(a) * s * 0.5, e * s * 0.6, Math.sin(a) * s * 0.5, Math.random() < 0.5 ? [255, 160, 40] : [90, 90, 90], 0.25 + Math.random() * 0.2, 0.6 + Math.random() * 0.8, 6); }
    const hit = (e, isPlayer) => {
      const cx = e.x, cy = e.y + (e.h || 1.8) * 0.5, cz = e.z, d = Math.hypot(cx - x, cy - y, cz - z), rr = r * 2;
      if (d > rr) return; const f = 1 - d / rr, dmg = f * f * 28 + f * 4;
      if (isPlayer) { const p = e; p.hurt(dmg, x, z); const nx = (p.x - x) / (d || 1), nz = (p.z - z) / (d || 1); p.kbx += nx * f * 14; p.kbz += nz * f * 14; p.vy = Math.max(p.vy, f * 8); }
      else { e.hurt(dmg, x, z, false); e.vy += f * 6; }
    };
    hit(this.player, true); for (const m of this.mobs) if (!m.dead) hit(m, false);
    this.shake = Math.max(this.shake || 0, Math.max(0, 1 - Math.hypot(this.player.x - x, this.player.z - z) / 25));
  },
  onPlayerDeath() {
    captureDeathSite();
    $('deathmsg').textContent = ['You were slain.', 'That did not go well.', 'The world claimed you.', 'Ouch.'][Math.floor(Math.random() * 4)];
    setTimeout(() => { $('death').style.display = 'flex'; this.releasePointer(); }, 700);
  },
};
game.touchMode = touchMode; game.Mob = Mob; game.sky = sky; game.renderer = renderer; game.weather = weather; weather.game = game;
const player = game.player = new Player(game);
game.enableFlight=()=>{if(!player.flying)game.toggleFlight();};
game.toggleFlight=()=>{if(game.state!=='play'||game.paused||game.ui.isOpen||player.dead)return;player.flying=!player.flying;player.vy=0;player.fallDist=0;if(game.touch){game.touch.sneak=false;document.getElementById('tbSneak').classList.remove('on');}if(player.flying&&player.onGround){player.vy=4;player.onGround=false;}game.ui.toast(player.flying?'Skyflight enabled — jump to rise, sneak to descend':'Skyflight disabled — gravity restored');};
const flightButton=document.createElement('button');flightButton.style.cssText='position:fixed;left:10px;top:172px;z-index:18;background:#203e49;color:#d5f4eb;border:1px solid #a98b63;border-radius:8px;padding:9px;display:none;touch-action:manipulation';flightButton.addEventListener('pointerdown',e=>e.stopPropagation());flightButton.onclick=()=>game.toggleFlight();document.body.append(flightButton);
setInterval(()=>{flightButton.style.display=game.state==='play'&&!game.paused&&!game.ui.isOpen&&!player.dead?'block':'none';flightButton.textContent=player.flying?'FLIGHT ON · F':'FLY · F';},200);
const ui = game.ui = new UI(game);
let hyperTime=0;
const hyperButton=document.createElement('button');
hyperButton.textContent='⚡ HYPER BOOST';
hyperButton.style.cssText='position:fixed;left:10px;bottom:42%;z-index:18;background:linear-gradient(120deg,#233c77,#663ab0);color:white;border:2px solid #a6e8ff;border-radius:10px;padding:12px;font:bold 13px system-ui;touch-action:none;display:none';
hyperButton.id='combatBoost';document.body.append(hyperButton);
const hyperFX=document.createElement('div');hyperFX.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:14;display:none;background:repeating-conic-gradient(from 0deg at 50% 50%,transparent 0deg 17deg,#a6e8ff55 18deg 18.5deg,transparent 19deg 30deg);mask-image:radial-gradient(transparent 25%,black 90%)';document.body.append(hyperFX);
function activateHyper(){if(game.state!=='play'||game.paused||ui.isOpen||player.dead||hyperTime>0)return;game.enableFlight();hyperTime=1.1;ui.toast('HYPER BOOST ENGAGED');}
hyperButton.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();activateHyper()});
function controlOwnsKey(event) {
  const target = event.target;
  if (event.defaultPrevented || event.isComposing || target?.isContentEditable) return true;
  if (target?.closest?.('input, textarea, select, [role="textbox"]')) return true;
  return ['Space', 'Enter', 'NumpadEnter', 'Tab'].includes(event.code)
    && Boolean(target?.closest?.('button, a[href], [role="button"]'));
}
window.addEventListener('keydown', (e) => {
  if (e.code === 'KeyH' && !e.repeat && !controlOwnsKey(e)) activateHyper();
});

const orbit = createOrbit(game);
sound.musicOn = !!settings.music;

// ---------------------------------------------------------------- advancements
const ADV = {
  wood: ['Getting Wood', 'Punch a tree until a log pops out', B.LOG], bench: ['Benchmarking', 'Craft a crafting table', B.CRAFTING],
  pick: ['Time to Mine!', 'Craft a pickaxe', B.toolId(0, 0)], stone: ['Stone Age', 'Mine cobblestone', B.COBBLE], furnace: ['Hot Topic', 'Build a furnace', B.FURNACE],
  iron: ['Acquire Hardware', 'Smelt an iron ingot', B.IRON_INGOT], ironpick: ['Isn\'t It Iron Pick', 'Craft an iron pickaxe', B.toolId(0, 2)], diamond: ['DIAMONDS!', 'Find a diamond', B.DIAMOND],
  torch: ['Let There Be Light', 'Craft torches', B.TORCH], cook: ['Delicious', 'Cook some meat', B.BEEF_COOKED], bow: ['Take Aim', 'Craft a bow', B.BOW],
  suit: ['Suit Up', 'Equip a piece of armor', B.armorId(0, 0)], monster: ['Monster Hunter', 'Defeat a hostile creature', B.BONE], depth: ['Into the Depths', 'Descend below the world\'s surface', B.COAL_ORE],
  boom: ['Fire in the Hole', 'Light some TNT', B.TNT], treasure: ['Treasure Hunter', 'Open a cabin chest', B.CHEST],
};
game.adv = new Set();
game.achieve = (id) => {
  if (game.adv.has(id) || !ADV[id]) return; game.adv.add(id);
  const a = ADV[id]; const d = document.createElement('div'); d.className = 'advt';
  d.innerHTML = `<img src="${B.iconURL(a[2])}"><div><b>Advancement Made!</b>${a[0]}<div style="font-weight:normal;opacity:.75;font-size:11px">${a[1]}</div></div>`;
  $('adv').appendChild(d); setTimeout(() => d.remove(), 5200); sound.play('levelup');
};
game.onGet = (id) => {
  if (id === B.LOG || id === B.BIRCH_LOG || id === B.SPRUCE_LOG) game.achieve('wood'); else if (id === B.COBBLE) game.achieve('stone'); else if (id === B.IRON_INGOT) game.achieve('iron');
  else if (id === B.DIAMOND) game.achieve('diamond'); else if (id === B.PORK_COOKED || id === B.BEEF_COOKED || id === B.MUTTON_COOKED) game.achieve('cook');
};
game.onCraft = (id) => {
  if (id === B.CRAFTING) game.achieve('bench'); else if (id === B.TORCH) game.achieve('torch'); else if (id === B.FURNACE) game.achieve('furnace'); else if (id === B.BOW) game.achieve('bow');
  else if (id >= B.TOOL_BASE && id < B.TOOL_BASE + 4) game.achieve('pick'); else if (id === B.toolId(0, 2) || id === B.toolId(0, 3)) game.achieve('ironpick');
};
game.onKill = (kind) => { if (kind !== 'pig' && kind !== 'cow' && kind !== 'sheep') {game.achieve('monster'); if(!player.creative){frontier.kills++;frontierXP(15);} expeditionCharge=Math.min(5,expeditionCharge+1); updateExpedition();} };
let expeditionCharge=0;
let frontier={xp:0,regions:[],kills:0,crafted:0,rest:0};
const frontierPanel=document.createElement('div');frontierPanel.style.cssText='position:fixed;left:10px;top:56px;z-index:14;background:#102832d9;border:1px solid #a98b63;border-radius:10px;padding:8px 10px;color:#d5f4eb;font:12px system-ui;pointer-events:none;display:none';document.body.append(frontierPanel);
const campButton=document.createElement('button');campButton.textContent='Field rest';campButton.style.cssText='position:fixed;left:10px;top:126px;z-index:18;background:#203e49;color:#d5f4eb;border:1px solid #a98b63;border-radius:8px;padding:8px;display:none;touch-action:manipulation';document.body.append(campButton);
function frontierXP(n){const old=Math.floor(frontier.xp/100);frontier.xp+=n;if(Math.floor(frontier.xp/100)>old)ui.toast('Expedition rank '+(1+Math.floor(frontier.xp/100))+' achieved');}
campButton.onclick=()=>{if(game.state!=='play'||game.paused||ui.isOpen||player.dead)return;if(frontier.rest>0){ui.toast('Rest recharging');return;}if(player.creative||player.hunger<4||player.health>=20){ui.toast('Rest requires hunger reserves and missing vitality');return;}if(game.mobs.some(m=>!m.dead&&!m.sp.passive&&Math.hypot(m.x-player.x,m.z-player.z)<12)){ui.toast('Find a safe location first');return;}player.health=Math.min(20,player.health+(frontier.xp>=500?8:5));player.hunger=Math.max(0,player.hunger-3);frontier.rest=frontier.xp>=1000?45:90;ui.toast('Field rest restored vitality');};
const oldCraft=game.onCraft;game.onCraft=(id)=>{oldCraft(id);if(!player.creative){frontier.crafted++;frontierXP(3);}};
setInterval(()=>{const active=game.state==='play'&&!game.paused&&!ui.isOpen&&!player.dead;frontierPanel.style.display=campButton.style.display=active?'block':'none';if(!active)return;frontier.rest=Math.max(0,frontier.rest-1);const cx=Math.floor(player.x/64),cz=Math.floor(player.z/64),key=cx+','+cz;if(!player.creative&&!frontier.regions.includes(key)){frontier.regions.push(key);frontierXP(20);const count=frontier.regions.length;if(count%10===0){frontierXP(100);ui.toast('Explorer milestone · '+count+' sectors · +100 bonus XP');}else ui.toast('New frontier sector discovered · +20 XP');}frontierPanel.textContent='Rank '+(1+Math.floor(frontier.xp/100))+' · '+frontier.xp+' XP | Sectors '+frontier.regions.length+' | Crafted '+frontier.crafted;campButton.textContent=frontier.rest?'Rest '+frontier.rest+'s':'Field rest';},1000);
const expedition=document.createElement('button');expedition.style.cssText='position:fixed;left:10px;top:12px;z-index:18;padding:10px;background:#163b43;color:#bfffea;border:1px solid #75cfc5;border-radius:9px;display:none;touch-action:manipulation';
document.body.append(expedition);
function updateExpedition(){expedition.textContent='Ward pulse '+expeditionCharge+'/5';}
updateExpedition();
expedition.onclick=()=>{if(game.state!=='play'||game.paused||ui.isOpen||player.dead)return;if(expeditionCharge<3){ui.toast('Defeat hostile creatures to charge your ward');return;}expeditionCharge-=3;for(const m of game.mobs){if(!m.dead&&!m.sp.passive&&Math.hypot(m.x-player.x,m.z-player.z)<7)m.hurt(6,player.x,player.z,false);}particles.burst(player.x,player.y+1,player.z,[100,230,220],30,4);updateExpedition();ui.toast('Ward pulse released');};
setInterval(()=>{expedition.style.display=game.state==='play'&&!game.paused&&!ui.isOpen&&!player.dead?'block':'none';},250);
game.onEquip = () => game.achieve('suit');

// ---------------------------------------------------------------- input
const keys = {}; let mouseL = false, mouseR = false, rightPressed = false, lastSpace = 0;
let lockFail = false, dragging = false, everLocked = false, mouseX = 0, mouseY = 0, mouseIn = false;
document.documentElement.addEventListener('mouseleave', () => { mouseIn = false; });
const locked = () => document.pointerLockElement === canvas;
const controlOn = () => locked() || lockFail || touchMode;
document.addEventListener('pointerlockerror', () => { lockFail = true; });
document.addEventListener('pointerlockchange', () => {
  if (locked()) { everLocked = true; lockFail = false; }
  if (!locked() && everLocked && game.state === 'play' && !ui.isOpen && !player.dead && performance.now() - (ui.lastToggle || 0) > 500) showPause(true);
});
function showPause(v) {
  game.paused = v;
  $('pause').style.display = v ? 'flex' : 'none';
  if (v) {
    $('pRender').value = settings.render;
    $('pRenderV').textContent = settings.render;
    refreshPauseNote();
  }
}
function refreshPauseNote() {
  let note = '';
  try {
    const index = JSON.parse(localStorage.getItem(IDX_KEY) || '[]');
    const entry = index.find(world => world?.id === currentId);
    if (typeof entry?.note === 'string') note = entry.note;
  } catch {
    // The pause controls remain usable when local storage is unavailable.
  }
  pauseReminder.textContent = note ? 'Next session: ' + note : '';
  pauseReminder.hidden = !note;
}
function mousePitchDelta(verticalMovement) {
  return settings.invertMouseY === true ? verticalMovement : -verticalMovement;
}
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY; mouseIn = true;
  if (!locked() || game.paused || ui.isOpen || player.dead) return;
  const s = 0.0022 * settings.sens / 100;
  player.yaw -= e.movementX * s;
  player.pitch += mousePitchDelta(e.movementY * s);
  player.pitch = Math.max(-1.5533, Math.min(1.5533, player.pitch));
});
document.addEventListener('mousedown', (e) => {
  if (game.state === 'play' && !game.paused && !ui.isOpen && !player.dead && !locked() && !touchMode && !(e.target && e.target.closest && e.target.closest('#pause,#screen,#death'))) { try { const p = canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (err) {} }
  if (game.state !== 'play') return;
  if (game.paused || ui.isOpen || (e.target && e.target.closest && e.target.closest('#pause,#screen,#death,#touch'))) return;
  if (!controlOn()) return;
  if (lockFail && !touchMode) dragging = true;
  if (e.button === 0) mouseL = true; if (e.button === 2) { mouseR = true; rightPressed = true; }
  if (e.button === 1) { e.preventDefault(); pickBlock(); }
});
document.addEventListener('mouseup', (e) => { if (e.button === 0) mouseL = false; if (e.button === 2) mouseR = false; if (!e.buttons) dragging = false; });
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('wheel', (e) => { if (!controlOn() || ui.isOpen) return; player.sel = (player.sel + (e.deltaY > 0 ? 1 : 8)) % 9; }, { passive: true });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouseL = mouseR = false; });
document.addEventListener('keydown', (e) => {
  if (controlOwnsKey(e)) return;
  if (game.state !== 'play') return;
  if (e.code === 'F3') { e.preventDefault(); const d = $('debug'); d.style.display = d.style.display === 'block' ? 'none' : 'block'; return; }
  if (e.repeat && e.code !== 'KeyQ') { keys[e.code] = true; return; }
  keys[e.code] = true;
  if (e.code === 'Escape') { if (ui.isOpen) ui.close(); else if (game.paused) { showPause(false); game.requestPointer(); } else if (lockFail) showPause(true); return; }
  if (game.paused || player.dead) return;
  if (e.code === 'KeyE') { if (ui.isOpen) ui.close(); else ui.openInventory(); e.preventDefault(); return; }
  if (ui.isOpen) return;
  if (/^Digit[1-9]$/.test(e.code)) player.sel = +e.code[5] - 1;
  if (e.code === 'KeyQ' && settings.lockKeyboardDrops !== true) { const s = player.held(); if (s) { const n = e.ctrlKey ? s.n : 1; const p = player, cp = Math.cos(p.pitch); game.spawnItem(s.id, n, p.x, p.eyeY - 0.3, p.z, s.d, [-Math.sin(p.yaw) * cp * 5, Math.sin(p.pitch) * 5 + 1.5, -Math.cos(p.yaw) * cp * 5]); s.n -= n; if (s.n <= 0) p.inv[p.sel] = null; ui.dirtyInv = true; } }
  if (e.code === 'Space') {
    e.preventDefault(); const now = performance.now();
    if (!e.repeat && now - lastSpace < 300) game.toggleFlight();
    if (!e.repeat) lastSpace = now;
  }
  if (e.code === 'KeyF' && !e.repeat) { game.toggleFlight(); e.preventDefault(); }
  if (e.code === 'Tab') e.preventDefault();
});
document.addEventListener('keyup', (e) => { keys[e.code] = false; });
function pickBlock() {
  const t = player.target; if (!t || player.dead) return; const id = t.block;
  for (let i = 0; i < 9; i++) if (player.inv[i] && player.inv[i].id === id) { player.sel = i; return; }
  if (player.creative && B.ITEMS[id]) { let slot = player.inv.findIndex((s, i) => i < 9 && !s); if (slot < 0) slot = player.sel; player.inv[slot] = { id, n: B.ITEMS[id].stack||1, ...(B.ITEMS[id].tool?{d:B.ITEMS[id].tool.dur}:{}) }; player.sel = slot; ui.dirtyInv = true; }
}
canvas.addEventListener('click', () => { if (game.state === 'play' && !game.paused && !ui.isOpen && !player.dead && !locked() && !touchMode) { lockFail = false; game.requestPointer(); } });

// ---------------------------------------------------------------- selection + crack + hand
const selBox = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.004, 1.004, 1.004)), new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.85 }));
selBox.visible = false; scene.add(selBox);
const crackTex = [];
for (let s = 0; s < 10; s++) {
  const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d');
  for (let py = 0; py < 16; py++) for (let px = 0; px < 16; px++) {
    let h = Math.imul(px * 7919 + py * 104729 + 13, 2654435761); h ^= h >>> 15; const r = ((h >>> 0) % 1000) / 1000;
    const dx = px - 7.5, dy = py - 7.5, d = Math.hypot(dx, dy) / 11;
    const line = (Math.abs(px - py) < 1 + s * 0.25) || (Math.abs(px + py - 15) < s * 0.25) || (Math.abs(px - 8) < s * 0.2 && py > 4);
    if ((r < (s + 1) * 0.06 && d < (s + 2) * 0.16) || (line && r < (s + 1) * 0.11 && d < 0.8)) { x.fillStyle = `rgba(0,0,0,${0.55 + r * 0.3})`; x.fillRect(px, py, 1, 1); }
  }
  const t = new THREE.CanvasTexture(c); t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false; crackTex.push(t);
}
const crack = new THREE.Mesh(new THREE.BoxGeometry(1.006, 1.006, 1.006), new THREE.MeshBasicMaterial({ map: crackTex[0], transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
crack.visible = false; scene.add(crack);

const hand = { group: new THREE.Group(), mesh: null, id: -2, equip: 1, bobT: 0 };
handScene.add(hand.group);
const armMat = new THREE.MeshBasicMaterial({ color: 0xc89670 });
const arm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.6), armMat); arm.position.set(0.5, -0.5, -0.8); arm.rotation.set(0.25, -0.35, 0.05);
handScene.add(arm); arm.visible = false;
function updateHeldMesh() {
  const s = player.held(), id = s ? s.id : -1;
  if (id === hand.id) return; hand.id = id; hand.equip = 0.6;
  if (hand.mesh) { disposeEntityMesh(hand.mesh); hand.mesh = null; }
  if (id < 0) { arm.visible = LOCAL_AVATAR_ENABLED; return; }
  arm.visible = false;
  const isBlock = id < 256 && B.BLOCKS[id] && B.SHAPE[id] !== 1 && B.SHAPE[id] !== 2;
  const m = makeItemMesh(id, isBlock ? 0.42 : (id === B.BOW ? 0.42 : (B.ITEMS[id] && B.ITEMS[id].tool) ? 0.8 : 0.42));
  hand.isBlock = isBlock; hand.tool = !!(B.ITEMS[id] && B.ITEMS[id].tool); hand.bow = id === B.BOW;
  hand.mesh = m; hand.group.add(m);
}

// ---------------------------------------------------------------- settings UI
function bindSeg(el, key, cb) {
  el.addEventListener('click', (e) => { const s = e.target.closest('span'); if (!s) return; for (const c of el.children) c.classList.toggle('on', c === s); settings[key] = key === 'diff' ? +s.dataset.v : (key === 'music' ? +s.dataset.v : s.dataset.v); saveSettings(); if (cb) cb(); });
}
function initSeg(el, val) { for (const c of el.children) c.classList.toggle('on', c.dataset.v === String(val)); }
bindSeg($('mMode'), 'mode'); bindSeg($('mDiff'), 'diff', () => { game.difficulty = [0, 1, 1.5][settings.diff]; });
initSeg($('mMode'), settings.mode); initSeg($('mDiff'), settings.diff); initSeg($('pMusic'), settings.music);
bindSeg($('pMusic'), 'music', () => { sound.musicOn = !!settings.music; });
$('mRender').value = settings.render; $('mRenderV').textContent = settings.render;
$('mRender').oninput = (e) => { settings.render = +e.target.value; $('mRenderV').textContent = settings.render; saveSettings(); };
$('pRender').oninput = (e) => { settings.render = +e.target.value; $('pRenderV').textContent = settings.render; saveSettings(); if (game.world) game.world.setRadius(settings.render); };
for (const [key, control, fallback] of [['fov', $('pFov'), 110], ['sens', $('pSens'), 250]]) {
  const stored = settings[key];
  const numeric = typeof stored === 'number' || (typeof stored === 'string' && stored.trim() !== '');
  const value = numeric ? Number(stored) : NaN;
  settings[key] = Number.isFinite(value) ? Math.max(+control.min, Math.min(+control.max, value)) : fallback;
}
const motionRow = document.createElement('label');
motionRow.className = 'opt';
const motionLabel = document.createElement('span');
motionLabel.textContent = 'Sprint FOV effect';
const motionRange = document.createElement('input');
motionRange.type = 'range';
motionRange.min = '0';
motionRange.max = '100';
const motionValue = document.createElement('b');
motionRange.setAttribute('aria-label', motionLabel.textContent);
motionRow.append(motionLabel, motionRange, motionValue);
$('pFov').parentElement.after(motionRow);
const bobRow = document.createElement('label');
bobRow.className = 'opt';
const bobLabel = document.createElement('span');
bobLabel.textContent = 'Walking view bob';
const bobSelect = document.createElement('select');
for (const [value, title] of [['system', 'Use device preference'], ['off', 'Off'], ['on', 'On']]) {
  bobSelect.add(new Option(title, value));
}
bobSelect.value = ['on', 'off'].includes(settings.viewBob) ? settings.viewBob : 'system';
bobSelect.onchange = () => { settings.viewBob = bobSelect.value; saveSettings(); };
bobRow.append(bobLabel, bobSelect);
motionRow.after(bobRow);

function syncMotionRange(value) {
  motionRange.value = String(Number.isFinite(value) ? value : 100);
  settings.sprintFovPercent = motionRange.valueAsNumber;
  motionValue.textContent = motionRange.value + '%';
  motionRange.setAttribute('aria-valuetext', motionValue.textContent);
}
syncMotionRange(settings.sprintFovPercent);
motionRange.oninput = () => { syncMotionRange(motionRange.valueAsNumber); saveSettings(); };
$('pFov').value = settings.fov; $('pFovV').textContent = settings.fov;
$('pFov').oninput = (e) => { settings.fov = +e.target.value; $('pFovV').textContent = settings.fov; saveSettings(); };
$('pVol').value = settings.vol; $('pVol').oninput = (e) => { settings.vol = +e.target.value; sound.setVolume(settings.vol / 100); saveSettings(); };
const invertOption = document.createElement('label');
invertOption.className = 'opt';
const invertMouse = document.createElement('input');
invertMouse.type = 'checkbox';
invertMouse.checked = settings.invertMouseY === true;
invertOption.append('Invert vertical mouse look', invertMouse);
$('pSens').closest('.opt').after(invertOption);
const dropOption = document.createElement('label');
dropOption.className = 'opt';
const dropLock = document.createElement('input');
dropLock.type = 'checkbox';
dropLock.checked = settings.lockKeyboardDrops === true;
dropOption.append('Prevent item drops with Q and Ctrl+Q', dropLock);
invertOption.after(dropOption);
dropLock.onchange = () => {
  settings.lockKeyboardDrops = dropLock.checked;
  saveSettings();
};

invertMouse.onchange = () => {
  settings.invertMouseY = invertMouse.checked;
  saveSettings();
};
$('pSens').value = settings.sens; $('pSens').oninput = (e) => { settings.sens = +e.target.value; saveSettings(); };
sound.volume = settings.vol / 100;
$('bResume').onclick = () => { showPause(false); game.requestPointer(); };
const backupCurrent = document.createElement('button');
backupCurrent.type = 'button';
backupCurrent.className = $('bSave').className;
backupCurrent.textContent = 'Download current world';
const saveStatus = document.createElement('p');
saveStatus.setAttribute('role', 'status');
const saveCopy = document.createElement('button');
saveCopy.type = 'button';
saveCopy.className = backupCurrent.className;
saveCopy.textContent = 'Continue as a separate world';
saveCopy.hidden = true;
saveCopy.onclick = () => { if (saveGame(true)) { refreshPauseNote(); ui.toast('Continuing in ' + currentName); } };
const pauseReminder = document.createElement('p');
pauseReminder.hidden = true;
pauseReminder.style.overflowWrap = 'anywhere';
const pauseNote = document.createElement('button');
pauseNote.type = 'button';
pauseNote.className = backupCurrent.className;
pauseNote.textContent = 'Save world and edit session note';
pauseNote.onclick = () => {
  if (saveGame()) editWorldNote(currentId, true);
};
$('bSave').after(saveStatus, saveCopy, backupCurrent, pauseReminder, pauseNote);
backupCurrent.onclick = async () => {
  if (!game.world || !currentId) return;
  try {
    await exportWorldData(JSON.stringify(snapshotWorld()), currentName);
  } catch {
    ui.toast('Download failed. Keep this tab open and try again.');
  }
};
$('bSave').onclick = () => { if (saveGame()) ui.toast('World saved'); };
$('bQuit').onclick = () => { if (saveGame()) location.reload(); };
const deathSites = new WeakMap();
let pendingDeathSite = null;
const respawnWithMarker = document.createElement('button');
respawnWithMarker.type = 'button';
respawnWithMarker.className = $('bRespawn').className;
respawnWithMarker.textContent = 'Respawn and mark death site';
$('bRespawn').after(respawnWithMarker);
const copyDeathSite = addDiscoveryButton('Copy death-site directions', () => {
  if (player.dead && pendingDeathSite?.world === game.world) return pendingDeathSite.point;
  return null;
}, false, respawnWithMarker.parentElement);
copyDeathSite.className = respawnWithMarker.className;
copyDeathSite.hidden = true;
function captureDeathSite() {
  const coordinates = [player.x, player.y, player.z].map(Math.floor);
  pendingDeathSite = null;
  if (game.world && !orbit.active && coordinates.every(Number.isSafeInteger)) {
    const [x, y, z] = coordinates;
    pendingDeathSite = { world: game.world, point: { x, y, z } };
    deathSites.set(game.world, pendingDeathSite.point);
  }
  respawnWithMarker.hidden = !pendingDeathSite;
  copyDeathSite.hidden = !pendingDeathSite;
  if (pendingDeathSite) copyDeathSite.textContent = 'Copy death site · XYZ ' + coordinates.join(', ');
}
function finishRespawn(markSite) {
  if (!player.dead) return;
  if (markSite && pendingDeathSite && pendingDeathSite.world === game.world) {
    followReturnPoint(game.world, pendingDeathSite.point);
  }
  pendingDeathSite = null;
  $('death').style.display = 'none';
  player.respawn();
  ui.dirtyInv = true;
  game.requestPointer();
}
$('bRespawn').onclick = () => finishRespawn(false);
respawnWithMarker.onclick = () => finishRespawn(true);
// ---- world list (multiple save slots)
const IDX_KEY = 'vc_index_v1'; let currentId = null;
function saveIndex(a) { try { localStorage.setItem(IDX_KEY, JSON.stringify(a)); return true; } catch (e) { return false; } }
function isWorldSave(save) {
  return Number.isFinite(save?.seed) && Array.isArray(save.player?.inv);
}

function recoverUnlistedWorlds(index) {
  const prefix = 'llt_wilderness_world_';
  const known = new Set(index.map(world => world.id));
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(prefix)) continue;
    const id = key.slice(prefix.length);
    if (!id || known.has(id)) continue;
    try {
      const save = JSON.parse(localStorage.getItem(key));
      if (!isWorldSave(save)) continue;
      index.push({
        id,
        name: (typeof save.worldName === 'string' && save.worldName.trim()) || 'Recovered world · ' + id,
        date: Number.isSafeInteger(save.savedAt) && save.savedAt > 0 && save.savedAt <= 8640000000000000 ? save.savedAt : undefined,
        returnName: returnPointName(save.returnPoint?.name),
        seed: save.seed,
        mode: save.mode === 'c' ? 'c' : 's',
        played: save.played,
      });
      known.add(id);
    } catch {
      // Leave unreadable slots intact and continue checking the others.
    }
  }
}

function loadIndex() {
  let a = []; try { a = JSON.parse(localStorage.getItem(IDX_KEY) || '[]'); } catch (e) {}
  if(!Array.isArray(a))a=[];a=a.filter(w=>w&&typeof w.id==='string');
  try {
    const legacyKey = 'llt_wilderness_world_legacy';
    const old = localStorage.getItem(SAVE_KEY);
    let legacy = localStorage.getItem(legacyKey);
    if (old && legacy === null) {
      localStorage.setItem(legacyKey, old);
      legacy = old;
    }
    // Earlier migrations could copy the world but fail to index it.
    if (legacy && !a.some(w => w.id === 'legacy')) {
      a.push({ id: 'legacy', name: 'Old World', date: Date.now(), mode: 's' });
      if (saveIndex(a) && old && old === legacy) localStorage.removeItem(SAVE_KEY);
    } else if (old && old === legacy) localStorage.removeItem(SAVE_KEY);
  } catch (e) {}
  try {
    recoverUnlistedWorlds(a);
    return a.filter(w => localStorage.getItem('llt_wilderness_world_' + w.id));
  } catch {
    return [];
  }
}
const UNDO_KEY = 'wilderness_deleted_world_v1';
let deletedWorld = null;
try {
  const pending = JSON.parse(sessionStorage.getItem(UNDO_KEY));
  if (typeof pending?.entry?.id === 'string' && typeof pending.raw === 'string') deletedWorld = pending;
} catch {
  // Undo still works in memory when tab storage is unavailable.
}
function clearStoredUndo() {
  try { sessionStorage.removeItem(UNDO_KEY); } catch {}
}
const undoDelete = document.createElement('button');
undoDelete.type = 'button';
undoDelete.hidden = !deletedWorld;
if (deletedWorld) undoDelete.textContent = 'Undo deletion of ' + (deletedWorld.entry.name || 'World');
const downloadDeleted = document.createElement('button');
downloadDeleted.type = 'button';
downloadDeleted.textContent = 'Download deleted world';
downloadDeleted.hidden = !deletedWorld;
const compressedDeleted = document.createElement('button');
compressedDeleted.type = 'button';
compressedDeleted.textContent = 'Download compressed deleted world';
const supportsGzipBackup = typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';
compressedDeleted.hidden = !deletedWorld || !supportsGzipBackup;
$('worldlist').before(undoDelete, downloadDeleted, compressedDeleted);
downloadDeleted.onclick = () => exportDeletedWorld('download');
compressedDeleted.onclick = () => exportDeletedWorld('gzip');
async function exportDeletedWorld(mode) {
  if (!deletedWorld) return;
  const { entry, raw } = deletedWorld;
  try {
    if (!isWorldSave(JSON.parse(raw))) throw Error();
    await exportWorldData(raw, entry.name || 'World', mode);
  } catch {
    ui.toast('Could not export the deleted world. Its undo copy is still available.');
  }
}
undoDelete.onclick = () => {
  if (!deletedWorld) return;
  try {
    const index = loadIndex();
    const { entry, raw } = deletedWorld;
    const prefix = 'llt_wilderness_world_';
    const id = localStorage.getItem(prefix + entry.id) === null ? entry.id : 'w' + crypto.randomUUID();
    const name = availableWorldName(index, entry.name || 'World');
    localStorage.setItem(prefix + id, raw);
    if (!saveIndex([...index, { ...entry, id, name }])) {
      localStorage.removeItem(prefix + id);
      throw Error();
    }
    clearStoredUndo();
    deletedWorld = null;
    compressedDeleted.hidden = true;
    downloadDeleted.hidden = true;
    undoDelete.hidden = true;
    worldSearch.value = '';
    worldFilter.value = 'all';
    renderWorlds(id);
    ui.toast('Restored ' + name);
  } catch {
    ui.toast('Restore failed. Download the deleted world to keep a backup, or free storage and retry Undo.');
  }
};
function deleteSavedWorld(id) {
  const original = loadIndex().find(world => world.id === id);
  if (!original || original.pinned === true) {
    renderWorlds();
    return;
  }
  const key = 'llt_wilderness_world_' + id;
  const raw = localStorage.getItem(key);
  if (raw === null) { renderWorlds(); return; }
  const undoNotice = deletedWorld
    ? 'This replaces your undo copy of “' + (deletedWorld.entry.name || 'World') + '”.'
    : 'You can undo the latest deletion in this tab.';
  if (!confirm('Delete “' + (original.name || 'World') + '”? ' + undoNotice)) return;
  const index = loadIndex();
  const current = index.find(world => world.id === id);
  if (!current || current.pinned === true || current.name !== original.name || localStorage.getItem(key) !== raw) {
    renderWorlds();
    ui.toast('Saved worlds changed. Review the list before deleting.');
    return;
  }
  localStorage.removeItem(key);
  deletedWorld = { entry: current, raw };
  try {
    sessionStorage.setItem(UNDO_KEY, JSON.stringify(deletedWorld));
  } catch {
    clearStoredUndo();
    ui.toast('Undo is available until you reload this page. Tab storage is unavailable or full.');
  }
  undoDelete.textContent = 'Undo deletion of ' + (current.name || 'World');
  compressedDeleted.hidden = !supportsGzipBackup;
  downloadDeleted.hidden = false;
  undoDelete.hidden = false;
  saveIndex(index.filter(world => world.id !== id));
  renderWorlds();
}
function toggleWorldPin(id) {
  const index = loadIndex();
  const entry = index.find(world => world.id === id);
  if (entry) {
    entry.pinned = entry.pinned !== true;
    if (!saveIndex(index)) {
      ui.toast('Could not save the pin setting.');
      return;
    }
  }
  const leavesPinnedView = worldFilter.value === 'pinned' && entry?.pinned !== true;
  renderWorlds(leavesPinnedView ? undefined : id);
}
function editWorldNote(id, fromPause = false) {
  const original = loadIndex().find(world => world.id === id);
  if (!original) return;
  const answer = window.prompt('Next session note (saved on this device). Leave blank to clear.', original.note ?? '');
  if (answer === null) return;
  const note = answer.trim();
  if (note === (original.note ?? '')) return;
  const index = loadIndex();
  const entry = index.find(world => world.id === id);
  if (!entry || entry.note !== original.note) {
    if (!fromPause) renderWorlds();
    ui.toast('Saved worlds changed. Try again.');
    return;
  }
  if (note) entry.note = note;
  else delete entry.note;
  if (!saveIndex(index)) {
    ui.toast('Could not save the session note.');
    return;
  }
  if (fromPause) {
    refreshPauseNote();
    ui.toast(note ? 'Session note saved.' : 'Session note cleared.');
  }
  else renderWorlds(id);
}
function renameSavedWorld(id) {
  const original = loadIndex().find(world => world.id === id);
  if (!original) return;
  const answer = window.prompt('Name this expedition', original.name);
  if (answer === null) return;
  const name = answer.trim();
  if (!name || name === original.name) return;
  const index = loadIndex();
  const entry = index.find(world => world.id === id);
  if (!entry || entry.name !== original.name) {
    renderWorlds();
    ui.toast('Saved worlds changed. Try again.');
    return;
  }
  entry.name = name;
  if (!saveIndex(index)) {
    ui.toast('Could not save the world name.');
    return;
  }
  if (currentId === id) currentName = name;
  renderWorlds();
}
function terrainSeedURL(seed) {
  const link = new URL(location.pathname, location.origin);
  link.searchParams.set('seed', String(seed));
  return link;
}
function readSavedSeed(id) {
  try {
    const save = JSON.parse(localStorage.getItem('llt_wilderness_world_' + id));
    if (Number.isSafeInteger(save?.seed)) return save.seed;
  } catch {
    // The slot may have been removed or storage may be unavailable.
  }
  ui.toast('This world has no readable terrain seed.');
  return null;
}
function prepareSeedReplay(id) {
  const seed = readSavedSeed(id);
  if (seed === null) return;
  $('mSeed').value = String(seed);
  worldNameInput.focus();
  ui.toast('Terrain seed ready. Choose your settings and start a new world.');
}
async function shareSavedSeedLink(id, nativeShare = false) {
  const seed = readSavedSeed(id);
  if (seed === null) return;
  const url = terrainSeedURL(seed).href;
  if (nativeShare) {
    try {
      await navigator.share({ title: 'Wilderness Expeditions', url });
      return;
    } catch (error) {
      if (error?.name === 'AbortError') return;
      // Embedded browsers may expose sharing but deny the request.
    }
  }
  await copyWorldLink(url, 'Terrain seed link');
}
async function copyWorldLink(url, label) {
  try {
    await navigator.clipboard.writeText(url);
    ui.toast(label + ' copied');
  } catch {
    window.prompt('Copy ' + label.toLowerCase(), url);
  }
}
async function copySavedReturnLink(id) {
  let save;
  try {
    save = JSON.parse(localStorage.getItem('llt_wilderness_world_' + id));
  } catch {
    // A previously listed save may no longer be readable.
  }
  const point = save?.returnPoint;
  if (!Number.isSafeInteger(save?.seed) || !point || ![point.x, point.y, point.z].every(Number.isSafeInteger)) {
    ui.toast('This save has no readable return point.');
    return;
  }
  const link = terrainSeedURL(save.seed);
  link.searchParams.set('landmark', [point.x, point.y, point.z].join(','));
  const name = returnPointName(point.name);
  if (name) link.searchParams.set('place', name);
  await copyWorldLink(link.href, 'Return point link');
}
function shareableWorldFile(blob, filename) {
  if (typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function' || typeof File !== 'function') return null;
  for (const [extension, type] of [['json', 'application/json'], ['txt', 'text/plain']]) {
    const file = new File([blob], filename + '.wilderness.' + extension, { type });
    if (navigator.canShare({ files: [file] })) return file;
  }
  return null;
}
async function exportSavedWorld(id, mode = 'download') {
  try {
    const raw = localStorage.getItem('llt_wilderness_world_' + id);
    const save = JSON.parse(raw);
    if (!isWorldSave(save)) {
      ui.toast('This world has no readable save to export.');
      return;
    }
    const name = loadIndex().find(world => world.id === id)?.name || 'World';
    await exportWorldData(raw, name, mode);
  } catch {
    ui.toast('Could not export this world.');
  }
}
async function exportWorldData(raw, name, mode = 'download') {
  const exportedAt = new Date().toISOString();
  const safeName = Array.from(String(name).normalize('NFC').replace(/[^\p{L}\p{M}\p{N} _-]/gu, '_').trim()).slice(0, 48).join('') || 'World';
  const filename = exportedAt.replace(/:/g, '-') + '_' + safeName;
  const header = JSON.stringify({ format: 'wilderness-world', version: 1, name, exportedAt });
  const text = header.slice(0, -1) + ',"save":' + raw + '}';
  const file = new Blob([text], { type: 'application/json' });
  if (mode === 'clipboard') {
    if (file.size > MAX_BACKUP_BYTES) {
      ui.toast('Backup exceeds the 12 MiB restore limit.');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      ui.toast('Backup copied. Choose Paste a world backup to restore it.');
    } catch {
      ui.toast('Clipboard unavailable. Use Export to download this backup.');
    }
    return;
  }
  if (mode === 'share') {
    const attachment = shareableWorldFile(file, filename);
    if (!attachment) {
      ui.toast('This browser cannot share this file. Use Export to download it.');
      return;
    }
    try {
      await navigator.share({ files: [attachment] });
    } catch (error) {
      if (error.name !== 'AbortError') ui.toast('Sharing failed. Use Export to download the world.');
    }
    return;
  }
  if (file.size > MAX_BACKUP_BYTES) ui.toast('This archive exceeds the 12 MiB restore limit, even when compressed.');
  const compress = mode === 'gzip';
  const download = compress
    ? await new Response(file.stream().pipeThrough(new CompressionStream('gzip'))).blob()
    : file;
  const url = URL.createObjectURL(download);
  const link = document.createElement('a');
  try {
    link.href = url;
    link.download = filename + (compress ? '.wilderness.json.gz' : '.wilderness.json');
    document.body.append(link);
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
}

function availableWorldName(index, base) {
  const used = new Set(index.map(world => String(world.name ?? 'World').trim().toLowerCase()));
  if (base && !used.has(base.toLowerCase())) return base;
  for (let number = base ? 2 : 1; ; number++) {
    const name = base ? base + ' (' + number + ')' : 'World ' + number;
    if (!used.has(name.toLowerCase())) return name;
  }
}

function copySavedWorld(id, targetMode, emptyInventory = false) {
  const prefix = 'llt_wilderness_world_';
  try {
    const index = loadIndex();
    const source = index.find(world => world.id === id);
    const data = localStorage.getItem(prefix + id);
    if (!source || data === null) {
      renderWorlds();
      ui.toast('This expedition is no longer available.');
      return;
    }
    const copyId = 'w' + crypto.randomUUID();
    const key = prefix + copyId;
    const save = JSON.parse(data);
    if (!isWorldSave(save)) {
      ui.toast('This world could not be copied because its save data is invalid.');
      return;
    }
    let namePrefix = 'Copy of ';
    if (targetMode === 'c' || targetMode === 's') {
      save.mode = targetMode;
      namePrefix = targetMode === 'c' ? 'Creative practice · ' : 'Survival · ';
    }
    if (targetMode === 's' && emptyInventory) {
      save.player.inv = Array(36).fill(null);
      save.player.armor = Array(4).fill(null);
      save.player.sel = 0;
      namePrefix = 'Unequipped survival · ';
    }
    const copy = { ...source, mode: save.mode === 'c' ? 'c' : 's', pinned: false, id: copyId, name: availableWorldName(index, namePrefix + (source.name || 'World')), date: Date.now() };
    copy.addedAt = copy.date;
    localStorage.setItem(key, JSON.stringify({ ...save, worldName: copy.name, savedAt: copy.date }));
    if (!saveIndex([...index, copy])) {
      localStorage.removeItem(key);
      ui.toast('Could not save the expedition copy.');
      return;
    }
    renderWorlds(copyId);
  } catch {
    ui.toast('Could not copy the expedition. Check browser storage.');
  }
}
function backupTimestamp(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) return null;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString() === value ? date : null;
}

const MAX_BACKUP_BYTES = 12 * 1024 * 1024;
async function readBackupText(file) {
  const signature = new Uint8Array(await file.slice(0, 2).arrayBuffer());
  if (signature[0] !== 31 || signature[1] !== 139) {
    let encoding = 'utf-8';
    if (signature[0] === 255 && signature[1] === 254) encoding = 'utf-16le';
    if (signature[0] === 254 && signature[1] === 255) encoding = 'utf-16be';
    const buffer = await file.arrayBuffer();
    try {
      return new TextDecoder(encoding, { fatal: true }).decode(buffer);
    } catch {
      throw new Error('Backup text is damaged or uses an unsupported encoding. Try the original export.');
    }
  }
  if (typeof DecompressionStream !== 'function') throw new Error('Extract the gzip file before importing in this browser.');
  const reader = file.stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let bytes = 0;
  let text = '';
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) return text + decoder.decode();
      bytes += value.byteLength;
      if (bytes > MAX_BACKUP_BYTES) {
        await reader.cancel();
        throw new Error('Expanded backup exceeds the 12 MiB import limit.');
      }
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

async function importSavedWorld(file, batch) {
  let failure = 'Could not read the file. Choose a readable Wilderness backup.';
  try {
    if (!file.size || file.size > MAX_BACKUP_BYTES) {
      failure = file.size ? 'This backup exceeds the 12 MiB import limit.' : 'This file is empty. Choose another backup.';
      throw Error();
    }
    let contents;
    try {
      contents = await readBackupText(file);
    } catch (error) {
      failure = error.message || failure;
      throw error;
    }
    failure = 'Invalid backup data. Choose an intact Wilderness world export.';
    let fingerprint;
    if (batch && globalThis.crypto?.subtle) {
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(contents));
      fingerprint = Array.from(new Uint8Array(digest)).join('.');
      if (batch.has(fingerprint)) return { duplicateOf: batch.get(fingerprint) };
    }
    const backup = JSON.parse(contents);
    const save = backup?.save;
    if (backup?.format === 'wilderness-world' && backup.version !== 1) {
      failure = 'Unsupported backup version. This game reads version 1.';
      throw Error();
    }
    if (backup?.format !== 'wilderness-world' || !isWorldSave(save)) throw Error();
    const p = save.player;
    const numeric = ['x','y','z','yaw','pitch','health','hunger','sat','sel'];
    const point = v => v && ['x','y','z'].every(k => Number.isFinite(v[k]) && Math.abs(v[k]) < 100000000);
    const slot = v => v === null || (Number.isInteger(v?.id) && B.ITEMS[v.id] && Number.isInteger(v.n) && v.n > 0 && (v.d === undefined || Number.isFinite(v.d)));
    if (!numeric.every(k => Number.isFinite(p[k])) || !point(p) || !point(p.spawn) ||
        p.inv.length !== 36 || !p.inv.every(slot) || !Array.isArray(p.armor) || p.armor.length !== 4 || !p.armor.every(slot) ||
        !Number.isInteger(p.sel) || p.sel < 0 || p.sel > 8 || typeof p.flying !== 'boolean') throw Error();
    const allowed = new Set([...numeric,'spawn','inv','armor','flying']);
    if (Object.keys(p).some(k => !allowed.has(k))) throw Error();
    if (!save.edits || typeof save.edits !== 'object' || Array.isArray(save.edits) ||
        Object.entries(save.edits).some(([k,v]) => !Number.isFinite(+k) || !Array.isArray(v) || v.length % 2 || !v.every(Number.isInteger))) throw Error();
    if (save.frontier && Object.entries(save.frontier).some(([k,v]) =>
      ['regions','claimedQuests'].includes(k) ? !Array.isArray(v) || !v.every(x => typeof x === 'string' && /^[a-z0-9_,-]+$/i.test(x)) :
      !/^[a-z]+$/i.test(k) || k === 'constructor' || !(Number.isFinite(v) || typeof v === 'boolean'))) throw Error();
    if (save.adv && (!Array.isArray(save.adv) || !save.adv.every(v => typeof v === 'string'))) throw Error();
    if (save.played != null && !Number.isFinite(save.played)) throw Error();
    failure = 'Browser storage could not save this world. Keep the backup and retry in a browser with available storage.';
    const index = loadIndex();
    const id = 'w' + crypto.randomUUID();
    const key = 'llt_wilderness_world_' + id;
    const requestedName = typeof backup.name === 'string' && backup.name.trim() ? backup.name.trim().slice(0,100) : 'Imported world';
    const name = availableWorldName(index, requestedName);
    const entry = { id, name, returnName: returnPointName(save.returnPoint?.name), seed: save.seed, date: Date.now(), mode: save.mode, played: save.played };
    entry.addedAt = entry.date;
    const sourceDate = backupTimestamp(backup.exportedAt);
    if (sourceDate) entry.backupExportedAt = sourceDate.toISOString();
    localStorage.setItem(key, JSON.stringify({ ...save, worldName: name, savedAt: entry.date }));
    if (!saveIndex([...index, entry])) {
      localStorage.removeItem(key);
      throw Error();
    }
    if (fingerprint) batch.set(fingerprint, name);
    return { id, name };
  } catch {
    return { error: failure };
  }
}

async function importSavedWorlds(files) {
  if (!files.length || importButton.disabled) return;
  importButton.disabled = true;
  const errors = [];
  const restored = [];
  const batch = files.length > 1 ? new Map() : null;
  let stopRequested = false;
  let processed = 0;
  stopImport.hidden = !batch;
  stopImport.onclick = () => {
    stopRequested = true;
    stopImport.disabled = true;
    importStatus.textContent = 'Finishing the current backup…';
  };
  importResults.replaceChildren();
  let lastImported;
  try {
    for (const [index, file] of files.entries()) {
      if (stopRequested) break;
      stopImport.hidden = index === files.length - 1;
      importStatus.textContent = 'Reading backup ' + (index + 1) + ' of ' + files.length + '…';
      const result = await importSavedWorld(file, batch);
      processed++;
      if (result.duplicateOf) errors.push(file.name + ' — Duplicate skipped. Already restored as ' + result.duplicateOf + '.');
      else if (result.error) errors.push(file.name + ' — ' + result.error);
      else {
        lastImported = result;
        restored.push({ fileName: file.name, ...result });
      }
    }
    if (lastImported) {
      worldSearch.value = '';
      worldFilter.value = 'all';
      renderWorlds(lastImported.id);
    }
    const summary = files.length === 1 && lastImported ? 'Imported ' + lastImported.name
      : 'Imported ' + restored.length + ' of ' + files.length + ' backups.';
    if (processed < files.length) errors.push('Stopped with ' + (files.length - processed) + ' remaining.');
    importStatus.textContent = [summary, ...errors].join('\n');
    for (const { fileName, id, name } of restored) {
      const locate = document.createElement('button');
      locate.type = 'button';
      locate.textContent = fileName + ' → Find ' + name;
      locate.onclick = () => {
        worldSearch.value = '';
        worldFilter.value = 'all';
        renderWorlds();
        const play = Array.from($('worldlist').querySelectorAll('button.play')).find(button => button.dataset.id === id);
        if (play) play.focus();
        else {
          locate.disabled = true;
          importStatus.textContent = 'This restored world is no longer on this device.';
        }
      };
      importResults.append(locate);
    }
    if (lastImported) ui.toast(summary);
    return restored.length;
  } finally {
    stopImport.hidden = true;
    stopImport.disabled = false;
    stopImport.onclick = null;
    importButton.disabled = false;
  }
}
const worldSearch = document.createElement('input');
worldSearch.type = 'search';
worldSearch.placeholder = 'Search worlds, notes, return points, and exact seeds';
worldSearch.setAttribute('aria-label', worldSearch.placeholder);
worldSearch.setAttribute('aria-controls', 'worldlist');
$('worldlist').before(worldSearch);
const importButton = document.createElement('button');
importButton.type = 'button';
importButton.textContent = 'Import worlds';
const stopImport = document.createElement('button');
stopImport.type = 'button';
stopImport.textContent = 'Stop after current backup';
stopImport.hidden = true;
const backupPicker = document.createElement('input');
backupPicker.type = 'file';
backupPicker.multiple = true;
backupPicker.accept = '.json,.txt,.gz,application/json,text/plain,application/gzip';
backupPicker.hidden = true;
const importStatus = document.createElement('div');
importStatus.setAttribute('role', 'status');
importStatus.style.whiteSpace = 'pre-line';
const importResults = document.createElement('div');
const pastePanel = document.createElement('details');
const pasteLabel = document.createElement('summary');
pasteLabel.textContent = 'Paste a world backup';
const backupText = document.createElement('textarea');
backupText.setAttribute('aria-label', 'Wilderness backup JSON');
backupText.placeholder = 'Paste the contents of a Wilderness JSON backup';
backupText.spellcheck = false;
const restoreText = document.createElement('button');
restoreText.type = 'button';
restoreText.textContent = 'Restore pasted world';
restoreText.onclick = async () => {
  if (importButton.disabled) return;
  const text = backupText.value.trim();
  if (!text) {
    backupText.focus();
    return;
  }
  const file = new File([text], 'Pasted backup.json', { type: 'application/json' });
  if (await importSavedWorlds([file])) {
    if (backupText.value.trim() === text) {
      backupText.value = '';
      pastePanel.open = false;
    }
  }
};
pastePanel.append(pasteLabel, backupText, restoreText);
worldSearch.before(importButton, stopImport, backupPicker, pastePanel, importStatus, importResults);
importButton.onclick = () => backupPicker.click();
backupPicker.onchange = () => {
  const files = Array.from(backupPicker.files);
  backupPicker.value = '';
  importSavedWorlds(files);
};

function strandedLegacySave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw || raw === localStorage.getItem('llt_wilderness_world_legacy')) return null;
    return isWorldSave(JSON.parse(raw)) ? raw : null;
  } catch {
    return null;
  }
}
const legacyBackupButton = document.createElement('button');
legacyBackupButton.type = 'button';
legacyBackupButton.textContent = 'Download original legacy world';
importButton.after(legacyBackupButton);
legacyBackupButton.onclick = async () => {
  const raw = strandedLegacySave();
  if (!raw) {
    renderWorlds();
    return;
  }
  try {
    await exportWorldData(raw, 'Original legacy world');
  } catch {
    ui.toast('Download failed. The original legacy save is still on this device.');
  }
};

const worldSort = document.createElement('select');
worldSort.setAttribute('aria-label', 'Sort saved worlds');
worldSort.setAttribute('aria-controls', 'worldlist');
for (const [value, label] of [['recent', 'Recently saved'], ['oldestSave', 'Oldest save first'], ['firstAdded', 'First added on this device'], ['played', 'Most played'], ['leastPlayed', 'Least played'], ['size', 'Largest save data'], ['sizeAsc', 'Smallest save data'], ['name', 'Name A–Z']]) {
  worldSort.add(new Option(label, value));
}
const savedSort = settings.worldSort;
if (Array.from(worldSort.options).some(option => option.value === savedSort)) {
  worldSort.value = savedSort;
}
worldSearch.after(worldSort);
worldSort.addEventListener('change', () => {
  settings.worldSort = worldSort.value;
  saveSettings();
  renderWorldMatches();
});
const worldFilter = document.createElement('select');
worldFilter.setAttribute('aria-label', 'Filter saved worlds');
worldFilter.setAttribute('aria-controls', 'worldlist');
for (const [value, label] of [['all', 'All worlds'], ['s', 'Survival'], ['c', 'Creative'], ['pinned', 'Pinned worlds'], ['notes', 'With session notes']]) {
  worldFilter.add(new Option(label, value));
}
worldSort.after(worldFilter);
worldFilter.addEventListener('change', renderWorldMatches);

const playtimeSummary = document.createElement('div');
playtimeSummary.className = 'hint';
playtimeSummary.title = 'Each save includes its own recorded progress, including time inherited from copies or imports.';
worldFilter.after(playtimeSummary);

function formatPlayed(seconds) {
  if (seconds > 0 && seconds < 60) return '<1m';
  const minutes = Math.floor(seconds / 60);
  return minutes >= 60 ? Math.floor(minutes / 60) + 'h ' + minutes % 60 + 'm' : minutes + 'm';
}

function updatePlaytimeSummary(worlds) {
  const timed = worlds.filter(world => Number.isFinite(recordedPlaytime(world)));
  playtimeSummary.hidden = worlds.length < 2 || !timed.length;
  if (playtimeSummary.hidden) return;
  const total = timed.reduce((sum, world) => sum + world.played, 0);
  playtimeSummary.textContent = formatPlayed(total) + ' across ' + timed.length + ' of ' + worlds.length +
    ' visible saves with recorded time (includes copied progress)';
}

const compareWorldNames = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
// Entries are replaced when the world list reloads; keep measurements out of the saved index.
const measuredWorldBytes = new WeakMap();
function worldJsonBytes(world) {
  if (!measuredWorldBytes.has(world)) {
    let bytes = -1;
    try {
      const raw = localStorage.getItem('llt_wilderness_world_' + world.id);
      if (raw !== null) bytes = new Blob([raw]).size;
    } catch {
      // Keep the world available even when its data cannot be measured.
    }
    measuredWorldBytes.set(world, bytes);
  }
  return measuredWorldBytes.get(world);
}
function sortingBySize() {
  return worldSort.value === 'size' || worldSort.value === 'sizeAsc';
}
function savedWorldTime(world) {
  if (typeof world.date !== 'number' && typeof world.date !== 'string') return Infinity;
  const time = new Date(world.date).getTime();
  return Number.isFinite(time) ? time : Infinity;
}
function recordedPlaytime(world) {
  return Number.isFinite(world.played) && world.played >= 0 ? world.played : Infinity;
}
function compareWorlds(a, b) {
  if (sortingBySize()) {
    const left = worldJsonBytes(a);
    const right = worldJsonBytes(b);
    if ((left < 0) !== (right < 0)) return left < 0 ? 1 : -1;
    const sizeOrder = worldSort.value === 'sizeAsc' ? left - right : right - left;
    if (sizeOrder) return sizeOrder;
  }
  if (worldSort.value === 'firstAdded') {
    const left = Number.isFinite(a.addedAt) ? a.addedAt : Infinity;
    const right = Number.isFinite(b.addedAt) ? b.addedAt : Infinity;
    if (left !== right) return left < right ? -1 : 1;
  }
  if (worldSort.value === 'oldestSave') {
    const left = savedWorldTime(a);
    const right = savedWorldTime(b);
    if (left !== right) return left < right ? -1 : 1;
  }
  if (worldSort.value === 'leastPlayed') {
    const left = recordedPlaytime(a);
    const right = recordedPlaytime(b);
    if (left !== right) return left < right ? -1 : 1;
  }
  const pinOrder = Number(b.pinned === true) - Number(a.pinned === true);
  if (pinOrder) return pinOrder;
  if (worldSort.value === 'name') {
    const order = compareWorldNames.compare(a.name ?? 'World', b.name ?? 'World');
    if (order) return order;
  }
  if (worldSort.value === 'played') {
    const order = (b.played || 0) - (a.played || 0);
    if (order) return order;
  }
  if (worldSort.value === 'oldestSave') return 0;
  return (b.date || 0) - (a.date || 0);
}
let listedWorlds = [];
worldSearch.addEventListener('input', renderWorldMatches);

const sharedLandmark = readSharedLandmark(location.search);
function horizontalLandmarkDistance(player, point) {
  if (!point || !Number.isFinite(player?.x) || !Number.isFinite(player?.z)) return null;
  const blocks = Math.round(Math.hypot(point.x - Math.floor(player.x), point.z - Math.floor(player.z)));
  return Number.isSafeInteger(blocks) ? blocks : null;
}
function worldsForSeed(worlds, seed) {
  if (!Number.isSafeInteger(seed)) return [];
  const matches = [];
  const recent = [...worlds].sort((a, b) => (b.date || 0) - (a.date || 0));
  for (const world of recent) {
    if (Number.isSafeInteger(world.seed) && world.seed !== seed) continue;
    try {
      const save = JSON.parse(localStorage.getItem('llt_wilderness_world_' + world.id));
      if (isWorldSave(save) && save.seed === seed) matches.push({ ...world, distance: horizontalLandmarkDistance(save.player, sharedLandmark) });
    } catch {
      // An unreadable slot does not prevent resuming another copy.
    }
  }
  return matches;
}
const linkedSeedText = new URLSearchParams(location.search).get('seed');
const linkedSeed = /^-?\d+$/.test(linkedSeedText) ? Number(linkedSeedText) : NaN;
const resumeLinked = document.createElement('button');
resumeLinked.type = 'button';
resumeLinked.className = 'btn';
resumeLinked.style.display = 'none';
const linkedWorldPicker = document.createElement('select');
linkedWorldPicker.setAttribute('aria-label', 'Saved world to resume for this seed');
const landmarkPreview = document.createElement('p');
landmarkPreview.className = 'hint';
landmarkPreview.hidden = !sharedLandmark;
if (sharedLandmark) {
  const { name, x, y, z } = sharedLandmark;
  landmarkPreview.textContent = (name || 'Shared landmark') + ' · XYZ ' + [x, y, z].join(', ');
}
$('bNew').before(landmarkPreview, linkedWorldPicker, resumeLinked);
function updateLinkedResume() {
  const matches = worldsForSeed(listedWorlds, linkedSeed);
  const previous = linkedWorldPicker.value;
  linkedWorldPicker.replaceChildren();
  for (const world of matches) {
    const mode = world.mode === 'c' ? 'Creative' : 'Survival';
    const distance = world.distance === null ? '' : ' · ' + world.distance + (world.distance === 1 ? ' block' : ' blocks') + ' horizontally from landmark';
    linkedWorldPicker.add(new Option((world.name || 'World') + ' · ' + mode + distance, world.id));
  }
  if (matches.some(world => world.id === previous)) linkedWorldPicker.value = previous;
  linkedWorldPicker.hidden = matches.length < 2;
  resumeLinked.style.display = matches.length ? '' : 'none';
  resumeLinked.textContent = matches.length === 1
    ? 'Resume ' + (matches[0].name || 'World') + ' (shared seed)'
    : 'Resume selected world';
  resumeLinked.onclick = () => {
    const chosen = matches.find(world => world.id === linkedWorldPicker.value);
    if (!chosen || !worldsForSeed([chosen], linkedSeed).length) { renderWorlds(); return; }
    sound.init();
    startGame(true, chosen.id);
  };
}
const refreshWorlds = document.createElement('button');
refreshWorlds.type = 'button';
refreshWorlds.textContent = 'Refresh worlds changed in another tab';
refreshWorlds.hidden = true;
worldSearch.before(refreshWorlds);
window.addEventListener('storage', event => {
  if (game.state !== 'menu' || event.storageArea !== localStorage) return;
  const key = event.key;
  if (key === null || key === IDX_KEY || key === SAVE_KEY || key.startsWith('llt_wilderness_world_')) {
    refreshWorlds.hidden = false;
  }
});
refreshWorlds.onclick = () => {
  renderWorlds();
  (worldSearch.hidden ? $('bNew') : worldSearch).focus();
};

function savedReturnName(world) {
  if (typeof world.returnName === 'string') return world.returnName;
  try {
    const raw = localStorage.getItem('llt_wilderness_world_' + world.id);
    return returnPointName(JSON.parse(raw)?.returnPoint?.name);
  } catch {
    return '';
  }
}
function renderWorlds(preferredId) {
  refreshWorlds.hidden = true;
  const list = $('worldlist');
  const previous = document.activeElement;
  const hadFocus = list.contains(previous) && previous.matches('button.wb');
  const rowIndex = hadFocus ? Array.from(list.children).indexOf(previous.closest('.wrow')) : -1;
  listedWorlds = loadIndex();
  for (const world of listedWorlds) world.returnName = savedReturnName(world);
  legacyBackupButton.hidden = strandedLegacySave() === null;
  updateLinkedResume();
  worldSort.hidden = listedWorlds.length === 0;
  const hasCreative = listedWorlds.some(world => world.mode === 'c');
  const hasSurvival = listedWorlds.some(world => world.mode !== 'c');
  const hasNotes = listedWorlds.some(hasSessionNote);
  const hasPins = listedWorlds.some(world => world.pinned === true);
  worldFilter.hidden = !(hasCreative && hasSurvival) && !hasNotes && !hasPins;
  if (!hasPins && worldFilter.value === 'pinned') worldFilter.value = 'all';
  if (!hasNotes && worldFilter.value === 'notes') worldFilter.value = 'all';
  if (worldFilter.hidden) worldFilter.value = 'all';
  worldSearch.hidden = listedWorlds.length === 0;
  if (worldSearch.hidden) worldSearch.value = '';
  const preferred = preferredId && listedWorlds.find(world => world.id === preferredId);
  if (preferred) {
    if (!matchesWorldFilter(preferred, worldFilter.value)) worldFilter.value = 'all';
    if (!matchesWorldSearch(preferred, worldSearchTerms(worldSearch.value))) worldSearch.value = '';
  }
  renderWorldMatches();
  if (!hadFocus && !preferred) return;
  const playButtons = Array.from(list.querySelectorAll('button.play'));
  const selected = playButtons.find(button => button.dataset.id === (preferredId || previous?.dataset?.id));
  const nearby = playButtons[Math.min(rowIndex, playButtons.length - 1)];
  const fallback = worldSearch.hidden ? $('bNew') : worldSearch;
  (selected || nearby || fallback).focus();
}
function hasSessionNote(world) {
  return typeof world.note === 'string' && world.note.trim().length > 0;
}
function matchesWorldFilter(world, filter) {
  if (filter === 'pinned') return world.pinned === true;
  if (filter === 'notes') return hasSessionNote(world);
  return filter === 'all' || filter === (world.mode === 'c' ? 'c' : 's');
}
function searchableWorldText(value) {
  return String(value).toLowerCase().normalize('NFD')
    .replace(/(\p{Script=Latin})\p{M}+/gu, '$1').normalize('NFC');
}
function worldSearchTerms(query) {
  return searchableWorldText(query).trim().split(/\s+/u).filter(Boolean);
}
function matchesWorldSearch(world, terms) {
  if (!terms.length) return true;
  const name = searchableWorldText(world.name ?? 'World');
  const returnPoint = searchableWorldText(world.returnName ?? '');
  const seed = Number.isSafeInteger(world.seed) ? String(world.seed) : null;
  const note = searchableWorldText(world.note ?? '');
  return terms.every(term => note.includes(term) || name.includes(term) || returnPoint.includes(term) || seed === term);
}
function renderWorldMatches() {
  const el = $('worldlist');
  const terms = worldSearchTerms(worldSearch.value);
  const mode = worldFilter.value;
  const list = listedWorlds.filter(world => matchesWorldFilter(world, mode) && matchesWorldSearch(world, terms)).sort(compareWorlds);
  updatePlaytimeSummary(list);
  if (!list.length && listedWorlds.length) {
    el.innerHTML = '<div class="hint">No matching worlds. Adjust the search or world filter.</div>';
    return;
  }
  if (!list.length) { el.innerHTML = '<div class="hint">No saved worlds yet. Create a new one below.</div>'; return; }
  const canShareWorld = !!shareableWorldFile(new Blob(['{}']), 'World');
  const rows = list.map(world => {
    const name = String(world.name ?? 'World');
    const row = document.createElement('div');
    row.className = 'wrow';
    row.style.flexWrap = 'wrap';
    const info = document.createElement('div');
    info.className = 'wi';
    info.style.minWidth = '0';
    info.style.overflowWrap = 'anywhere';
    const title = document.createElement('b');
    title.textContent = name;
    const details = document.createElement('span');
    const date = new Date(savedWorldTime(world));
    const played = Number.isFinite(recordedPlaytime(world)) ? formatPlayed(world.played) + ' played · ' : '';
    details.textContent = (world.mode === 'c' ? 'Creative' : 'Survival') + ' · ' + played + (Number.isFinite(date.getTime()) ? date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Save date unknown');
    if (worldSort.value === 'firstAdded') {
      details.textContent += Number.isFinite(world.addedAt)
        ? ' · Added ' + new Date(world.addedAt).toLocaleDateString()
        : ' · Date added unknown';
    }
    if (Number.isSafeInteger(world.seed)) details.textContent += ' · Seed ' + world.seed;
    if (sortingBySize()) {
      const bytes = worldJsonBytes(world);
      details.textContent += bytes < 0 ? ' · Size unavailable' : ' · Save JSON: ' + bytes.toLocaleString() + ' bytes';
    }
    if (world.note) details.textContent += ' · Next session: ' + world.note;
    if (world.returnName) details.textContent += ' · Return point: ' + world.returnName;
    const backupDate = backupTimestamp(world.backupExportedAt);
    if (backupDate) details.textContent += ' · Restored from backup dated ' + backupDate.toLocaleString();
    info.append(title, details);
    row.append(info);
    const manage = document.createElement('details');
    manage.style.flexBasis = '100%';
    const summary = document.createElement('summary');
    summary.textContent = 'Manage world';
    summary.setAttribute('aria-label', 'Manage ' + name);
    const actions = document.createElement('div');
    actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-top:8px';
    manage.append(summary, actions);
    for (const [action, label] of [['play', 'Play'], ['pin', world.pinned === true ? 'Unpin' : 'Pin'], ['copy', 'Copy'], ['practice', 'Create creative practice copy'], ['survivalcopy', 'Create survival copy with gear'], ['emptycopy', 'Create survival copy without gear'], ['seed', 'Copy seed link'], ['shareseed', 'Share terrain seed'], ['returnlink', 'Copy return point link'], ['replay', 'Use seed for new world'], ['export', 'Export'], ['copybackup', 'Copy backup text'], ['gzip', 'Download compressed backup'], ['share', 'Share file'], ['note', world.note ? 'Edit session note' : 'Add session note'], ['rename', 'Rename'], ['del', 'Delete']]) {
      if ((action === 'survivalcopy' || action === 'emptycopy') && world.mode !== 'c') continue;
      if (action === 'practice' && world.mode === 'c') continue;
      if (action === 'copybackup' && !navigator.clipboard?.writeText) continue;
      if (action === 'gzip' && !supportsGzipBackup) continue;
      if (action === 'share' && !canShareWorld) continue;
      if (action === 'returnlink' && !world.returnName) continue;
      if (action === 'shareseed' && typeof navigator.share !== 'function') continue;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'wb ' + action;
      button.dataset.id = world.id;
      button.textContent = label;
      button.setAttribute('aria-label', label + ' ' + name);
      if (action === 'del' && world.pinned === true) {
        button.disabled = true;
        button.title = 'Unpin this world to delete it';
        button.setAttribute('aria-label', button.title);
      }
      (action === 'play' ? row : actions).append(button);
    }
    row.append(manage);
    return row;
  });
  el.replaceChildren(...rows);
}
$('worldlist').addEventListener('click', (e) => {
  const b = e.target.closest('.wb'); if (!b) return; const id = b.dataset.id;
  if (b.classList.contains('play')) { sound.init(); startGame(true, id); }
  else if (b.classList.contains('pin')) toggleWorldPin(id);
  else if (b.classList.contains('share')) exportSavedWorld(id, 'share');
  else if (b.classList.contains('gzip')) exportSavedWorld(id, 'gzip');
  else if (b.classList.contains('copybackup')) exportSavedWorld(id, 'clipboard');
  else if (b.classList.contains('export')) exportSavedWorld(id);
  else if (b.classList.contains('replay')) prepareSeedReplay(id);
  else if (b.classList.contains('seed')) shareSavedSeedLink(id);
  else if (b.classList.contains('returnlink')) copySavedReturnLink(id);
  else if (b.classList.contains('shareseed')) shareSavedSeedLink(id, true);
  else if (b.classList.contains('copy')) copySavedWorld(id);
  else if (b.classList.contains('practice')) copySavedWorld(id, 'c');
  else if (b.classList.contains('emptycopy')) copySavedWorld(id, 's', true);
  else if (b.classList.contains('survivalcopy')) copySavedWorld(id, 's');
  else if (b.classList.contains('note')) editWorldNote(id);
  else if (b.classList.contains('rename')) renameSavedWorld(id);
  else if (b.classList.contains('del')) deleteSavedWorld(id);
});
renderWorlds();
$('bNew').onclick = () => { sound.init(); startGame(false); };

// ---------------------------------------------------------------- save / load
function snapshotWorld() {
  const edits = {}; for (const [k, m] of game.world.edits) { const a = []; for (const [i, v] of m) a.push(i, v); edits[k] = a; }
  return {
    seed: game.world.seed, mode: settings.mode, diff: settings.diff, tod: game.env.tod, edits, containers: ui.serialize(),
    lastSurfaceDeath: deathSites.get(game.world),
    returnPoint: returnPoints.get(game.world),
    previousReturnPoint: previousReturnPoints.get(game.world),
    player: { x: player.x, y: player.y, z: player.z, yaw: player.yaw, pitch: player.pitch, health: player.health, hunger: player.hunger, sat: player.sat, inv: player.inv, sel: player.sel, spawn: player.spawn, flying: player.flying, armor: player.armor },
    frontier: {...frontier,charge:expeditionCharge}, adv: [...game.adv], played: basePlayed + game.time,
  };
}

let lastWorldPayload = null;
function saveGame(asCopy = false) {
  if (!game.world || !currentId) return false;
  try {
    const targetId = asCopy ? 'w' + crypto.randomUUID() : currentId;
    const key = 'llt_wilderness_world_' + targetId;
    const existing = loadIndex();
    const storedPayload = localStorage.getItem(key);
    if (storedPayload !== (asCopy ? null : lastWorldPayload)) {
      const message = 'This saved world changed in another tab. Use the pause menu to save this session as a separate world or download it.';
      if (saveStatus.textContent !== message) ui.toast(message);
      saveCopy.hidden = false;
      saveStatus.textContent = message;
      return false;
    }
    const previous = existing.find(w => w.id === targetId);
    const name = asCopy ? availableWorldName(existing, 'Copy of ' + currentName) : previous?.name ?? currentName;
    const savedAt = new Date();
    const payload = JSON.stringify({ ...snapshotWorld(), worldName: name, savedAt: savedAt.getTime() });
    const idx = existing.filter((w) => w.id !== targetId); idx.push({ ...previous, addedAt: previous || storedPayload !== null ? previous?.addedAt : savedAt.getTime(), id: targetId, name, returnName: returnPointName(returnPoints.get(game.world)?.name), seed: game.world.seed, date: savedAt.getTime(), mode: settings.mode, played: Math.round(basePlayed + game.time) });
    localStorage.setItem(key, payload);
    if (!saveIndex(idx)) {
      if (storedPayload === null && localStorage.getItem(key) === payload) {
        localStorage.removeItem(key);
      } else if (!asCopy && storedPayload !== null) {
        // The existing world is still reachable. Retry its metadata on the next save.
        lastWorldPayload = payload;
      }
      throw new Error('World index write failed');
    }
    currentId = targetId;
    currentName = name;
    lastWorldPayload = payload;
    saveCopy.hidden = true;
    saveStatus.textContent = 'Last saved on this device at ' + savedAt.toLocaleTimeString() + '.';
    return true;
  } catch (e) {
    saveStatus.textContent = 'Save failed. Keep this tab open and download the current world as a backup.';
    ui.toast('Save failed. Keep this tab open and choose Download current world in the pause menu.');
    return false;
  }
}
setInterval(() => { if (game.state === 'play' && !player.dead) saveGame(); }, 30000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'hidden' || game.state !== 'play' || player.dead) return;
  if (!game.paused && !ui.isOpen) showPause(true);
  saveGame();
});
window.addEventListener('beforeunload', event => {
  if (game.state !== 'play' || player.dead || saveGame()) return;
  event.preventDefault();
  event.returnValue = true;
});

// ---------------------------------------------------------------- start
let currentName = 'World', basePlayed = 0;
const worldNameRow = document.createElement('label');
worldNameRow.className = 'opt';
const worldNameLabel = document.createElement('span');
worldNameLabel.textContent = 'World name';
const worldNameInput = document.createElement('input');
worldNameInput.type = 'text';
worldNameInput.placeholder = 'Automatic';
worldNameInput.maxLength = 100;
worldNameRow.append(worldNameLabel, worldNameInput);
$('mSeed').closest('.opt').before(worldNameRow);
function startGame(cont, id) {
  let loadedPayload = null;
  let save = null;
  if (cont) {
    try {
      loadedPayload = localStorage.getItem('llt_wilderness_world_' + id);
      save = JSON.parse(loadedPayload);
    } catch {}
  }
  if(cont&&!isWorldSave(save)){ui.toast('World save is invalid; original data preserved');return;}
  saveCopy.hidden = true;
  lastWorldPayload = loadedPayload;
  saveStatus.textContent = save ? 'Opened a saved world. No new save this session yet.' : 'This world has not been saved yet.';
  frontier=Object.assign({xp:0,regions:[],kills:0,crafted:0,rest:0},save?.frontier||{});expeditionCharge=save?.frontier?.charge||0;updateExpedition();
  const seedStr = $('mSeed').value.trim();
  let seed = save ? save.seed : (seedStr ? (/^-?\d+$/.test(seedStr) ? parseInt(seedStr, 10) : [...seedStr].reduce((a, c) => (Math.imul(a, 31) + c.charCodeAt(0)) | 0, 7)) : Math.floor(Math.random() * 1e9));
  if (save) { settings.mode = save.mode==='c'?'c':'s'; settings.diff = [0,1,2].includes(save.diff)?save.diff:1; currentId = id; basePlayed = save.played || 0; const m = loadIndex().find((w) => w.id === id); currentName = m ? m.name : 'World'; }
  else {
    basePlayed = 0;
    currentId = 'w' + Date.now().toString(36);
    const defaultName = seedStr ? 'Seed ' + seedStr.slice(0, 18) : '';
    currentName = availableWorldName(loadIndex(), worldNameInput.value.trim() || defaultName);
  }
  game.difficulty = [0, 1, 1.5][settings.diff];
  if (touchMode) { try { document.documentElement.requestFullscreen && Promise.resolve(document.documentElement.requestFullscreen()).catch(()=>{}); if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {}); } catch (e) {} }
  $('menu').style.display = 'none'; $('loading').style.display = 'flex'; game.state = 'loading'; disposeMenuWorld(); camera.fov = settings.fov; camera.updateProjectionMatrix();
  const world = game.world = new World(seed, scene, mats);
  world.setRadius(settings.render); world.maxGen = touchMode ? 2 : 6; world.maxMesh = touchMode ? 2 : 6;
  world.onFall = (x, y, z, id) => game.falling.push(new FallingBlock(game, id, x, y, z));
  world.onChunkNew = (c) => {
    if (c.loot) for (const l of c.loot) { const k = l.x + ',' + l.y + ',' + l.z; if (ui.containers.has(k)) continue; const slots = new Array(27).fill(null); for (const it of l.items.slice(0,27)) { let i = Math.floor(Math.random() * 27); while (slots[i]) i = (i + 1) % 27; slots[i] = { id: it.id, n: it.n }; } ui.containers.set(k, { type: 'chest', slots }); }
    if (!c.spawns) return; for (const s of c.spawns) if (game.mobs.length < 60) game.mobs.push(new Mob(game, s.kind, s.x, s.y, s.z)); };
  if (save) {
    for (const [point, markers] of [[save.returnPoint, returnPoints], [save.previousReturnPoint, previousReturnPoints], [save.lastSurfaceDeath, deathSites]]) {
      if (point && [point.x, point.y, point.z].every(Number.isSafeInteger)) {
        const restored = { x: point.x, y: point.y, z: point.z };
        const name = returnPointName(point.name);
        if (name && markers !== deathSites) restored.name = name;
        markers.set(world, restored);
      }
    }
    for (const k in save.edits) { const a = save.edits[k], m = new Map(); if(!Array.isArray(a)||!Number.isFinite(+k))continue; for (let i = 0; i < a.length; i += 2) m.set(a[i], a[i + 1]); world.edits.set(+k, m); }
    ui.restore(save.containers); Object.assign(player, save.player); player.inv = save.player.inv; game.env.tod = Number.isFinite(save.tod)?save.tod:.05; game.adv = new Set(Array.isArray(save.adv)?save.adv:[]);
  } else {
    const sp = world.gen.findSpawn(); player.x = sp.x; player.y = sp.y; player.z = sp.z; player.spawn = { x: sp.x, y: sp.y, z: sp.z };
    game.env.tod = 0.05;
  }
  player.creative = settings.mode === 'c'; player.flying = false;
  if (!save) { ui.toast('Skyflight: F or double-tap jump to fly'); }
  if (![player.x,player.y,player.z].every(Number.isFinite)) { const sp=world.gen.findSpawn(); player.x=sp.x;player.y=sp.y;player.z=sp.z;player.spawn={x:sp.x,y:sp.y,z:sp.z}; }
  const px = player.x, pz = player.z; const need = touchMode ? 1 : 2; let frames = 0;
  const prime = () => {
    try { world.update(px, pz, touchMode ? 2 : 6); world.flushUrgent(touchMode ? 2 : 6); } catch(err) { console.error('World generation failed',err); $('loading').querySelector('h2')?.replaceChildren('World generation failed'); const msg=document.createElement('p');msg.textContent=String(err.message||err);$('loading').append(msg);const retry=document.createElement('button');retry.textContent='Reload game';retry.onclick=()=>location.reload();$('loading').append(retry);return; }
    let ok = 0, total = 0;
    for (let dz = -need; dz <= need; dz++) for (let dx = -need; dx <= need; dx++) { if (Math.hypot(dx, dz) > need + 0.3) continue; total++; const c = world.getChunk(Math.floor(px / 16) + dx, Math.floor(pz / 16) + dz); if (c && c.meshed) ok++; }
    $('bar').firstChild.style.width = (ok / total * 100) + '%';
    if (ok < total && frames++ < 2000) { requestAnimationFrame(prime); return; }
    if (!save) {
      // find open ground: not under a tree canopy
      const cx0 = Math.floor(player.x), cz0 = Math.floor(player.z); let best = null;
      search: for (let r = 0; r < 14; r++) for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
        const x = cx0 + dx, z = cz0 + dz; let y = CH - 1;
        while (y > 0 && !world.getBlock(x, y, z)) y--;
        const top = world.getBlock(x, y, z);
        if (top === B.LEAVES || top === B.LOG || top === B.WATER || top === B.ICE || top === B.CACTUS || y <= SEA + 1) continue;
        if (B.SHAPE[top] === 1) { y--; }
        let cramped = false; for (let ax = -2; ax <= 2 && !cramped; ax++) for (let az = -2; az <= 2 && !cramped; az++) for (let ay = 1; ay <= 4; ay++) { const nb = world.getBlock(x + ax, y + ay, z + az); if (nb === B.LEAVES || nb === B.LOG) { cramped = true; break; } }
        if (cramped) continue;
        best = { x: x + 0.5, y: y + 1, z: z + 0.5 }; break search;
      }
      if (best) { player.x = best.x; player.y = best.y; player.z = best.z; }
    }
    let guard = 0; while (world.collides(player.x, player.y, player.z, player.hw, player.h) && guard++ < 100) player.y += 1;
    if (!save) { player.spawn = { x: player.x, y: player.y, z: player.z }; }
    world.maxGen = 1; world.maxMesh = 2;
    $('loading').style.display = 'none'; $('hud').style.display = 'block'; game.state = 'play'; if (touchMode) initTouch(game, player, ui, { pause: () => showPause(true), settings }); last = performance.now();
    ui.dirtyInv = true; game.requestPointer();
    if (!save) ui.toast(player.creative ? 'Welcome to Wilderness (Creative)' : 'Survive. Punch a tree to begin.');
    if (!save && !player.creative) ui.toast('Press E for inventory & crafting');
    // Commit the resolved spawn before the first periodic autosave.
    if (!save) saveGame();
  };
  requestAnimationFrame(prime);
}

// ---------------------------------------------------------------- hostile spawning
let spawnT = 0, cropT = 1;
function trySpawnHostile() {
  if (game.difficulty <= 0) return;
  const w = game.world; let n = 0; for (const m of game.mobs) if (!m.sp.passive && !m.dead) n++;
  if (n >= 8 * game.difficulty) return;
  for (let tries = 0; tries < 6; tries++) {
    const a = Math.random() * 6.283, d = 18 + Math.random() * 22, x = Math.floor(player.x + Math.cos(a) * d), z = Math.floor(player.z + Math.sin(a) * d);
    if (!w.loaded(x, z)) continue;
    let y = Math.min(CH - 3, Math.floor(player.y) + 14), found = -1;
    for (; y > Math.max(2, Math.floor(player.y) - 20); y--) if (B.SOLID[w.getBlock(x, y - 1, z)] && !B.SOLID[w.getBlock(x, y, z)] && !B.SOLID[w.getBlock(x, y + 1, z)] && w.getBlock(x, y, z) !== B.WATER) { found = y; break; }
    if (found < 0) continue;
    const lv = w.getLight(x, found, z), sk = Math.pow((lv >> 4) / 15, 1.55) * game.env.dayLight, bk = (lv & 15) / 15;
    if (Math.max(sk, bk * 0.9) > 0.22) continue;
    const r = Math.random(), kind = r < 0.36 ? 'zombie' : r < 0.58 ? 'skeleton' : r < 0.8 ? 'creeper' : 'spider';
    game.mobs.push(new Mob(game, kind, x + 0.5, found + 0.05, z + 0.5)); return;
  }
}

// ---------------------------------------------------------------- main loop
let last = performance.now(), fpsAcc = 0, fpsN = 0, fps = 0, camY = 1.62, fovNow = settings.fov, rollNow = 0;
const input = { fwd: 0, strafe: 0, jump: false, sneak: false, sprint: false, left: false, right: false, rightPressed: false };
// Unified field dashboard: secondary actions no longer float across the game.
const fieldDock=document.createElement('aside');fieldDock.id='field-dock';fieldDock.hidden=true;
const fieldToggle=document.createElement('button');fieldToggle.textContent='Field kit';fieldToggle.setAttribute('aria-expanded','false');
const fieldBody=document.createElement('div');fieldBody.hidden=true;fieldBody.className='field-body';
function parseLandmarkCoordinates(text) {
  const parts = text.trim().split(/\s*,\s*|\s+/);
  if (parts.length !== 3 || !parts.every(part => /^-?\d+$/.test(part))) return null;
  const [x, y, z] = parts.map(Number);
  return [x, y, z].every(Number.isSafeInteger) ? { x, y, z } : null;
}
function readSharedLandmark(search) {
  const params = new URLSearchParams(search);
  const seedText = params.get('seed') || '';
  const point = parseLandmarkCoordinates(params.get('landmark') || '');
  const seed = Number(seedText);
  if (!point || !/^-?\d+$/.test(seedText) || !Number.isSafeInteger(seed)) return null;
  const name = returnPointName(params.get('place'));
  if (name) point.name = name;
  return { seed, ...point };
}
const landmarkPanel = document.createElement('div');
landmarkPanel.className = 'field-item';
landmarkPanel.hidden = true;
fieldBody.prepend(landmarkPanel);
const landmarkCue = document.createElement('span');
landmarkCue.style.cssText = 'display:block;font-size:.85em';
fieldToggle.append(landmarkCue);
const compassOption = document.createElement('label');
compassOption.className = 'opt';
const compassLabel = document.createElement('span');
compassLabel.textContent = 'Show landmark compass during play';
const compassCheckbox = document.createElement('input');
compassCheckbox.type = 'checkbox';
compassCheckbox.checked = settings.showLandmarkCompass !== false;
compassOption.append(compassLabel, compassCheckbox);
$('pSens').closest('.opt').after(compassOption);
function applyCompassVisibility() {
  landmarkCue.style.display = compassCheckbox.checked ? 'block' : 'none';
}
applyCompassVisibility();
compassCheckbox.onchange = () => {
  settings.showLandmarkCompass = compassCheckbox.checked;
  applyCompassVisibility();
  saveSettings();
};

// Each loaded world owns its marker. The world save carries it across sessions.
const returnPoints = new WeakMap();
const previousReturnPoints = new WeakMap();
function rememberReturnPoint(world, next) {
  const point = returnPoints.get(world);
  if (point && (point.x !== next?.x || point.y !== next?.y || point.z !== next?.z)) {
    previousReturnPoints.set(world, point);
  }
}
const returnButton = document.createElement('button');
returnButton.type = 'button';
returnButton.className = 'field-item';
returnButton.textContent = 'Mark return point';
fieldBody.append(returnButton);
returnButton.onclick = () => {
  const world = game.world;
  if (!world || orbit.active || player.dead) return;
  if (returnPoints.has(world)) {
    rememberReturnPoint(world, null);
    returnPoints.delete(world);
    followingShared.delete(world);
  } else {
    const coords = [player.x, player.y, player.z].map(Math.floor);
    if (!coords.every(Number.isSafeInteger)) return;
    const [x, y, z] = coords;
    returnPoints.set(world, { x, y, z });
  }
  updateLandmarkDirections();
};
function returnPointName(value) {
  return typeof value === 'string' ? Array.from(value.trim().replace(/\s+/g, ' ')).slice(0, 32).join('') : '';
}
const renamePoint = document.createElement('button');
renamePoint.type = 'button';
renamePoint.className = 'field-item';
renamePoint.textContent = 'Name return point';
renamePoint.hidden = true;
fieldBody.append(renamePoint);
renamePoint.onclick = () => {
  const point = returnPoints.get(game.world);
  if (!point || orbit.active) return;
  const answer = window.prompt('Return point name (blank to clear)', point.name || '');
  if (answer === null) return;
  const name = returnPointName(answer);
  if (name) point.name = name;
  else delete point.name;
  updateLandmarkDirections();
};
const followingShared = new WeakSet();
function pastedBlockPosition(text) {
  const input = text.trim();
  const teleport = /^\/execute\s+in\s+minecraft:overworld\s+run\s+tp\s+@s\s+(.+)$/i.exec(input);
  let fields;
  if (teleport) {
    fields = teleport[1].trim().split(/\s+/);
    if (fields.length !== 3 && fields.length !== 5) return null;
  } else {
    const labelled = /^x\s*:\s*([^,\s]+)[,\s]+y\s*:\s*([^,\s]+)[,\s]+z\s*:\s*([^,\s]+)$/i.exec(input);
    fields = labelled ? labelled.slice(1) : input.split(/\s*,\s*|\s+/);
    if (fields.length !== 3) return null;
  }
  if (!fields.every(field => /^[+-]?\d+(?:\.\d+)?$/.test(field))) return null;
  const [x, y, z] = fields.slice(0, 3).map(field => Math.floor(Number(field)));
  return [x, y, z].every(Number.isSafeInteger) ? { x, y, z } : null;
}
function parseJourneyMapPoint(input, fallbackY) {
  if (!input.endsWith(']')) return null;
  const fields = new Map();
  for (const pair of input.slice(1, -1).split(',')) {
    const match = /^(x|y|z|dim|name)\s*:\s*([^\[\]\r\n]+)$/i.exec(pair.trim());
    if (!match) return null;
    const key = match[1].toLowerCase();
    if (fields.has(key)) return null;
    fields.set(key, match[2].trim());
  }
  if (fields.has('dim') && fields.get('dim') !== '0') return null;
  if (!fields.has('y') && Number.isSafeInteger(fallbackY)) fields.set('y', String(fallbackY));
  const axes = ['x', 'y', 'z'].map(key => fields.get(key));
  if (!axes.every(value => /^-?\d+$/.test(value))) return null;
  const point = parseLandmarkCoordinates(axes.join(','));
  const name = returnPointName(fields.get('name'));
  if (point && name) point.name = name;
  return point;
}
function parsePastedLandmark(text, fallbackY) {
  const input = text.trim();
  // Chat clients often prefix the waypoint with a timestamp and a player name.
  const waypoints = input.match(/\[\s*(?:x|y|z|name|dim)\s*:[^[\]\r\n]*\]/gi) || [];
  if (waypoints.length) {
    if (waypoints.length !== 1 || /https?:\/\//i.test(input)) return null;
    return parseJourneyMapPoint(waypoints[0], fallbackY);
  }
  const coords = pastedBlockPosition(text);
  if (coords) return coords;
  // Clipboard and native shares both include the terrain URL as a separate token.
  const links = text.trim().split(/\s+/).filter(word => /^https?:\/\//i.test(word));
  if (links.length !== 1) return null;
  try {
    const url = new URL(links[0]);
    if (url.origin !== location.origin || url.pathname !== location.pathname) return null;
    return readSharedLandmark(url.search);
  } catch {
    return null;
  }
}
const enterPoint = document.createElement('button');
enterPoint.type = 'button';
enterPoint.className = 'field-item';
enterPoint.textContent = 'Set return point by coordinates';
fieldBody.append(enterPoint);
enterPoint.onclick = () => {
  const world = game.world;
  if (!world || orbit.active || player.dead) return;
  const current = returnPoints.get(world);
  const answer = window.prompt('Paste XYZ coordinates, an Overworld F3+C position or JourneyMap chat message (XZ uses your current elevation), or a Wilderness landmark link or message', current ? [current.x, current.y, current.z].join(', ') : '');
  if (answer === null) return;
  const point = parsePastedLandmark(answer, Math.floor(player.y));
  if (!point) {
    ui.toast('Enter absolute XYZ coordinates, an Overworld F3+C position or JourneyMap chat message (XZ uses your current elevation), or a Wilderness landmark link.');
    return;
  }
  if (point.seed !== undefined && point.seed !== world.seed) {
    ui.toast('This landmark belongs to terrain seed ' + point.seed + '. Open its link to explore that terrain.');
    return;
  }
  followReturnPoint(world, point);
};
function followReturnPoint(world, point) {
  rememberReturnPoint(world, point);
  const current = returnPoints.get(world);
  if (!current || current.x !== point.x || current.y !== point.y || current.z !== point.z) {
    returnPoints.set(world, { x: point.x, y: point.y, z: point.z });
  }
  const destination = returnPoints.get(world);
  const name = returnPointName(point.name);
  if (name && !destination.name) destination.name = name;
  followingShared.delete(world);
  updateLandmarkDirections();
}
const followSpawn = document.createElement('button');
followSpawn.type = 'button';
followSpawn.className = 'field-item';
followSpawn.textContent = 'Set return point to respawn location';
fieldBody.append(followSpawn);
followSpawn.onclick = () => {
  const world = game.world;
  if (!world || orbit.active || player.dead) return;
  const spawn = player.spawn;
  if (!spawn || ![spawn.x, spawn.y, spawn.z].every(Number.isFinite)) {
    ui.toast('Respawn location is unavailable.');
    return;
  }
  followReturnPoint(world, { x: Math.floor(spawn.x), y: Math.floor(spawn.y), z: Math.floor(spawn.z) });
};
const followDeath = document.createElement('button');
followDeath.type = 'button';
followDeath.className = 'field-item';
followDeath.textContent = 'Follow last world death site';
followDeath.hidden = true;
fieldBody.append(followDeath);
followDeath.onclick = () => {
  const point = deathSites.get(game.world);
  if (point && !orbit.active && !player.dead) followReturnPoint(game.world, point);
};
const restorePoint = document.createElement('button');
restorePoint.type = 'button';
restorePoint.className = 'field-item';
restorePoint.textContent = 'Restore previous return point';
restorePoint.hidden = true;
fieldBody.append(restorePoint);
restorePoint.onclick = () => {
  const world = game.world;
  const point = previousReturnPoints.get(world);
  if (!point || orbit.active || player.dead) return;
  const current = returnPoints.get(world);
  if (current) previousReturnPoints.set(world, current);
  else previousReturnPoints.delete(world);
  returnPoints.set(world, point);
  followingShared.delete(world);
  updateLandmarkDirections();
};
const keepShared = document.createElement('button');
keepShared.type = 'button';
keepShared.className = 'field-item';
keepShared.textContent = 'Use shared landmark as return point';
keepShared.hidden = true;
fieldBody.append(keepShared);
keepShared.onclick = () => {
  const world = game.world;
  if (!world || !sharedLandmark || world.seed !== sharedLandmark.seed || orbit.active || player.dead) return;
  followReturnPoint(world, sharedLandmark);
};
const switchTarget = document.createElement('button');
switchTarget.type = 'button';
switchTarget.className = 'field-item';
switchTarget.hidden = true;
fieldBody.append(switchTarget);
switchTarget.onclick = () => {
  const world = game.world;
  if (!returnPoints.has(world) || world.seed !== sharedLandmark?.seed || orbit.active) return;
  if (followingShared.has(world)) followingShared.delete(world);
  else followingShared.add(world);
  updateLandmarkDirections();
};
function landmarkBearing(dx, dy, dz, yaw, label = 'Landmark') {
  const elevation = Math.abs(dy) + (dy > 0 ? ' above' : ' below');
  if (dx === 0 && dz === 0) return dy === 0 ? label + ' reached' : label + ' ' + elevation;
  // Forward at zero yaw is −Z. Increasing yaw turns the camera left.
  const heading = Math.atan2(dx, -dz);
  const sector = angle => ((Math.round(angle / (Math.PI / 4)) % 8) + 8) % 8;
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const arrows = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'];
  const distance = Math.round(Math.hypot(dx, dz));
  const bearing = label + ' ' + arrows[sector(heading + yaw)] + ' ' + directions[sector(heading)] + ' ' + distance + (distance === 1 ? ' block' : ' blocks');
  return dy === 0 ? bearing : bearing + ' · ' + elevation;
}
function updateLandmarkDirections() {
  const returnPoint = returnPoints.get(game.world);
  followDeath.hidden = !deathSites.has(game.world) || orbit.active || player.dead;
  const previous = previousReturnPoints.get(game.world);
  restorePoint.hidden = !previous || orbit.active || player.dead;
  if (!restorePoint.hidden) {
    const destination = previous.name || [previous.x, previous.y, previous.z].join(', ');
    const action = (returnPoint ? 'Switch return point to ' : 'Restore return point at ') + destination;
    if (restorePoint.textContent !== action) restorePoint.textContent = action;
  }
  copyReturnPoint.hidden = !returnPoint;
  renamePoint.hidden = !returnPoint || orbit.active;
  const shared = game.world?.seed === sharedLandmark?.seed ? sharedLandmark : null;
  const alreadyMarked = shared && returnPoint && shared.x === returnPoint.x && shared.y === returnPoint.y && shared.z === returnPoint.z;
  keepShared.hidden = !shared || orbit.active || player.dead || Boolean(alreadyMarked && (returnPoint.name || !shared.name));
  const target = shared && followingShared.has(game.world) ? shared : returnPoint || shared;
  switchTarget.hidden = !(shared && returnPoint) || orbit.active;
  if (!switchTarget.hidden) {
    switchTarget.textContent = target === shared ? 'Follow return point' : 'Follow shared landmark';
  }
  const label = returnPoint ? 'Clear return point' : 'Mark return point';
  if (returnButton.textContent !== label) returnButton.textContent = label;
  landmarkPanel.hidden = !target || orbit.active;
  if (landmarkPanel.hidden) {
    landmarkCue.textContent = '';
    return;
  }
  const { x, y, z } = target;
  const dx = x - Math.floor(player.x);
  const dy = y - Math.floor(player.y);
  const dz = z - Math.floor(player.z);
  const destination = target.name || (target === returnPoint ? 'Return point' : 'Shared landmark');
  landmarkCue.textContent = landmarkBearing(dx, dy, dz, player.yaw, destination);
  const steps = [];
  if (dx) steps.push(Math.abs(dx) + (dx > 0 ? ' toward +X' : ' toward −X'));
  if (dz) steps.push(Math.abs(dz) + (dz > 0 ? ' toward +Z' : ' toward −Z'));
  if (dy) steps.push(Math.abs(dy) + (dy > 0 ? ' up' : ' down'));
  landmarkPanel.textContent = destination + ' · ' + (steps.join(', ') || 'You are here');
}
function addDiscoveryButton(label, getPosition, nativeShare = false, parent = fieldBody) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'field-item';
  button.textContent = label;
  parent.append(button);
  button.onclick = async () => {
    if (!game.world || !Number.isSafeInteger(game.world.seed)) return;
    const link = terrainSeedURL(game.world.seed);
    let message = link.href;
    if (getPosition) {
      const point = getPosition();
      if (!point) return;
      const coords = [point.x, point.y, point.z].map(Math.floor);
      if (orbit.active || !coords.every(Number.isSafeInteger)) {
        ui.toast('Return to terrain to copy landmark directions');
        return;
      }
      link.searchParams.set('landmark', coords.join(','));
      if (point === returnPoints.get(game.world) && point.name) link.searchParams.set('place', point.name);
      message = 'Wilderness Expeditions · XYZ ' + coords.join(', ') + '\n' + link.href;
    }
    if (nativeShare) {
      try {
        await navigator.share({ title: 'Wilderness Expeditions', text: 'XYZ ' + link.searchParams.get('landmark'), url: link.href });
        return;
      } catch (error) {
        if (error?.name === 'AbortError') return;
        // A browser may expose sharing but block it in an embedded game.
      }
    }
    try {
      await navigator.clipboard.writeText(message);
      ui.toast(getPosition ? 'Landmark directions copied' : 'Terrain seed link copied');
    } catch {
      window.prompt(nativeShare ? 'Copy landmark directions' : label, message);
    }
  };
  return button;
}
addDiscoveryButton('Copy terrain seed link');
addDiscoveryButton('Copy landmark directions', () => player);
if (typeof navigator.share === 'function') {
  addDiscoveryButton('Share current landmark', () => player, true);
}
const copyReturnPoint = addDiscoveryButton('Copy return point directions', () => returnPoints.get(game.world));
copyReturnPoint.hidden = true;
let thirdPerson = LOCAL_AVATAR_ENABLED && settings.cameraPerspective === 'third';
let blasterCooldown=0,blasterAmmo=20,reloadTime=0,fireHeld=false;
const hero=new THREE.Group();scene.add(hero);hero.visible=false;
// Dedicated avatar lighting: isolated layer prevents lighting the voxel world.

// Original stylized expedition ranger, smooth sculpted proportions and layered apparel.
const heroGeo=new THREE.BoxGeometry(1,1,1),heroArmorGeo=new THREE.SphereGeometry(1,24,16),heroCapsule=new THREE.CapsuleGeometry(.5,1,8,16);
const heroMats=[0x283a50,0x168d9b,0xc99a75,0x17212e,0xffb54c,0xe8f3ed,0x34231e,0x597c91,0x9b3f36].map((color,i)=>new THREE.ShaderMaterial({uniforms:{tint:{value:new THREE.Color(color)}},vertexShader:'varying vec3 n; void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'uniform vec3 tint; varying vec3 n; void main(){vec3 N=normalize(n);float key=max(0.0,dot(N,normalize(vec3(-0.5,0.8,0.7))));float rim=pow(1.0-abs(N.z),3.0);gl_FragColor=vec4(pow(max(vec3(0.0),tint*(0.48+0.65*key)+vec3(0.08,0.13,0.17)*rim),vec3(0.4545)),1.0);}',toneMapped:false}));
function sculpt(geo,x,y,z,w,h,d,m,parent=hero){const o=new THREE.Mesh(geo,heroMats[m]);o.position.set(x,y,z);o.scale.set(w,h,d);parent.add(o);return o;}
const armor=(x,y,z,w,h,d,m,parent=hero)=>sculpt(heroArmorGeo,x,y,z,w,h,d,m,parent);
const heroPart=(x,y,z,w,h,d,m,parent=hero)=>sculpt(heroGeo,x,y,z,w,h,d,m,parent);
const capsule=(x,y,z,w,h,d,m,parent=hero)=>sculpt(heroCapsule,x,y,z,w,h,d,m,parent);
armor(0,1.23,0,.32,.36,.19,1);armor(0,.99,0,.23,.22,.16,0);armor(0,.82,0,.25,.16,.17,0);
capsule(0,1.53,0,.14,.11,.14,2);armor(0,1.72,0,.175,.23,.16,2);armor(0,1.64,-.035,.145,.13,.14,2);armor(0,1.83,.025,.185,.145,.17,6);
for(const side of [-1,1]){armor(side*.166,1.72,0,.035,.063,.04,2);armor(side*.067,1.755,-.143,.048,.025,.021,5);armor(side*.067,1.755,-.161,.018,.022,.009,6);const brow=armor(side*.067,1.793,-.146,.05,.012,.018,6);brow.rotation.z=side*.12;armor(side*.085,1.855,-.075,.09,.075,.105,6);const strap=capsule(side*.15,1.23,-.168,.045,.28,.045,3);strap.rotation.z=side*.25;}
armor(0,1.715,-.165,.033,.048,.042,2);armor(0,1.64,-.15,.056,.009,.012,8);
armor(0,1.22,.19,.24,.31,.14,3);armor(0,1.25,.29,.18,.22,.06,7);armor(0,1.4,.31,.11,.035,.025,4);armor(0,.94,0,.25,.065,.18,3);heroPart(0,.94,-.18,.11,.08,.035,4);
const heroLimbs=[];for(const side of [-1,1]){const leg=new THREE.Group();leg.position.set(side*.145,.83,0);hero.add(leg);capsule(0,-.19,0,.25,.23,.25,0,leg);const knee=new THREE.Group();knee.position.y=-.39;leg.add(knee);armor(0,0,-.035,.12,.12,.12,7,knee);capsule(0,-.16,0,.19,.21,.19,0,knee);armor(0,-.33,-.065,.125,.09,.19,3,knee);armor(0,-.31,.03,.11,.11,.11,3,knee);const arm=new THREE.Group();arm.position.set(side*.29,1.43,0);hero.add(arm);armor(0,-.035,0,.145,.15,.14,7,arm);capsule(0,-.19,0,.19,.17,.19,1,arm);const elbow=new THREE.Group();elbow.position.y=-.32;arm.add(elbow);armor(0,0,0,.095,.095,.095,2,elbow);capsule(0,-.11,0,.15,.13,.15,2,elbow);armor(0,-.25,0,.09,.11,.09,3,elbow);heroLimbs.push({leg,knee,arm,elbow,side});}
// Layered ranger costume: tapered vest, scarf, gloves, cargo pockets and boot soles.
const scarf=armor(0,1.49,-.015,.19,.075,.16,8);scarf.rotation.z=.12;
const cape=new THREE.Group();hero.add(cape);cape.position.set(0,1.43,.19);const capeGeo=new THREE.PlaneGeometry(.46,.65,8,12);const capeMat=new THREE.MeshBasicMaterial({color:0x183c58,side:THREE.DoubleSide,toneMapped:false});const capeMesh=new THREE.Mesh(capeGeo,capeMat);capeMesh.position.y=-.32;cape.add(capeMesh);const capeRest=Float32Array.from(capeGeo.attributes.position.array);
for(const side of [-1,1]){const l=heroLimbs[side===-1?0:1];armor(side*.09,-.18,.025,.075,.14,.11,7,l.leg);heroPart(side*.09,-.16,-.055,.09,.055,.04,3,l.leg);armor(0,-.32,-.07,.13,.045,.19,0,l.knee);armor(0,-.19,0,.095,.045,.095,7,l.elbow);for(let k=0;k<3;k++)armor((k-1)*.043,-.31,-.025,.023,.055,.033,3,l.elbow);}
armor(0,1.28,-.17,.15,.13,.035,7);armor(0,1.28,-.205,.045,.045,.016,4);
const weapon= new THREE.Group();heroLimbs[1].elbow.add(weapon);weapon.position.set(0,-.23,-.06);heroPart(0,0,-.16,.12,.14,.38,3,weapon);heroPart(0,.075,-.18,.075,.04,.24,7,weapon);armor(0,0,-.36,.045,.045,.08,4,weapon);
let emoteUntil=0;const emoteButton=document.createElement('button');emoteButton.className='field-item';emoteButton.textContent='Victory dance';fieldBody.append(emoteButton);emoteButton.onclick=()=>{emoteUntil=game.time+3;};
// One shared fabric map for the animated cape. Redraw only on a palette change.
const capeFabric = document.createElement('canvas');
capeFabric.width = 64;
capeFabric.height = 96;
capeMat.map = new THREE.CanvasTexture(capeFabric);
capeMat.map.colorSpace = THREE.SRGBColorSpace;
capeMat.color.setHex(0xffffff);
capeMesh.name = 'Expedition trail cape';
function dyeCape(colors) {
  const ctx = capeFabric.getContext('2d');
  const swatch = index => '#' + colors[index].toString(16).padStart(6, '0');
  ctx.fillStyle = swatch(0);
  ctx.fillRect(0, 0, 64, 96);
  ctx.fillStyle = swatch(1);
  ctx.fillRect(4, 0, 3, 96);
  ctx.fillRect(57, 0, 3, 96);
  ctx.strokeStyle = swatch(4);
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(10, 55);
  ctx.lineTo(32, 72);
  ctx.lineTo(54, 55);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.09)';
  for (let y = 0; y < 96; y += 4) ctx.fillRect(0, y, 64, 1);
  capeMat.map.needsUpdate = true;
}
// Player-selectable original ranger palettes, persisted independently of world saves.
const rangerStyles=[{name:'Arctic Phantom',colors:[0x293b50,0xd7e7ef,0xc99a75,0x17212e,0x66dcff,0xe8f3ed,0x34231e,0x597c91,0x476fa0]},{name:'Neon Vanguard',colors:[0x283a50,0x168d9b,0xc99a75,0x17212e,0xffb54c,0xe8f3ed,0x34231e,0x597c91,0x9b3f36]},{name:'Crimson Sentinel',colors:[0x362a3b,0xb12c48,0x98664b,0x221e2c,0xffc05b,0xe8f3ed,0x231b19,0x815365,0x67223a]},{name:'Solar Nomad',colors:[0x534537,0xd18b35,0xb6815f,0x332d28,0x8bfff1,0xe8f3ed,0x34231e,0x95816a,0x276c70]}];
const rangerSelect=document.createElement('select');rangerSelect.setAttribute('aria-label','Character outfit');rangerSelect.style.cssText='min-height:44px;max-width:100%;color:white;background:#20374b';rangerStyles.forEach((style,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=style.name;rangerSelect.append(o)});fieldBody.append(rangerSelect);
let uniformBody = null;
function dyeUniform(style) {
  if (!uniformBody) return;
  const {geometry, skeleton} = uniformBody;
  const {color, skinIndex, skinWeight, normal} = geometry.attributes;
  const palette = style.colors.map(value => new THREE.Color(value));
  const boneColors = skeleton.bones.map(({name}) => {
    if (/head|neck/i.test(name)) return palette[2];
    if (/hand|thumb|index|middle|ring|pinky|foot|ball/i.test(name)) return palette[3];
    if (/pelvis|thigh|calf/i.test(name)) return palette[0];
    return palette[1];
  });
  // Preserve soft transitions at the collar, cuffs and boot tops as the rig bends.
  const tint = new THREE.Color();
  for (let i = 0; i < color.count; i++) {
    tint.setRGB(0, 0, 0);
    for (let k = 0; k < 4; k++) {
      const weight = skinWeight.getComponent(i, k);
      if (!weight) continue;
      const dye = boneColors[skinIndex.getComponent(i, k)];
      tint.r += dye.r * weight;
      tint.g += dye.g * weight;
      tint.b += dye.b * weight;
    }
    const shade = .78 + .18 * normal.getY(i) + .04 * normal.getX(i);
    color.setXYZ(i, tint.r * shade, tint.g * shade, tint.b * shade);
  }
  color.needsUpdate = true;
}
function applyRangerStyle(i){const style=rangerStyles[i]||rangerStyles[1];heroMats.forEach((m,j)=>{m.uniforms.tint.value.setHex(style.colors[j]);});dyeCape(style.colors);dyeUniform(style);rangerSelect.value=String(rangerStyles.indexOf(style));try{localStorage.setItem('hrp_ranger_style',rangerSelect.value)}catch{}}
let savedRanger='1';try{savedRanger=localStorage.getItem('hrp_ranger_style')??'1'}catch{}applyRangerStyle(Number(savedRanger));rangerSelect.onchange=()=>applyRangerStyle(Number(rangerSelect.value));
// Original tactical helmet and rear equipment silhouette.
const helmet=new THREE.Group();hero.add(helmet);
armor(0,1.79,.018,.196,.205,.184,3,helmet);
armor(0,1.745,-.145,.178,.073,.052,7,helmet);
armor(0,1.75,-.185,.158,.045,.025,4,helmet);
for(const side of [-1,1]){
 armor(side*.185,1.75,.018,.035,.085,.075,0,helmet);
 armor(side*.17,1.27,.275,.05,.18,.065,0);
 armor(side*.17,1.27,.329,.023,.12,.02,4);
}
// Stylized expedition outfits: distinct silhouettes and interchangeable accessories.
const scoutGear=new THREE.Group(),heavyGear=new THREE.Group();hero.add(scoutGear,heavyGear);
armor(0,1.72,-.155,.18,.065,.035,7,scoutGear);
armor(0,1.49,.02,.22,.08,.19,8,scoutGear);
for(const side of [-1,1]){
 armor(side*.33,1.43,.015,.19,.13,.18,7,heavyGear);
 armor(side*.24,1.12,.12,.085,.16,.09,3,heavyGear);
 armor(side*.19,1.31,-.15,.10,.13,.055,0,heavyGear);
}
armor(0,1.25,.30,.22,.26,.09,0,heavyGear);
const outfitSelect=document.createElement('select');outfitSelect.setAttribute('aria-label','Character class appearance');outfitSelect.style.cssText='min-height:44px;background:#20374b;color:white;max-width:100%';
for(const name of ['Ranger','Recon Scout','Titan Guard']){const option=document.createElement('option');option.textContent=name;outfitSelect.append(option);}
fieldBody.append(outfitSelect);
const fittedOutfits = []; 
function syncFittedOutfits(index) {
  for (const {piece, outfit} of fittedOutfits) piece.visible = index === outfit;
}
function applyOutfit(){const i=outfitSelect.selectedIndex;syncFittedOutfits(i);scoutGear.visible=i===1;heavyGear.visible=i===2;hero.scale.x=i===2?1.14:i===1?.94:1;hero.scale.z=i===2?1.1:1;try{localStorage.setItem('hrp_outfit_class',String(i))}catch{}}
try{outfitSelect.selectedIndex=Math.max(0,Math.min(2,Number(localStorage.getItem('hrp_outfit_class'))||0))}catch{}
outfitSelect.onchange=applyOutfit;applyOutfit();
let importedAvatar=null, importedMixer=null, importedActions={}, importedActive=null, importedBones=[];
let fittedHelmet = null;
let helmetEnabled = true;
const helmetToggle = document.createElement('button');
helmetToggle.className = 'field-item';
fieldBody.append(helmetToggle);
function syncHelmet() {
  helmet.visible = helmetEnabled && !importedAvatar;
  if (fittedHelmet) fittedHelmet.visible = helmetEnabled;
  helmetToggle.textContent = 'Helmet: ' + (helmetEnabled ? 'ON' : 'OFF');
  helmetToggle.setAttribute('aria-pressed', String(helmetEnabled));
}
helmetToggle.onclick = () => { helmetEnabled = !helmetEnabled; syncHelmet(); };
syncHelmet();
const originalParts=hero.children.filter(part => part !== cape);
// Author looping local-space tracks only for the known, skinned expedition rig.
function expeditionClips(model) {
  const body = model.getObjectByName('SuperHero_Male');
  const joints = ['spine_02','thigh_l','thigh_r','calf_l','calf_r','upperarm_l','upperarm_r'];
  if (!body?.isSkinnedMesh || !joints.every(name => body.skeleton.getBoneByName(name))) return [];
  return [['Idle', 3.6], ['Walk', .8], ['Run', .55], ['Swim', 1.3]].map(([name, duration]) => {
    const times = Array.from({length:17}, (_, i) => duration * i / 16);
    const stride = name === 'Run' ? 1.25 : 1;
    const tracks = joints.map(joint => {
      const bone = body.skeleton.getBoneByName(joint);
      const values = [];
      for (const t of times) {
        const wave = Math.sin(2 * Math.PI * t / duration);
        const swing = wave * (joint.endsWith('_r') ? -1 : 1);
        let angle = 0;
        if (name === 'Idle') angle = joint === 'spine_02' ? .021 * wave : 0;
        else if (name === 'Swim') {
          // A continuous flutter kick and alternating arm pull also animate vertical dives.
          if (joint === 'spine_02') angle = .07 * wave;
          else if (joint.startsWith('upperarm')) angle = -.72 + .82 * swing;
          else if (joint.startsWith('thigh')) angle = .26 * swing;
          else if (joint.startsWith('calf')) angle = .18 + .16 * swing;
        }
        else if (joint.startsWith('thigh')) angle = stride * .58 * swing;
        else if (joint.startsWith('calf')) angle = stride * .76 * Math.max(0, -swing);
        else if (joint.startsWith('upperarm')) angle = -stride * .4 * swing;
        const pose = bone.rotation.clone();
        pose.x += angle;
        values.push(...new THREE.Quaternion().setFromEuler(pose).toArray());
      }
      return new THREE.QuaternionKeyframeTrack(joint + '.quaternion', times, values);
    });
    return new THREE.AnimationClip(name, duration, tracks);
  });
}
let usesExpeditionClips = false;
if (LOCAL_AVATAR_ENABLED) import('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js').then(({GLTFLoader})=>new GLTFLoader().loadAsync('./assets/character.glb')).then(g=>{
 if (!g.animations.length) {
   g.animations = expeditionClips(g.scene);
   usesExpeditionClips = g.animations.length > 0;
 }
 if(!g.animations.some(c=>/walk|run/i.test(c.name))||!g.animations.some(c=>/idle|stand/i.test(c.name)))throw Error('Imported model lacks required locomotion clips');
 const model=g.scene;const bounds=new THREE.Box3().setFromObject(model);const size=bounds.getSize(new THREE.Vector3());if(!Number.isFinite(size.y)||size.y<=0)throw Error('Invalid character bounds');
 const wrapper=new THREE.Group();wrapper.add(model);model.position.sub(new THREE.Vector3((bounds.min.x+bounds.max.x)/2,bounds.min.y,(bounds.min.z+bounds.max.z)/2));wrapper.scale.setScalar(1.85/size.y);wrapper.rotation.y=Math.PI;
 model.traverse(o=>{if(o.isMesh){o.frustumCulled=false;const materials=Array.isArray(o.material)?o.material:[o.material];const converted=materials.map(m=>new THREE.MeshBasicMaterial({color:m.color||0xffffff,map:m.map||null,side:m.side,toneMapped:false}));o.material=Array.isArray(o.material)?converted:converted[0];}});
 // The stock rig uses the same flat material for its face and suit.
 if (usesExpeditionClips) {
   const brows = model.getObjectByName('Eyebrows');
   if (brows?.isSkinnedMesh && !brows.material.map) brows.material.color.setHex(0x49352e);
   const eyes = model.getObjectByName('Eyes');
   if (eyes?.isSkinnedMesh && !eyes.material.map) {
     const canvas = document.createElement('canvas');
     canvas.width = canvas.height = 64;
     const ctx = canvas.getContext('2d');
     if (ctx) {
       ctx.fillStyle = '#ede6d7';
       ctx.fillRect(0, 0, 64, 64);
       for (const [x, y, radius, color] of [[32,32,16,'#293634'], [32,32,13,'#976a35'], [32,32,7,'#191e20'], [28,27,3,'#fff9df']]) {
         ctx.fillStyle = color;
         ctx.beginPath();
         ctx.arc(x, y, radius, 0, 2 * Math.PI);
         ctx.fill();
       }
       // Project each mirrored eyeball in bind space so skinning carries its gaze.
       const geometry = eyes.geometry;
       geometry.computeBoundingBox();
       const {min, max} = geometry.boundingBox;
       const diameter = max.y - min.y;
       const centerX = max.x - diameter / 2;
       const positions = geometry.attributes.position;
       const uv = new Float32Array(positions.count * 2);
       for (let i = 0; i < positions.count; i++) {
         const x = positions.getX(i);
         uv[2*i] = .5 + (x - Math.sign(x) * centerX) / diameter;
         uv[2*i+1] = (positions.getY(i) - min.y) / diameter;
       }
       geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
       eyes.material.map = new THREE.CanvasTexture(canvas);
       eyes.material.map.colorSpace = THREE.SRGBColorSpace;
       eyes.material.color.setHex(0xffffff);
       eyes.material.needsUpdate = true;
     }
   }
 }
 const bodyMesh = model.getObjectByName('SuperHero_Male');
 if (usesExpeditionClips && bodyMesh?.isSkinnedMesh && !bodyMesh.material.map && !Array.isArray(bodyMesh.material)) {
   uniformBody = bodyMesh;
   const geometry = bodyMesh.geometry;
   geometry.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(geometry.attributes.position.count * 3), 3));
   bodyMesh.material.color.setHex(0xffffff);
   bodyMesh.material.vertexColors = true;
   bodyMesh.material.needsUpdate = true;
   dyeUniform(rangerStyles[rangerSelect.selectedIndex] || rangerStyles[1]);
 }
 model.traverse(o=>{
   if (!o.isBone) return;
   const name = o.name.toLowerCase().replace(/[^a-z0-9]/g, '');
   importedBones.push({bone:o, rest:o.rotation.clone(), name});
 });
 // Fit the original ranger knee shells to the imported rig in bone space.
 // The joint-to-ankle distance keeps the fit independent of the model's units.
 for (const side of ['l', 'r']) {
   const calf = model.getObjectByName('calf_' + side);
   const foot = model.getObjectByName('foot_' + side);
   if (!calf?.isBone || foot?.parent !== calf) continue;
   const length = foot.position.length();
   const guard = armor(0, length*.09, 0, length*.23, length*.29, length*.24, 7, calf);
   guard.name = 'Expedition knee guard';
   armor(0, length*.12, 0, length*.235, length*.045, length*.245, 4, calf);
 }
 hero.add(wrapper);importedAvatar=wrapper;for(const part of originalParts)part.visible=false;
 // Bind authored equipment at its fitted position, then let each joint carry it.
 function fitOutfit(piece, jointName, outfit) {
   const joint = model.getObjectByName(jointName);
   if (!joint?.isBone) return;
   const fitted = piece.clone();
   hero.add(fitted);
   joint.attach(fitted);
   fitted.name = outfit === 1 ? 'Recon field gear' : 'Titan field gear';
   fittedOutfits.push({piece: fitted, outfit});
 }
 const [visor, collar] = scoutGear.children;
 fitOutfit(visor, 'Head', 1);
 fitOutfit(collar, 'neck_01', 1);
 for (const piece of heavyGear.children) {
   // The outermost plates sit on the upper arms; pouches and pack follow the torso.
   const x = piece.position.x;
   const joint = Math.abs(x) > .3 ? (x > 0 ? 'upperarm_r' : 'upperarm_l') : 'spine_03';
   fitOutfit(piece, joint, 2);
 }
 syncFittedOutfits(outfitSelect.selectedIndex);
 const head = model.getObjectByName('Head');
 if (head?.isBone) {
   // Preserve the authored ranger helmet's world-space fit on the normalized rig.
   fittedHelmet = helmet.clone();
   fittedHelmet.name = 'Expedition field helmet';
   hero.add(fittedHelmet);
   head.attach(fittedHelmet);
   syncHelmet();
 }
 if(g.animations.length){importedMixer=new THREE.AnimationMixer(model);for(const clip of g.animations){const name=clip.name.toLowerCase();const key=/^swim$/.test(name)?'swim':/jump|fall/.test(name)?'jump':/run|sprint/.test(name)?'run':/walk/.test(name)?'walk':/idle|stand/.test(name)?'idle':null;if(key&&!importedActions[key])importedActions[key]=importedMixer.clipAction(clip);}importedActive=importedActions.idle||Object.values(importedActions)[0]||null;importedActive?.play();}
}).catch(e=>console.warn('Character asset fallback',e));
hero.traverse(o=>o.layers.set(0));
const cameraMode = document.createElement('button');
cameraMode.className = 'field-item';
function updateCameraLabel() {
  cameraMode.textContent = 'Camera · ' + (thirdPerson ? 'Third person' : 'First person');
}
updateCameraLabel();
fieldBody.append(cameraMode);
cameraMode.onclick = () => {
  if (!LOCAL_AVATAR_ENABLED) return;
  thirdPerson = !thirdPerson;
  settings.cameraPerspective = thirdPerson ? 'third' : 'first';
  updateCameraLabel();
  saveSettings();
};
// Hide only the local character's cosmetic controls; retain the rest of the field kit.
if (!LOCAL_AVATAR_ENABLED) {
  for (const control of [rangerSelect, outfitSelect, helmetToggle, emoteButton, cameraMode]) {
    control.hidden = true;
    control.disabled = true;
    control.style.display = 'none';
  }
}
const fireButton=document.createElement('button');fireButton.id='combatFire';fireButton.textContent='BLASTER 20';fireButton.setAttribute('aria-label','Fire energy blaster');fireButton.style.cssText='position:fixed;right:12px;top:38%;z-index:19;min-height:48px;padding:10px;background:#18354b;color:white;border:2px solid #69d9ff;border-radius:12px;touch-action:none;display:none';document.body.append(fireButton);
fireButton.onpointerdown=e=>{e.preventDefault();fireButton.setPointerCapture(e.pointerId);fireHeld=true};fireButton.onpointerup=fireButton.onpointercancel=fireButton.onlostpointercapture=()=>fireHeld=false;window.addEventListener('blur',()=>fireHeld=false);
const heroDirection=new THREE.Vector3(),heroOffset=new THREE.Vector3();
let gaitPhase=0;
let crouchBlend = 0;
let jumpTuck = 0;
function updateHero(dt){hero.visible=LOCAL_AVATAR_ENABLED&&thirdPerson&&!orbit.active&&!ride&&!player.dead;const enabled=!orbit.active&&!ride&&!player.dead&&!game.paused&&!ui.isOpen;fireButton.style.display=enabled?'block':'none';blasterCooldown=Math.max(0,blasterCooldown-dt);if(reloadTime>0){reloadTime=Math.max(0,reloadTime-dt);if(reloadTime===0)blasterAmmo=20;}if(enabled&&(fireHeld||keys.KeyG)&&blasterCooldown===0&&reloadTime===0){blasterCooldown=.23;blasterAmmo--;const cp=Math.cos(player.pitch);heroDirection.set(-Math.sin(player.yaw)*cp,Math.sin(player.pitch),-Math.cos(player.yaw)*cp);const hit=game.world.raycast(player.x,player.eyeY,player.z,heroDirection.x,heroDirection.y,heroDirection.z,28);let best=null,dist=hit?Math.min(28,hit.t):28;for(const m of game.mobs){if(m.dead)continue;heroOffset.set(m.x-player.x,m.y+m.h*.5-player.eyeY,m.z-player.z);const t=heroOffset.dot(heroDirection);if(t>0&&t<dist&&heroOffset.addScaledVector(heroDirection,-t).length()<Math.max(.4,m.hw,m.h*.35)){best=m;dist=t;}}if(best){best.hurt(5,player.x,player.z,true);game.shake=.12;}if(blasterAmmo<=0)reloadTime=1.6;}const label=reloadTime>0?'RELOADING':'BLASTER '+blasterAmmo;if(fireButton.textContent!==label)fireButton.textContent=label;if(!hero.visible)return;
const dancing = game.time < emoteUntil && Math.hypot(player.vx, player.vz) < .8 && !player.inWater && player.onGround;
if(importedAvatar){for(const part of originalParts)part.visible=false;const moving=Math.hypot(player.vx,player.vz)>.15;const specialPose = usesExpeditionClips && (dancing || (player.sneaking && !player.inWater) || (!player.onGround && !player.inWater && !player.flying) || jumpTuck > .002 || crouchBlend > .002);
const desired=specialPose ? null : (player.inWater && importedActions.swim) || (!player.onGround&&!player.inWater&&!player.flying?importedActions.jump:null)||(moving?(player.sprinting?importedActions.run||importedActions.walk:importedActions.walk||importedActions.run):importedActions.idle)||importedActive;if(desired&&desired!==importedActive){importedActive?.fadeOut(.18);desired.reset().fadeIn(.18).play();importedActive=desired;}importedMixer?.update(dt);if(!desired|| (moving&&desired===importedActions.idle)){const speed=Math.min(1,Math.hypot(player.vx,player.vz)/4);// The shipped rig has no idle clip. Let the chest carry its attached equipment
  // through a small breathing cycle, tapering it out as locomotion takes over.
  const breath = Math.sin(game.time * 1.7) * .021 * (1 - speed);
  const groundedCrouch = player.sneaking && player.onGround && !player.inWater && !player.flying;
  crouchBlend = blendPose(crouchBlend, groundedCrouch && !desired ? 1 : 0, dt);
  // Tuck on ascent and extend for landing. Swimming and flight use their own posture.
  const jumping = !player.onGround && !player.inWater && !player.flying && !desired;
  const tuckTarget = jumping ? Math.max(0, Math.min(1, .5 + player.vy / 12)) : 0;
  jumpTuck = blendPose(jumpTuck, tuckTarget, dt);
  const beatTime = 3 - (emoteUntil - game.time);
  const envelope = dancing && !desired ? Math.min(1, beatTime * 5, (emoteUntil - game.time) * 5) : 0;
  const danceSwing = envelope * Math.sin(beatTime * 9);
  for (const b of importedBones) {
    const n = b.name;
    if (n === 'spine02' && !desired) {
      b.bone.rotation.x = b.rest.x + breath;
      continue;
    }
    const side = /left|^l(?:upper|lower|thigh|shin|arm|leg)|(?:arm|leg|thigh|shin|calf|foot)l$/.test(n) ? 1
      : /right|^r(?:upper|lower|thigh|shin|arm|leg)|(?:arm|leg|thigh|shin|calf|foot)r$/.test(n) ? -1 : 0;
    if (!side) continue;
    const wave = Math.sin(gaitPhase) * side * speed;
    let angle;
    if (/thigh|upperleg|upleg/.test(n)) angle = wave * .65 + danceSwing * side * .34 - .36 * crouchBlend - .42 * jumpTuck;
    else if (/shin|calf|lowerleg/.test(n)) angle = Math.max(0, -wave) * .8 + .72 * crouchBlend + .84 * jumpTuck;
    else if (/^foot[lr]$/.test(n)) angle = -.36 * crouchBlend - .42 * jumpTuck;
    else if (/upperarm|^arm|arm[lr]$/.test(n) && !/fore|lower/.test(n)) angle = -wave * .45 - danceSwing * side * .72;
    else continue;
    b.bone.rotation.x = b.rest.x + angle;
  }}}hero.position.set(player.x,player.y,player.z);hero.rotation.y=player.yaw;const speed=Math.min(1,movementSpeed(player.vx,player.vz)/4);gaitPhase=(gaitPhase+dt*speed*(player.sprinting?17:11))%(Math.PI*2);cape.rotation.x=-.12-speed*.65;const ca=capeGeo.attributes.position;for(let i=0;i<ca.count;i++){const y=capeRest[i*3+1];ca.setZ(i,Math.sin(game.time*7+y*9)*(.018+speed*.045)*(0.5-y));}ca.needsUpdate=true;const crouched=player.sneaking;const airborne=!player.onGround&&!player.inWater&&!player.flying;hero.scale.y=crouched?.78:1;hero.rotation.z=dancing?Math.sin(game.time*9)*.13:0;hero.rotation.x=player.inWater?-Math.PI*.42:player.sprinting?.13:0;for(const l of heroLimbs){l.leg.rotation.x=dancing?Math.sin(game.time*9)*l.side*.55:airborne?-.48*l.side:Math.sin(gaitPhase)*speed*l.side*.85;l.arm.rotation.x=dancing?Math.sin(game.time*9+l.side)*1.1:airborne?-.95:-.65+Math.sin(gaitPhase)*speed*l.side*.25;l.arm.rotation.z=dancing?l.side*(.65+.4*Math.sin(game.time*9)):0;l.knee.rotation.x=blendPose(l.knee.rotation.x,airborne?.85:crouched?.95:Math.max(0,-Math.sin(gaitPhase)*l.side)*speed*.95,dt);l.elbow.rotation.x=blendPose(l.elbow.rotation.x,dancing?-.8:l.side===1?-1.05:-.35-speed*.45,dt);if(!dancing&&blasterCooldown>.12&&l.side===1)l.arm.rotation.x-=.22*(blasterCooldown-.12)/.11;}heroDirection.set(Math.sin(player.yaw),0,Math.cos(player.yaw));const obstruction=game.world.raycast(player.x,player.eyeY,player.z,heroDirection.x,0,heroDirection.z,5);const distance=cameraDistance(obstruction?.t,camera.aspect<1?5:4);camera.position.addScaledVector(heroDirection,Math.min(distance,3.1));const shoulder=Math.min(.58,distance*.18);const sx=Math.cos(player.yaw)*shoulder,sz=-Math.sin(player.yaw)*shoulder;camera.position.x+=sx;camera.position.z+=sz;camera.position.y+=.28;camera.lookAt(player.x+sx-Math.sin(player.yaw)*8,player.eyeY-.35+Math.tan(player.pitch)*8,player.z+sz-Math.cos(player.yaw)*8);}

const multiplayerTick=multiplayer(THREE,scene,fieldBody,game,player);
const transport=new THREE.Group();scene.add(transport);transport.visible=false;
const plane=new THREE.Group(),boat=new THREE.Group();transport.add(plane,boat);
const vehicleGeo=new THREE.BoxGeometry(1,1,1),vehicleMat=new THREE.MeshStandardMaterial({color:0xe4edf5,roughness:.35,metalness:.35}),trimMat=new THREE.MeshStandardMaterial({color:0x2478b5}),woodMat=new THREE.MeshStandardMaterial({color:0x986239});
function vehiclePart(g,m,x,y,z,a,b,c){const o=new THREE.Mesh(vehicleGeo,m);o.position.set(x,y,z);o.scale.set(a,b,c);g.add(o);return o;}
vehiclePart(plane,vehicleMat,0,-.5,0,1.1,.7,4);vehiclePart(plane,trimMat,0,-.65,.2,6,.14,1.1);vehiclePart(plane,trimMat,0,-.25,1.65,2,.12,.65);vehiclePart(plane,trimMat,0,.1,1.65,.15,1,.65);
vehiclePart(boat,woodMat,0,-.55,0,2.2,.45,3.8);for(const x of [-1,1])vehiclePart(boat,woodMat,x,-.15,0,.18,.65,3.8);vehiclePart(boat,trimMat,0,-.15,1.65,2,.55,.25);
const heli=new THREE.Group(),jet=new THREE.Group(),yacht=new THREE.Group(),speedboat=new THREE.Group(),sub=new THREE.Group();transport.add(heli,jet,yacht,speedboat,sub);
vehiclePart(heli,trimMat,0,-.5,0,1.5,1,2.8);vehiclePart(heli,vehicleMat,0,-.4,2.3,.3,.3,3);const rotor=vehiclePart(heli,vehicleMat,0,.65,0,5,.08,.22);
vehiclePart(jet,vehicleMat,0,-.5,0,.8,.55,5);vehiclePart(jet,trimMat,0,-.6,.7,5,.12,2);vehiclePart(jet,trimMat,0,.05,2,.15,1.2,.8);
vehiclePart(yacht,vehicleMat,0,-.6,0,3,.7,6);vehiclePart(yacht,trimMat,0,-.05,1,2,1.2,2.5);vehiclePart(yacht,vehicleMat,0,.65,1,2.5,.15,3);vehiclePart(yacht,vehicleMat,0,.85,1.5,.12,.8,.12);for(const x of [-1.4,1.4])vehiclePart(yacht,vehicleMat,x,-.05,0,.08,.4,5);
vehiclePart(speedboat,trimMat,0,-.55,0,1.8,.5,4);vehiclePart(speedboat,vehicleMat,0,-.1,.8,1.4,.5,1);
vehiclePart(sub,trimMat,0,-.4,0,1.8,1.5,4.5);vehiclePart(sub,vehicleMat,0,.5,.4,.6,.7,1);vehiclePart(sub,trimMat,0,-.3,1.8,3,.12,.7);
const vehicleModels={plane,boat,heli,jet,yacht,speedboat,sub},vehicleNames={plane:'Airplane',boat:'Boat',heli:'Helicopter',jet:'Fighter jet',yacht:'Luxury yacht',speedboat:'Speedboat',sub:'Submarine'};
const airRide=k=>k==='plane'||k==='heli'||k==='jet',surfaceRide=k=>k==='boat'||k==='yacht'||k==='speedboat';
let thirdRide=false;const viewRide=document.createElement('button');viewRide.className='field-item';viewRide.textContent='Vehicle camera · Cockpit';fieldBody.append(viewRide);viewRide.onclick=()=>{thirdRide=!thirdRide;viewRide.textContent='Vehicle camera · '+(thirdRide?'Chase':'Cockpit');};
let ride=null,rideWorld=null;
const rideButton=document.createElement('button');rideButton.className='field-item';rideButton.textContent='Exit vehicle';rideButton.hidden=true;fieldBody.append(rideButton);
function exitRide(){if(ride)player.flying=false;ride=null;transport.visible=false;rideButton.hidden=true;player.vx=player.vy=player.vz=0;}
rideButton.onclick=()=>{exitRide();ui.toast('Vehicle exited');};
for(const kind of Object.keys(vehicleModels)){const b=document.createElement('button');b.className='field-item';b.textContent='Pilot '+vehicleNames[kind];fieldBody.append(b);b.onclick=()=>{if(game.state!=='play'||player.dead||!game.world||orbit.active)return;if(surfaceRide(kind)&&game.world.getBlock(Math.floor(player.x),SEA-1,Math.floor(player.z))!==B.WATER){ui.toast('Move onto surface water to launch a boat');return;}if(kind==='sub'&&!player.headWater){ui.toast('Dive underwater to launch submarine');return;}ride=kind;rideWorld=game.world;player.flying=airRide(kind);player.vx=player.vy=player.vz=0;player.fallDist=0;if(airRide(kind))player.y+=3;else if(surfaceRide(kind))player.y=SEA+.2;rideButton.hidden=false;ui.toast(vehicleNames[kind]+': move to steer; jump/sneak change altitude or depth');};}
const airEnemies=new THREE.Group();scene.add(airEnemies);airEnemies.visible=false;const enemyMat=new THREE.MeshBasicMaterial({color:0xe34b36}),enemyFleet=[];for(let i=0;i<5;i++){const g=new THREE.Group();vehiclePart(g,enemyMat,0,0,0,.8,.5,4);vehiclePart(g,enemyMat,0,0,.5,4,.12,1.5);vehiclePart(g,enemyMat,0,.5,1.5,.15,.9,.7);airEnemies.add(g);enemyFleet.push({g,hp:3,respawn:0});}const blastGeo=new THREE.SphereGeometry(1,12,8),blastPool=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(blastGeo,new THREE.MeshBasicMaterial({color:0xffa43c,transparent:true,opacity:0,depthWrite:false}));m.visible=false;scene.add(m);blastPool.push({m,t:0});}function airBlast(v){const b=blastPool.find(b=>b.t<=0)||blastPool[0];b.m.position.copy(v);b.t=.65;b.m.visible=true;}function blastTick(dt){for(const b of blastPool){b.t=Math.max(0,b.t-dt);b.m.visible=b.t>0;if(b.t>0){b.m.scale.setScalar(1+(1-b.t/.65)*5);b.m.material.opacity=b.t/.65;}}}
let dogWorld=null,dogClock=0,dogShot=0,dogScore=0,dogHurt=0;const tracerGeo=new THREE.BufferGeometry();const tracerPos=new Float32Array(6);tracerGeo.setAttribute('position',new THREE.BufferAttribute(tracerPos,3));const tracer=new THREE.Line(tracerGeo,new THREE.LineBasicMaterial({color:0xffd477}));tracer.frustumCulled=false;scene.add(tracer);tracer.visible=false;let tracerTime=0;const dogHUD=document.createElement('div');dogHUD.className='field-item';dogHUD.hidden=true;fieldBody.append(dogHUD);
function dogfightTick(dt,input){const active=ride&&airRide(ride)&&!player.dead;airEnemies.visible=!!active;dogHUD.hidden=!active;if(!active){dogWorld=null;tracer.visible=false;return;}if(game.paused||ui.isOpen){tracer.visible=false;return;}const p=player;dogClock+=dt;dogShot=Math.max(0,dogShot-dt);dogHurt=Math.max(0,dogHurt-dt);tracerTime=Math.max(0,tracerTime-dt);tracer.visible=tracerTime>0;if(dogWorld!==game.world){dogWorld=game.world;for(let i=0;i<enemyFleet.length;i++){const e=enemyFleet[i];e.hp=3;e.respawn=0;e.g.position.set(p.x+Math.sin(i*2.4)*45,p.y+8+i*3,p.z+Math.cos(i*2.4)*45);}}let target=null,best=90;const dx=-Math.sin(p.yaw)*Math.cos(p.pitch),dy=Math.sin(p.pitch),dz=-Math.cos(p.yaw)*Math.cos(p.pitch);for(const e of enemyFleet){if(e.respawn>dogClock){e.g.visible=false;continue;}if(e.hp<=0){e.hp=3;e.g.position.set(p.x+45,p.y+10,p.z+35);}e.g.visible=true;const v=e.g.position,x=p.x-v.x,z=p.z-v.z,d=Math.hypot(x,z),a=Math.atan2(x,z)+(d<18?1.3:0);v.x+=Math.sin(a)*dt*13;v.z+=Math.cos(a)*dt*13;v.y+=(Math.max(game.world.gen.column(Math.floor(v.x),Math.floor(v.z)).h+8,p.y+Math.sin(dogClock+e.g.id)*7)-v.y)*Math.min(1,dt);e.g.rotation.y=a+Math.PI;const tx=v.x-p.x,ty=v.y-p.eyeY,tz=v.z-p.z,t=targetDistance(tx,ty,tz,dx,dy,dz,3,best);if(t<best){best=t;target=e;}if(d<8&&Math.abs(v.y-p.y)<5&&!p.creative&&dogHurt===0){p.hurt(1);dogHurt=.8;}}if(input.left&&dogShot===0){dogShot=.25;tracerPos[0]=p.x;tracerPos[1]=p.eyeY-.2;tracerPos[2]=p.z;tracerPos[3]=target?target.g.position.x:p.x+dx*90;tracerPos[4]=target?target.g.position.y:p.eyeY+dy*90;tracerPos[5]=target?target.g.position.z:p.z+dz*90;tracerGeo.attributes.position.needsUpdate=true;tracerTime=.09;tracer.visible=true;if(target&&--target.hp<=0){airBlast(target.g.position);target.respawn=dogClock+12;target.g.visible=false;dogScore++;frontierXP(100);ui.toast('Enemy aircraft down · +100 XP');}}const label='Air combat · '+dogScore+' victories · '+(target?'TARGET LOCK':'Aim at enemy aircraft');if(dogHUD.textContent!==label)dogHUD.textContent=label;}
function rideTick(dt,input){if(!ride)return false;if(player.dead||rideWorld!==game.world||orbit.active){exitRide();return false;}if(game.paused||ui.isOpen)return true;const p=player,w=game.world;const [f,t]=steering(input.fwd,input.strafe),k=smoothing(dt),speed=({plane:18,heli:14,jet:42,boat:9,yacht:7,speedboat:20,sub:12}[ride]||9)*(input.sprint?1.6:1);const sy=Math.sin(p.yaw),cy=Math.cos(p.yaw);p.vx+=((-sy*f+cy*t)*speed-p.vx)*k;p.vz+=((-cy*f-sy*t)*speed-p.vz)*k;p.vy+=(!surfaceRide(ride)?((input.jump?1:0)-(input.sneak?1:0))*10-p.vy:-p.vy)*k;const nx=p.x+p.vx*dt,nz=p.z+p.vz*dt;if(surfaceRide(ride)){if(w.getBlock(Math.floor(nx),SEA-1,Math.floor(nz))===B.WATER){p.x=nx;p.z=nz;}else p.vx=p.vz=0;p.y=SEA+.2;p.vy=0;}else if(ride==='sub'){if(w.getBlock(Math.floor(nx),Math.floor(p.y+p.vy*dt),Math.floor(nz))===B.WATER)w.moveEntity(p,p.vx*dt,p.vy*dt,p.vz*dt);else p.vx=p.vy=p.vz=0;}else{w.moveEntity(p,p.vx*dt,p.vy*dt,p.vz*dt);p.y=Math.min(310,p.y);}p.fallDist=0;p.headWater=ride==='sub'&&w.getBlock(Math.floor(p.x),Math.floor(p.eyeY),Math.floor(p.z))===B.WATER;p.inWater=ride==='sub';p.air=30;transport.visible=true;for(const k in vehicleModels)vehicleModels[k].visible=k===ride;if(ride==='heli')rotor.rotation.y+=dt*24;transport.position.set(p.x,p.y,p.z);transport.rotation.y=p.yaw;transport.rotation.z+=( (airRide(ride)?-t*.22:surfaceRide(ride)?-t*.06:0)-transport.rotation.z)*Math.min(1,dt*5);transport.rotation.x=airRide(ride)?-p.vy*.018:0;return true;}
const falls=new THREE.Group();scene.add(falls);const fallGeo=new THREE.PlaneGeometry(1,1),fallMat=new THREE.MeshBasicMaterial({color:0x71cfff,transparent:true,opacity:.55,side:THREE.DoubleSide,depthWrite:false});const fallFoam=new THREE.InstancedMesh(new THREE.SphereGeometry(.12,6,4),new THREE.MeshBasicMaterial({color:0xe2faff,transparent:true,opacity:.65}),144);fallFoam.count=0;fallFoam.frustumCulled=false;falls.add(fallFoam);const foamDummy=new THREE.Object3D();
const fallPool=[];for(let i=0;i<24;i++){const m=new THREE.Mesh(fallGeo,fallMat);m.visible=false;falls.add(m);fallPool.push(m);const spray=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial({color:0xc7efff,transparent:true,opacity:.18,depthWrite:false}));spray.scale.set(1.5,.35,1.5);m.userData.spray=spray;falls.add(spray);spray.visible=false;}let fallKey='',fallWorld=null;
function waterfallTick(p,w){const sx=Math.floor(p.x/32),sz=Math.floor(p.z/32),key=sx+':'+sz;if(key!==fallKey||w!==fallWorld){fallKey=key;fallWorld=w;let n=0;for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){const x=(sx+dx)*32+16,z=(sz+dz)*32+16,h=w.gen.column(x,z).h;for(const d of [[1,0],[-1,0],[0,1],[0,-1]]){const low=w.gen.column(x+d[0],z+d[1]).h;if(h-low<3||n>=fallPool.length)continue;const m=fallPool[n++];m.visible=true;m.position.set(x+.5+d[0]*.51,(h+low)/2+1,z+.5+d[1]*.51);m.rotation.y=d[0]?Math.PI/2:0;m.scale.set(1.6,h-low,1);m.userData.spray.visible=true;m.userData.spray.position.set(x+.5+d[0],low+1,z+.5+d[1]);break;}}for(;n<fallPool.length;n++){fallPool[n].visible=false;fallPool[n].userData.spray.visible=false;}}fallMat.opacity=.48+.09*Math.sin(performance.now()*.004);let foamCount=0;const foamTime=performance.now()*.001;for(const m of fallPool){if(!m.visible)continue;for(let j=0;j<6;j++){const phase=(foamTime*1.7+j/6)%1;foamDummy.position.set(m.position.x+Math.sin(j*2.4)*.7*phase,m.position.y-m.scale.y*.5+.2+Math.sin(phase*Math.PI)*.8,m.position.z+Math.cos(j*2.4)*.7*phase);foamDummy.scale.setScalar(1-phase*.7);foamDummy.updateMatrix();fallFoam.setMatrixAt(foamCount++,foamDummy.matrix);}}fallFoam.count=foamCount;fallFoam.instanceMatrix.needsUpdate=true;for(const m of fallPool)if(m.visible){const q=1+.2*Math.sin(performance.now()*.006+m.position.x);m.userData.spray.scale.set(1.5*q,.35*q,1.5*q);}}

fieldDock.append(fieldToggle,fieldBody);document.body.append(fieldDock);
const skillPanel=document.createElement('div');skillPanel.className='field-item';fieldBody.append(skillPanel);const bladeClaim=document.createElement('button');bladeClaim.className='field-item';bladeClaim.textContent='Claim Abyss Blade';bladeClaim.hidden=true;fieldBody.append(bladeClaim);const armorClaim=document.createElement('button');armorClaim.className='field-item';armorClaim.textContent='Claim Guardian Chestplate';armorClaim.hidden=true;fieldBody.append(armorClaim);armorClaim.onclick=()=>{if(game.state!=='play'||player.dead||frontier.armorClaimed||(frontier.guardians||0)<3)return;const id=B.ABYSS_ARMOR;if(player.addItem(id,1,B.ITEMS[id].armor.dur)>0){ui.toast('Free an inventory slot first');return;}frontier.armorClaimed=true;armorClaim.hidden=true;ui.dirtyInv=true;ui.toast('Guardian Chestplate acquired');};bladeClaim.onclick=()=>{if(game.state!=='play'||player.dead||!frontier.abyssBlade||frontier.uniqueBladeClaimed)return;const id=B.ABYSS_BLADE;if(player.addItem(id,1,B.ITEMS[id].tool.dur)>0){ui.toast('Free an inventory slot first');return;}frontier.bladeClaimed=true;frontier.uniqueBladeClaimed=true;bladeClaim.hidden=true;ui.dirtyInv=true;ui.toast('Abyss Blade reward equipped through hotbar');};setInterval(()=>{if(game.state!=='play')return;bladeClaim.hidden=!frontier.abyssBlade||!!frontier.uniqueBladeClaimed;armorClaim.hidden=!!frontier.armorClaimed||(frontier.guardians||0)<3;const label='Abilities · '+(frontier.abyssBlade?'Abyss Blade ✓':'Blade: 3 relics')+' | '+(frontier.xp>=500?'Enhanced rest ✓':'Rest: 500 XP')+' | '+(frontier.xp>=1000?'Rapid recovery ✓':'Recovery: 1000 XP');if(skillPanel.textContent!==label)skillPanel.textContent=label;},1000);for(const el of [frontierPanel,flightButton,campButton,expedition]){el.classList.add('field-item');fieldBody.append(el);}
const questPanel=document.createElement('div');questPanel.className='field-quests';fieldBody.append(questPanel);
const quests=[{id:'deep-hunter',label:'Defeat 3 abyss guardians',goal:3,value:()=>frontier.guardians||0},{id:'relic-hunter',label:'Recover 3 ancient relics',goal:3,value:()=>frontier.relics||0},{id:'explore',label:'Discover 5 sectors',goal:5,value:()=>frontier.regions.length},{id:'craft',label:'Craft 10 items',goal:10,value:()=>frontier.crafted},{id:'defend',label:'Defeat 5 monsters',goal:5,value:()=>frontier.kills}];
function updateQuests(){frontier.claimedQuests??=[];questPanel.replaceChildren();const title=document.createElement('strong');title.textContent='EXPEDITION QUESTS';questPanel.append(title);for(const q of quests){const btn=document.createElement('button'),done=frontier.claimedQuests.includes(q.id),n=Math.min(q.goal,q.value());btn.textContent=q.label+' · '+n+'/'+q.goal+(done?' ✓':n===q.goal?' · Claim 100 XP':'');btn.disabled=done||n<q.goal;btn.onclick=()=>{if(frontier.claimedQuests.includes(q.id)||q.value()<q.goal)return;frontier.claimedQuests.push(q.id);frontierXP(100);updateQuests();};questPanel.append(btn);}}
setInterval(() => {
  if (fieldDock.hidden) return;
  updateLandmarkDirections();
  if (!fieldBody.hidden) updateQuests();
}, 1000);
fieldToggle.onclick=()=>{fieldBody.hidden=!fieldBody.hidden;fieldToggle.setAttribute('aria-expanded',String(!fieldBody.hidden));};
fieldDock.addEventListener('pointerdown',e=>e.stopPropagation());
const fieldScroll=document.createElement('div');fieldScroll.className='field-scroll-controls';fieldScroll.hidden=true;
for(const [label,dir] of [['▲ Up',-1],['▼ Down',1]]){const btn=document.createElement('button');btn.textContent=label;btn.type='button';btn.onclick=()=>{fieldBody.scrollTop+=dir*Math.max(100,fieldBody.clientHeight*.75);};fieldScroll.append(btn);}
fieldDock.append(fieldScroll);
const toggleField=fieldToggle.onclick;fieldToggle.onclick=()=>{toggleField();fieldScroll.hidden=fieldBody.hidden;};
let fieldFinger=null,fieldMoved=false;
fieldBody.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;fieldFinger=e.touches[0].clientY;fieldMoved=false;e.stopPropagation();},{passive:true});
fieldBody.addEventListener('touchmove',e=>{if(fieldFinger===null||e.touches.length!==1)return;const y=e.touches[0].clientY,dy=fieldFinger-y;if(Math.abs(dy)>2)fieldMoved=true;fieldBody.scrollTop+=dy;fieldFinger=y;if(e.cancelable)e.preventDefault();e.stopPropagation();},{passive:false});
fieldBody.addEventListener('touchend',e=>{fieldFinger=null;if(fieldMoved&&e.cancelable)e.preventDefault();e.stopPropagation();},{passive:false});
fieldBody.addEventListener('touchcancel',()=>{fieldFinger=null;});

const scubaButton=document.createElement('button');scubaButton.id='scuba-steve';scubaButton.className='field-item';scubaButton.textContent='🤿 Go Scuba Steve Diving';fieldBody.prepend(scubaButton);
let scuba=null;
function stopScuba(message='🤿 Go Scuba Steve Diving'){scuba=null;scubaButton.textContent=message;scubaButton.setAttribute('aria-pressed','false');}
scubaButton.setAttribute('aria-pressed','false');
scubaButton.onclick=()=>{if(scuba){stopScuba();return;}if(!game.world||orbit.active||player.dead)return;scuba={world:game.world,originX:player.x,originZ:player.z,ring:0,target:null,phase:'search',clock:0,stuck:0,lastX:player.x,lastZ:player.z};scubaButton.setAttribute('aria-pressed','true');scubaButton.textContent='Finding ocean… · Stop';player.flying=true;player.fallDist=0;};
function scubaTick(dt,open){
 if(!scuba)return;
 if(scuba.world!==game.world||orbit.active||player.dead){stopScuba();return;}
 if(open)return;
 if(Math.abs(input.fwd)+Math.abs(input.strafe)>.1||input.jump||input.sneak||input.left||input.right){stopScuba();return;}
 const a=scuba,p=player,w=game.world;
 if(a.phase==='search'){
  p.flying=true;p.fallDist=0;input.jump=p.y<w.gen.column(Math.floor(p.x),Math.floor(p.z)).h+16;
  for(let budget=0;budget<160&&!a.target;budget++){
   const radius=a.ring*12,count=Math.max(1,Math.ceil(radius/12)),angle=(a.sample||0)*2*Math.PI/count;
   const x=Math.floor(a.originX+Math.cos(angle)*radius)+.5,z=Math.floor(a.originZ+Math.sin(angle)*radius)+.5;
   a.sample=(a.sample||0)+1;if(a.sample>=count){a.sample=0;a.ring++;}
   const h=w.gen.column(Math.floor(x),Math.floor(z)).h;
   if(h<=SEA-2&&!a.fallback)a.fallback={x,z};
   if(h<=SEA-4||(a.fallback&&radius>=384)){a.target=h<=SEA-4?{x,z}:a.fallback;a.phase='travel';a.clock=0;break;}
  }
  scubaButton.textContent='Locating ocean · '+Math.round(a.ring*12)+'m searched · Stop';
  return;
 }
 const dx=a.target.x-p.x,dz=a.target.z-p.z,dist=Math.hypot(dx,dz);
 if(a.phase==='travel'){
  scubaButton.textContent='Flight autopilot · '+Math.round(dist)+'m to water · Stop';
  p.flying=true;p.fallDist=0;p.yaw=Math.atan2(-dx,-dz);p.pitch=0;
  const step=Math.min(dist,24*dt),nx=p.x+dx/Math.max(dist,.001)*step,nz=p.z+dz/Math.max(dist,.001)*step;
  let ceiling=SEA+20;
  for(let k=0;k<=6;k++){const ahead=Math.min(dist,k*8);ceiling=Math.max(ceiling,w.gen.column(Math.floor(p.x+dx/Math.max(dist,.001)*ahead),Math.floor(p.z+dz/Math.max(dist,.001)*ahead)).h+20);}
  const altitude=dist<3?SEA+1:ceiling;
  p.y+=Math.max(-12*dt,Math.min(24*dt,altitude-p.y));
  if(p.y>=ceiling-2&&dist>=3){p.x=nx;p.z=nz;}else if(dist<3){p.x=a.target.x;p.z=a.target.z;}
  p.vx=p.vy=p.vz=0;input.fwd=input.strafe=0;input.jump=input.sneak=false;
  if(dist<3&&p.y<=SEA+1.5){p.flying=false;p.fallDist=0;a.phase='splash';a.clock=0;}
 }else if(a.phase==='splash'){
  a.clock+=dt;p.fallDist=0;if(p.inWater){a.phase='dive';a.clock=0;}else if(a.clock>3){a.phase='travel';a.clock=0;}
 }else{
  a.clock+=dt;const surface=p.air<12||a.phase==='surface';
  if(surface){a.phase='surface';input.jump=true;p.pitch=.35;scubaButton.textContent='Surfacing for oxygen · Stop';if(!p.headWater&&p.air>=28){a.phase='dive';a.clock=0;}}
  else{p.pitch=-.45;input.fwd=.65;p.yaw+=dt*.35;input.jump=p.eyeY<SEA-13;scubaButton.textContent='Scuba Steve exploring · Stop';}
  if(!p.inWater&&a.clock>8){a.phase='travel';a.clock=0;a.stuck=0;}
 }
}


// Ocean realm: streamed terrain and a bounded pool of animated marine wildlife.
const oceanRealm=(x,z)=>x>=12000&&x<16000&&z>=-2000&&z<2000;
let oceanReturn=null,oceanReturnWorld=null,oceanEntry=0,oceanTime=0;
const oceanJournal=new Set();try{for(const id of JSON.parse(localStorage.getItem('wilderness_marine_v1')||'[]'))if(Number.isInteger(id)&&id>=0&&id<8)oceanJournal.add(id);}catch{}const oceanJournalLabel=document.createElement('div');oceanJournalLabel.setAttribute('role','status');oceanJournalLabel.setAttribute('aria-live','polite');oceanJournalLabel.className='field-item';oceanJournalLabel.textContent='Marine journal · '+oceanJournal.size+' / 8';fieldBody.append(oceanJournalLabel);const marineProgress=document.createElement('progress');marineProgress.max=8;marineProgress.value=oceanJournal.size;marineProgress.setAttribute('aria-label','Marine species discovered');marineProgress.className='marine-progress';fieldBody.append(marineProgress);const seaGroup=new THREE.Group();scene.add(seaGroup);seaGroup.visible=false;
const seaBody=new THREE.SphereGeometry(1,24,16),seaTail=new THREE.ConeGeometry(.7,1.2,10),seaEye=new THREE.SphereGeometry(.12,12,8);
const seaColors=[0x389e91,0xd99a4b,0x8d78b5,0x36577c,0x73523c,0xc77a9f,0x9bbbc9,0x24323c];
const skinCanvas=document.createElement('canvas');skinCanvas.width=skinCanvas.height=128;const skinCtx=skinCanvas.getContext('2d');skinCtx.fillStyle='#ddd';skinCtx.fillRect(0,0,128,128);for(let y=0;y<128;y+=8)for(let x=0;x<128;x+=8){skinCtx.strokeStyle=(x+y)%24===0?'#999':'#b9b9b9';skinCtx.beginPath();skinCtx.arc(x+(y%16?4:0),y,4,0,Math.PI);skinCtx.stroke();}const skinTex=new THREE.CanvasTexture(skinCanvas);skinTex.colorSpace=THREE.SRGBColorSpace;skinTex.anisotropy=4;const seaMaterials=seaColors.map(color=>new THREE.MeshStandardMaterial({color,map:skinTex,bumpMap:skinTex,bumpScale:.045,roughness:.48,metalness:.04}));const seaLight=new THREE.HemisphereLight(0x9feeff,0x123a49,1.5);seaGroup.add(seaLight);const seaSun=new THREE.DirectionalLight(0xb9f6ff,1.2);seaSun.position.set(12,35,8);seaGroup.add(seaSun);seaGroup.add(seaSun.target);seaSun.shadow.mapSize.set(1024,1024);Object.assign(seaSun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:90});seaSun.shadow.bias=-.0005;seaSun.shadow.normalBias=.04;
const eyeMat=new THREE.MeshBasicMaterial({color:0x101820});
const marineNames=['Jade Dart','Amber Sailfin','Violet Octopus','Blue Spear','Walnut Manta','Rose Fan','Silver Giant','Obsidian Hunter'];const marine=[];const oceanMotion=window.matchMedia('(prefers-reduced-motion: reduce)');const oceanDustGeo=new THREE.BufferGeometry();const oceanDustPos=new Float32Array(768*3);const oceanDustAttr=new THREE.BufferAttribute(oceanDustPos,3);oceanDustAttr.setUsage(THREE.DynamicDrawUsage);oceanDustGeo.setAttribute('position',oceanDustAttr);const oceanDust=new THREE.Points(oceanDustGeo,new THREE.PointsMaterial({color:0x78e9ef,size:.12,transparent:true,opacity:.42,depthWrite:false}));oceanDust.frustumCulled=false;seaGroup.add(oceanDust);
for(let n=0;n<128;n++){const g=new THREE.Group(),kind=n%8,scale=kind===7?3.4:kind===6?2.2:kind===4?1.4:.45+(n%5)*.14;
 const body=new THREE.Mesh(seaBody,seaMaterials[kind]);body.scale.set(...([[1.5,.65,.48],[1.1,.85,.4],[.9,.9,.65],[2.1,.48,.55],[1.25,.45,.95],[.8,1.1,.35],[2.4,.8,.8],[2.8,.65,.65]][kind]));g.add(body);
 const tail=new THREE.Mesh(seaTail,seaMaterials[kind]);tail.rotation.z=-Math.PI/2;tail.position.x=-1.65;tail.scale.set(1,kind===4?1.7:kind===7?1.3:.85+(kind%3)*.15,1);g.add(tail);
 for(const sign of [-1,1]){const eye=new THREE.Mesh(seaEye,eyeMat);eye.position.set(.9,.18,sign*.42);g.add(eye);const fin=new THREE.Mesh(seaTail,seaMaterials[kind]);fin.scale.set(kind===4?1.5:.55,kind===1?1.1:.6,.55);fin.rotation.x=sign*Math.PI/2;fin.position.set(-.15,-.12,sign*.55);g.add(fin);}
 if(kind===3||kind===6||kind===7){const dorsal=new THREE.Mesh(seaTail,seaMaterials[kind]);dorsal.scale.set(.65,.9,.35);dorsal.position.set(-.3,.7,0);g.add(dorsal);}const limbs=[];if(kind===2){tail.visible=false;for(let j=0;j<8;j++){const arm=new THREE.Group();arm.position.set(-.35,-.65,0);arm.rotation.y=j*Math.PI/4;const segment=new THREE.Mesh(seaBody,seaMaterials[kind]);segment.scale.set(.16,.18,1.1);segment.position.z=.85;arm.add(segment);g.add(arm);limbs.push(arm);}}if(kind===4){body.scale.set(1.4,.22,1.6);tail.scale.set(.18,2,.18);tail.position.x=-1.8;}if(kind===6||kind===7){const fluke=new THREE.Mesh(seaBody,seaMaterials[kind]);fluke.scale.set(.35,.12,1.15);fluke.position.x=-.65;tail.add(fluke);}g.scale.setScalar(scale);seaGroup.add(g);marine.push({g,tail,kind,limbs,phase:n*2.39996});
}
// World-anchored coral gardens, rebuilt only when the player crosses a sector.
const reefGroup=new THREE.Group();seaGroup.add(reefGroup);
const reefGeo=new THREE.CylinderGeometry(.12,.28,1,7);
const reefMat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.8});
const reefMesh=new THREE.InstancedMesh(reefGeo,reefMat,960);reefMesh.count=0;reefMesh.frustumCulled=false;reefGroup.add(reefMesh);
const reefDummy=new THREE.Object3D(),reefColor=new THREE.Color();let reefSector='',reefWorld=null;
function updateReefs(p,w){const sx=Math.floor(p.x/16),sz=Math.floor(p.z/16),key=sx+':'+sz;if(key===reefSector&&reefWorld===w)return;reefSector=key;reefWorld=w;let count=0;
for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++)for(let k=0;k<4;k++){const x=(sx+dx)*16+2+((k*7+dx*13+64)%12+12)%12,z=(sz+dz)*16+2+((k*5+dz*11+64)%12+12)%12;if(!oceanRealm(x,z))continue;const y=w.gen.column(x,z).h;if(y>24)continue;const height=Math.min(SEA-y-1,1.1+((k+dx*dx+dz*dz)%4)*.5);for(let j=0;j<4;j++){if(count>=960)break;reefDummy.position.set(x+Math.cos(j*2.4)*.35,y+1+height*.45,z+Math.sin(j*2.4)*.35);reefDummy.rotation.set(Math.sin(j*2.4)*.55,0,Math.cos(j*2.4)*.55);reefDummy.scale.set(.8,height*(j===0?1.3:.8),.8);reefDummy.updateMatrix();reefMesh.setMatrixAt(count,reefDummy.matrix);reefColor.setHex([0xe38170,0x9a69bb,0x46a69c,0xe4bc72][(k+j)%4]);reefMesh.setColorAt(count++,reefColor);}}
reefMesh.count=count;reefMesh.instanceMatrix.needsUpdate=true;if(reefMesh.instanceColor)reefMesh.instanceColor.needsUpdate=true;}
// Fixed-coordinate wreck landmarks: geometry persists at the same world location.
const wreckGroup=new THREE.Group();seaGroup.add(wreckGroup);const wreckHullMat=new THREE.MeshStandardMaterial({color:0x59443a,roughness:.94,metalness:.22}),wreckRibMat=new THREE.MeshStandardMaterial({color:0x88745b,roughness:.88});const wreckHull=new THREE.CylinderGeometry(2.2,2.8,13,12,1,true,0,Math.PI);const wreckRib=new THREE.TorusGeometry(2.3,.15,6,16,Math.PI);const wreckBeam=new THREE.BoxGeometry(.35,.35,12);let wreckKey='',wreckWorld=null;const wrecks=[];
for(let n=0;n<9;n++){const g=new THREE.Group();const hull=new THREE.Mesh(wreckHull,wreckHullMat);hull.rotation.z=Math.PI/2;hull.rotation.x=Math.PI;hull.material.side=THREE.DoubleSide;g.add(hull);for(let k=0;k<5;k++){const rib=new THREE.Mesh(wreckRib,wreckRibMat);rib.rotation.y=Math.PI/2;rib.position.x=-5+k*2.5;g.add(rib);}for(const z of [-1.7,1.7]){const beam=new THREE.Mesh(wreckBeam,wreckRibMat);beam.rotation.y=Math.PI/2;beam.position.set(0,.6,z);g.add(beam);}wreckGroup.add(g);wrecks.push(g);}
function updateWrecks(p,w){const sx=Math.floor(p.x/96),sz=Math.floor(p.z/96),key=sx+':'+sz;if(key===wreckKey&&wreckWorld===w)return;wreckKey=key;wreckWorld=w;let n=0;for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){const g=wrecks[n++],x=(sx+dx)*96+48,z=(sz+dz)*96+48;g.visible=oceanRealm(x,z);if(!g.visible)continue;const floor=w.gen.column(x,z).h;g.visible=floor<22;g.position.set(x,floor+2,z);g.rotation.y=((sx+dx)*17+(sz+dz)*31)*.7;if(g.userData.chamber)g.userData.chamber.visible=Math.abs((sx+dx)*31+(sz+dz)*17+w.seed)%3===0;}}
const wreckJournal=new Set();try{for(const id of JSON.parse(localStorage.getItem('wilderness_wrecks_v1')||'[]'))if(typeof id==='string')wreckJournal.add(id);}catch{}
const wreckStatus=document.createElement('div');wreckStatus.className='ocean-nav';wreckStatus.textContent='Wrecks surveyed: '+wreckJournal.size;
// Streamed Atlantis settlements and persistent salvage progression.
const atlantisGroup=new THREE.Group();seaGroup.add(atlantisGroup);
const atlantisStone=new THREE.MeshStandardMaterial({color:0x426b79,roughness:.68,map:skinTex,bumpMap:skinTex,bumpScale:.08});
const atlantisArmor=new THREE.MeshStandardMaterial({color:0x193e68,metalness:.55,roughness:.32});const atlantisGold=new THREE.MeshStandardMaterial({color:0xf0b64d,metalness:.65,roughness:.35});const atlantisVisor=new THREE.MeshStandardMaterial({color:0x64eaff,emissive:0x187aab,metalness:.45,roughness:.15});
const atlantisLight=new THREE.MeshBasicMaterial({color:0x55ffdc});
const atlantisBlock=new THREE.BoxGeometry(1,1,1),atlantisDome=new THREE.SphereGeometry(1,16,10,0,Math.PI*2,0,Math.PI/2);
const atlantisSites=[];let atlantisKey='',atlantisWorld=null;
const salvageJournal=new Set();try{for(const id of JSON.parse(localStorage.getItem('wilderness_salvage_v1')||'[]'))if(typeof id==='string')salvageJournal.add(id);}catch{}
const salvageHUD=document.createElement('div');salvageHUD.className='ocean-nav';
function atlantisMesh(g,geo,mat,x,y,z,sx,sy,sz){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);g.add(m);return m;}
for(let i=0;i<9;i++){const g=new THREE.Group();for(let j=0;j<4;j++){const x=(j%2)*8-4,z=Math.floor(j/2)*8-4;atlantisMesh(g,atlantisBlock,atlantisStone,x,.3,z,5,.6,5);for(const side of [-1,1])atlantisMesh(g,atlantisBlock,atlantisStone,x+side*2,2,z, .5,4,.5);atlantisMesh(g,atlantisDome,atlantisStone,x,4,z,2.6,1.5,2.6);atlantisMesh(g,atlantisBlock,atlantisLight,x,4.2,z, .3,1,.3);}atlantisMesh(g,atlantisBlock,atlantisStone,0,.1,0,3,.2,12);atlantisGroup.add(g);atlantisSites.push(g);}
// Living settlement patrols: bounded procedural marine inhabitants.
const atlantisCitizenGeo=new THREE.SphereGeometry(1,12,8),atlantisCitizenMat=new THREE.MeshStandardMaterial({color:0x36a9b8,emissive:0x124a55,roughness:.45});
const atlantisCitizenArmorVariants=[0x147e9c,0x9d315d,0x6854bb].map(color=>{const m=atlantisArmor.clone();m.color.setHex(color);return m;});
for(const g of atlantisSites){g.userData.citizens=[];for(let i=0;i<3;i++){const c=new THREE.Group();atlantisMesh(c,atlantisCitizenGeo,atlantisCitizenMat,0,0,0,.32,.48,.28);atlantisMesh(c,atlantisCitizenGeo,atlantisArmor,0,.55,0,.26,.27,.25);atlantisMesh(c,atlantisCitizenGeo,atlantisVisor,0,.56,.19,.22,.12,.09);atlantisMesh(c,atlantisCitizenGeo,atlantisArmor,0,.08,0,.35,.31,.28);for(const side of [-1,1]){atlantisMesh(c,atlantisCitizenGeo,atlantisGold,side*.34,.2,0,.15,.17,.16);const arm=atlantisMesh(c,atlantisCitizenGeo,atlantisArmor,side*.42,-.05,0,.12,.31,.12);arm.rotation.z=side*.45;const fin=atlantisMesh(c,atlantisCitizenGeo,atlantisGold,side*.18,-.85,-.13,.13,.12,.32);fin.rotation.y=side*.25;}atlantisMesh(c,atlantisCitizenGeo,atlantisCitizenMat,0,-.55,0,.18,.45,.18);c.traverse(o=>{if(o.isMesh&&o.material===atlantisArmor){o.material=atlantisCitizenArmorVariants[i];}});c.scale.setScalar([1,1.13,.86][i]);g.add(c);g.userData.citizens.push(c);}}
const settlementVisits=new Set();try{for(const id of JSON.parse(localStorage.getItem('hrp_atlantis_visits')||'[]').slice(0,2048))if(typeof id==='string')settlementVisits.add(id)}catch{}const settlementBeaconGeo=new THREE.TorusGeometry(2.2,.09,8,32);for(const g of atlantisSites){const beacon=atlantisMesh(g,settlementBeaconGeo,atlantisLight,0,5,0,1,1,1);beacon.rotation.x=Math.PI/2;g.userData.beacon=beacon;for(const side of [-1,1])for(let j=0;j<4;j++)atlantisMesh(g,atlantisBlock,atlantisLight,side*1.6,.25,j*2-3,.12,.12,.7);}let atlantisLifeClock=0;
const cityVisits=new Set();let cityVisitWorld=null;const cityPanel=document.createElement('div');cityPanel.className='field-item';cityPanel.hidden=true;fieldBody.append(cityPanel);function cityDiscovery(p,w){if(cityVisitWorld!==w){cityVisitWorld=w;cityVisits.clear();}cityPanel.hidden=true;for(const g of atlantisSites){if(!g.visible||Math.hypot(p.x-g.position.x,p.eyeY-g.position.y,p.z-g.position.z)>18)continue;cityPanel.hidden=false;const key=g.position.x+':'+g.position.z;cityPanel.textContent='Atlantis settlement · '+cityVisits.size+' discovered this session';if(!cityVisits.has(key)){cityVisits.add(key);ui.toast('Underwater settlement discovered');}break;}}function animateAtlantis(dt,p){atlantisLifeClock+=dt;for(const g of atlantisSites){if(!g.visible)continue;const distance=Math.hypot(p.x-g.position.x,p.z-g.position.z);g.userData.beacon.position.y=5+.35*Math.sin(atlantisLifeClock*2);for(const c of g.userData.citizens)c.visible=distance<65;if(distance>=65)continue;for(let i=0;i<g.userData.citizens.length;i++){const c=g.userData.citizens[i],a=atlantisLifeClock*.32+i*2.094;c.position.set(Math.cos(a)*5,2.1+Math.sin(a*2)*.45,Math.sin(a)*5);c.rotation.y=-a;}}}
const salvageGeo=new THREE.BoxGeometry(.7,.45,.5),salvageMat=new THREE.MeshStandardMaterial({color:0xffc45c,metalness:.65,roughness:.35,emissive:0x553300});
for(const g of wrecks){const chamber=new THREE.Group();chamber.position.set(-8,-.5,0);g.add(chamber);g.userData.chamber=chamber;const vault=new THREE.Mesh(salvageGeo,salvageMat);vault.position.set(-3,.1,0);chamber.add(vault);g.userData.vault=vault;for(const x of [-3,0,3]){atlantisMesh(chamber,atlantisBlock,wreckRibMat,x,-.7,0,3,.2,4);for(const z of [-2,2])atlantisMesh(chamber,atlantisBlock,wreckRibMat,x,1,z,3,3,.25);}atlantisMesh(chamber,atlantisBlock,atlantisLight,-4,1,0,.3,.3,.3);const m=new THREE.Mesh(salvageGeo,salvageMat);m.position.set(3,.1,0);g.add(m);g.userData.salvage=m;for(const x of [-4,0,4]){atlantisMesh(g,atlantisBlock,wreckRibMat,x,-.65,0,2.5,.18,2.6);for(const z of [-1.25,1.25])atlantisMesh(g,atlantisBlock,wreckRibMat,x,.2,z,.65,.8,.3);}atlantisMesh(g,atlantisBlock,atlantisLight,-5,.5,0,.15,.15,.15);}
function updateAtlantis(p,w){const sx=Math.floor(p.x/160),sz=Math.floor(p.z/160),key=sx+':'+sz;if(key!==atlantisKey||w!==atlantisWorld){atlantisKey=key;atlantisWorld=w;let n=0;for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){const g=atlantisSites[n++],x=(sx+dx)*160+30,z=(sz+dz)*160+30;g.visible=oceanRealm(x,z);if(!g.visible)continue;const h=w.gen.column(x,z).h;g.visible=h<20;g.position.set(x,h+1,z);}}let near=Infinity;for(const g of atlantisSites)if(g.visible)near=Math.min(near,Math.hypot(p.x-g.position.x,p.z-g.position.z));for(const g of wrecks){const m=g.userData.salvage;const vault=g.userData.vault;if(g.visible&&g.userData.chamber.visible){const vid=w.seed+':vault:'+g.position.x+':'+g.position.z;vault.visible=!salvageJournal.has(vid);const c=Math.cos(g.rotation.y),q=Math.sin(g.rotation.y);if(vault.visible&&!p.dead&&!p.creative&&Math.hypot(p.x-g.position.x+11*c,p.eyeY-g.position.y+.4,p.z-g.position.z-11*q)<1.6){salvageJournal.add(vid);vault.visible=false;try{localStorage.setItem('wilderness_salvage_v1',JSON.stringify([...salvageJournal]));}catch{}frontierXP(125);const left=p.addItem(B.DIAMOND,2);if(left>0)game.spawnItem(B.DIAMOND,left,p.x,p.eyeY,p.z);ui.dirtyInv=true;ui.toast('Hidden vault recovered · +125 XP');}}else vault.visible=false;if(!g.visible){m.visible=false;continue;}const id=w.seed+':'+g.position.x+':'+g.position.z;m.visible=!salvageJournal.has(id);const c=Math.cos(g.rotation.y),q=Math.sin(g.rotation.y);if(m.visible&&!p.dead&&Math.hypot(p.x-g.position.x-3*c,p.eyeY-g.position.y-.1,p.z-g.position.z+3*q)<1.5){salvageJournal.add(id);m.visible=false;try{localStorage.setItem('wilderness_salvage_v1',JSON.stringify([...salvageJournal]));}catch{}if(!p.creative){frontier.relics=(frontier.relics||0)+1;frontierXP(75);const roll=Math.abs(Math.sin(g.position.x*12.9898+g.position.z*78.233+w.seed)*43758.5453)%1;const loot=roll<.15?B.DIAMOND:roll<.5?B.GOLD_INGOT:B.IRON_INGOT;const count=roll<.15?1:2;const left=p.addItem(loot,count);if(left>0)game.spawnItem(loot,left,p.x,p.eyeY,p.z);ui.dirtyInv=true;if(frontier.relics>=3&&!frontier.abyssBlade){frontier.abyssBlade=true;ui.toast('Legendary Abyss Blade unlocked · claim in field menu');}}ui.toast('Ancient treasure recovered · +75 XP in survival');}}for(const g of atlantisSites){if(!g.visible||p.dead||Math.hypot(p.x-g.position.x,p.eyeY-g.position.y-2,p.z-g.position.z)>8)continue;const id=w.seed+':'+g.position.x+':'+g.position.z;if(!settlementVisits.has(id)&&settlementVisits.size<2048){settlementVisits.add(id);try{localStorage.setItem('hrp_atlantis_visits',JSON.stringify([...settlementVisits]))}catch{}if(!p.creative)frontierXP(100);ui.toast('Atlantis settlement discovered'+(p.creative?'':' · +100 XP'));}}const label='Cities '+settlementVisits.size+' · Relics '+salvageJournal.size+(Number.isFinite(near)?' · Atlantis '+Math.round(near)+' m':'');if(salvageHUD.textContent!==label)salvageHUD.textContent=label;}
function surveyWrecks(p){let nearest=Infinity;for(const g of wrecks){if(!g.visible)continue;const d=Math.hypot(p.x-g.position.x,p.y-g.position.y,p.z-g.position.z);nearest=Math.min(nearest,d);if(d<5){const id=game.world.seed+':'+g.position.x+':'+g.position.z;if(!wreckJournal.has(id)){wreckJournal.add(id);try{localStorage.setItem('wilderness_wrecks_v1',JSON.stringify([...wreckJournal]));}catch{}}}}const label='Wrecks surveyed: '+wreckJournal.size+(Number.isFinite(nearest)?' · Nearest '+Math.round(nearest)+' m':'');if(wreckStatus.textContent!==label)wreckStatus.textContent=label;}
// Powered dive propulsion uses normal player collision and swimming physics.
let diveAssist=false;
const assistButton=document.createElement('button');assistButton.className='field-item';assistButton.textContent='Dive propulsion · Off';assistButton.setAttribute('aria-pressed','false');fieldBody.append(assistButton);
function setDiveAssist(on){diveAssist=on;assistButton.textContent='Dive propulsion · '+(on?'On':'Off');assistButton.setAttribute('aria-pressed',String(on));}
assistButton.onclick=()=>{if(!oceanRealm(player.x,player.z)||!player.headWater){ui.toast('Enter the ocean and submerge first');return;}stopScuba();setDiveAssist(!diveAssist);};
const habitatGroup=new THREE.Group();seaGroup.add(habitatGroup);const habitatGeo=new THREE.SphereGeometry(3,24,16,0,Math.PI*2,0,Math.PI/2),habitatMat=new THREE.MeshStandardMaterial({color:0x72c9d5,metalness:.35,roughness:.25,transparent:true,opacity:.55,side:THREE.DoubleSide});const habitatBase=new THREE.CylinderGeometry(3.2,3.2,.5,24);const habitatBaseMat=new THREE.MeshStandardMaterial({color:0x425967,roughness:.6});const habitatRecords=[];try{for(const v of JSON.parse(localStorage.getItem('wilderness_habitats_v1')||'[]').slice(0,32))if(Array.isArray(v)&&v.length===3&&v.every(Number.isFinite))habitatRecords.push(v);}catch{}
function addHabitat(v){const g=new THREE.Group();g.position.set(...v);g.add(new THREE.Mesh(habitatGeo,habitatMat));g.add(new THREE.Mesh(habitatBase,habitatBaseMat));habitatGroup.add(g);}
for(const v of habitatRecords)addHabitat(v);
const habitatButton=document.createElement('button');habitatButton.className='field-item';habitatButton.textContent='Deploy ocean habitat';fieldBody.append(habitatButton);habitatButton.onclick=()=>{if(!game.world||player.dead||!oceanRealm(player.x,player.z)||!player.headWater){ui.toast('Dive into the ocean to deploy a habitat');return;}if(habitatRecords.length>=32){ui.toast('Habitat limit reached (32)');return;}const x=Math.floor(player.x),z=Math.floor(player.z),y=game.world.gen.column(x,z).h+1;if(y>SEA-4||habitatRecords.some(v=>Math.hypot(v[0]-x,v[2]-z)<8)){ui.toast('Choose a deeper, clear site');return;}const v=[x,y,z];habitatRecords.push(v);addHabitat(v);try{localStorage.setItem('wilderness_habitats_v1',JSON.stringify(habitatRecords));}catch{}ui.toast('Habitat deployed');};
const diveNav=document.createElement('div');diveNav.className='ocean-nav';diveNav.hidden=true;
const realmButton=document.createElement('button');realmButton.className='field-item';realmButton.textContent='🌊 Enter the Ocean Realm';scubaButton.after(realmButton);
function enterOcean(){if(!game.world||orbit.active||player.dead)return;if(oceanRealm(player.x,player.z)){const dest=(oceanReturnWorld===game.world&&oceanReturn)||player.spawn;stopScuba();game.tp(dest.x,dest.y,dest.z);player.vx=player.vz=0;player.flying=false;player.fallDist=0;player.air=30;player.drownT=0;setDiveAssist(false);oceanReturn=null;oceanReturnWorld=null;return;}
 oceanReturnWorld=game.world;oceanReturn={x:player.x,y:Math.max(player.y,SEA+2),z:player.z};const x=14000.5,z=.5;if(!game.world.loaded(Math.floor(x),Math.floor(z)))game.world.generate(Math.floor(x/16),Math.floor(z/16));game.tp(x,27,z,0,-.38);player.vx=player.vz=0;player.flying=false;player.fallDist=0;player.air=30;player.drownT=0;if(scuba){scuba.target={x,z};scuba.phase='dive';scuba.clock=0;} }
realmButton.onclick=enterOcean;
// Depth-aware optical absorption and marine illumination.
const oceanShallowColor=new THREE.Color(0x167e91),oceanDeepColor=new THREE.Color(0x071b38),oceanFogColor=new THREE.Color();
const marineSnow=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({color:0xb8e8df,size:.065,transparent:true,opacity:.42,depthWrite:false}));const snowCount=240,snowPositions=new Float32Array(snowCount*3);marineSnow.geometry.setAttribute('position',new THREE.BufferAttribute(snowPositions,3).setUsage(THREE.DynamicDrawUsage));marineSnow.frustumCulled=false;marineSnow.visible=false;scene.add(marineSnow);
function updateMarineSnow(p){marineSnow.visible=!oceanMotion.matches&&p.headWater&&!orbit.active&&oceanRealm(p.x,p.z);if(!marineSnow.visible)return;const t=game.time;const count=renderer.getPixelRatio()<1?80:240;marineSnow.geometry.setDrawRange(0,count);for(let i=0;i<count;i++){const j=i*3;snowPositions[j]=p.x+((i*7.137+t*.18)%24)-12;snowPositions[j+1]=Math.min(SEA-.2,p.eyeY+((i*3.731+t*.11)%12)-6);snowPositions[j+2]=p.z+((i*11.713+t*.09)%24)-12;}marineSnow.geometry.attributes.position.needsUpdate=true;}
function applyOceanOptics(p){const depth=Math.max(0,SEA-p.eyeY),t=Math.min(1,depth/28);oceanFogColor.copy(oceanShallowColor).lerp(oceanDeepColor,t);oceanFogColor.multiplyScalar(.45+.55*Math.max(0,Math.min(1,game.env.dayLight||0)));mats.shared.uFogColor.value.copy(oceanFogColor);mats.shared.uFogNear.value=.7;mats.shared.uFogFar.value=48-30*t;seaLight.intensity=1.4-.85*t;seaSun.color.copy(oceanShallowColor).lerp(oceanDeepColor,t*.65);seaSun.position.set(p.x+Math.sin(oceanTime*.08)*20,p.eyeY+35,p.z+Math.cos(oceanTime*.08)*20);seaSun.target.position.set(p.x,p.eyeY,p.z);}
const oceanGlowGeometry=new THREE.SphereGeometry(.13,8,6);
const oceanGlowMaterial=new THREE.MeshBasicMaterial({color:0x6fffe1,transparent:true,opacity:.75});
const oceanGlow=new THREE.InstancedMesh(oceanGlowGeometry,oceanGlowMaterial,96);
oceanGlow.frustumCulled=false;seaGroup.add(oceanGlow);
const glowTransform=new THREE.Object3D();let glowSector='',glowWorld=null;
function updateOceanGlow(p,w){const sx=Math.floor(p.x/16),sz=Math.floor(p.z/16),key=sx+':'+sz;if(key===glowSector&&w===glowWorld)return;glowSector=key;glowWorld=w;let count=0;for(let i=0;i<96;i++){const x=sx*16+Math.sin(i*2.39996)*((i%12)+3)*2,z=sz*16+Math.cos(i*2.39996)*((i%12)+3)*2;if(!oceanRealm(x,z)||!w.loaded(Math.floor(x),Math.floor(z)))continue;const y=w.gen.column(Math.floor(x),Math.floor(z)).h+1.2;if(y>=SEA-1)continue;glowTransform.position.set(x,y,z);glowTransform.scale.setScalar(.6+(i%5)*.2);glowTransform.updateMatrix();oceanGlow.setMatrixAt(count++,glowTransform.matrix);}oceanGlow.count=count;oceanGlow.instanceMatrix.needsUpdate=true;}
const oceanTelemetry=document.createElement('div');oceanTelemetry.className='ocean-telemetry';oceanTelemetry.hidden=true;let telemetryClock=0;
function updateOceanTelemetry(p,dt,inside){oceanTelemetry.hidden=!inside||!p.headWater;if(oceanTelemetry.hidden)return;telemetryClock+=dt;if(telemetryClock<.25)return;telemetryClock=0;const depth=Math.max(0,SEA-p.eyeY);oceanTelemetry.style.color=p.air<=6?'#ffb4a9':'';oceanTelemetry.textContent='DEPTH '+depth.toFixed(1)+' m · PRESSURE '+(1+depth/10).toFixed(1)+' atm · VIS '+Math.round(48-30*Math.min(1,depth/28))+' m · AIR '+Math.ceil(Math.max(0,Math.min(30,p.air))/30*100)+'%'+(p.air<=6?' · SURFACE OR FIND AIR NOW':'');}
// Isolated ocean interaction state, initialized lazily after entering the realm.
const hrpOceanInteractive=(()=>{let credits=0;const collected=new Set();try{const saved=JSON.parse(localStorage.getItem('hrp_ocean_survey_v1')||'null');if(saved&&Array.isArray(saved.ids)){for(const id of saved.ids.slice(0,2048))if(typeof id==='string')collected.add(id);credits=collected.size*25;}}catch{}return {get credits(){return credits;},collect(id){if(collected.has(id)||collected.size>=2048)return false;collected.add(id);credits+=25;try{localStorage.setItem('hrp_ocean_survey_v1',JSON.stringify({ids:[...collected]}));}catch{}return true;}};})();
let hrpOceanSampleButton=null;
function hrpOceanSurveyControls(p,w,inside){if(!inside||!p.headWater){if(hrpOceanSampleButton)hrpOceanSampleButton.hidden=true;return;}if(!hrpOceanSampleButton){const b=document.createElement('button');b.type='button';b.className='field-item';b.onclick=()=>{const x=Math.floor(player.x),z=Math.floor(player.z),world=game.world;if(!world||!player.headWater||!oceanRealm(x,z)||!world.loaded(x,z))return;const y=world.gen.column(x,z).h;if(Math.abs(player.eyeY-y)>5){ui.toast('Approach seabed within 5 m');return;}const id=world.seed+':'+Math.floor(x/8)+':'+Math.floor(z/8);ui.toast(hrpOceanInteractive.collect(id)?'Sample collected · +25 credits':'Already surveyed');};fieldBody.append(b);hrpOceanSampleButton=b;}hrpOceanSampleButton.hidden=false;const label='Collect seabed sample · '+hrpOceanInteractive.credits+' credits';if(hrpOceanSampleButton.textContent!==label)hrpOceanSampleButton.textContent=label;}
function hrpOceanWildlifeResponse(f,p,x,z){const dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);const avoid=f.kind===7?0:Math.max(0,5-d)*.7;return d>.01?{x:x+dx/d*avoid,z:z+dz/d*avoid}:{x,z};}
let hrpMarineStrikeCooldown=0;
function hrpMarineStrike(dt,input){hrpMarineStrikeCooldown=Math.max(0,hrpMarineStrikeCooldown-dt);if(player.dead||ui.isOpen||game.paused||!input.left||!player.headWater||!oceanRealm(player.x,player.z)||orbit.active)return false;const cp=Math.cos(player.pitch),dx=-Math.sin(player.yaw)*cp,dy=Math.sin(player.pitch),dz=-Math.cos(player.yaw)*cp;let target=null,best=6;for(const f of marine){if(!f.g.visible||f.deadUntil>oceanTime)continue;const x=f.g.position.x-player.x,y=f.g.position.y-player.eyeY,z=f.g.position.z-player.z,t=x*dx+y*dy+z*dz;if(t<0||t>best||Math.hypot(x-dx*t,y-dy*t,z-dz*t)>Math.max(.7,f.g.scale.x))continue;best=t;target=f;}if(!target)return false;if(hrpMarineStrikeCooldown>0)return true;hrpMarineStrikeCooldown=.45;const guardian=target.kind===7;const held=player.held();const damage=Math.max(2,Math.min(10,(B.ITEMS[held?.id]?.tool?.dmg||2)+(frontier.abyssBlade&&(held?.id===B.ABYSS_BLADE||held?.id===B.toolId(3,3))?3:0)));target.hp=(target.hp??(guardian?36:target.kind>=6?12:4))-damage;target.hitFlash=.2;particles.burst(target.g.position.x,target.g.position.y,target.g.position.z,0x8de6e1,8,1.5);if(held?.id&&B.ITEMS[held.id]?.tool){player.useHeld();ui.dirtyInv=true;}if(target.hp<=0){target.deadUntil=oceanTime+45;target.g.visible=false;game.spawnItem(B.RAW_FISH,target.kind>=6?3:1,target.g.position.x,target.g.position.y,target.g.position.z);if(!player.creative){frontierXP(guardian?150:10);if(guardian){frontier.guardians=(frontier.guardians||0)+1;game.spawnItem(B.RAW_FISH,5,target.g.position.x,target.g.position.y,target.g.position.z);}}ui.toast(guardian?'Abyss guardian defeated · +150 XP in survival':marineNames[target.kind]+' caught');}else ui.toast(marineNames[target.kind]+' · '+target.hp+' HP');return true;}
let hrpSchoolSnapshot=[];const hrpMarinePlayerPos=new THREE.Vector3();let hrpMarineWorld=null;
function hrpMarineWater(w,x,y,z){return oceanRealm(x,z)&&w.loaded(Math.floor(x),Math.floor(z))&&w.getBlock(Math.floor(x),Math.floor(y),Math.floor(z))===B.WATER;}
function hrpMarineSim(f,n,p,w,dt){let q=f.swim;if(!q||Math.hypot(q.x-p.x,q.z-p.z)>75){const a=n*2.39996,r=6+n%16*2.5,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(!w.loaded(Math.floor(x),Math.floor(z))){f.g.visible=false;return;}const y=Math.min(SEA-2,Math.max(w.gen.column(Math.floor(x),Math.floor(z)).h+2,p.eyeY+Math.sin(n)*5));if(!hrpMarineWater(w,x,y,z)){f.g.visible=false;return;}q=f.swim={x,y,z,heading:a,homeX:x,homeZ:z};}const distance=Math.hypot(q.x-p.x,q.y-p.eyeY,q.z-p.z),intent=marineIntent(f.kind,distance);let heading=q.heading+Math.sin(oceanTime*.25+f.phase)*.5*dt;if(Math.hypot(q.x-q.homeX,q.z-q.homeZ)>15)heading=Math.atan2(q.homeZ-q.z,q.homeX-q.x);if(f.kind===7&&distance<12&&distance>1.1)heading=Math.atan2(p.z-q.z,p.x-q.x);else if(intent.mode==='pursue'||intent.mode==='inspect')heading=Math.atan2(p.z-q.z,p.x-q.x);else if(intent.mode==='escape')heading=Math.atan2(q.z-p.z,q.x-p.x);if(intent.mode==='cruise'&&f.kind<2){const flock=schoolVector({kind:f.kind,x:q.x,z:q.z},hrpSchoolSnapshot);heading=Math.atan2(Math.sin(heading)+flock.z,Math.cos(heading)+flock.x);} heading=turnToward(q.heading,heading,2.5*dt);const flow=currentAt(q.x,q.z,oceanTime),x=q.x+(Math.cos(heading)*intent.speed+flow.x)*dt,z=q.z+(Math.sin(heading)*intent.speed+flow.z)*dt,y=q.y+(f.kind===7&&distance<12?Math.max(-1.4,Math.min(1.4,p.eyeY-q.y)):Math.sin(oceanTime*.8+f.phase)*.35)*dt;if(hrpMarineWater(w,x,y,z)){q.x=x;q.y=y;q.z=z;q.heading=heading;}else q.heading+=2*dt;f.g.visible=hrpMarineWater(w,q.x,q.y,q.z);f.g.position.set(q.x,q.y,q.z);f.g.rotation.y=-q.heading;f.g.rotation.z=Math.sin(oceanTime*1.8+f.phase)*.06;}
// Renewable oxygen caches: shared geometry, bounded streamed pool and world-local cooldowns.
const airCacheGroup=new THREE.Group();scene.add(airCacheGroup);airCacheGroup.visible=false;
const airCachePool=[], airCacheCooldowns=new Map();
let airCacheWorld=null, airCacheClock=0, nearestAir=null;
const airNav=document.createElement('div');airNav.className='ocean-nav';airNav.setAttribute('role','status');
const airBoxGeo=new THREE.BoxGeometry(1,1,1), airBubbleGeo=new THREE.SphereGeometry(.38,12,8);
const airShell=new THREE.MeshStandardMaterial({color:0x164b68,metalness:.65,roughness:.35});
const airTrim=new THREE.MeshBasicMaterial({color:0x70fff0});
const airBubbleMat=new THREE.MeshPhongMaterial({color:0xa5faff,emissive:0x23576b,specular:0xffffff,shininess:110,transparent:true,opacity:.46,depthWrite:false});const airShineMat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,depthWrite:false});
for(let i=0;i<75;i++){
 const g=new THREE.Group(), chest=new THREE.Mesh(airBoxGeo,airShell);
 chest.scale.set(.85,.55,.65);g.add(chest);
 const lid=new THREE.Mesh(airBoxGeo,airTrim);lid.scale.set(.9,.09,.7);lid.position.y=.32;g.add(lid);
 const bubble=new THREE.Mesh(airBubbleGeo,airBubbleMat);bubble.position.y=.85;g.add(bubble);const shine=new THREE.Mesh(airBubbleGeo,airShineMat);shine.scale.set(.25,.12,.18);shine.position.set(-.15,.19,.24);bubble.add(shine);
 const trail=[];for(let j=0;j<2;j++){const mote=new THREE.Mesh(airBubbleGeo,airBubbleMat);mote.scale.setScalar(.24+j*.12);g.add(mote);trail.push(mote);}g.visible=false;airCacheGroup.add(g);airCachePool.push({g,bubble,chest,lid,trail});
}
function updateAirCaches(p,w,dt){
 if(airCacheWorld!==w){airCacheWorld=w;airCacheCooldowns.clear();airCacheClock=0;}
 airCacheClock+=dt;nearestAir=null;
 for(const [key,until] of airCacheCooldowns)if(until<=airCacheClock)airCacheCooldowns.delete(key);
 const sx=Math.floor(p.x/6),sz=Math.floor(p.z/6);let n=0;
 for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++)for(let layer=0;layer<3;layer++){
  const cache=airCachePool[n++],x=(sx+dx)*6+3,z=(sz+dz)*6+3;
  cache.g.visible=false;
  if(!w.loaded(x,z))continue;
  let y=Math.floor(p.eyeY/6)*6+3+(layer-1)*6;
  let bx=x,bz=z;
  if(w.getBlock(bx,y,bz)!==B.WATER){let found=false;for(let oy=0;oy<=1&&!found;oy++)for(let oz=0;oz<=1&&!found;oz++)for(let ox=0;ox<=1&&!found;ox++){if(w.loaded(x+ox,z+oz)&&w.getBlock(x+ox,y+oy,z+oz)===B.WATER){bx=x+ox;bz=z+oz;y+=oy;found=true;}}if(!found&&dx===0&&dz===0&&layer===1){const px=Math.floor(p.x),py=Math.floor(p.eyeY),pz=Math.floor(p.z);for(const [ox,oy,oz] of [[0,0,-3],[0,0,3],[-3,0,0],[3,0,0],[0,2,0],[0,-2,0]]){if(w.loaded(px+ox,pz+oz)&&w.getBlock(px+ox,py+oy,pz+oz)===B.WATER){bx=px+ox;y=py+oy;bz=pz+oz;found=true;break;}}}if(!found)continue;}
  const key=bx+':'+y+':'+bz;
  if(airCacheCooldowns.has(key))continue;
  const chestMode=(Math.abs(bx*31+y*17+bz*13)%11===0);cache.chest.visible=cache.lid.visible=chestMode;
  cache.g.position.set(bx+.5,y+.5,bz+.5);cache.g.visible=true;
  const phase=((airCacheClock*.35+Math.abs(bx*13+y*7+bz*3)*.071)%1);const rise=oceanMotion.matches?0:phase*1.6;
  const base=chestMode&&w.getBlock(bx,y+1,bz)===B.WATER?.45:0;
  let safeRise=0;for(let h=.1;h<=rise;h+=.1){if(w.getBlock(bx,Math.floor(y+.5+base+h+.38),bz)!==B.WATER)break;safeRise=h;}cache.bubble.position.y=base+safeRise;
  cache.bubble.scale.setScalar(.85+phase*.3);
  const ax=bx+.5-p.x,ay=y+.5+cache.bubble.position.y-p.eyeY,az=bz+.5-p.z,dist=Math.hypot(ax,ay,az);
  for(let j=0;j<cache.trail.length;j++){const mote=cache.trail[j],h=((phase+j*.37)%1)*1.3; mote.position.set(j===0?-.18:.18,h,0);mote.visible=!oceanMotion.matches&&w.getBlock(bx,Math.floor(y+.5+h),bz)===B.WATER;}
  if(!p.dead&&p.headWater&&p.air<27&&Math.hypot(p.x-bx-.5,p.eyeY-y-.5-cache.bubble.position.y,p.z-bz-.5)<1.8){
   p.air=30;airCacheCooldowns.set(key,airCacheClock+18);cache.g.visible=false;
   ui.toast('Air collected · OXYGEN 100%');
  }else if(!nearestAir||dist<nearestAir.dist)nearestAir={dist,ax,ay,az};
 }
}
function oceanTick(dt){const p=player,w=game.world,inside=oceanRealm(p.x,p.z);updateOceanTelemetry(p,dt,inside);hrpOceanSurveyControls(p,w,inside);const realmLabel=inside?'↩ Return to Earth':'🌊 Enter the Ocean Realm';if(realmButton.textContent!==realmLabel)realmButton.textContent=realmLabel;
 if(!inside&&scuba&&p.headWater){oceanEntry+=dt;if(oceanEntry>2){oceanEntry=0;enterOcean();}}else oceanEntry=0;
 diveNav.hidden=!inside;wreckStatus.hidden=!inside;salvageHUD.hidden=!inside; if(inside){const sector='Sector '+Math.floor((p.x-12000)/100)+' / '+Math.floor((p.z+2000)/100);if(diveNav.textContent!==sector)diveNav.textContent=sector;}seaGroup.visible=inside&&p.headWater;if(!seaGroup.visible){cityPanel.hidden=true;return;}updateReefs(p,w);updateOceanGlow(p,w);updateWrecks(p,w);updateAtlantis(p,w);cityDiscovery(p,w);animateAtlantis(dt,p);surveyWrecks(p);oceanTime+=dt;hrpMarinePlayerPos.set(p.x,p.eyeY,p.z);if(hrpMarineWorld!==w){hrpMarineWorld=w;for(const f of marine){f.swim=null;f.hp=undefined;f.deadUntil=0;f.hitFlash=0;f.warningAt=0;f.biteCooldown=0;}}seaSun.intensity=Math.max(.15,(1.2-(SEA-p.eyeY)*.035)*Math.max(.2,game.env.dayLight||.2));oceanDust.visible=!oceanMotion.matches;oceanDust.material.opacity=Math.max(.12,.45-(SEA-p.eyeY)*.008);if(oceanDust.visible){const dustCount=renderer.getPixelRatio()<.9?256:renderer.getPixelRatio()<1.2?512:768;oceanDust.geometry.setDrawRange(0,dustCount);for(let n=0;n<dustCount;n++){const k=n*3,a=n*2.39996+oceanTime*.035,rad=2+(n%41)*.65;oceanDustPos[k]=p.x+Math.cos(a)*rad;oceanDustPos[k+1]=Math.max(4,Math.min(29,p.eyeY+Math.sin(n*1.71+oceanTime*.2)*12));oceanDustPos[k+2]=p.z+Math.sin(a)*rad;}oceanDustAttr.needsUpdate=true;}
 let schoolCount=0;for(const f of marine){if(!f.swim||f.deadUntil>oceanTime)continue;const q=hrpSchoolSnapshot[schoolCount]||(hrpSchoolSnapshot[schoolCount]={});q.kind=f.kind;q.x=f.swim.x;q.z=f.swim.z;schoolCount++;}hrpSchoolSnapshot.length=schoolCount;
 for(let n=0;n<marine.length;n++){const f=marine[n];if(f.deadUntil>oceanTime){f.g.visible=false;continue;}if(f.deadUntil){f.deadUntil=0;f.hp=undefined;f.swim=null;}hrpMarineSim(f,n,p,w,dt);if(!f.g.visible)continue;f.hitFlash=Math.max(0,(f.hitFlash||0)-dt);f.g.rotation.z=f.hitFlash>0?Math.sin(f.hitFlash*40)*.18:f.kind===7?Math.sin(oceanTime*(f.hp!==undefined&&f.hp<18?4:2)+f.phase)*.09:0;const d=f.g.position.distanceTo(hrpMarinePlayerPos);if(f.kind===7&&d<10&&oceanTime>(f.warningAt||0)){f.warningAt=oceanTime+12;ui.toast('Predator nearby — keep your distance');}if(f.kind===7&&!p.dead&&!p.creative){const enraged=f.hp!==undefined&&f.hp<18;const hit=predatorDamage(d,f.biteCooldown||0,dt);f.biteCooldown=hit.cooldown;if(hit.damage){p.hurt(hit.damage+(enraged?1:0),f.g.position.x,f.g.position.z);ui.toast('Marine predator attack');}}if(d<12&&!oceanJournal.has(f.kind)){oceanJournal.add(f.kind);marineProgress.value=oceanJournal.size;try{localStorage.setItem('wilderness_marine_v1',JSON.stringify([...oceanJournal]));}catch{}oceanJournalLabel.textContent='Marine journal · '+oceanJournal.size+' / 8 · '+marineNames[f.kind];}f.tail.rotation.y=Math.sin(oceanTime*(3+f.kind*.6)+f.phase)*(.25+(f.kind%3)*.12);for(let j=0;j<f.limbs.length;j++)f.limbs[j].rotation.x=Math.sin(oceanTime*2+j*.7)*.4;}
}
const fieldStatus=()=>{const show=game.state==='play'&&!game.paused&&!ui.isOpen&&!player.dead&&!orbit.active;fieldDock.hidden=!show;};
setInterval(fieldStatus,200);
window.addEventListener('orientationchange',()=>{fieldBody.hidden=true;fieldScroll.hidden=true;fieldToggle.setAttribute('aria-expanded','false');requestAnimationFrame(resize);});
const diveHUD=document.createElement('div');diveHUD.id='dive-hud';diveHUD.hidden=true;const diveDepth=document.createElement('strong'),diveAir=document.createElement('span'),diveMeter=document.createElement('div'),diveFill=document.createElement('i');diveMeter.append(diveFill);diveHUD.append(diveDepth,diveAir,diveMeter,airNav,diveNav,wreckStatus,salvageHUD,oceanTelemetry);document.body.append(diveHUD);
function resize() { const w = Math.max(1,window.innerWidth), h = Math.max(1,window.innerHeight); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); handCam.aspect = w / h; handCam.updateProjectionMatrix(); }
window.addEventListener('resize', resize); resize();

let menuWorld = null, menuT = 2.2, menuPos = null;
function menuFrame(dt) {
  if (oceanMotion.matches || navigator.connection?.saveData) {
    disposeMenuWorld();
    renderer.setClearColor(0x142936, 1);
    renderer.clear();
    return;
  }
  if (!menuWorld) { menuWorld = new World(777, scene, mats); menuWorld.setRadius(6); const sp = menuWorld.gen.findSpawn(); menuPos = { x: sp.x, y: sp.y + 24, z: sp.z }; }
  menuT += dt * 0.045;
  menuWorld.update(menuPos.x, menuPos.z, 9);
  camera.position.set(menuPos.x, menuPos.y, menuPos.z); camera.rotation.order = 'YXZ'; camera.rotation.set(-0.2, menuT, 0);
  if (camera.fov !== 68) { camera.fov = 68; camera.updateProjectionMatrix(); }
  mats.shared.uFogNear.value = 40; mats.shared.uFogFar.value = 92; mats.shared.uTime.value += dt;
  game.env.dayLight = 1; sky.update(camera, 0.29, dt, 0, mats.shared, false); mats.shared.uBright.value = 0;
  renderer.setClearColor(new THREE.Color(sky.fog[0], sky.fog[1], sky.fog[2]), 1);
  renderer.info.reset(); renderer.clear(); renderer.render(scene, camera);
}
function disposeMenuWorld() { if (menuWorld) { for (const [k, c] of [...menuWorld.chunks]) menuWorld.unload(k, c); menuWorld = null; } }
const perfPanel=document.createElement('div');perfPanel.className='field-item';perfPanel.textContent='Performance · measuring';fieldBody.append(perfPanel);let qualityClock=0,qualityFrames=0,qualityStart=0;let ultraRender=false;const qualityButton=document.createElement('button');qualityButton.className='field-item';qualityButton.textContent='Graphics · Adaptive';fieldBody.append(qualityButton);qualityButton.onclick=()=>{ultraRender=!ultraRender;renderer.shadowMap.enabled=ultraRender;seaSun.castShadow=ultraRender;seaGroup.traverse(o=>{if(o.isMesh&&o.material&&!Array.isArray(o.material)&&!o.material.transparent){o.castShadow=ultraRender;o.receiveShadow=ultraRender;}});qualityButton.textContent=ultraRender?'Graphics · Ultra adaptive':'Graphics · Adaptive';qualityStart=0;qualityFrames=0;ui.toast(ultraRender?'Ultra quality enabled; resolution adapts to performance':'Balanced quality enabled');};const compactAlive=a=>{let n=0;for(let i=0;i<a.length;i++)if(!a[i].dead)a[n++]=a[i];a.length=n;};
function frame(now) {
 if(game.state==='play'&&!game.paused&&!document.hidden){if(!qualityStart)qualityStart=now;qualityFrames++;if(now-qualityStart>3000){const fps=qualityFrames*1000/(now-qualityStart),ratio=renderer.getPixelRatio(),cap=Math.min(Math.sqrt((touchMode?2200000:8300000)/Math.max(1,innerWidth*innerHeight)),ultraRender?Math.max(.65,Math.min(7680/Math.max(1,innerWidth),4320/Math.max(1,innerHeight),renderer.capabilities.maxTextureSize/Math.max(innerWidth,innerHeight),4)):touchMode?1.25:1.75);perfPanel.textContent='Performance · '+Math.round(fps)+' FPS · '+renderer.domElement.width+'×'+renderer.domElement.height+' · '+renderer.info.render.calls+' draws · '+renderer.info.memory.geometries+' geometries · '+renderer.info.memory.textures+' textures';const next=Math.min(cap,fps<40?Math.max(.65,ratio-.15):fps>58?Math.min(cap,ratio+.05):ratio);if(Math.abs(next-ratio)>.04){renderer.setPixelRatio(next);resize()}qualityFrames=0;qualityStart=now;}}else{qualityStart=0;qualityFrames=0;}
  requestAnimationFrame(frame);
  let dt = Math.max(0,Math.min(0.05, (now - last) / 1000)); last = now;
  fpsAcc += dt; fpsN++; if (fpsAcc > 0.5) { fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; }
  if (game.state === 'menu') { hyperTime=0;hyperButton.style.display='none';hyperFX.style.display='none';orbit.update(0,input); sky.clouds.visible=true; menuFrame(dt); return; }
  if (game.state !== 'play') { return; }
  const w = game.world;
  const active = !game.paused;
  if (active) game.time += dt;
  $('toasts').style.display = ui.isOpen ? 'none' : 'block';
  if (active) {
    const open = ui.isOpen || player.dead;
    input.fwd = open ? 0 : (keys.KeyW ? 1 : 0) - (keys.KeyS ? 1 : 0); input.strafe = open ? 0 : (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
    if(!open && keys.ArrowUp && !orbit.landed) game.enableFlight();
    input.jump = !open && !!(keys.Space || keys.ArrowUp); input.sneak = !open && (!!keys.KeyC || !!keys.ControlLeft || !!keys.ArrowDown); input.sprint = !open && (!!keys.ShiftLeft || !!keys.ShiftRight);
    input.left = !open && mouseL && controlOn(); input.right = !open && mouseR && controlOn(); input.rightPressed = rightPressed && !open; rightPressed = false;
    if (!open && lockFail && !locked() && mouseIn && !game.touchMode) {
      const deadZone = (value) => Math.sign(value) * Math.max(0, Math.abs(value) - 0.12) / 0.88;
      const nx = mouseX / (innerWidth / 2) - 1;
      const ny = mouseY / (innerHeight / 2) - 1;
      const scale = dt * settings.sens / 100;
      player.yaw -= deadZone(nx) * 3 * scale;
      const pitch = player.pitch + mousePitchDelta(deadZone(ny) * 2 * scale);
      player.pitch = Math.max(-1.55, Math.min(1.55, pitch));
    }
    if (!open && (keys.ArrowLeft || keys.ArrowRight)) { player.yaw += ((keys.ArrowLeft ? 1 : 0) - (keys.ArrowRight ? 1 : 0)) * 2 * dt; }
    if (!open && game.touch) { const T = game.touch; input.fwd = Math.max(-1, Math.min(1, input.fwd + T.fwd)); input.strafe = Math.max(-1, Math.min(1, input.strafe + T.strafe)); input.jump = input.jump || T.jump; input.sneak = input.sneak || T.sneak; input.sprint = input.sprint || T.sprint; input.left = input.left || T.left; input.right = input.right || T.right; input.rightPressed = input.rightPressed || T.rightPressed; T.rightPressed = false; }
    if (game.force) Object.assign(input, game.force);
    scubaTick(dt,open);
    if(player.y>=320&&!orbit.landed) player.flying=true;
    if(diveAssist&&(!oceanRealm(player.x,player.z)||player.dead||orbit.active))setDiveAssist(false);if(diveAssist&&player.headWater){player.air=30;if(!open)input.sprint=true;}if(orbit.landed) orbit.walk(dt,input); else if(!(scuba&&scuba.phase==='travel')&&!rideTick(dt,input)) player.update(dt, input);waterfallTick(player,game.world);multiplayerTick(dt);dogfightTick(dt,input);blastTick(dt);
    // Fast continuous ascent once safely above the local terrain.
    if(!scuba && !open && player.flying && input.jump && !input.sneak && player.y>= (player.spawn?.y ?? 80)+8 && player.y<320) {
      player.y=Math.min(320,player.y+110*dt);
    }
    if(player.y<320&&!hrpMarineStrike(dt,input)) player.updateInteraction(dt, input);
    // world time
    game.env.tod = (game.env.tod + dt / 720) % 1;
    w.processFalls();
  }
  const hyperReady=active&&!ui.isOpen&&!player.dead&&!scuba;
  hyperButton.style.display=hyperReady?'block':'none';
  if(!hyperReady)hyperTime=0;
  if(hyperTime>0){orbit.launch();player.flying=true;player.fallDist=0;player.y+=Math.min(dt,hyperTime)*420;player.vy=0;hyperTime=Math.max(0,hyperTime-dt);}
  hyperFX.style.display=hyperTime>0?'block':'none';
  hyperButton.textContent=hyperTime>0?'⚡ HYPER ACTIVE':'⚡ HYPER BOOST';
  orbit.update(active ? dt : 0, input);
  airCacheGroup.visible=!!(active&&!orbit.active&&game.world&&player.headWater&&!player.dead);if(airCacheGroup.visible)updateAirCaches(player,game.world,dt);else nearestAir=null;if(active&&!orbit.active)oceanTick(dt);else seaGroup.visible=false;seaSun.visible=seaLight.visible=seaGroup.visible;
  diveHUD.hidden=orbit.active||!player.headWater||!active||player.dead;
  if(!diveHUD.hidden){diveDepth.textContent=(oceanRealm(player.x,player.z)?(player.eyeY<12?'ABYSSAL TRENCH · ':player.eyeY<20?'TWILIGHT REEF · ':'SUNLIT SEA · '):player.eyeY<19?'DROWNED REALM · ':'DEPTH · ')+Math.max(0,Math.floor(SEA-player.eyeY))+' m';diveAir.textContent=(diveAssist?'POWERED DIVE · ':'')+'OXYGEN '+Math.ceil(Math.max(0,player.air)/30*100)+'%';diveFill.style.width=Math.max(0,Math.min(100,player.air/30*100))+'%';diveFill.style.background=player.air<=6?'#ff5252':player.air<=12?'#ffbf47':'';airNav.hidden=player.air>18;diveAir.textContent+=(player.air<=6?' · SURFACE NOW':player.air<=12?' · FIND AIR':''); if(!airNav.hidden){const a=nearestAir;let label='AIR LOW · Search for bubbles or ascend';if(a){const angle=Math.atan2(-a.ax,-a.az)-player.yaw,turn=Math.atan2(Math.sin(angle),Math.cos(angle));label='AIR '+Math.ceil(a.dist)+' m · '+(Math.abs(turn)<.4?'Ahead':turn>0?'Turn left':'Turn right')+(a.ay>1?' · Above':a.ay< -1?' · Below':'');}if(airNav.textContent!==label)airNav.textContent=label;}}
  w.maxGen = 1; w.maxMesh = 2;
  if (game.touchEl) game.touchEl.style.display = (!ui.isOpen && !game.paused && !player.dead) ? 'block' : 'none';
  if(!orbit.active){w.update(player.x, player.z, active ? 5 : 2); w.flushUrgent();}
  if (active) {
    // entities
    for (const m of game.mobs) { if (Math.hypot(m.x - player.x, m.z - player.z) > 110) m.remove(); else m.update(dt); }
    compactAlive(game.mobs);
    for (let i = 0; i < game.mobs.length; i++) { const a = game.mobs[i]; if (a.deadT > 0) continue; for (let j = i + 1; j < game.mobs.length; j++) { const b2 = game.mobs[j]; if (b2.deadT > 0 || Math.abs(a.y - b2.y) > 1.2) continue; const dx = b2.x - a.x, dz = b2.z - a.z, r = a.hw + b2.hw, d2 = dx * dx + dz * dz; if (d2 < r * r && d2 > 1e-6) { const d = Math.sqrt(d2), push = (r - d) * 0.5; const nx = dx / d * push, nz = dz / d * push; if (!w.collides(a.x - nx, a.y, a.z - nz, a.hw, a.h)) { a.x -= nx; a.z -= nz; } if (!w.collides(b2.x + nx, b2.y, b2.z + nz, b2.hw, b2.h)) { b2.x += nx; b2.z += nz; } } } }
    for (const e of game.items) e.update(dt); compactAlive(game.items);
    for (const e of game.projectiles) e.update(dt); compactAlive(game.projectiles);
    for (const e of game.falling) e.update(dt); compactAlive(game.falling);
    spawnT -= dt; if (spawnT <= 0) { spawnT = 2.6; trySpawnHostile(); if (game.env.day > 0.8) for (const m of game.mobs) if (!m.sp.passive && m.sp.creeper && Math.random() < 0.05 && Math.hypot(m.x - player.x, m.z - player.z) > 30) m.remove(); }
    if (player.y < 16 && !player.dead) game.achieve('depth');
    cropT -= dt; if (cropT <= 0) { cropT = 1; for (const c of w.crops.values()) { if (!w.loaded(c[0], c[2])) continue; const b = w.getBlock(c[0], c[1], c[2]); if (b >= B.WHEAT_1 && b < B.WHEAT_4) { let wet = false; for (let dz = -4; dz <= 4 && !wet; dz++) for (let dx = -4; dx <= 4 && !wet; dx++) if (w.getBlock(c[0] + dx, c[1] - 1, c[2] + dz) === B.WATER) wet = true; if (Math.random() < (wet ? 0.09 : 0.03)) w.setBlock(c[0], c[1], c[2], b + 1); } } }
    ui.tickFurnaces(dt);
    // torch embers + flicker
    for (const t of w.torches.values()) { if (Math.abs(t[0] - player.x) > 24 || Math.abs(t[2] - player.z) > 24) continue; if (Math.random() < dt * 30) particles.spawn(t[0] + 0.5 + (Math.random() - 0.5) * 0.08, t[1] + 0.84, t[2] + 0.5 + (Math.random() - 0.5) * 0.08, 0, 0.25, 0, Math.random() < 0.5 ? [255, 210, 80] : [255, 150, 30], 0.07, 0.16, 0); }
    for (const t of w.torches.values()) { if (Math.abs(t[0] - player.x) > 24 || Math.abs(t[2] - player.z) > 24) continue; if (Math.random() < dt * 9) particles.spawn(t[0] + 0.5 + (Math.random() - 0.5) * 0.12, t[1] + 0.8, t[2] + 0.5 + (Math.random() - 0.5) * 0.12, (Math.random() - 0.5) * 0.3, 0.7 + Math.random() * 0.8, (Math.random() - 0.5) * 0.3, Math.random() < 0.6 ? [255, 190, 60] : [255, 110, 30], 0.045, 0.5 + Math.random() * 0.5, -0.5); }
    particles.update(dt, w, (x, y, z) => game.lightAt(x, y, z));
  }
  // ---- environment
  if (active) weather.update(dt, camera, player, w, sound); game.raining = weather.raining;
  const sunH = Math.sin(game.env.tod * Math.PI * 2), dayF = Math.min(1, Math.max(0, (sunH + 0.14) / 0.36));
  game.env.day = dayF * dayF * (3 - 2 * dayF); game.env.dayLight = (0.17 + 0.83 * game.env.day) * (1 - 0.28 * weather.intensity);
  const R = settings.render; mats.shared.uFogNear.value = Math.max(20, R * 16 * 0.6); mats.shared.uFogFar.value = (R * 16 - 6) * (1 - 0.35 * weather.intensity); mats.shared.uFogNear.value *= (1 - 0.5 * weather.intensity);
  // camera
  const eyeTarget = player.sneaking ? 1.47 : 1.62; camY += (eyeTarget - camY) * Math.min(1, dt * 14);
  const bobEnabled = settings.viewBob === 'on' || (settings.viewBob !== 'off' && !oceanMotion.matches);
  const ampBob = bobEnabled && player.onGround ? Math.min(1, Math.hypot(player.vx, player.vz) / 4.5) : 0;
  const bobY = Math.abs(Math.sin(player.bob)) * 0.05 * ampBob, bobX = Math.sin(player.bob) * 0.03 * ampBob;
  const sh = game.shake || 0; game.shake = Math.max(0, sh - dt * 1.5);
  camera.position.set(player.x, player.y + camY + bobY + (player.dead ? -1 : 0) + (Math.random() - 0.5) * sh * 0.25, player.z);
  const movementFov = (player.sprinting && Math.hypot(player.vx, player.vz) > 4 ? 8 : 0) + (player.flying && player.sprinting ? 12 : 0);
  const targetFov = settings.fov + Math.min(110 - settings.fov, movementFov) * settings.sprintFovPercent / 100;
  fovNow += (targetFov - fovNow) * Math.min(1, dt * 8); if (Math.abs(camera.fov - fovNow) > 0.01) { camera.fov = fovNow; camera.updateProjectionMatrix(); }
  rollNow += (((player.hurtFlash > 0 ? Math.sin(player.hurtFlash * 30) * player.hurtFlash * 0.08 : 0) + (player.dead ? 0.6 : 0) + bobX * 0.4) - rollNow) * Math.min(1, dt * 12);
  if(ride&&thirdRide){camera.position.x+=Math.sin(player.yaw)*7;camera.position.z+=Math.cos(player.yaw)*7;camera.position.y+=3;}camera.rotation.order = 'YXZ'; camera.rotation.set(ride&&thirdRide?-.22:player.pitch, player.yaw, rollNow);
  updateHero(dt);
  sound.listener.x = player.x; sound.listener.y = player.y; sound.listener.z = player.z;
  mats.shared.uTime.value += dt;
  sky.update(camera, game.env.tod, dt, weather.intensity, mats.shared, player.headWater);if(player.headWater&&!orbit.active){const depth=Math.max(0,SEA-player.eyeY);mats.shared.uFogFar.value=Math.max(12,38-depth*.8);if(oceanRealm(player.x,player.z))applyOceanOptics(player);}
  updateMarineSnow(player);orbit.render(camera,sky,mats);
  mats.shared.uBright.value = weather.flash * 0.55;
  // clear colour matches fog
  renderer.setClearColor(new THREE.Color(sky.fog[0], sky.fog[1], sky.fog[2]), 1);
  // selection & crack
  const t = player.target;
  if (t && !ui.isOpen && !player.dead) {
    selBox.visible = true; selBox.position.set(t.x + 0.5, t.y + 0.5, t.z + 0.5);
    const sh = B.SHAPE[t.block]; if (sh === 5 && false) {} else if (sh === 5) { selBox.scale.set(1, 0.5, 1); selBox.position.y = t.y + 0.25; } else if (sh === 2) { selBox.scale.set(0.18, 0.64, 0.18); selBox.position.y = t.y + 0.32; } else if (sh === 1) { selBox.scale.set(0.7, 0.9, 0.7); selBox.position.y = t.y + 0.45; } else selBox.scale.set(1, 1, 1);
    if (player.mineProgress > 0.02) { crack.visible = true; crack.position.copy(selBox.position); crack.scale.copy(selBox.scale); crack.material.map = crackTex[Math.min(9, Math.floor(player.mineProgress * 10))]; } else crack.visible = false;
  } else { selBox.visible = false; crack.visible = false; }
  // hand
  updateHeldMesh();
  { const swing = player.swing, sw = Math.sin(swing * Math.PI), hb = hand.bobT += dt * 0; hand.equip += (1 - hand.equip) * Math.min(1, dt * 9);
    const bob = ampBob * Math.sin(player.bob * 2) * 0.012, bobx = ampBob * Math.sin(player.bob) * 0.02;
    const lightv = game.lightAt(player.x, player.y + 1.5, player.z);
    if (hand.mesh) {
      if (hand.bow) { hand.mesh.position.set(0.48 + bobx, -0.36 + bob - (1 - hand.equip) * 0.6 - sw * 0.12, -0.75); hand.mesh.rotation.set(0.05, -0.55, 0.1); }
      else if (hand.isBlock) { hand.mesh.position.set(0.5 + bobx, -0.42 + bob - (1 - hand.equip) * 0.6 - sw * 0.18, -0.85 - sw * 0.25); hand.mesh.rotation.set(0.15 + sw * 0.5, -0.6 - sw * 0.35, 0); }
      else { hand.mesh.position.set(0.5 + bobx, -0.4 + bob - (1 - hand.equip) * 0.6 - sw * 0.14, -0.8 - sw * 0.2); hand.mesh.rotation.set(0.1 - sw * 0.9, hand.tool ? -1.15 : -0.9, hand.tool ? -0.35 + sw * 0.4 : -0.1); }
      if (player.drawT > 0) { const dw = Math.min(1, player.drawT); hand.mesh.position.x -= dw * 0.1; hand.mesh.position.z += dw * 0.12; hand.mesh.rotation.z += dw * 0.15; hand.mesh.position.x += Math.sin(game.time * 40) * 0.002 * dw; }
      setItemLight(hand.mesh, lightv);
    }
    arm.position.set(0.55 + bobx, -0.55 + bob - (1 - hand.equip) * 0.5 - sw * 0.1, -0.78 - sw * 0.3); arm.rotation.x = 0.25 - sw * 0.7; armMat.color.setRGB(0.78 * lightv, 0.59 * lightv, 0.44 * lightv);
  }
  // sound ambience
  const under = w.getLight(Math.floor(player.x), Math.floor(player.y + 1), Math.floor(player.z)) >> 4 < 4;
  sound.updateAmbient(game.time, !under, game.env.day < 0.3, under);
  // ---- render
  renderer.info.reset(); renderer.clear(); renderer.render(scene, camera); renderer.clearDepth(); if (!hero.visible && !player.dead && !ui.isOpen && !orbit.active) renderer.render(handScene, handCam);
  // ---- HUD
  ui.updateHud(dt);
  const tod = game.env.tod, hh = Math.floor(((tod * 24 + 6) % 24)), mm = Math.floor(((tod * 24 + 6) % 1) * 60);
  const biomeIdx = w.getChunk(Math.floor(player.x / 16), Math.floor(player.z / 16));
  const bn = biomeIdx ? BIOME_NAMES[biomeIdx.biome[(Math.floor(player.x) & 15) + ((Math.floor(player.z) & 15) << 4)]] : '';
  $('clock').textContent = orbit.active ? `ORBIT • ${Math.floor(player.y)}m` : `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}  ${bn} • X ${Math.floor(player.x)} Z ${Math.floor(player.z)}`;
  if ($('debug').style.display === 'block') {
    const li = w.getLight(Math.floor(player.x), Math.floor(player.y), Math.floor(player.z));
    $('debug').textContent = `Wilderness  ${fps.toFixed(0)} fps  seed ${w.seed}\nXYZ ${player.x.toFixed(2)} ${player.y.toFixed(2)} ${player.z.toFixed(2)}\nChunk ${Math.floor(player.x / 16)},${Math.floor(player.z / 16)}  loaded ${w.chunks.size}\nBiome ${bn}  light sky ${li >> 4} blk ${li & 15}\nMobs ${game.mobs.length}  items ${game.items.length}\nGPU meshes ${renderer.info.memory.geometries} textures ${renderer.info.memory.textures}\nDraw calls ${renderer.info.render.calls}  tris ${(renderer.info.render.triangles / 1000).toFixed(0)}k\nTarget ${t ? (B.BLOCKS[t.block].name + ' ' + t.x + ',' + t.y + ',' + t.z) : (player.mobTarget ? player.mobTarget.kind : '-')}`;
  }
}
requestAnimationFrame(frame);

// dev/test helper: ?auto=1&seed=123&mode=c&diff=0&rd=6
{
  const q = new URLSearchParams(location.search);
  if (q.get('seed')) $('mSeed').value = q.get('seed');
  if (q.get('auto')) {
    if (q.get('mode')) settings.mode = q.get('mode'); if (q.get('diff')) settings.diff = +q.get('diff'); if (q.get('rd')) settings.render = +q.get('rd');
    $('bNew').click();
  }
}
