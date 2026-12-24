// Chuyển cảnh liền mạch giữa Halcyon và ảo cảnh: nhiễu sóng, đèn tắt từng dãy phố, mưa khựng rồi rơi ngược, trăng nhuộm đỏ, nhà mọc dài.
import { U } from './vatlieu.js';
import { qua, em, pha, theo } from './toan.js';
export class ChuyenCanh {
  constructor(tg, G, am) { this.tg = tg; this.G = G; this.am = am; this.u = 0; this.dich = 0; this.moc = new Set(); this.dat(0); }
  doi(d = 1 - this.dich) { this.dich = d; this.moc.clear(); }
  dat(u) { this.u = u; this.dich = u; this.khung(0); }
  goi(k, f) { if (!this.moc.has(k)) { this.moc.add(k); f(); } }
  khung(dt) { const T = this.tg, toi = this.dich > this.u, chay = Math.abs(this.dich - this.u) > 1e-4; if (chay) { this.u += Math.sign(this.dich - this.u) * dt / 9; if (toi ? this.u >= this.dich : this.u <= this.dich) this.u = this.dich; } const u = this.u, h = T.hau.o, A = this.am;
    // mốc: 0–.15 nhiễu, .08–.55 đèn tắt, .34–.62 mưa khựng và rơi ngược, .45–1 trăng đỏ + nhà mọc
    const B = em(qua(u, .44, .98)); T.B = B; T.anhSang(B); U.uTat.value = u <= .06 ? 1e4 : pha(430, -60, em(qua(u, .06, .56))); T.troi.P.nut = qua(u, .7, 1);
    const dk = chay ? qua(u, .30, .38) * (1 - qua(u, .60, .68)) : 0, ng = chay ? Math.sin(qua(u, .44, .58) * 3.14159) : 0; const toc = pha(1, -1.1 * ng, dk); T.troi.mua.tm.value += dt * toc * (T.muaTi ?? 1); T.troi.mua.dai.value = pha(1, ng > .05 ? -ng : .06, dk) * (.05 + .95 * (T.muaTi ?? 1)); T.troi.mua.luong.value = pha(.07, 1, Math.max(qua(u, .22, .40), 0)); U.uMua.value = pha(.12, 1, qua(u, .25, .42)) * (1 - dk);
    if (chay) { const n = Math.exp(-(((u - .05) / .04) ** 2)) * .8 + Math.exp(-(((u - .43) / .018) ** 2)) + .25 * Math.exp(-(((u - .96) / .02) ** 2)); this.G.nhieu = Math.max(this.G.nhieu, n); this.G.rung = Math.max(this.G.rung, .55 * qua(u, .5, .7) * (1 - qua(u, .85, 1)));
      if (toi) { u > .03 && this.goi('a', () => A.phat('nhieu', { to: .35 })); for (let i = 0; i < 6; i++) u > .1 + i * .07 && this.goi('d' + i, () => { A.phat('cau_dao', { to: .25 + i * .07, cao: .7 - i * .03, vang: .8 }); A.phat('tat_dien', { to: .10 }); }); u > .40 && this.goi('m', () => A.phat('don', { to: .5, cao: .8 })); u > .62 && this.goi('s', () => { A.phat('mo_mat', { to: .8, cao: .7, vang: .9 }); A.phat('sam', { to: .5, cao: .8 }); }); u > .7 && this.goi('c', () => A.phat('cot', { to: .5, cao: .35, vang: .9 })); }
      else { u < .9 && this.goi('n', () => A.phat('don', { to: .4 })); u < .5 && this.goi('n2', () => A.phat('nhieu', { to: .25 })); } }
    // mắt PA07: bay lên cao hoặc trận vào đòn cuối thì mở
    const cao = qua(this.G.p.y, 95, 190) * B, muon = Math.max(cao, (T.matMo || 0) * B); const P = T.troi.P; const cu = P.mo; P.mo = theo(P.mo, muon, muon > P.mo ? 1.5 : .8, dt); if (cu < .08 && P.mo >= .08) A.phat('mo_mat', { to: .5, cao: .55, vang: 1 });
  }
}
