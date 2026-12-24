// Hệ thống chung cho cả thành phố: mảnh vỡ, đồ văng, đạn lạc, dao găm, tia lửa, bụi, vết nứt.
// Đòn của trận nào cũng đi qua đây nên bay được sang trận khác và trúng được Gale.
import * as THREE from 'three';
import { U, HAM, vatLieu, vatLieuCore, cong, phuMo, LOP, LOAI } from './vatlieu.js';
import { Xuong, V3, ngau, kep, em } from './toan.js';

const Q = () => new THREE.Quaternion(), T3 = THREE;
const _v = V3(), _w = V3(), _n = V3(), _q = Q(), _m = new T3.Matrix4(), _s = V3();
const da = (hat, c, m) => { const r = ngau(hat), g = new T3.IcosahedronGeometry(.5, 1), p = g.attributes.position, S = [r.k(.6, 1), r.k(.5, .9), r.k(.6, 1)]; const cat = Array.from({ length: 5 }, () => [V3(r() - .5, r() - .5, r() - .5).normalize(), r.k(.2, .36)]); const h = new Map(); for (let i = 0; i < p.count; i++) { _v.fromBufferAttribute(p, i); const k = _v.toArray().map(a => a.toFixed(3)).join(); if (!h.has(k)) h.set(k, r.k(.86, 1.12)); _v.multiplyScalar(h.get(k)); for (const [n, d] of cat) { const e = _v.dot(n) - d; if (e > 0) _v.addScaledVector(n, -e); } p.setXYZ(i, _v.x * S[0], _v.y * S[1], _v.z * S[2]); } g.computeVertexNormals(); const x = new Xuong(); x.dat(m); x.gop(g); return x.xong(); };
const manhKinh = hat => { const r = ngau(hat), n = 3 + r.n(3), P = []; for (let i = 0; i < n; i++) { const a = (i + r.k(-.3, .3)) / n * 6.283; P.push([Math.cos(a) * r.k(.25, .6), Math.sin(a) * r.k(.25, .6)]); } const x = new Xuong(); x.dat({ mau: [.62, .74, .80], lop: LOP.THEP, nham: .04, kl: .25 }); for (const s of [1, -1]) { const c = x.dinh(0, 0, s * .012, 0, 0, s), b = P.map(p => x.dinh(p[0], p[1], s * .012, 0, 0, s)); for (let i = 0; i < n; i++) s > 0 ? x.I.push(c, b[i], b[(i + 1) % n]) : x.I.push(c, b[(i + 1) % n], b[i]); } x.dat({ mau: [.8, .95, 1], lop: LOP.THEP, nham: .1 }); for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; x.tu([a[0], a[1], -.012], [b[0], b[1], -.012], [b[0], b[1], .012], [a[0], a[1], .012]); } return x.xong(); };

