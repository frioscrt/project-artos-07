// Thành phố: khu, lô đất, nhà, đồ gắn tường, đèn, và bản đồ va chạm.
import * as THREE from 'three';
import { U, vatLieu, LOP, LOAI } from './vatlieu.js';
import { Xuong, V3, ngau, bam, kep, pha } from './toan.js';
import { KhoMon } from './mon.js';
import { O } from './bien.js';
import { Khu, boLo, luoiCat } from './khu.js';
import { themNhaKinh } from './nhakinh.js';
import { DAU, toaDau, gocDau } from './dau.js';

/* ---- quy hoạch (mét). z dương là phía nam, trăng nằm phía bắc (z âm) ---- */
export const HEM = { x: -84, r: 6.6, z0: 126, z1: 214 };           // hẻm sâu, sân của Chain × Parasol
export const PHO = { z: 120, r: 9, x0: -236, x1: -14 };           // phố Photo, chỗ Gale xuất phát
export const NGA = { x: -130, r: 8 };                              // ngõ dọc cắt phố Photo
const KHU = [
  { k: 'cu', x0: -210, x1: -134, z0: 26, z1: 115.5 }, { k: 'cu', x0: -236, x1: -214, z0: 47, z1: 115.5 }, { k: 'cu', x0: -126, x1: -14, z0: 26, z1: 115.5 },
  { k: 'cu', x0: -236, x1: -134, z0: 124.5, z1: 216 }, { k: 'cu', x0: -126, x1: -87.3, z0: 124.5, z1: 216, cao: 2 }, { k: 'cu', x0: -80.7, x1: -14, z0: 124.5, z1: 216, cao: 2 },
];
// dãy nhà cao tầng ở xa: hiện chỉ làm chân trời, các chặng sau dựng kỹ
const THAP = []; { const r = ngau(41); for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { const x = -330 + i * 78, z = -430 + j * 62; if (x > -250 && x < 0 && z > -40) continue; THAP.push({ x0: x, x1: x + 58, z0: z, z1: z + 44 }); } for (const [x, z] of [[20, 30], [20, 95], [20, 160], [20, 225], [98, 30], [98, 95], [98, 160], [98, 225], [176, 60], [176, 130], [176, 200], [-300, 30], [-300, 95], [-300, 160], [-300, 225], [-370, 60], [-370, 140], [-220, 236], [-150, 236], [-80, 236], [-220, 300], [-140, 300], [-60, 300], [20, 300]]) THAP.push({ x0: x, x1: x + 58, z0: z, z1: z + 46 }); }


