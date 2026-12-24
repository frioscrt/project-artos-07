// Khung chung của mọi trận: đồng hồ vòng lặp, kịch bản đòn, chớp sáng, rung máy theo khoảng cách, đòn nhắm vào Gale.
import * as THREE from 'three';
import { V3, kep, theo, ngau } from '../toan.js';
const _v = V3(), _w = V3();
export class Tran {
  constructor(tg, { so, tam, cho, T, xa = 170 }) { this.tg = tg; this.so = so; this.tam = tam; this.cho = cho; this.T = T; this.xa = xa; this.t = 0; this.vong = 0; this.i = 0; this.K = []; this.G = new THREE.Group(); this.G.visible = false; tg.S.add(this.G); this.r = ngau(so * 101 + 7); this.chop_ = []; this.hien = 0; this.y = 0; this.nghi = 0; this.nguyTi = 0; this.f = {}; }
  /** kịch bản: danh sách [giây, hàm], hàm nhận chính trận này */
  kich(L) { this.K = L.slice().sort((a, b) => a[0] - b[0]); }
  khung(dt, G) { const B = this.tg.B, d = G.p.distanceTo(this.tam); this.d = d; const h = B > .72 && !this.tg.hon?.chay_ && d < this.tam_() * (this.hien ? 1.12 : 1); if (!h) { if (this.hien) { this.hien = 0; this.G.visible = false; this.lai(); } return; } if (!this.hien) { this.hien = 1; this.G.visible = true; this.t = 0; this.i = 0; this.lai(); }
    // càng gần càng nguy hiểm; mỗi đợt 5–10 giây rồi nghỉ
    this.y = Math.max(0, this.y - dt * .12); const che = G.che == 'lua' ? 1.7 : 1; this.nguyTi = kep((62 - d) / 40) * che; this.dtc = dt; this.xo_(dt); this.t += dt; while (this.i < this.K.length && this.K[this.i][0] <= this.t) { this.K[this.i++][1](this); } if (this.t >= this.T) { this.t -= this.T; this.i = 0; this.vong++; this.lai(); }
    this.dien(dt, G); for (let i = this.chop_.length - 1; i >= 0; i--) { const c = this.chop_[i]; c.t += dt; if (c.t > c.T) { this.chop_.splice(i, 1); continue; } const k = (1 - c.t / c.T) ** 2; this.tg.den(c.p.x, c.p.y, c.p.z, c.m[0] * k, c.m[1] * k, c.m[2] * k, c.tam, .012); } }
  /** ngoài tầm này trận ngủ hẳn, khỏi tốn máy */
  tam_() { return (this.xa > 200 ? 330 : 150) * (this.tg.muc.it ? .72 : 1); }
  dien() { } lai() { }
  chop(p, m, manh = 1, T = .3, tam = 16) { this.chop_.push({ p: p.clone(), m: m.map(x => x * manh), T, tam, t: 0 }); }
  rung(p, to) { const G = this.tg.gale, d = p.distanceTo(G.p); G.rung = Math.min(1, G.rung + to * kep(1 - d / 75) ** 1.5); }
  keu(t, p, to = .8, cao = 1, o = {}) { this.tg.am.phat(t, { p, to, cao, gan: 9, ...o }); }
  get dv() { return this.tg.danvo; } get hieu() { return this.tg.hieu; } get hat() { return this.tg.danvo.hat; }
  /** dư chấn từ trận khác xô tới: cả trận bật lùi một nhịp rồi về chỗ */
  xo(h, k) { if (!this.hien || this.tam_kin) return; this.xoV = (this.xoV || V3()).addScaledVector(h, 26 * k); this.xoP = this.xoP || V3(); this.tg.hon.chay_ || this.keu('gio_giat', this.tam, .7 * k, .6, { gan: 40 }); }
  xo_(dt) { if (!this.xoV) return; const { xoV: v, xoP: p } = this; v.addScaledVector(p, -60 * dt).multiplyScalar(Math.exp(-dt * 6)); p.addScaledVector(v, dt); this.G.position.copy(p); }
  /** cú va chạm: tia lửa, chớp, vòng sóng, tiếng */
  va(p, n, to = 1, m = [1, .75, .45], tieng = 'xich_va') { this.hat.lua(p, n, 22 * to + 6 | 0, 6 + 5 * to, m, .8); this.hieu.tha(2, p, null, m, .5 + .9 * to, .22, 2.2); this.hieu.tha(1, p, n, m, 1.2 + 1.5 * to, .35, .5 * to); this.chop(p, m, 18 * to, .22, 9 + 6 * to); this.rung(p, .16 * to); if (to >= 1.7 && this.so < 7) this.tg.chan.phat(p, kep(.22 + .16 * to, 0, .85), m); tieng && this.keu(tieng, p, .5 + .4 * to); }
  /** nện vào tường hay đường: nứt, bụi, mảnh văng, kính gần đó vỡ */
  nen(p, n, to = 1, o = {}) { const dv = this.dv; dv.vet.them(p, n, 1.1 * to + .3, 0, 46); this.hat.bui(p, 7 + 6 * to | 0, .7 * to + .3, [.42, .39, .37], 1.6 + to, .55, 3); const q = _w.copy(p).addScaledVector(n, .2).clone(); dv.vang('davun', q, n, 8 + 10 * to | 0, { toc: 5 + 4 * to, xoe: .75, co: [.05, .20 + .12 * to], nguy: .5, song: 20 }); if (to > .7) dv.vang('gach', q, n, 3 + 4 * to | 0, { toc: 6 + 3 * to, xoe: .6, co: [.15, .3], nguy: 1, song: 20 }); this.tg.pho.voKinh(p, 2.2 + 2.6 * to, (c, y) => { dv.vang('kinh', V3(c.x + c.nx * .1, y, c.z + c.nz * .1), _v.set(c.nx, .1, c.nz), 16, { toc: 5, co: [.05, .26], nguy: .4, song: 18 }); this.keu('kinh', V3(c.x, y, c.z), .7, 1, { cach: .06 }); }); this.keu(to > .8 ? 'da_lon' : 'da', p, .5 + .4 * to, 1.1 - .2 * to); this.rung(p, .28 * to); if (to > .95 && this.so < 7) this.tg.chan.phat(p, kep(.25 * to, 0, .8), [.9, .6, .5]); }
  /** vật tự chế (xích, tia, lưỡi) lao vào Gale: tự khai để Gale biết mà né; chạm là trúng */
  dam(p, v, bk, to = .5, o = {}) { const G = this.tg.gale, rel = _v.copy(v).sub(G.v), s2 = rel.lengthSq(); _w.copy(G.p).sub(p); const d = _w.length(); if (s2 > 9) { const tt = _w.dot(rel) / s2; if (tt > 0 && tt < 1.6) { const c = _w.clone().addScaledVector(rel, -tt).length(); if (c < bk + 1) this.dv.nhamVao.push({ tt, c, d, v: v.clone(), p }); } if (tt < 0 && d < bk + 2.6 && !o.k?.qua) { if (o.k) o.k.qua = 1; G.suot({ p, bk, D: { chat: o.t || 'xich' } }, d); } } if (d < bk + G.bk) return G.trung(v, to); return false; }
}