/** các loại đồ: hình, bán kính va chạm, số phát bắn vỡ, vỡ ra gì, chất liệu tiếng */
export const DO = {
  da: { g: [1, 2, 3].map(i => da(i, 0, { mau: [.60, .58, .54], lop: LOP.BTONG_CU, nham: .9 })), bk: .4, mau: 1, vo: 'davun', chat: 'da' }, davun: { g: [4, 5].map(i => da(i, 0, { mau: [.64, .62, .58], lop: LOP.VUA, nham: .9 })), bk: .3, chat: 'da' },
  gach: { g: [new Xuong().dat({ mau: [.62, .32, .24], lop: LOP.GACH, nham: .9 }).hop(0, 0, 0, 1, .42, .5).xong()], bk: .35, chat: 'da' },
  kinh: { g: [11, 12, 13].map(manhKinh), bk: .3, chat: 'kinh', nhe: 1 },
  ton: { g: [(() => { const x = new Xuong(); x.dat({ mau: [.48, .55, .58], lop: LOP.TON, nham: .4, kl: .5, phu: [230, 0, 0, 0] }); const n = 8; for (let i = 0; i < n; i++) { const a = i / n - .5, b = (i + 1) / n - .5, f = t => .12 * Math.sin(t * 5 + .4) + .3 * t * t; for (const s of [1, -1]) { const P = [[a, f(a), .5], [b, f(b), .5], [b, f(b), -.5], [a, f(a), -.5]]; s > 0 ? x.tu(...P) : x.tu(...P.reverse()); } } return x.xong(); })()], bk: .5, mau: 1, vo: 'tonvun', chat: 'ton' }, tonvun: { g: [new Xuong().dat({ mau: [.48, .55, .58], lop: LOP.TON, nham: .4, kl: .5, phu: [230, 0, 0, 0] }).hop(0, 0, 0, 1, .03, .5).xong()], bk: .3, chat: 'ton' },
  dam: { g: [new Xuong().dat({ mau: [.46, .28, .22], lop: LOP.RI, nham: .7, kl: .6, phu: [200, 0, 0, 0] }).hop(0, .16, 0, .32, .035, 6).hop(0, -.16, 0, .32, .035, 6).hop(0, 0, 0, .03, .30, 6).xong()], bk: .7, chat: 'thep', dai: 3 },
  go: { g: [new Xuong().dat({ mau: [.50, .38, .28], lop: LOP.GO, nham: .7 }).hop(0, 0, 0, 1, .07, .22).xong()], bk: .3, chat: 'go' },
  mat: { g: [(() => { const x = new Xuong(); x.dat({ mau: [.62, .65, .70], lop: LOP.THEP, nham: .28, kl: 1, phu: [70, 0, 0, 0] }).gop(new T3.TorusGeometry(.32, .11, 8, 18).scale(1.45, 1, 1)); return x.xong(); })()], bk: .4, chat: 'xich' },
};
export const themDo = (t, d) => { DO[t] = d; };

