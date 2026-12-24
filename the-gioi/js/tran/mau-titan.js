// Trận mẫu: Titan (Dante) đấu Phantom Limb (Viktor) giữa đại lộ cao ốc. Hai mươi giây có mở, có dồn, có lật kèo, có cú kết; mỗi đòn đều để lại nhà hư.
import { V3, em, ra, vao, kep, pha, qua, bam } from '../toan.js';
import { DAU } from '../dau.js';
import { giat } from './dai.js';
const P = V3, Y = V3(0, 1, 0), M_TI = [1, .42, .14], M_TAY = [.62, 1, .08], _v = V3(), _w = V3(), _u = V3();
const CO = 3.7, CT = 4.2, lo = u => u * u * (2.7 * u - 1.7), bung = u => 1 - (1 - u) ** 4, roiVe = u => { const k = 1 - u; return 1 - k * k * (1 + 2.2 * u * Math.sin(u * 9) * .25); };
export const DAI = 20.6;
// [giây phim, giây trận]. Ngoài ba đoạn chậm ngắn thì chạy nhanh hơn thật một chút; đoạn chậm luôn kết thúc trước cú chạm để đòn lao tới đủ tốc độ
const MOC = [[0, 0], [2.85, 2.85], [3.95, 3.05], [4.19, 3.33], [5.344, 4.62], [6.96, 6.45], [7.42, 6.95], [7.88, 7.52], [8.57, 8.28], [9.265, 9.17], [11.03, 11.12], [12.18, 11.34], [12.497, 11.72], [13.88, 13.2], [15.73, 15.17], [15.95, 15.32], [17.15, 15.52], [22.3, 20.9]];
export const DAI_PHIM = 22;
// v: khoảng giây phim; k: ngắm giữa Titan và bàn tay; a: góc đầu, góc cuối; R: tầm xa hai chiều; rong: cần thêm bao nhiêu khi nhìn ngang; an: toà nhà tạm ẩn vì máy lượn xuyên qua
const VONG = [
  { v: [2.7, 3.97], k: .22, a: [88, -14], R: [68, 82], h: [9, 24], cao: 36, rong: 6, an: [4, 5, 6, 7] },
  { v: [11.0, 12.22], k: .5, tam: P(112, 48, 183), a: [118, 34], R: [66, 80], h: [10, 12], cao: 44, rong: 0, an: [] },
  { v: [15.95, 17.17], k: .5, tam: P(178, 34, 184), a: [-24, -128], R: [84, 84], h: [32, 88], cao: 42, rong: 0, an: [1, 3] }];
