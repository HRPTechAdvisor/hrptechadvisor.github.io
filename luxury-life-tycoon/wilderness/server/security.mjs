import {randomBytes,scryptSync,timingSafeEqual,createHash} from 'node:crypto';
export function hashPassword(password){if(typeof password!=='string'||password.length<12||password.length>128)throw new RangeError('Password must contain 12–128 characters');const salt=randomBytes(16).toString('hex');return salt+':'+scryptSync(password,salt,64).toString('hex');}
export function verifyPassword(password,stored){if(typeof password!=='string'||password.length>128||typeof stored!=='string'||! /^[a-f0-9]{32}:[a-f0-9]{128}$/.test(stored))return false;const [salt,hash]=stored.split(':');return timingSafeEqual(Buffer.from(hash,'hex'),scryptSync(password,salt,64));}
export const newToken=()=>randomBytes(32).toString('hex');
export const tokenHash=token=>createHash('sha256').update(token).digest('hex');