export class DanVo {
  constructor(tg, max = 900) {
    this.tg = tg; this.S = tg.S; this.r = ngau(314); this.V = []; this.dao = []; this.nhamVao = []; this.muc = []; this.phat = () => { }; this.loai = {}; this.max = max; this.va = 0;
    for (const t in DO) this.kho(t);
    this.hat = new Hat(this.S, tg.muc.it ? 2500 : 6000); this.vet = new Vet(this.S, 260); this.gioL = [];
    // dao găm của Gale
    const x = new Xuong(); x.dat({ mau: [.80, .84, .90], lop: LOP.THEP, nham: .18, kl: 1 }); { const L = .22, w = .022, t = .006; for (const [a, b] of [[1, 1], [-1, 1]]) { const s = a; x.tu(...(s > 0 ? [[0, t, 0], [0, 0, L], [w * .9, 0, .02], [w * .9, 0, .0]] : [[-w * .9, 0, 0], [-w * .9, 0, .02], [0, 0, L], [0, t, 0]])); x.tu(...(s > 0 ? [[w * .9, 0, 0], [w * .9, 0, .02], [0, 0, L], [0, -t, 0]] : [[0, -t, 0], [0, 0, L], [-w * .9, 0, .02], [-w * .9, 0, 0]])); } } x.dat({ mau: [.12, .12, .13], lop: LOP.VAI, nham: .6 }).hop(0, 0, -.05, .022, .016, .1); x.dat({ mau: [.75, .32, .18], lop: LOP.KIMLOAI, nham: .4, kl: .6 }).hop(0, 0, .0, .06, .014, .014).hop(0, 0, -.105, .026, .02, .014);
    this.daoM = new Lo(this.S, x.xong(), 90);
  }
  kho(t) { if (this.loai[t]) return; this.loai[t] = DO[t].g.map(g => new Lo(this.S, g, 40)); }
  /** thả một món: o = {p, v, w, co, dai (giây sống), nguy, cho, mau} */
  tha(t, o) { if (this.V.length >= this.max) { const i = this.V.findIndex(v => !v.giu); if (i < 0) return null; this.V.splice(i, 1); } const D = DO[t], r = this.r, c = o.co || .3; const k = { t, D, k: r.n(D.g.length), p: o.p.clone(), v: o.v ? o.v.clone() : V3(), q: o.q ? o.q.clone() : _q.set(r() - .5, r() - .5, r() - .5, r() - .5).normalize().clone(), w: o.w ? o.w.clone() : V3(r() - .5, r() - .5, r() - .5).multiplyScalar(o.xoay ?? 14), co: Array.isArray(o.co) ? V3(...o.co) : V3(c, c, c), bk: D.bk * (Array.isArray(o.co) ? Math.max(...o.co) : c), t0: 0, song: o.song ?? 14, nguy: o.nguy || 0, g: o.g ?? 1, id: o.id ?? -1, mau: o.mau, mauHp: o.mauHp ?? D.mau ?? 0, giu: o.giu, p0: o.p0 || o.p.clone(), q0: null, nam: 0, gan: 99, ho: o.ho, keu: 0, treo: o.treo || 0, sang: o.sang || 0 }; k.q0 = k.q.clone(); this.V.push(k); return k; }
  /** chùm mảnh văng ra từ một điểm theo hướng */
  vang(t, p, h, n, { toc = 8, xoe = .7, co = [.06, .25], nguy = 0, song = 12, id = -1, mau, g = 1 } = {}) { const r = this.r; for (let i = 0; i < n; i++) { _v.copy(h).multiplyScalar(r.k(.35, 1)).add(_w.set(r() - .5, r() - .5, r() - .5).multiplyScalar(xoe * 2)).multiplyScalar(toc); const c = r.k(co[0], co[1]) * (r.co(.12) ? 1.6 : 1); this.tha(t, { p: _n.copy(p).add(_w.multiplyScalar(.15)), v: _v, co: c, nguy: nguy && c > .12 ? nguy : 0, song: song * r.k(.7, 1.1), id, mau, g }); } }
  /** ném thẳng vào Gale: ngắm đón đầu, có báo trước bằng tiếng rít */
  nemVao(t, p, toc, { co = .5, lech = .6, ...o } = {}) { const G = this.gale; if (!G) return null; const d = p.distanceTo(G.p), tt = d / toc; _v.copy(G.p).addScaledVector(G.v, tt * .85).add(_w.set(this.r() - .5, this.r() - .5, this.r() - .5).multiplyScalar(lech * 2)).sub(p); _v.y += (o.g ?? .25) * 4.9 * tt * tt; _v.multiplyScalar(1 / tt); this.phat('rit', p, { t: DO[t].chat, to: Math.min(1, co) }); return this.tha(t, { p, v: _v, co, nguy: 1, g: .25, song: 9, ...o }); }
  ban(p, h, cu) { this.dao.push({ p: p.clone(), v: h.clone().multiplyScalar(cu || 95), t: 0, cam: 0, q: Q().setFromUnitVectors(V3(0, 0, 1), h) }); if (this.dao.length > 80) this.dao.shift(); }
  no(p, bk, luc) { for (const k of this.V) { const d = k.p.distanceTo(p); if (d < bk) { _v.copy(k.p).sub(p).multiplyScalar(1 / (d + .1)); k.v.addScaledVector(_v, luc * (1 - d / bk)); k.nam = 0; k.w.addScaledVector(_v, 6); } } }
  /** ảo cảnh tự vá: mọi mảnh nằm trong tầm bay ngược về chỗ cũ rồi biến mất */
  va_(p, bk, giay = 3.2) { for (const k of this.V) if (!k.giu && k.p.distanceTo(p) < bk) { k.ve = { p: k.p.clone(), q: k.q.clone(), t: -this.r() * .9, T: giay * .7 }; k.nguy = 0; } this.vet.va(p, bk, giay); }
  vo(k, h) { k.song = 0; const c = Math.max(k.co.x, k.co.y, k.co.z), D = k.D; this.phat('vo', k.p, { t: D.chat, to: kep(c) }); this.vang(D.vo || k.t, k.p, h, 7 + (c * 6 | 0), { toc: 6, co: [c * .10, c * .34], nguy: c > .6 ? .6 : 0, song: 7, mau: k.mau }); this.hat.bui(k.p, 8, c * 1.2, [.5, .47, .43]); if (D.chat != 'da' && D.chat != 'go') this.hat.lua(k.p, h, 24, 7, [1, .7, .35]); }
  khung(dt, G) {
    this.gale = G; const pho = this.tg.pho, h = this.hat; let nguy = null, nt = 9;
    for (let i = this.V.length - 1; i >= 0; i--) { const k = this.V[i]; k.t0 += dt;
      if (k.ve) { const e = k.ve; e.t += dt; const u = em(kep(e.t / e.T)); if (e.t > 0) { k.p.lerpVectors(e.p, k.p0, u); k.p.y += Math.sin(u * 3.14) * .6; k.q.slerpQuaternions(e.q, k.q0, u); if (u > .88) k.thu = 1 - (u - .88) / .12; if (u >= 1) this.V.splice(i, 1); } continue; }
      if (k.t0 > k.song) { k.thu = (k.thu ?? 1) - dt * 1.4; if (k.thu <= 0 || k.song <= 0) { this.V.splice(i, 1); continue; } }
      if (k.treo > 0) { k.treo -= dt; k.p.addScaledVector(k.v, dt * .03); xoay(k, dt * .06); continue; }
      if (k.ho) k.ho(k, dt);
      if (k.nam < .4) {
        k.v.y -= 9.81 * k.g * dt; if (k.D.nhe) k.v.multiplyScalar(1 - dt * .5); for (const w of this.gioL) w(k, dt); _v.copy(k.p); k.p.addScaledVector(k.v, dt); xoay(k, dt);
        const n = pho.day(k.p, k.bk * .45, _n); if (n) { const vn = k.v.dot(n), sp = -vn; if (vn < 0) { k.v.addScaledVector(n, -vn * 1.32); k.v.multiplyScalar(.74); k.w.multiplyScalar(.6); if (sp > 2.2 && k.t0 - k.keu > .18) { k.keu = k.t0; this.phat('roi', k.p, { t: k.D.chat, to: kep(sp / 14) * kep(.25 + k.bk) }); if (sp > 7 && k.bk > .16) h.bui(k.p, 3, k.bk, [.45, .43, .4]); if (k.D.chat == 'thep' || k.D.chat == 'xich') h.lua(k.p, n, 5, 4, [1, .75, .4]); if (n.y > .5 && sp > 3) h.nuoc(k.p, 5, 1.6 * kep(sp / 9)); } } if (k.v.lengthSq() < .5 && n.y > .5) k.nam += dt; if (k.nguy && sp > 3) k.nguy = Math.max(0, k.nguy - .6); }
      }
      if (G) { const d = k.p.distanceTo(G.p); if (k.nguy > 0) { _v.copy(k.v).sub(G.v); const s2 = _v.lengthSq(); if (s2 > 25) { _w.copy(G.p).sub(k.p); const tt = _w.dot(_v) / s2; if (tt > 0 && tt < 1.6) { const c = _w.addScaledVector(_v, -tt).length(); if (c < k.bk + 1 && tt < nt) { nt = tt; nguy = { k, tt, c, d }; } } if (tt < 0 && !k.qua && d < 9) { k.qua = 1; G.suot(k, k.gan); } } if (d < k.bk * .8 + G.bk) { if (G.trung(k.v, k.bk * 2.2, k)) { k.v.multiplyScalar(-.3); k.nguy = 0; k.qua = 1; } } } if (d < k.gan) k.gan = d; }
    }
    for (const n of this.nhamVao) if (n.tt < nt && n.tt > 0) { nt = n.tt; nguy = n; } this.nhamVao.length = 0; if (G) G.nguy = nguy;
    // dao găm
    for (let i = this.dao.length - 1; i >= 0; i--) { const d = this.dao[i]; d.t += dt; if (d.t > (d.cam ? 16 : 3)) { this.dao.splice(i, 1); continue; } if (d.cam) continue; const L = d.v.length(), b = L * dt; _w.copy(d.v).multiplyScalar(1 / L); let kq = pho.tia(d.p, _w, b), tm = kq ? kq.t : b, tr = null;
      for (const k of this.V) { if (k.ve || (k.nam > .4 && !k.mauHp)) continue; const x = catCau(d.p, _w, k.p, Math.max(k.bk, .22) * 1.15 + .12); if (x >= 0 && x < tm) { tm = x; tr = { k }; } } for (const m of this.muc) { if (!m.song()) continue; const x = m.tia(d.p, _w, tm); if (x >= 0 && x < tm) { tm = x; tr = { m }; } }
      _v.copy(d.p).addScaledVector(_w, tm);
      if (tr?.k) { const k = tr.k; k.v.addScaledVector(d.v, .06 / (k.bk + .15)); if (k.mauHp && --k.mauHp <= 0 && k.bk < 1.6) this.vo(k, _w); else { h.lua(_v, _w.clone().negate(), 14, 6, [1, .8, .5]); this.phat('vang', _v, { t: k.D.chat, to: .5 }); } this.dao.splice(i, 1); } else if (tr?.m) { tr.m.trung(_v.clone(), d.v); h.lua(_v, _w.clone().negate(), 20, 7, tr.m.mau); this.dao.splice(i, 1); }
      else if (kq) { d.p.copy(_v); d.cam = 1; const n = _n.set(...kq.n), o = pho.voKinh(d.p, .85, (c, y) => { this.vang('kinh', V3(c.x + c.nx * .1, y, c.z + c.nz * .1), _s.set(c.nx, .1, c.nz), 14, { toc: 4, co: [.05, .22], song: 9 }); this.phat('vo', d.p, { t: 'kinh', to: .8 }); }); if (o) this.dao.splice(i, 1); else { this.vet.them(d.p, n, .22, 0, 16); h.lua(d.p, n, 10, 4, [1, .75, .4]); h.bui(d.p, 3, .16, [.5, .48, .45]); this.phat('cam', d.p, { t: 'da', to: .6 }); } } else d.p.copy(_v); }
    this.daoM.bat(); for (const d of this.dao) this.daoM.dat(d.p, d.q, _s.set(1.5, 1.5, 1.5)); this.daoM.xong();
    for (const t in this.loai) for (const l of this.loai[t]) l.bat(); for (const k of this.V) { _s.copy(k.co).multiplyScalar(k.thu ?? 1); this.loai[k.t][k.k].dat(k.p, k.q, _s, k.mau, k.sang, k.k0 ??= this.r() * 99, k.id); } for (const t in this.loai) for (const l of this.loai[t]) l.xong();
    h.khung(this.tg.t); this.vet.khung(this.tg.t);
  }
}
function xoay(k, dt) { const l = k.w.length(); if (l > 1e-4) { _q.setFromAxisAngle(_w.copy(k.w).multiplyScalar(1 / l), l * dt); k.q.premultiply(_q); } }
export function catCau(o, d, c, r) { const x = c.x - o.x, y = c.y - o.y, z = c.z - o.z, b = x * d.x + y * d.y + z * d.z, q = x * x + y * y + z * z - b * b; if (q > r * r) return -1; const t = b - Math.sqrt(r * r - q); return t > 0 ? t : b > 0 ? 0 : -1; }