export class TranMau {
  constructor(T) { this.T = T; this.tg = T.tg; this.chay_ = 0; this.F = { P: { p: P(), u: 1 }, T: { p: P(), u: 1 } }; this.g = P(); this.may_ = { v: P(), n: P(), c: -1 }; }
  dung() { for (const b of this.an_ || []) this.tg.sap.an_(b, b.van); this.an_ = null; this.vong_ = undefined; if (this.chay_) this.tg.sap.phucHet(); this.chay_ = 0; const c = this.T.c; if (c.tay) { this.T.dangDanh[2] = 0; } }
  batDau() {
    const { T, tg } = this, { ti, tay } = T.c; tg.sap.phucHet(); this.chay_ = 1; this.t = 0; this.i = 0; T.dangDanh[2] = 1; T.tiD = null; delete T.nemL.ti; delete T.nemL.tay; this.nha = tg.pho.nha.filter(b => b.dau); this.giu = 0; this.keo = null; this.cayT = 0; this.may_.c = -1;
    ti.dung = 1; ti.co = ti.coD = CO; tay.co = CT; ti.sang = ti.sangD = .4; ti.huong.set(0, 0, 1); ti.huongD.set(0, 0, 1); this.g.set(147, 0, 116); this.di_ = null; ti.g.copy(this.g); this.F.P.p.set(156, 0, 119); this.F.T.p.set(138, 0, 112); this.F.P.u = this.F.T.u = 1; this.the({ hong: [0, 6.9, 0], nghieng: [0, 0, .5], tayP: [4.6, 5.6, 1.6], tayT: [-4.6, 5.6, 1.6], dau: [0, 0, 0] }, 1);
    for (const f of ['P', 'T']) this.datChan(f); ti.khung(.001); for (const d of ti.D) { d.roi = 0; d.bu = 1; d.v.set(0, 0, 0); } for (let i = 0; i < 40; i++) ti.khung(.033);
    tay.day = null; tay.p.set(158, 47, 199); tay.nen.copy(tay.p); tay.namD = tay.nam = .1; tay.noD = tay.no = 0; tay.quay(P(-.12, .02, -1)); tay.q.copy(tay.qD); tay.sangD = 1.2; tay.bay = 3; this.K = this.kich();
  }
  /* ---- dụng cụ ---- */
  the(o, ngay = 0) { const ti = this.T.c.ti; for (const k in o) { ti.P[k].set(...o[k]); if (ngay) { ti.S[k][0].set(...o[k]); ti.S[k][1].set(0, 0, 0); } } }
  cung(o) { Object.assign(this.T.c.ti.cung, o); }
  /** đưa nắm tay Titan tới một điểm thật ngoài phố */
  tayToi(k, p, c = 420) { const ti = this.T.c.ti; ti.vao(p, _u); ti.P['tay' + k].copy(_u); ti.cung['tay' + k] = c; }
  giatThan(ng, ho = [0, 0, 0]) { const S = this.T.c.ti.S; S.nghieng[1].add(_v.set(...ng)); S.hong[1].add(_v.set(...ho)); S.dau[1].add(_v.set(ng[0] * .5, 0, ng[2] * .5)); }
  datChan(f) { const ti = this.T.c.ti, c = this.F[f]; ti.vao(c.p, _u); const S = ti.S['chan' + f]; S[0].copy(_u); S[1].set(0, 0, 0); ti.P['chan' + f].copy(_u); }
  di(x, z, T, kieu = em) { this.di_ = { a: this.g.clone(), b: P(x, 0, z), t: 0, T, kieu }; }
  buoc(f, x, z, T = .5, cao = 7, manh = .6) { const c = this.F[f]; c.a = c.p.clone(); c.b = P(x, 0, z); c.u = 0; c.T = T; c.h = cao; c.manh = manh; }
  dam(p, manh) { const { T, tg } = this, r = T.r; T.dv.vet.them(p.clone().setY(.03), Y, 15 + 9 * manh, 0, 40); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; tg.sap.bui(_w.copy(p).add(_v.set(Math.cos(a) * 6, 1, Math.sin(a) * 6)), _v.set(Math.cos(a) * 13, 2, Math.sin(a) * 13), 1.8, 5.5, 2.4, .7); } T.dv.vang('gach', p.clone().setY(1), Y, 9, { toc: 13, xoe: .9, co: [.7, 1.9], nguy: .2, song: 5 }); T.giatMay(2, p, P(0, -1, 0), .30 * manh + .1); T.keuManh('dat_ren', p, .55 * manh + .2, .95, 0); T.keu('da_lon', p, .8, .5, { gan: 90, cach: 0 }); this.T.c.ti.S.hong[1].y -= 5 * manh; tg.pho.voKinh(p.clone().setY(8), 34, () => { }); }
  /** cú trúng: chớp, lửa, vòm sóng, khung hình mực, máy giật, khựng lại một nhịp */
  trung(p, h, m, manh, { mau2 = [1, .8, .58], tieng = null, bui = 1, kinh = 40, khung = 0 } = {}) { const { T, tg } = this, r = T.r; T.dungT = Math.max(T.dungT || 0, .05 + .08 * manh); if (manh > .92) tg.dap(p, manh); tg.no.vom(p, 18 + 26 * manh, .24, m === M_TAY ? [.8, 1, .7] : [1, .8, .6], .22); tg.no.no(p, 5 + 6 * manh, m === M_TAY ? [1, .78, .42] : m, h, 1); T.hieu.tha(2, p, null, m, 14 + 16 * manh, .2, 1.5, 0, 0, .08); T.chop(p, m, 200 + 300 * manh, .3, 120); T.chop(p, mau2, 900 * manh + 200, .13, 150); for (let k = 0; k < 60 + 130 * manh; k++) { const a = r() * 6.283, b = r() * 2 - 1, v = 40 + 110 * r(), n = Math.sqrt(1 - b * b); T.hat.tha(p, _v.set(Math.cos(a) * n * v, b * v + 8, Math.sin(a) * n * v).addScaledVector(h, 40), .3 + .8 * r(), k % 3 ? [1, .62, .28] : m, 14, .14 + .3 * r(), 0, 1.6, 1.4); }
    T.dv.vang('da', p, h, 6 + 14 * manh | 0, { toc: 34, xoe: .8, co: [.6, 2.4], nguy: .3, song: 6 }); let n = 0; if (kinh) tg.pho.voKinh(p, kinh * (.6 + .4 * manh), (c, y) => { if (n++ % 3 == 0 && n < 90) T.dv.vang('kinh', P(c.x + c.nx * .3, y, c.z + c.nz * .3), P(c.nx, .2, c.nz), 2, { toc: 14, co: [.4, 1.2], nguy: .2, song: 5 }); }); if (bui) { const d = P(p.x, .5, p.z); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; tg.sap.bui(_w.copy(d).add(_v.set(Math.cos(a) * 9, 1, Math.sin(a) * 9)), _v.set(Math.cos(a) * 24, 2, Math.sin(a) * 24), 2, 7, 2.6, .55); } } tg.chan.phat(P(p.x, .3, p.z), .35 + .6 * manh, m); T.giatMay(2, p, h, .35 + .6 * manh); T.keuManh('nen_to', p, .45 + .55 * manh); if (tieng) { T.keuManh(tieng, p, .5 + .4 * manh, 1, 0); T.keuManh('chem', p, .55 + .5 * manh, 1.04 - .14 * manh, 0); } }
  /** đập vào nhà: bụi trào, gạch kính văng, tiếng sập */
  vaoNha(b, p, R, h, luc, manh) { const { T, tg } = this, r = T.r; tg.sap.thung(b, p, R, h, luc); for (let i = 0; i < 16; i++) tg.sap.bui(_w.copy(p).add(_v.set((r() - .5) * R, (r() - .5) * R * 1.4, (r() - .5) * R)), _v.set((r() - .5) * 18, 4 * r(), (r() - .5) * 18).addScaledVector(h, -(9 + 13 * r())), 2.5, 8, 3.4, .8); T.keuManh('sap_nha', p, .55 + .4 * manh, 1, 0); T.keuManh('vo_kinh_to', p, .4 + .3 * manh, 1, 0); T.giatMay(2, p, h, .5 + .4 * manh); tg.chan.phat(P(p.x, .3, p.z), .4 * manh, [.9, .75, .65]); }
  /** kéo lê hai chân: cày nát mặt đường */
  cay(giay) { this.cayT = giay; }
  /* ---- kịch bản ---- */
  kich() {
    const { T, tg } = this, { ti, tay } = T.c, L = [], at = (t, f) => L.push([t, f]), N = i => this.nha[i], tieng = (t, p, to = .6, cao = 1) => T.keuManh(t, p, to, cao, 0), dich = (x, y, z) => P(x, y, z);
    // 1. mở: Titan giậm hai bước ra giữa đại lộ, bàn tay máy khép từng ngón lại
    at(.15, () => { this.buoc('P', 157, 133, .62, 9, .8); this.di(148, 124, .8); this.the({ tayP: [4.9, 5.2, -1.2], tayT: [-4.6, 5.8, 3.4], nghieng: [.3, .12, .9] }); });
    at(1.0, () => { this.buoc('T', 139, 141, .62, 9, 1); this.di(148, 133, .8); this.the({ tayP: [4.4, 6.0, 3.6], tayT: [-4.9, 5.2, -.8], nghieng: [-.3, -.12, .9] }); tay.namD = 1; tay.tocNam = 5; tay.sangD = 2; tieng('rut_kiem', tay.p, .6, .9); });
    at(1.9, () => { this.the({ tayP: [3.2, 8.2, 3.8], tayT: [-3.0, 8.6, 4.2], nghieng: [0, .15, .7], hong: [0, 6.5, 0] }); });
    // 2. thăm dò: bàn tay lùi lấy đà rồi phóng thẳng, Titan khoanh tay đỡ, trượt lùi cày nát đường
    at(2.55, () => { tay.toi(P(160, 52, 214), .55, bung); tay.quay(P(-.16, -.05, -1), Y, 9); this.the({ tayP: [-.9, 10.4, 4.3], tayT: [.9, 9.6, 4.6], hong: [0, 6.1, -.3], nghieng: [0, 0, .9] }); this.cung({ tayP: 130, tayT: 130, hong: 60, nghieng: 60 }); });
    at(3.12, () => { tay.toi(P(149, 41, 160), .20, vao); tieng('lao_toi', tay.p, .7); });
    at(3.05, () => tieng('vut_kiem', tay.p, .9, .85));
    at(3.32, () => { const p = P(148.5, 40, 150); this.trung(p, P(0, 0, -1), M_TAY, .85, { tieng: 'choang' }); this.di(147, 117, .55, bung); this.cay(.5); this.giatThan([0, 0, -13], [0, -6, -5]); this.the({ hong: [0, 5.6, -.2], nghieng: [0, 0, 1.2] }); tay.toi(P(156, 58, 188), .5, bung, P(0, 6, 0)); tay.tocQ = 5; });
    at(3.36, () => { ti.vang(P(148, 42, 146), 11, 26, .9, P(0, .3, -.4)); });
    // 3. Titan đáp trả: vung ngang cả thân, hụt, nắm đấm xuyên thủng toà bên đông
    at(3.95, () => { this.buoc('T', 146, 139, .42, 6, .8); this.di(152, 131, .5); this.the({ tayP: [6.2, 9.4, -4.6], tayT: [-3.4, 9.2, 4.4], nghieng: [.7, -.75, -.3], hong: [.3, 6.2, 0] }); this.cung({ tayP: 90, nghieng: 70, tayT: 70 }); tay.toi(P(170, 48, 168), .42, em); });
    at(4.50, () => { this.the({ nghieng: [1.3, .75, 1.3], hong: [1.1, 6.3, .6] }); this.cung({ nghieng: 260, hong: 160 }); this.tayToi('P', P(188, 42, 150), 520); tieng('lao_toi', P(170, 44, 145), .8, .8); });
    at(4.36, () => tieng('vut_kiem', P(170, 44, 145), .8, .6));
    at(4.53, () => { tay.toi(P(150, 74, 182), .26, bung, P(-6, 0, 6)); tay.quay(P(.1, -.55, -1), Y, 8); });
    at(4.62, () => { const p = P(182, 42, 150); this.trung(p, P(1, 0, .1), M_TI, .8, { bui: 0, khung: .9 }); this.vaoNha(N(5), p, 13, P(1, -.05, .15).normalize(), 30, 1); });
    at(5.35, () => { this.the({ tayP: [5.4, 6.8, 4], nghieng: [.2, .2, .5], hong: [0, 6.6, 0] }); this.cung({ tayP: 150, nghieng: 45, hong: 40 }); this.vaoNha(N(5), P(181, 36, 153), 8, P(-.9, -.2, 0), -17, .45); });
    // 4. bàn tay chớp thời cơ: ba đấm liền, mỗi đấm Titan bật một nhịp
    at(5.95, () => { tay.toi(P(164, 58, 178), .28, em); tay.quay(P(-.4, -.25, -.9), Y, 12); });
    const dam3 = (t, tu, toi, h, manh, ng, ho, lui, cao) => { at(t - .15, () => { tay.quay(h, Y, 26); tay.toi(toi.clone().addScaledVector(h, -6.5), .15, vao); tieng('lao_toi', tay.p, .45, 1.15); }); at(t - .27, () => tieng('vut_kiem', tay.p, .75, 1)); at(t, () => { this.trung(toi, h, M_TAY, manh, { tieng: 'choang', kinh: 34, khung: .8, bui: manh > .6 }); ti.vang(toi, 10 + 4 * manh, 30, 1.1, h); this.cung({ nghieng: 70, hong: 60, tayP: 70, tayT: 70 }); this.giatThan(ng, ho); if (lui) { this.di(lui[0], lui[1], .34, bung); this.cay(.25); } }); at(t + .07, () => tay.toi(tu, .30, bung)); };
    dam3(6.45, P(166, 48, 170), P(151, 42, 141), P(-.42, -.10, -.9).normalize(), .55, [-6, -.5, -13], [-1, -3, -4], [150, 125]);
    dam3(6.95, P(172, 44, 160), P(158, 48, 136), P(-.80, -.04, -.6).normalize(), .6, [-17, 3, -6], [-5, -3, -2], [145, 122]);
    at(7.0, () => { this.buoc('T', 132, 119, .3, 4, .6); });
    dam3(7.52, P(158, 82, 158), P(147, 54, 133), P(-.30, -.80, -.52).normalize(), .9, [-3, 0, 15], [0, -17, -2], [145, 119]);
    at(7.52, () => { this.dam(P(136, 0, 122), .9); this.dam(P(154, 0, 124), .9); });
    at(7.55, () => { this.the({ tayP: [5.8, 4.4, 2], tayT: [-5.8, 4.4, 2.4], nghieng: [0, 0, 2.0], hong: [0, 4.6, 0], dau: [0, -.5, .8] }); });
    // 5. dồn ép: túm ngực, lao dọc đại lộ, đóng Titan vào toà bên tây; nửa trên toà nhà gãy, đổ xuống đầu
    at(8.0, () => { tay.namD = 0; tay.tocNam = 14; tay.quay(P(0, -.12, -1), Y, 14); tay.toi(P(150, 44, 146), .26, vao); });
    at(8.28, () => { tay.namD = .62; this.trung(P(147, 42, 131), P(0, 0, -1), M_TAY, .5, { tieng: 'choang', kinh: 0, bui: 0 }); this.giu = 1; });
    at(8.55, () => { tieng('lao_toi', tay.p, .9, .8); const d = P(-.52, 0, .85).normalize(); ti.huongD.copy(d).negate(); tay.quay(P(-.9, -.05, .42), Y, 9); this.di(119.5, 180, .62, u => u * u * (1.6 - .6 * u)); this.cay(.6); this.the({ tayP: [5.2, 11.4, 2.6], tayT: [-5.2, 11.4, 2.6], nghieng: [0, 0, -1.4], hong: [0, 5.7, 0] }); });
    at(9.17, () => { const p = P(115, 42, 180); this.trung(p, P(-1, 0, .1), M_TAY, 1, { kinh: 52, tieng: 'choang' }); T.hen(.25, () => tieng('loat_ten', p, .6, .9)); this.vaoNha(N(2), p, 17, P(-1, -.05, .1).normalize(), 34, 1); this.giu = 0; ti.vang(P(120, 46, 180), 20, 24, 1.6, P(.7, .3, 0)); this.giatThan([0, 0, -10], [0, -5, 0]); this.the({ tayP: [6.4, 8.8, .6], tayT: [-6.4, 8.0, .4], nghieng: [.2, 0, -1.1], hong: [0, 4.6, .4], dau: [0, -.6, .8] }); this.cung({ hong: 30, nghieng: 30, tayP: 30, tayT: 30 }); tay.toi(P(150, 58, 184), .5, bung, P(0, 6, 0)); tay.namD = .3; tay.quay(P(-1, -.35, -.05), Y, 6); });
    at(9.4, () => { tg.sap.gay(N(2), 47, P(1, 0, .08).normalize(), { toc: .55, nga: .60 }); const g = tg.sap.nhom[tg.sap.nhom.length - 1]; if (g) { g.can = ti.J.dau; g.canR = 14; g.canOk = () => this.t > 11.70; g.khiVa = () => { const p = ti.J.dau.clone(); T.keuManh('chem', p, .8, .7, 0); T.dungT = .09; T.keuManh('sap_nha', p, 1, .9, 0); T.keuManh('nen_to', p, .8, .8); T.giatMay(2, p, P(0, -1, 0), .9); this.giatThan([4, 0, 9], [0, -20, 0]); this.the({ hong: [0, 3.9, .6], nghieng: [.4, 0, 2.2], dau: [0, -1, .9], tayP: [4.6, 3.4, 3.4], tayT: [-5, 3.2, 3] }); ti.vang(p, 16, 22, 1.8, P(.4, -.2, .3)); for (let i = 0; i < 20; i++) tg.sap.bui(_w.copy(p).add(_v.set((T.r() - .5) * 26, (T.r() - .3) * 12, (T.r() - .5) * 26)), _v.set((T.r() - .5) * 22, 3, (T.r() - .5) * 22), 2.5, 8, 3, .8); this.dam(this.F.P.p, .7); }; g.khiDat = p => { T.keuManh('sap_nha', p, 1, .8, 0); T.keuManh('dat_ren', p, .9, .8, 0); T.giatMay(2, p, P(0, -1, 0), .8); T.dungT = .04; tg.chan.phat(p, .9, [.9, .75, .65]); }; } tieng('sap_nha', P(118, 50, 180), .7, .75); });
    at(10.2, () => { tay.toi(P(164, 72, 176), .9, em); tay.quay(P(-1, -.8, .05), Y, 4); tay.namD = .15; });
    // 6. im: bụi phủ, bàn tay bổ xuống kết liễu, hai tay đá thò lên bắt gọn
    at(12.0, () => { ti.sangD = 1.8; this.the({ hong: [0, 4.4, 1], nghieng: [0, 0, 1.6], tayP: [3.4, 5.6, 4], tayT: [-3.4, 5.6, 4] }); ti.huongD.set(1, 0, .05).normalize(); T.keu('da_lon', ti.J.nguc, 1, .4, { gan: 120 }); });
    at(12.55, () => { tay.toi(P(166, 88, 178), .42, bung); tay.namD = 1; tay.tocNam = 16; tay.sangD = 3; tieng('rut_kiem', tay.p, .95, .8); });
    at(12.93, () => tieng('vut_kiem', tay.p, 1, .75));
    at(13.0, () => { tay.quay(P(-.80, -.62, .03).normalize(), Y, 22); tay.toi(P(141.5, 44, 180), .20, vao); tieng('lao_toi', tay.p, 1, .9); this.the({ tayP: [2.4, 10.2, 6.2], tayT: [-2.4, 10.2, 6.2], nghieng: [0, 0, 1.1], hong: [0, 6.0, .4] }); this.cung({ tayP: 380, tayT: 380, hong: 90, nghieng: 90 }); });
    at(13.2, () => { const p = P(139, 41, 180); this.trung(p, P(-.7, -.7, 0), M_TI, .95, { mau2: [.7, 1, .3], tieng: 'choang' }); this.giatThan([0, 0, -7], [0, -6, 0]); this.cay(.2); this.giu = 2; this.thoi(P(134, 8, 180)); tg.sap.thoi(P(140, 34, 182), 62, 52); T.hen(.12, () => tieng('loat_ten', p, .7, .85)); });
    at(13.25, () => { this.buoc('P', 131, 170, .3, 3, .5); });
    // 7. lật kèo: bẻ quặt, xoay cả thân, nhấc bổng rồi quật thẳng vào toà bên đông
    at(13.95, () => { this.buoc('T', 146, 193, .55, 8, .9); this.di(138, 181, .7); this.the({ tayP: [2.6, 14.4, -1.6], tayT: [-2.2, 14.8, -1.2], nghieng: [0, .1, -1.5], hong: [0, 6.9, -.2] }); this.cung({ tayP: 60, tayT: 60, nghieng: 40, hong: 50 }); this.lat = 1; tieng('lao_toi', tay.p, .5, .6); });
    at(14.85, () => { this.buoc('P', 158, 172, .30, 6, 1); this.di(151, 182, .34, vao); tieng('lao_toi', tay.p, 1, .75); });
    at(14.98, () => { this.the({ tayP: [2.6, 7.6, 7.6], tayT: [-2.2, 7.8, 7.8], nghieng: [0, 0, 2.6], hong: [0, 5.6, .8] }); this.cung({ tayP: 330, tayT: 330, nghieng: 220, hong: 120 }); this.lat = 2; tieng('vut_kiem', tay.p, 1, .6); });
    at(15.17, () => { const p = P(183, 34, 184), b = N(6); this.trung(p, P(1, -.2, 0), M_TI, 1, { mau2: [.7, 1, .3], kinh: 60, tieng: 'choang' }); T.hen(.2, () => tieng('loat_ten', p, .6, .75)); this.vaoNha(b, p, 18, P(1, -.1, 0), 38, 1); this.giu = 0; this.lat = 0; tay.toi(P(196, 20, 184), .35, bung); tay.noD = .9; tay.sangD = .35; tay.namD = .1; T.dungT = .16; });
    at(15.55, () => { const g = tg.sap.sap(N(6), 30, P(-1, 0, .12).normalize(), { nghieng: .30 }); tieng('sap_nha', P(190, 40, 184), 1, .78); g.khiDat = p => { T.keuManh('sap_nha', p, 1, .7, 0); T.keuManh('dat_ren', p, 1, .7, 0); T.giatMay(2, p, P(0, -1, 0), 1); tg.chan.phat(p, 1.1, [.9, .75, .65]); }; this.the({ tayP: [4.8, 6.2, 2.6], tayT: [-4.6, 6.4, 2.2], nghieng: [0, .1, 1.0], hong: [0, 6.3, 0] }); this.cung({ tayP: 26, tayT: 26, nghieng: 22, hong: 22 }); });
    at(16.3, () => { tay.quay(P(-.28, .55, .78), P(0, .8, -.6), 5); tay.noD = .35; tay.toi(P(174, 9, 202), .9, vao); this.buoc('P', 146, 168, .8, 5, .6); this.di(140, 181, 1.0); });
    // 8. kết: bụi tràn phố, Titan thẳng lưng trong khói, đá vụn bay về vá lại vai
    at(15.4, () => { ti.sangD = .9; });
    at(18.0, () => { ti.sangD = 1.1; tay.namD = .85; tay.tocNam = 1.4; tay.sangD = .8; this.the({ tayP: [4.9, 5.4, 1.2], tayT: [-4.9, 5.4, 1.2], nghieng: [0, 0, .3], hong: [0, 7.1, 0], dau: [0, .3, .2] }); ti.huongD.set(.45, 0, .9).normalize(); T.keu('da_lon', ti.J.nguc, 1, .4, { gan: 120 }); });
    return L.sort((a, b) => a[0] - b[0]);
  }
  /** cú bắt thổi bụi dạt ra ngoài */
  thoi(p) { for (const c of this.tg.no.L) { const d = _v.subVectors(c.p, p), l = d.length(); if (l < 60) c.v.addScaledVector(d.multiplyScalar(1 / (l + .1)), 30 * (1 - l / 60)); } }
  khung(d, dt) {
    this.t += d; const { T, tg, t } = this, { ti, tay } = T.c; while (this.i < this.K.length && this.K[this.i][0] <= t) this.K[this.i++][1]();
    if (this.di_) { const k = this.di_; k.t += d; const u = kep(k.t / k.T), cu = _w.copy(this.g); this.g.lerpVectors(k.a, k.b, k.kieu(u)); if (this.cayT > 0) { this.cayT -= d; const e = _v.subVectors(this.g, cu); for (const f of ['P', 'T']) if (this.F[f].u >= 1) this.F[f].p.add(e); if (T.r() < d * 46) { const f = this.F[T.r() < .5 ? 'P' : 'T'].p; T.dv.vet.them(f.clone().setY(.03), Y, 9, 0, 40); tg.sap.bui(f.clone().setY(1), P((T.r() - .5) * 12, 5 * T.r(), (T.r() - .5) * 12), 2, 6, 2.6, .8); T.dv.vang('gach', f.clone().setY(1), Y, 4, { toc: 15, xoe: 1, co: [.8, 2.2], nguy: .2, song: 5 }); } } if (u >= 1) { this.di_ = null; this.cayT = 0; } }
    ti.g.copy(this.g); ti.huong.lerp(ti.huongD, 1 - Math.exp(-d * 3.4)).setY(0).normalize(); for (const f of ['P', 'T']) { const c = this.F[f]; if (c.u < 1) { c.u = Math.min(1, c.u + d / c.T); const u = c.u, k = u * u * (3 - 2 * u); c.p.lerpVectors(c.a, c.b, k); c.p.y = c.h * (u < .55 ? em(u / .55) : 1 - ((u - .55) / .45) ** 2.4); if (c.u >= 1) { c.p.y = 0; this.dam(c.p, c.manh); } } this.datChan(f); } ti.khung(d);
    // bàn tay đang túm ngực Titan, hoặc đang bị hai tay Titan ghì lấy
    if (this.giu == 1) { const h = tay.huong(_v); tay.day = null; tay.p.copy(ti.J.nguc).addScaledVector(h, -9.5); tay.nen.copy(tay.p); } else if (this.giu == 2) { _w.copy(ti.J.tayP).lerp(ti.J.tayT, .5); const k = this.lat ? 0 : 1; if (this.lat == 1) tay.quay(P(-.75, .5, .1), Y, 7); if (this.lat == 2) tay.quay(P(1, -.35, 0), Y, 30); tay.day = null; tay.p.copy(_w).add(_v.set(Math.sin(t * 61), Math.sin(t * 73), Math.sin(t * 53)).multiplyScalar(.45 * k)); tay.nen.copy(tay.p); if (k && T.r() < d * 30) T.hat.lua(_w, _v.set(.6, .6, T.r() - .5), 14, 26, [.8, 1, .4], 1); }
    tg.den(ti.J.nguc.x, ti.J.nguc.y, ti.J.nguc.z, 360 * ti.sang, 130 * ti.sang, 40 * ti.sang, 60, .004, 3); tg.den(tay.p.x, tay.p.y, tay.p.z, 46 * tay.sang, 74 * tay.sang, 8 * tay.sang, 60, .004, 3);
    if (t > DAI) this.xong && this.xong();
  }
  /** bản phim: giây trong phim ứng với giây trong trận. Cú đòn rơi đúng phách bài 130 nhịp, trước hoặc sau cú lớn thì chậm lại để máy lượn vòng */
  gio(v) { let i = 1; while (i < MOC.length - 1 && v > MOC[i][0]) i++; const [a, x] = MOC[i - 1], [b, y] = MOC[i]; return x + (y - x) * (v - a) / (b - a); }
  /** máy quay của bản phim ở giây v: trong đoạn chậm thì lượn vòng quanh chỗ hai Core chạm nhau, ngoài ra dùng máy của trận */
  mayPhim(v, vt, nhin) {
    const q = VONG.find(q => v >= q.v[0] && v < q.v[1]); if (q != this.vong_) { const S = this.tg.sap; for (const b of this.an_ || []) if (!S.nha.has(b)) S.an_(b, b.van); this.an_ = q ? q.an.map(i => this.nha[i]).filter(b => !S.nha.has(b)) : []; for (const b of this.an_) S.an_(b, 99); this.vong_ = q; } if (!q) return this.may(vt, nhin);
    const { ti, tay } = this.T.c, u = (v - q.v[0]) / (q.v[1] - q.v[0]), k = u * .45 + em(u) * .55, f = q.tam ? _w.copy(q.tam) : _w.copy(ti.J.nguc).lerp(tay.p, q.k), a = pha(q.a[0], q.a[1], k) * Math.PI / 180;
    vt.set(f.x + Math.sin(a) * q.R[0], pha(q.h[0], q.h[1], k), f.z + Math.cos(a) * q.R[1]); nhin.copy(f); const d = Math.hypot(vt.x - f.x, vt.z - f.z); return kep(2 * Math.atan((q.cao + q.rong * Math.abs(Math.sin(a))) / d) * 180 / Math.PI, 46, 92);
  }
  /** máy quay của trận mẫu: mười cảnh, cảnh nào cũng giữ đủ lâu để thấy hết đòn */
  may(vt, nhin) {
    const t = this.t, { ti, tay } = this.T.c, m = this.may_, ng = _w.copy(ti.J.nguc), C = [[0, 2.5], [2.5, 4.35], [4.35, 5.9], [5.9, 8.45], [8.45, 9.9], [9.9, 12.35], [12.35, 14.4], [14.4, 15.46], [15.46, 17.7], [17.7, 99]]; const c = C.findIndex(q => t < q[1]), u = kep((t - C[c][0]) / (Math.min(C[c][1], DAI) - C[c][0])); let f = 60; const v = P(), n = P();
    if (c == 0) { v.set(pha(129, 131, u), 4.5, pha(236, 229, em(u))); n.set(149, pha(36, 40, u), 140); f = 64; }
    else if (c == 1) { v.set(122, 24, pha(226, 220, u)); n.copy(ng).lerp(tay.p, .40); n.y -= 6; f = 58; }
    else if (c == 2) { v.set(124, pha(40, 38, u), pha(230, 225, u)); n.set(164, 42, 150); f = 58; }
    else if (c == 3) { v.set(121, 17, pha(214, 207, u)); n.copy(ng).lerp(tay.p, .28); n.y -= 4; f = 62; }
    else if (c == 4) { v.set(174, 18, pha(256, 250, u)); n.copy(ng).lerp(tay.p, .25).setY(40); f = 60; }
    else if (c == 5) { v.set(pha(172, 174, u), 10, pha(254, 248, u)); n.set(129, pha(44, 34, em(u)), 180); f = 62; }
    else if (c == 6) { v.set(pha(172, 169, u), 9, 246); n.set(134, pha(30, 40, em(kep(u * 1.6))), 180); f = 60; }
    else if (c == 8) { const k = em(qua(t, 15.5, 17.7)); v.set(pha(117, 119, k), pha(76, 66, k), pha(202, 206, k)); n.set(190, pha(40, 22, k), 184); f = 64; }
    else if (c == 9) { const k = em(qua(t, 17.7, DAI)); v.set(pha(166, 160, k), pha(9, 12, k), pha(268, 278, k)); n.set(pha(161, 158, k), pha(19, 27, k), 186); f = 60; }
    else { const k = em(qua(t, 17.6, DAI)); v.set(pha(128, 141, k), pha(24, 10, k), pha(284, 266, k)); n.set(pha(pha(148, 170, em(qua(t, 14.6, 15.8))), 160, k), pha(37, 30, k), 182); f = pha(58, 60, k); }
    if (m.c != c) { m.c = c; m.v.copy(v); m.n.copy(n); m.t = t; } const e = 1 - Math.exp(-Math.max(0, t - m.t) * 9); m.t = t; m.v.lerp(v, e); m.n.lerp(n, e); vt.copy(m.v); nhin.copy(m.n); return giat(this.T, vt, nhin, f);
  }
}