export class Pho {
  constructor(S, muc) {
    this.S = S; this.muc = muc; this.r = ngau(20261224); this.nha = []; this.den = []; this.cua = 0; this.cuaO = []; this.kho = new KhoMon(S, muc.tamMon); 
    this.lat = new Map();   // lưới chia ô để dò va chạm
  }
  dung() {
    const r = this.r;
    for (const k of KHU) this.chiaLo(k, r);
    for (const t of THAP) { if (boLo(t) || gocDau(t)) continue; const w = r.k(26, 40), d = r.k(22, 32), x = (t.x0 + t.x1) / 2 + r.k(-6, 6), z = (t.z0 + t.z1) / 2 + r.k(-4, 4), gan = Math.hypot(x + 90, z - 120); const mo = x > -185 && x < -25 && z > -190 && z < -130, chu = Math.abs(t.x0 + 96) < 1 && Math.abs(t.z0 + 244) < 1, phu_ = Math.abs(t.x0 + 174) < 1 && t.z0 < -200 && t.z0 > -320; this.nha.push({ k: 'thap', x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, h: r.k(38, 80) + 70 * r() ** 2 * kep(gan / 300) + (z < -100 ? 30 : 0), hat: r.n(1e6) }); if (mo || chu || phu_) this.nha[this.nha.length - 1].h = chu ? 168 : mo ? 34 + (t.x0 & 7) : 62; }
    for (const d of toaDau()) this.nha.push(d);
    this.khu = new Khu(this); this.khu.dung();
    this.nha.forEach((b, i) => { b.id = i; if (b.k == 'hop') return; const g = b.k == 'thap'; b.moc = b.dau ? .3 : g ? .35 + .5 * bam(i * 3.1) : .35 + .55 * bam(i * 1.7) + (b.cao ? .25 : 0); b.van = b.dau ? 0 : g ? (bam(i * 7.7) - .5) * .09 : 0; });
    this.bangToa(); this.latHoa();
    const nhom = new Map(); for (const b of this.nha) { if (b.k == 'hop') continue; const k = b.k + Math.floor(b.x0 / 60) + ',' + Math.floor(b.z0 / 60); (nhom.get(k) || nhom.set(k, []).get(k)).push(b); }
    const vl = vatLieu({ toa: true });
    this.tuong = []; for (const L of nhom.values()) { const x = new Xuong(true); for (const b of L) { x.id = b.id; x.cua = -1; this.nhaKinh(x, b); } const m = new THREE.Mesh(x.xong(), vl); m.layers.enable(1); this.S.add(m); this.tuong.push(m); }
    this.matDuong(); this.doDuong(); this.kho.xong();
    const n = Math.ceil((this.cua + 1) / 128); this.vo = new Uint8Array(128 * n); const t = new THREE.DataTexture(this.vo, 128, n, THREE.RedFormat); t.needsUpdate = true; U.uCuaVo.value = t;
    this.nungDen();
  }
  chiaLo(k, r) {   // chia khu thành lô: khu to thì cắt đôi bằng hẻm nhỏ
    const w = k.x1 - k.x0, d = k.z1 - k.z0, hem = k.hem ?? 3.4;
    if (Math.max(w, d) > 46 && Math.min(w, d) > 20 || Math.min(w, d) > 34) { const ngang = w > d, c = ngang ? pha(k.x0, k.x1, r.k(.44, .56)) : pha(k.z0, k.z1, r.k(.44, .56)), a = { ...k, hem: 2.6 }, b = { ...k, hem: 2.6 }; if (ngang) { a.x1 = c - hem / 2; b.x0 = c + hem / 2; } else { a.z1 = c - hem / 2; b.z0 = c + hem / 2; } this.chiaLo(a, r); this.chiaLo(b, r); return; }
    const doc = d >= w, D = doc ? d : w, R = doc ? w : d, hai = R > 17; let p = 0;
    for (const nua of hai ? [0, 1] : [0]) { p = 0; while (p < D - .5) { let l = r.k(9, 16); if (D - p - l < 8.5) l = D - p; const lui = r.co(.3) ? r.k(.2, .9) : 0, g0 = hai ? nua * R / 2 : 0, g1 = hai ? (nua + 1) * R / 2 : R, a = nua == 0 ? g0 + lui : g0, b = nua == 0 && hai ? g1 : g1 - lui; const t = Math.round(r.k(3, 5.6) + (k.cao || 0) + (r.co(.2) ? 2 : 0)); const N = doc ? { x0: k.x0 + a, x1: k.x0 + b, z0: k.z0 + p, z1: k.z0 + p + l } : { x0: k.x0 + p, x1: k.x0 + p + l, z0: k.z0 + a, z1: k.z0 + b }; this.nha.push({ k: 'cu', ...N, tang: t, h: t * 3.5, hat: r.n(1e6), cao: k.cao }); p += l; } }
  }
  bangToa() { const n = Math.ceil(this.nha.length / 64), d = new Float32Array(64 * n * 4); this.nha.forEach((b, i) => { d.set([(b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2, b.moc, b.van], i * 4); }); const t = new THREE.DataTexture(d, 64, n, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; U.uToa.value = t; }
  latHoa() { for (const b of this.nha) for (let i = Math.floor(b.x0 / 16); i <= Math.floor(b.x1 / 16); i++) for (let j = Math.floor(b.z0 / 16); j <= Math.floor(b.z1 / 16); j++) { const k = i * 4096 + j; (this.lat.get(k) || this.lat.set(k, []).get(k)).push(b); } }
  o(x, z) { return this.lat.get(Math.floor(x / 16) * 4096 + Math.floor(z / 16)) || []; }
  caoNha(b) { return b.hu ?? b.h * (1 + b.moc * U.uB.value); }
  trong_(x, y, z) { for (const b of this.o(x, z)) if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && y < b.h && y > (b.y0 ?? -9)) return b; return null; }

  kinh(x, m, a, c, y0, y1, n, sang, r, b) { const id = this.cua++; x.cua = id; x.dat({ mau: [.62, .62, .60], loai: LOAI.KINH, nham: sang, phu: [Math.min(255, (c - a) * 20), Math.min(255, (y1 - y0) * 20), r.n(255), r.n(255)] }); x.tu(m.pt(a, y0, n), m.pt(c, y0, n), m.pt(c, y1, n), m.pt(a, y1, n)); x.cua = -1; const q = m.pt((a + c) / 2, (y0 + y1) / 2, n); this.cuaO.push({ id, x: q[0], y: q[1], z: q[2], w: c - a, h: y1 - y0, nx: m.nx, nz: m.nz, toa: b.id }); return id; }
  bienDoc(x, b, m, r) { const t = r.c(['d_tro', 'd_photo', 'd_ks', 'd_net', 'd_com', 'd_nha', 'd_pho', 'd_cafe', 'd_bida', 'd_gym']), [g0, h0, g1, h1] = O[t], h = Math.min(2.9, b.h - 5), w = h * .295, y = r.k(5.4, Math.max(5.5, b.h - h - 1)), u = r.co(.5) ? .4 : m.L - .4, d = .09; const p = (o, yy, s) => { const q = m.pt(u, yy, .35 + o); return [q[0] + m.tx * s, yy, q[2] + m.tz * s]; }; x.dat({ mau: [.8, .8, .8], loai: LOAI.BIEN, nham: 95, phu: [120, 0, r.co(.2) ? 255 : 0, r.n(99)] });
    x.tu(p(w, y, -d), p(0, y, -d), p(0, y + h, -d), p(w, y + h, -d), [g0, h0, g1, h0, g1, h1, g0, h1]).tu(p(0, y, d), p(w, y, d), p(w, y + h, d), p(0, y + h, d), [g0, h0, g1, h0, g1, h1, g0, h1]); x.dat({ mau: [.2, .2, .21], lop: LOP.KIMLOAI, nham: .5, kl: .5 }); x.tu(p(w, y, d), p(w, y, -d), p(w, y + h, -d), p(w, y + h, d)).tu(p(0, y + h, d), p(w, y + h, d), p(w, y + h, -d), p(0, y + h, -d)); for (const yy of [y + .3, y + h - .3]) { const q = p(-.17, yy, 0); x.hop(q[0], yy, q[2], .36, .05, .05, Math.atan2(-m.nz, m.nx)); } const C = { d_ks: [1, .4, .4], d_net: [.6, .45, 1], d_bida: [.5, 1, .55], d_tro: [.55, .8, 1], d_photo: [1, .4, .35] }[t] || [1, .8, .5], q = m.pt(u, y + h / 2, 1.4); this.den.push({ p: q, m: C, k: 3.5, r: 8 }); }
  /* ---- mặt đường, vỉa hè, vạch kẻ ---- */
  matDuong() {
    const x = new Xuong(false), R = 620, n = 31; x.dat({ mau: [.42, .43, .45], lop: LOP.NHUA, loai: LOAI.DUONG, nham: .7 }); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = -R + i * 2 * R / n, c = -R + j * 2 * R / n, w = 2 * R / n; x.tu([a, 0, c + w], [a + w, 0, c + w], [a + w, 0, c], [a, 0, c]); }
    const he = (x0, x1, z0, z1, r_ = 1.5) => { const h = .15, X0 = x0 - r_, X1 = x1 + r_, Z0 = z0 - r_, Z1 = z1 + r_; x.dat({ mau: [.58, .57, .55], lop: LOP.VIAHE, nham: .7 }); for (const [a, b, c, d] of [[X0, X1, z1, Z1], [X0, X1, Z0, z0], [X0, x0, z0, z1], [x1, X1, z0, z1]]) x.tu([a, h, d], [b, h, d], [b, h, c], [a, h, c]); x.dat({ mau: [.62, .61, .58], lop: LOP.BTONG, nham: .75 }); x.tu([X0, 0, Z1], [X1, 0, Z1], [X1, h, Z1], [X0, h, Z1]).tu([X1, 0, Z0], [X0, 0, Z0], [X0, h, Z0], [X1, h, Z0]).tu([X1, 0, Z1], [X1, 0, Z0], [X1, h, Z0], [X1, h, Z1]).tu([X0, 0, Z0], [X0, 0, Z1], [X0, h, Z1], [X0, h, Z0]); };
    for (const k of KHU) { const h = k.x1 == -87.3 || k.x0 == -80.7; if (!h) he(k.x0, k.x1, k.z0, k.z1); else { x.dat({ mau: [.58, .57, .55], lop: LOP.VIAHE, nham: .7 }); x.tu([k.x0 - (h && k.x0 > -100 ? 0 : 1.5), .15, k.z0], [k.x1 + (k.x0 > -100 ? 1.5 : 0), .15, k.z0], [k.x1 + (k.x0 > -100 ? 1.5 : 0), .15, k.z0 - 1.5], [k.x0 - (k.x0 > -100 ? 0 : 1.5), .15, k.z0 - 1.5]); x.dat({ mau: [.62, .61, .58], lop: LOP.BTONG, nham: .75 }); x.tu([k.x1 + (k.x0 > -100 ? 1.5 : 0), 0, k.z0 - 1.5], [k.x0 - (k.x0 > -100 ? 0 : 1.5), 0, k.z0 - 1.5], [k.x0 - (k.x0 > -100 ? 0 : 1.5), .15, k.z0 - 1.5], [k.x1 + (k.x0 > -100 ? 1.5 : 0), .15, k.z0 - 1.5]); } } for (const t of THAP) if (!boLo(t) && !gocDau(t)) he(t.x0, t.x1, t.z0, t.z1, 0);
    for (const b of this.nha) if (b.dau) he(b.x0, b.x1, b.z0, b.z1, 2.4);
    // vạch: lòng đường, vạch qua đường
    const vach = (cx, cz, w, d) => x.dat({ mau: [.80, .79, .74], lop: LOP.NHUA, loai: LOAI.DUONG, nham: .6 }).tu([cx - w / 2, .008, cz + d / 2], [cx + w / 2, .008, cz + d / 2], [cx + w / 2, .008, cz - d / 2], [cx - w / 2, .008, cz - d / 2]);
    for (let a = PHO.x0; a < PHO.x1; a += 5) if (Math.abs(a - NGA.x) > 9) vach(a + 1.2, PHO.z, 2.2, .12); for (let i = -2; i <= 2; i++) { vach(NGA.x + 6.6, PHO.z + i * 1.15, 2.4, .55); vach(NGA.x - 6.6, PHO.z + i * 1.15, 2.4, .55); }
    // rãnh nước giữa hẻm sâu
    x.dat({ mau: [.40, .40, .40], lop: LOP.BTONG, nham: .7 }); for (const s of [-1, 1]) x.tu([HEM.x + s * .32 - .1, .03, HEM.z1], [HEM.x + s * .32 + .1, .03, HEM.z1], [HEM.x + s * .32 + .1, .03, HEM.z0], [HEM.x + s * .32 - .1, .03, HEM.z0]);
    const m = new THREE.Mesh(x.xong(), vatLieu({})); m.layers.enable(1); m.frustumCulled = false; this.S.add(m); this.dat_ = m;
  }
  doDuong() {
    const r = ngau(99), K = this.kho; this.cot = [];
    for (let a = PHO.x0 + 9; a < PHO.x1; a += 25) { if (Math.abs(a - NGA.x) < 7) continue; for (const s of [1]) { const z = PHO.z - PHO.r / 2 + .55; K.them('cotdien', a, .1, z, 0, 1, 1, 1, -1, null, r.n(9)); this.cot.push([a, z]); K.them('den', a, 6.2, z + .1, 0, 1, 1, 1, -1); this.den.push({ p: [a, 6.6, z + 1.85], m: [.70, .85, 1], k: 26, r: 17, chuc: 1 }); } }
    this.cot2 = []; for (let z = 34; z < 212; z += 26) { if (Math.abs(z - PHO.z) < 9) continue; const x = NGA.x - NGA.r / 2 + .5; K.them('cotdien', x, .1, z, 1.5708, 1, 1, 1, -1, null, 3); this.cot2.push([x, z]); K.them('den', x, 6.2, z, 1.5708, 1, 1, 1, -1); this.den.push({ p: [x + 1.85, 6.6, z], m: [.70, .85, 1], k: 24, r: 16, chuc: 1 }); }
    for (let z = HEM.z0 + 8; z < HEM.z1; z += 17) { const s = Math.round(z / 17) % 2 ? 1 : -1; K.them('dentuong', HEM.x + s * 3.28, 4.1, z, s > 0 ? -1.5708 : 1.5708, 1, 1, 1, -1); this.den.push({ p: [HEM.x + s * 2.7, 3.9, z], m: [.55, .80, 1], k: 7, r: 11 }); }
    for (let i = 0; i < 9; i++) { const a = r.k(PHO.x0 + 8, PHO.x1 - 8); if (Math.abs(a - NGA.x) > 9 && Math.abs(a - HEM.x) > 6) K.them('xehoi', a, .02, PHO.z + 3.1, 1.5708 + (r.co(.5) ? 3.14159 : 0), 1, 1, 1, -1, r.c([[.75, .76, .78], [.12, .13, .15], [.30, .06, .07], [.14, .19, .30], [.45, .46, .48]]), r.n(99)); }
    for (let a = PHO.x0 + 6; a < PHO.x1; a += 4) if (Math.abs(a - NGA.x) > 7 && Math.abs(a - HEM.x) > 5) { K.them('tru', a, .15, PHO.z + PHO.r / 2 - .35, 0, 1); K.them('tru', a, .15, PHO.z - PHO.r / 2 + .35, 0, 1); } for (const a of [-206, -170, -108, -62, -30]) { K.them('kiot', a, .15, PHO.z + PHO.r / 2 - .9 + 1.1, 3.14159, 1); this.den.push({ p: [a, 1.6, PHO.z + PHO.r / 2 - 1.2], m: [.5, .8, 1], k: 5, r: 8 }); }
    for (let i = 0; i < 20; i++) { K.them('hoga', r.k(PHO.x0, PHO.x1), .004, PHO.z + r.k(-1.5, 1.5), r() * 6, 1); } for (const z of [138, 160, 186, 205]) K.them('hoga', HEM.x + 1.3, .004, z, 0, 1);
    for (let i = 0; i < 12; i++) { const s = r.co(.5) ? 1 : -1; K.them(r.c(['thung', 'kiot', 'thung']), HEM.x + s * 2.75, .02, r.k(HEM.z0 + 4, HEM.z1 - 4), -s * 1.5708, 1, 1, 1, -1, null, r.n(99)); }
  }
  /* ---- nung đèn phố vào lưới ánh sáng 3D (có che khuất bởi nhà) ---- */
  nungDen() {
    const v = 2, gx = -304, gz = -190, NX = 256, NY = 22, NZ = 232, n = NX * NY * NZ, C = new Float32Array(n * 3), H = new Float32Array(n * 4), oy = -1;
    // nhà nào sáng nhiều thì hắt nhẹ ra đường
    for (const c of this.cuaO) if (this.nha[c.toa].k == 'cu' && bam(c.id * 1.3) < .16) this.den.push({ p: [c.x + c.nx * .9, c.y, c.z + c.nz * .9], m: [1, .74, .5], k: .8, r: 5 });
    const day = new Uint8Array(n); for (let k = 0; k < NZ; k++) for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) if (this.trong_(gx + (i + .5) * v, oy + (j + .5) * v, gz + (k + .5) * v)) day[i + NX * (j + NY * k)] = 1;
    for (const l of this.den) { const [lx, ly, lz] = l.p, R = l.r, i0 = Math.max(0, Math.floor((lx - R - gx) / v)), i1 = Math.min(NX - 1, Math.floor((lx + R - gx) / v)), j0 = Math.max(0, Math.floor((ly - R - oy) / v)), j1 = Math.min(NY - 1, Math.floor((ly + R - oy) / v)), k0 = Math.max(0, Math.floor((lz - R - gz) / v)), k1 = Math.min(NZ - 1, Math.floor((lz + R - gz) / v));
      for (let k = k0; k <= k1; k++) for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const px = gx + (i + .5) * v, py = oy + (j + .5) * v, pz = gz + (k + .5) * v; let dx = lx - px, dy = ly - py, dz = lz - pz; const d = Math.hypot(dx, dy, dz) || .01; if (d > R) continue; const w = (1 - (d / R) ** 4) ** 2; let e = l.k * w / (d * d + 1.2); if (l.chuc) { const c = dy / d; e *= .12 + .88 * kep((c - .25) / .5) ** 1.2; }
        const s = Math.ceil(d / v * .9); let ch = 0; for (let q = 1; q < s; q++) { const t = q / s, a = Math.floor((px + dx * t - gx) / v), b = Math.floor((py + dy * t - oy) / v), c = Math.floor((pz + dz * t - gz) / v); if (day[a + NX * (b + NY * c)]) { ch = 1; break; } } if (ch) e *= .05; const o = i + NX * (j + NY * k); C[o * 3] += l.m[0] * e; C[o * 3 + 1] += l.m[1] * e; C[o * 3 + 2] += l.m[2] * e; H[o * 4] += dx / d * e; H[o * 4 + 1] += dy / d * e; H[o * 4 + 2] += dz / d * e; H[o * 4 + 3] += e; } }
    const c = new Uint16Array(n * 4), h = new Uint8Array(n * 4), f = THREE.DataUtils.toHalfFloat; for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { c[i * 4 + k] = f(Math.min(C[i * 3 + k], 100)); h[i * 4 + k] = (H[i * 4 + k] / (H[i * 4 + 3] || 1) * .5 + .5) * 255; } c[i * 4 + 3] = f(1); }
    // ô nằm trong nhà lấy sáng của ô ngoài gần nhất để tường không bị viền tối
    const c2 = c.slice(), h2 = h.slice(); for (let k = 1; k < NZ - 1; k++) for (let j = 0; j < NY; j++) for (let i = 1; i < NX - 1; i++) { const o = i + NX * (j + NY * k); if (!day[o]) continue; let m = -1, mv = -1; for (const q of [1, -1, NX * NY, -NX * NY]) if (!day[o + q]) { const l = C[(o + q) * 3] + C[(o + q) * 3 + 1]; if (l > mv) { mv = l; m = o + q; } } if (m >= 0) for (let a = 0; a < 4; a++) { c2[o * 4 + a] = c[m * 4 + a]; h2[o * 4 + a] = h[m * 4 + a]; } }
    const T = (d, ty) => { const t = new THREE.Data3DTexture(d, NX, NY, NZ); t.format = THREE.RGBAFormat; t.type = ty; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; }; U.uLuoi.value = T(c2, THREE.HalfFloatType); U.uLuoiH.value = T(h2, THREE.UnsignedByteType); U.uLuoiGoc.value.set(gx, oy, gz); U.uLuoiCo.value.set(NX * v, NY * v, NZ * v);
  }

  /* ---- va chạm ---- */
  /** đẩy quả cầu ra khỏi nhà và mặt đất, trả về pháp tuyến va (hoặc null) */
  day(p, bk, n = V3()) { let co = null; if (p.y < bk + .02) { p.y = bk + .02; co = n.set(0, 1, 0); } for (let v = 0; v < 3; v++) { let s = null, sd = 1e9; const cx = Math.floor(p.x / 16), cz = Math.floor(p.z / 16); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const L = this.lat.get((cx + i) * 4096 + cz + j); if (L) for (const b of L) { const H = this.caoNha(b) + (b.ph || 0) * .9; if (p.x < b.x0 - bk || p.x > b.x1 + bk || p.z < b.z0 - bk || p.z > b.z1 + bk || p.y > H + bk || p.y < (b.y0 ?? -9) - bk) continue; const qx = kep(p.x, b.x0, b.x1), qy = kep(p.y, b.y0 ?? -9, H), qz = kep(p.z, b.z0, b.z1), dx = p.x - qx, dy = p.y - qy, dz = p.z - qz, d = Math.hypot(dx, dy, dz); if (d >= bk) continue; if (d > 1e-5) { if (d - bk < sd) { sd = d - bk; s = [dx / d, dy / d, dz / d, bk - d]; } } else { const L_ = [[p.x - b.x0, -1, 0, 0], [b.x1 - p.x, 1, 0, 0], [p.z - b.z0, 0, 0, -1], [b.z1 - p.z, 0, 0, 1], [H - p.y, 0, 1, 0], [b.y0 > 0 ? p.y - b.y0 : 1e6, 0, -1, 0]].sort((a, c) => a[0] - c[0])[0]; const q = -bk - L_[0]; if (q < sd) { sd = q; s = [L_[1], L_[2], L_[3], bk + L_[0]]; } } } } if (!s) break; p.x += s[0] * s[3]; p.y += s[1] * s[3]; p.z += s[2] * s[3]; co = n.set(s[0], s[1], s[2]); } return co; }
  /** bắn tia vào nhà cửa và mặt đất: {t, n, b} hoặc null */
  tia(o, d, xa) { let t = xa, n = null, b = null; if (d.y < -1e-6) { const k = -o.y / d.y; if (k > 0 && k < t) { t = k; n = [0, 1, 0]; } } const xet = new Set(); const st = Math.ceil(Math.min(t, xa) / 8); for (let i = 0; i <= st; i++) { const k = Math.min(t, i * 8), L = this.lat.get(Math.floor((o.x + d.x * k) / 16) * 4096 + Math.floor((o.z + d.z * k) / 16)); if (L) for (const c of L) { if (xet.has(c)) continue; xet.add(c); const H = this.caoNha(c); let a = -1e9, e = 1e9, m = null; for (const [q, v, lo, hi, x, y, z] of [[o.x, d.x, c.x0, c.x1, 1, 0, 0], [o.y, d.y, c.y0 ?? -1, H, 0, 1, 0], [o.z, d.z, c.z0, c.z1, 0, 0, 1]]) { if (Math.abs(v) < 1e-9) { if (q < lo || q > hi) { a = 1e9; break; } continue; } let t0 = (lo - q) / v, t1 = (hi - q) / v, s = -1; if (t0 > t1) { [t0, t1] = [t1, t0]; s = 1; } if (t0 > a) { a = t0; m = [x * s, y * s, z * s]; } if (t1 < e) e = t1; } if (a <= e && a > 0 && a < t) { t = a; n = m; b = c; } } } return n ? { t, n, b } : null; }
  /** làm vỡ các ô kính quanh một điểm */
  voKinh(p, bk, cb) { const B = U.uB.value; let k = 0; for (const c of this.cuaO) { const b = this.nha[c.toa], y = c.y * (1 + b.moc * B); if (Math.abs(c.x - p.x) > bk || Math.abs(c.z - p.z) > bk || Math.abs(y - p.y) > bk || this.vo[c.id]) continue; const d = Math.hypot(c.x - p.x, y - p.y, c.z - p.z); if (d > bk) continue; this.vo[c.id] = 90 + 165 * (1 - d / bk); k++; cb && cb(c, y); } if (k) U.uCuaVo.value.needsUpdate = true; return k; }
  vaKinh(dt) { let k = 0; const v = this.vo, t = dt * 80; for (let i = 0; i < v.length; i++) if (v[i]) { v[i] = Math.max(0, v[i] - t); k = 1; } if (k) U.uCuaVo.value.needsUpdate = true; }
}

themNhaKinh(Pho);