/** Lô vẽ hàng loạt, tự nới khi thiếu chỗ. */
export class Lo {
  constructor(S, geo, n = 64, vl = null, bong = true) { this.g = new T3.InstancedBufferGeometry(); for (const k in geo.attributes) this.g.setAttribute(k, geo.attributes[k]); this.g.setIndex(geo.index); this.m = new T3.Mesh(this.g, vl || vatLieu({ nhieuBan: true, khoa: 'dong' })); this.m.frustumCulled = false; if (bong) this.m.layers.enable(1); S.add(this.m); this.n = 0; this.noi(n); }
  noi(n) { const cu = [this.a, this.b, this.c]; this.max = n; const D = (k, z, i) => { const b = new T3.InstancedBufferAttribute(new Float32Array(n * z), z); b.setUsage(T3.DynamicDrawUsage); if (cu[i]) b.array.set(cu[i].array); this.g.setAttribute(k, b); return b; }; if (cu[0]) this.g.dispose(); this.a = D('iMt', 16, 0); this.b = D('iMau', 4, 1); this.c = D('iThem', 2, 2); }
  bat() { this.n = 0; }
  mt(m, mau, sang = 0, hat = 0, id = -1) { if (this.n >= this.max) this.noi(this.max * 2); const i = this.n++; m.toArray(this.a.array, i * 16); const b = this.b.array, j = i * 4; if (mau) { b[j] = mau[0]; b[j + 1] = mau[1]; b[j + 2] = mau[2]; } else b[j] = b[j + 1] = b[j + 2] = 1; b[j + 3] = sang; this.c.array[i * 2] = id; this.c.array[i * 2 + 1] = hat; }
  dat(p, q, s, mau, sang, hat, id) { this.mt(_m.compose(p, q, s), mau, sang, hat, id); }
  xong() { this.g.instanceCount = this.n; this.m.visible = this.n > 0; for (const [b, z] of [[this.a, 16], [this.b, 4], [this.c, 2]]) { b.clearUpdateRanges(); b.addUpdateRange(0, this.n * z); b.needsUpdate = true; } }
}
/** Hàng loạt cho Core: mặc định dùng vật liệu có dàn đèn phim. */
export class LoCore extends Lo { constructor(S, geo, n, vl = null, bong = true) { super(S, geo, n, vl || vatLieuCore({ nhieuBan: true, khoa: 'dong' }), bong); } }

