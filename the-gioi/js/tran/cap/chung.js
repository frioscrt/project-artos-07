// Khung chung cho tám trận riêng (mỗi cặp Core một trận, cùng đại lộ với trận mẫu). Kịch bản viết theo phách nhạc, đoạn chậm luôn hết trước cú chạm.
import { V3, em, ra, vao, kep, pha, qua, bam } from '../../toan.js';
import { TranMau } from '../mau-titan.js';
import { giat } from '../dai.js';
import { MAU19 } from '../hon.js';
const P = V3, Y = V3(0, 1, 0), _v = V3(), _w = V3(), _u = V3();
export const bung = u => 1 - (1 - u) ** 4, dap = u => u * u * (2.7 * u - 1.7), DAI_CAP = 22;
/** phách: phách 0 là lúc nhạc bung (giây phim 4,19), bài 130 nhịp */
export const phach = b => 4.19 + b * .46154;
const NHANH = 1.06, CHAM = [[2.75, 3.93, .17], [11.0, 12.18, .19], [15.97, 17.15, .17]];
export class TranCap extends TranMau {
  constructor(T, K) { super(T); this.C = K; this.cham_ = K.cham || CHAM; this.lat_ = K.lat || 0; this.dai = this.gio(DAI_CAP); this.A = P(); this.B = P(); this.tamN = P(); this.mA = MAU19[K.k[0]]; this.mB = MAU19[K.k[1]]; }
  gio(v) { let s = v; for (const [a, b, k] of this.cham_) s -= Math.max(0, Math.min(v, b) - a) * (1 - k / NHANH); return s * NHANH; }
  /** điểm và hướng, tự lật đông tây theo trận */
  q(x, y, z) { return P(this.lat_ ? 296 - x : x, y, z); }
  h(x, y, z) { return P(this.lat_ ? -x : x, y, z).normalize(); }
  N(i) { return this.nha[this.lat_ ? (i + 4) % 8 : i]; }
  keu(t, p, to = .7, cao = 1) { this.T.keuManh(t, p, to, cao, 0); }
  /** f chạy ở phách b, lệch thêm dt giây trận */
  at(b, f, dt = 0) { this.L.push([Math.max(0, this.gio(phach(b)) + dt), f]); }
  dung() { for (const b of this.an_ || []) this.tg.sap.an_(b, b.van); this.an_ = null; this.vong_ = undefined; if (this.chay_) { this.tg.sap.phucHet(); this.C.don?.(this, this.T.c); } this.chay_ = 0; }
  batDau() { const { T, tg } = this; tg.sap.phucHet(); this.chay_ = 1; this.t = 0; this.i = 0; this.nha = tg.pho.nha.filter(b => b.dau); this.may_.c = -1; T.nemL = {}; T.neo_ = {}; T.hen_ = []; this.L = []; this.nhip = null; this.tamA = this.tamB = null; this.C.dau(this, T.c); this.C.kich(this, T.c); this.K = this.L.sort((a, b) => a[0] - b[0]); this.doVi(); }
  doVi() { const { T, C } = this; C.viA ? this.A.copy(C.viA(this, T.c)) : T.cho_(C.k[0], this.A); C.viB ? this.B.copy(C.viB(this, T.c)) : T.cho_(C.k[1], this.B); }
  /** Core bay tới p trong T giây */
  bay(k, p, T, kieu = em, vong = null) { this.T.dua(k, p, T, kieu, vong); }
  nem(k, p, T, kieu = bung) { this.T.nem(k, p, T, kieu); }
  /** cú trúng, kèm lớp tiếng binh khí chọn riêng */
  cu(p, h, m, manh, { t = ['choang', 'chem'], ...o } = {}) { this.trung(p, h, m, manh, o); t.forEach((x, i) => this.keu(x, p, (i ? .55 : .5) + .45 * manh, 1.04 - .12 * manh)); }
  /** đà lao: hút gió dồn tới đúng lúc chạm; gọi bằng at(b, …, -.45) */
  da(b, p, to = .8, cao = 1) { this.at(b, () => this.keu('lao_toi', p(), to, cao), -.42); this.at(b, () => this.keu('vut_kiem', p(), to, .95 * cao), -.27); }
  /** nửa trên toà nhà gãy rồi đổ, chạm Core ở phách b */
  doNha(i, y, h, dich, b, khi, { toc = .55, nga = .6, R = 14 } = {}) { const { T, tg } = this; tg.sap.gay(this.N(i), y, h, { toc, nga }); const g = tg.sap.nhom[tg.sap.nhom.length - 1], t1 = this.gio(phach(b)); if (g) { g.can = dich; g.canR = R; g.canOk = () => this.t > t1 - .02; g.khiVa = () => { this.vaT = this.t; T.dungT = .09; this.keu('sap_nha', dich, 1, .9); this.keu('nen_to', dich, .85, .8); T.giatMay(2, dich, P(0, -1, 0), .9); this.buiQuanh(dich, 20); khi(dich.clone()); }; g.khiDat = p => { this.keu('sap_nha', p, 1, .8); this.keu('dat_ren', p, .9, .8); T.giatMay(2, p, P(0, -1, 0), .8); T.dungT = .04; tg.chan.phat(p, .9, [.9, .75, .65]); }; } this.keu('sap_nha', dich, .7, .75); }
  sapNha(i, y, h) { const { T, tg } = this, b = this.N(i), g = tg.sap.sap(b, y, h, { nghieng: .3 }), p = P((b.x0 + b.x1) / 2, y, (b.z0 + b.z1) / 2); this.keu('sap_nha', p, 1, .78); g.khiDat = p => { this.keu('sap_nha', p, 1, .7); this.keu('dat_ren', p, 1, .7); T.giatMay(2, p, P(0, -1, 0), 1); tg.chan.phat(p, 1.1, [.9, .75, .65]); }; }
  buiQuanh(p, n = 14, R = 26) { const r = () => this.T.r() - .5; for (let i = 0; i < n; i++) this.tg.sap.bui(_w.copy(p).add(_v.set(r() * R, r() * 12, r() * R)), P(r() * 22, 3, r() * 22), 2.5, 8, 3, .8); }
  /** nứt mặt đường ở p, đất đá trồi lên */
  nut(p, manh = .6) { const { T, tg } = this; T.dv.vet.them(p.clone().setY(.03), Y, 14 + 9 * manh, 0, 40); T.dv.vang('gach', p.clone().setY(1), Y, 6 + 8 * manh | 0, { toc: 18, xoe: .7, co: [.8, 2.2], nguy: .2, song: 5 }); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; tg.sap.bui(P(p.x + Math.cos(a) * 5, 1, p.z + Math.sin(a) * 5), P(Math.cos(a) * 12, 4, Math.sin(a) * 12), 1.8, 5.5, 2.2, .7); } T.giatMay(2, p, P(0, -1, 0), .15 + .3 * manh); this.keu('dat_ren', p, .3 + .5 * manh, .95); }
  khung(d, dt) {
    this.t += d; const { T, tg, C } = this, c = T.c; while (this.i < this.K.length && this.K[this.i][0] <= this.t) this.K[this.i++][1]();
    for (const k in T.nemL) { const n = T.nemL[k]; n.t += d; const u = kep(n.t / n.T); T.dat_(k, _u.lerpVectors(n.a, n.b, n.kieu(u)).clone()); if (u >= 1) delete T.nemL[k]; }
    for (const k in T.neo_) { const n = T.neo_[k]; if (n.t < n.T) { n.t += d; const u = kep(n.t / n.T), e = n.kieu(u); n.p.lerpVectors(n.a, n.b, e); if (n.vong) n.p.addScaledVector(n.vong, 4 * e * (1 - e)); } }
    C.khung(this, c, d, dt); this.doVi(); for (const [p, m, s] of [[this.A, this.mA, C.den?.[0] ?? 240], [this.B, this.mB, C.den?.[1] ?? 240]]) tg.den(p.x, p.y, p.z + 6, s * m[0], s * m[1], s * m[2], 70, .004, 3);
  }
  tam_(k, o = _w) { return o.lerpVectors(this.A, this.B, k); }
  mayPhim(v, vt, nhin) {
    const V = this.C.vong || VONG, S = this.tg.sap, q = V.find((q, i) => { const [a, b] = this.cham_[i]; return v >= a - .04 && v < b + .04; }); if (q != this.vong_) { for (const b of this.an_ || []) if (!S.nha.has(b)) S.an_(b, b.van); this.an_ = q ? (q.an || []).map(i => this.N(i)).filter(b => !S.nha.has(b)) : []; for (const b of this.an_) S.an_(b, 99); this.vong_ = q; } if (!q) return this.may(vt, nhin);
    const [c0, c1] = this.cham_[V.indexOf(q)], u = (v - c0) / (c1 - c0), k = u * .45 + em(kep(u)) * .55, f = q.tam ? _w.copy(this.q(...q.tam)) : this.tam_(q.k ?? .5), g = this.lat_ ? -1 : 1, a = pha(q.a[0], q.a[1], k) * Math.PI / 180; vt.set(f.x + g * Math.sin(a) * q.R[0], pha(q.h[0], q.h[1], k), f.z + Math.cos(a) * q.R[1]); nhin.copy(f); nhin.y += q.len || 0; const d = Math.hypot(vt.x - f.x, vt.z - f.z); return kep(2 * Math.atan((q.cao + (q.rong || 0) * Math.abs(Math.sin(a))) / d) * 180 / Math.PI, 46, 92);
  }
  /** cảnh thường: mỗi cảnh [phách mở, hàm(u, v, n) trả góc ống kính], toạ độ chưa lật */
  may(vt, nhin) {
    const t = this.t, m = this.may_, S = this.S_ ||= (this.C.canh || CANH_).map(([b, f]) => [b < -8 ? -1 : this.gio(phach(b)), f]); let c = S.length - 1; while (c && t < S[c][0]) c--; const t0 = Math.max(0, S[c][0]), t1 = S[c + 1] ? S[c + 1][0] : this.dai, u = kep((t - t0) / (t1 - t0)), v = P(), n = P(), L = this.lat_, A = this.A.clone(), B = this.B.clone(); if (L) { A.x = 296 - A.x; B.x = 296 - B.x; } const f = S[c][1](u, v, n, A, B, this); if (L) { v.x = 296 - v.x; n.x = 296 - n.x; }
    if (m.c != c) { m.c = c; m.v.copy(v); m.n.copy(n); m.t = t; } const e = 1 - Math.exp(-Math.max(0, t - m.t) * 9); m.t = t; m.v.lerp(v, e); m.n.lerp(n, e); vt.copy(m.v); nhin.copy(m.n); return giat(this.T, vt, nhin, f);
  }
}
/** ba vòng lượn mặc định, ứng với ba đoạn chậm */
export const VONG = [{ k: .5, a: [70, -12], R: [70, 84], h: [12, 26], cao: 40, rong: 6, an: [4, 5, 6, 7] }, { tam: [114, 46, 182], a: [112, 34], R: [66, 80], h: [10, 12], cao: 44, an: [] }, { tam: [178, 34, 184], a: [-24, -124], R: [84, 84], h: [32, 86], cao: 42, an: [1, 3] }];
/** dãy cảnh mặc định, trận nào cần khác thì đưa canh riêng */
export const canhMacDinh = (doi = {}) => { const C = {
  mo: [-9, (u, v, n) => { v.set(pha(129, 131, u), 4.5, pha(238, 230, em(u))); n.set(149, pha(38, 44, u), 146); return 64; }],
  bung: [-.8, (u, v, n, A, B) => { v.set(122, 24, pha(230, 224, u)); n.lerpVectors(A, B, .5); return 60; }],
  hut: [1.2, (u, v, n) => { v.set(124, pha(40, 38, u), pha(232, 226, u)); n.set(162, 44, 150); return 60; }],
  don: [4, (u, v, n, A, B) => { v.set(122, 17, pha(246, 236, u)); n.lerpVectors(A, B, .5); return 64; }],
  dong: [9, (u, v, n, A, B) => { v.set(174, 18, pha(258, 252, u)); n.lerpVectors(A, B, .5); n.y = Math.min(n.y, 48); return 62; }],
  do: [12.8, (u, v, n) => { v.set(pha(172, 174, u), 10, pha(254, 248, u)); n.set(127, pha(46, 38, em(u)), 180); return 62; }],
  bat: [19, (u, v, n, A, B) => { v.set(pha(174, 170, u), 9, 250); n.set(136, pha(34, 42, em(kep(u * 1.6))), 180); return 62; }],
  ket: [23, (u, v, n, A, B) => { v.set(pha(120, 118, u), 26, pha(258, 252, u)); n.set(pha(148, 176, em(kep(u * 1.5))), 40, 182); return 62; }],
  sap: [25.6, (u, v, n) => { const k = em(u); v.set(pha(117, 119, k), pha(76, 66, k), pha(202, 206, k)); n.set(190, pha(40, 22, k), 184); return 64; }],
  cuoi: [30, (u, v, n) => { const k = em(u); v.set(pha(160, 150, k), pha(9, 12, k), pha(272, 282, k)); n.set(150, pha(26, 40, k), 186); return 62; }] }; return Object.keys({ ...C, ...doi }).map(k => doi[k] ? (typeof doi[k] == 'function' ? [C[k][0], doi[k]] : doi[k]) : C[k]).sort((a, b) => a[0] - b[0]); };
const CANH_ = canhMacDinh();