/** Hạt: tia lửa, bụi, nước bắn, đốm sáng. Quỹ đạo là hàm của thời gian, tính hết trên card. */
export class Hat {
  constructor(S, n) { this.n = n; this.i = 0; this.t = 0; this.r = ngau(8); const g = this.g = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const D = (k, z) => { const b = new T3.InstancedBufferAttribute(new Float32Array(n * z), z); b.setUsage(T3.DynamicDrawUsage); g.setAttribute(k, b); return b; }; this.A = D('hP', 4); this.B = D('hV', 4); this.C = D('hM', 4); this.D = D('hK', 4); this.A.array.fill(-999); g.instanceCount = n; this.ban = [1e9, -1];
    const vs = sang => `attribute vec4 hP,hV,hM,hK;uniform float uT;uniform vec3 uMat;varying vec2 q;varying vec4 m;varying float vS;varying vec3 vW;
    void main(){float a=(uT-hP.w)/hV.w;bool la=hK.y<1.5;if(a<0.||a>1.||la!=${sang}){gl_Position=vec4(2.,2.,2.,1.);return;}float t=uT-hP.w;float ma=hK.z;vec3 v=hV.xyz*exp(-ma*t);vec3 p=hP.xyz+hV.xyz*(ma>.01?(1.-exp(-ma*t))/ma:t);p.y-=4.9*hK.w*t*t;v.y-=9.8*hK.w*t;if(p.y<.02&&hP.y>0.&&la){p.y=.02;}
      vec3 f=normalize(p-uMat);float s=hK.x;q=position.xy;vec3 r,u;if(la){vec3 d=normalize(v+1e-4);r=normalize(cross(d,f))*s;u=d*(s+length(v)*(hK.y<.5?.018:.030));}else{s*=.35+1.6*sqrt(a);r=normalize(cross(vec3(0.,1.,0.),f));u=cross(f,r)*s;r*=s;float g=hP.x*9.+hP.w*3.+a;mat2 o=mat2(cos(g),sin(g),-sin(g),cos(g));q=o*q;}
      p+=r*position.x+u*position.y;vW=p;vS=a;m=hM;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
    this.m1 = new T3.Mesh(g, new T3.ShaderMaterial({ ...cong, side: T3.DoubleSide, uniforms: U, vertexShader: vs(true), fragmentShader: `varying vec2 q;varying vec4 m;varying float vS;varying vec3 vW;void main(){float s=max(0.,1.-dot(q,q));gl_FragColor=vec4(m.rgb*m.a*s*s*(1.-vS)*(1.-vS),0.);}` })); this.m1.renderOrder = 22;
    this.m2 = new T3.Mesh(g, new T3.ShaderMaterial({ ...phuMo, side: T3.DoubleSide, uniforms: U, vertexShader: vs(false), fragmentShader: `varying vec2 q;varying vec4 m;varying float vS;varying vec3 vW;${HAM}
    void main(){float r=dot(q,q);if(r>1.)discard;float n=texture(uNhieu,q*.16+vW.xz*.03+vS*.05).r*.6+texture(uNhieu,q*.4+vS*.1).g*.4;float a=smoothstep(1.,.0,r)*smoothstep(.28,.75,n+.25*(1.-r))*m.a*smoothstep(0.,.08,vS)*(1.-vS);vec3 c=uAmTren*1.6;vec3 g=(vW-uLuoiGoc)/uLuoiCo;if(all(greaterThan(g,vec3(0.)))&&all(lessThan(g,vec3(1.))))c+=texture(uLuoi,g).rgb*.5*dienTat(vW);c+=uTrangMau*.14*bongTrang(vW,vec3(0.));for(int i=0;i<uSoDen;i++){vec3 d=uDenP[i].xyz-vW;float R=uDenP[i].w,l=dot(d,d);if(l<R*R)c+=uDenM[i].rgb*.22*(1.-l/(R*R))/(l*.4+1.);}float gx=smoothstep(.25,1.3,length(uMat-vW));gl_FragColor=vec4(suongMo(min(c,vec3(4.))*m.rgb,vW),a*gx);}` })); this.m2.renderOrder = 21;
    for (const m of [this.m1, this.m2]) { m.frustumCulled = false; S.add(m); } }
  /** kieu: 0 tia lửa, 1 giọt nước, 2 khói bụi */
  tha(p, v, song, m, a, co, kieu, can, nang, tre = 0) { const i = this.i++ % this.n, j = i * 4; this.A.array.set([p.x, p.y, p.z, this.t + tre], j); this.B.array.set([v.x, v.y, v.z, song], j); this.C.array.set([m[0], m[1], m[2], a], j); this.D.array.set([co, kieu, can, nang], j); this.ban[0] = Math.min(this.ban[0], i); this.ban[1] = Math.max(this.ban[1], i); }
  lua(p, h, n, toc, m = [1, .7, .35], xoe = .75) { const r = this.r; for (let i = 0; i < n; i++) { const k = toc * r.k(.25, 1.5); _s.set(h.x + (r() - .5) * 2 * xoe, h.y + (r() - .5) * 2 * xoe + .15, h.z + (r() - .5) * 2 * xoe).multiplyScalar(k); this.tha(p, _s, r.k(.25, .95), m, r.k(5, 16), r.k(.004, .011), 0, 1.2, .9); } }
  bui(p, n, to, m = [.5, .48, .45], toc = 1.3, dam = .5, song = 2.4) { const r = this.r; for (let i = 0; i < n; i++) { _s.set(r() - .5, r() * .7, r() - .5).multiplyScalar(toc * (1 + to)); this.tha(_w.set(p.x + (r() - .5) * to, p.y + (r() - .3) * to, p.z + (r() - .5) * to), _s, song * r.k(.6, 1.3), m, dam * r.k(.5, 1), to * r.k(.6, 1.3) + .1, 2, 1.8, -.015); } }
  nuoc(p, n, toc = 2.5, xoe = 1) { const r = this.r; for (let i = 0; i < n; i++) { const a = r() * 6.283, k = toc * r.k(.3, 1) * xoe; _s.set(Math.cos(a) * k, toc * r.k(.6, 1.7), Math.sin(a) * k); this.tha(p, _s, r.k(.35, .9), [.55, .62, .72], r.k(.25, .6), r.k(.005, .014), 1, .6, 1); } }
  dom(p, v, m, a, co, song, nang = 0, can = .5) { this.tha(p, v, song, m, a, co, 0, can, nang); }
  khung(t) { this.t = t; const [a, b] = this.ban; if (b >= 0) { for (const k of [this.A, this.B, this.C, this.D]) { k.clearUpdateRanges(); k.addUpdateRange(a * 4, (b - a + 1) * 4); k.needsUpdate = true; } this.ban = [1e9, -1]; } }
}

/** Vết nứt, lỗ, vệt cháy trên tường và đường; tự khép lại khi ảo cảnh vá. */
export class Vet {
  constructor(S, n) { this.n = n; this.i = 0; this.L = new Array(n); const g = this.g = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const D = (k, z) => { const b = new T3.InstancedBufferAttribute(new Float32Array(n * z), z); g.setAttribute(k, b); return b; }; this.A = D('iMt', 16); this.B = D('iK', 4); g.instanceCount = n; this.t = 0;
    const m = this.m = new T3.Mesh(g, new T3.ShaderMaterial({ ...phuMo, uniforms: U, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, vertexShader: `attribute mat4 iMt;attribute vec4 iK;uniform float uT;varying vec2 q;varying float a,k,h;varying vec3 vW;void main(){q=position.xy;k=iK.x;h=iK.w;a=iK.z>uT?smoothstep(iK.y,iK.y+.05,uT)*smoothstep(iK.z,iK.z-1.6,uT):0.;vW=(iMt*vec4(position,1.)).xyz;gl_Position=a<=0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vW,1.);}`,
      fragmentShader: `varying vec2 q;varying float a,k,h;varying vec3 vW;${HAM}
    void main(){float r=length(q),an=atan(q.y,q.x);vec3 c=vec3(.01);float o=0.;float n=texture(uNhieu,q*.25+h).r;
      if(k<.5){float t=abs(sin(an*3.5+h*20.+n*5.+r*2.))/(.25+r*3.);o=smoothstep(.10,.0,t*(.4+r)-.02)*smoothstep(1.,.55,r+n*.3);o=max(o,smoothstep(.34,.20,r+n*.18));float ho=smoothstep(.30,.12,r+n*.2);c=mix(vec3(.025),vec3(.16,.14,.125)*n*(uAmTren*6.+uTrangMau*.2),ho*step(.5,n));}
      else if(k<1.5){vec4 t=texture(uVet,vec2((q.x*.5+.5)*.25,.5+(q.y*.5+.5)*.5));o=t.a;c=t.rgb*uAmTren;}
      else{o=smoothstep(1.,.2,r+n*.5)*.8;c=vec3(.006);}
      gl_FragColor=vec4(suongMo(c,vW),o*a*.92);}` })); m.frustumCulled = false; m.renderOrder = 3; S.add(m); }
  them(p, n, to, kieu = 0, song = 60) { const i = this.i++ % this.n; _q.setFromUnitVectors(_v.set(0, 0, 1), n); const g = Math.sin(i * 77) * 9; _q.multiply(new T3.Quaternion().setFromAxisAngle(_v, g)); _m.compose(_w.copy(p).addScaledVector(n, .012), _q, _s.set(to, to, 1)); _m.toArray(this.A.array, i * 16); this.B.array.set([kieu, this.t, this.t + song, Math.abs(Math.sin(i * 3.3))], i * 4); this.L[i] = [p.clone(), song + this.t]; this.A.needsUpdate = this.B.needsUpdate = true; }
  va(p, bk, giay) { this.L.forEach((l, i) => { if (l && l[0].distanceTo(p) < bk) this.B.array[i * 4 + 2] = Math.min(this.B.array[i * 4 + 2], this.t + giay * (.5 + .5 * Math.abs(Math.sin(i)))); }); this.B.needsUpdate = true; }
  khung(t) { this.t = t; }
}
