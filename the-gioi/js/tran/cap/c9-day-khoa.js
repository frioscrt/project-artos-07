// Twin Bond đấu Unlock: sợi chỉ đỏ căng giữa hai viên đá cắt ngọt cả toà nhà, chiếc chìa khổng lồ mở khoá bất cứ thứ gì nó chạm tới.
import { V3, em, ra, vao, kep, pha, bam } from '../../toan.js';
import { bung, canhMacDinh, VONG } from './chung.js';
const P = V3, _v = V3(), Y = V3(0, 1, 0);
export default {
  k: ['day', 'khoa'], ten: 'Twin Bond đấu Unlock', lat: 1, den: [220, 240],
  viA: (Q, c) => c.day.D[0].p.clone().lerp(c.day.D[1].p, .5), viB: (Q, c) => c.khoa.p,
  don(Q, c) { for (const d of c.day.D) d.m.scale.setScalar(1); c.day.quan = 0; c.day.rung = 0; for (const o of c.khoa.O) o.t = 99; },
  dau(Q, c) { const y = c.day, k = c.khoa; for (const d of y.D) d.m.scale.setScalar(6.5); y.dat(0, Q.q(120, 96, 120)); y.dat(1, Q.q(176, 108, 120)); y.chung = y.chungD = 14; y.rung = 0; y.quan = 0; y.day_ = .95; y.sang = y.sangD = 1.6; k.co = 12.5; k.day = null; k.p.copy(Q.q(150, 80, 150)); k.nen.copy(k.p); k.d.set(0, -1, 0); k.dD.copy(k.d); k.goc = k.gocD = 0; k.toc = 6; k.sang = k.sangD = .8; for (const o of k.O) o.t = 99; Q.quan_ = 0; },
  kich(Q, c) {
    const { T, tg } = Q, y = c.day, k = c.khoa, at = (x, f, d) => Q.at(x, f, d), q = (...a) => Q.q(...a), h = (...a) => Q.h(...a), MD = Q.mA, MK = Q.mB, ho = ['choang', 'chem'];
    const hai = (a, b, T_, ki = em) => { y.toi(0, a, T_, ki); y.toi(1, b, T_, ki); }, cang = (r = 8) => { y.chungD = 0; y.chung = Math.min(y.chung, 3); y.rung = r; }, dam = (p, d, T_, toc = 26) => { k.toi(p, T_, vao); k.toc = toc; k.dD.copy(d); }, thu = (p, d, T_) => { k.toi(p, T_, em); k.toc = 11; k.dD.copy(d); }, van = (n = 1) => { k.gocD += 6.283 * n; Q.keu('khoa', k.p, .9, .7); Q.keu('rut_kiem', k.p, .6, .7); };
    // mở: hai viên đá kéo sợi chỉ từ trên trời xuống, chìa xoay một vòng
    at(-8.6, () => { hai(q(122, 58, 150), q(176, 46, 142), 2.0, em); k.toi(q(150, 46, 170), 1.6, em); }); at(-6, () => { van(1); k.lo(k.p.clone().add(P(0, -14, -14)), h(0, .1, 1), 11, 1.8); }); at(-4.6, () => { cang(5); Q.keu('ngan', k.p, .7, 1.1); });
    // chậm: chỉ căng như dây cung, chìa giơ ngang rồi bổ thẳng vào
    at(-2.9, () => { hai(q(122, 48, 150), q(178, 44, 148), .4, em); y.chungD = 0; thu(q(152, 66, 180), h(.05, -.4, -.9), .4); k.gocD += 3.14; }); Q.da(0, () => k.p, .95, .85); at(0, () => dam(q(150, 52, 166), h(0, -.35, -.95), .22, 30), -.22);
    at(0, () => { const p = q(150, 45, 150); Q.cu(p, h(0, 0, -1), MD, .95, { t: ho }); y.rung = 16; y.sang = 5; k.lo(p, h(0, 0, 1), 12, .8); k.toi(q(150, 60, 184), .4, bung); k.dD.copy(h(.2, -.9, .4)); });
    // chỉ quét ngang như lưỡi cưa, cắt phạt nóc toà nhà
    at(1.4, () => { hai(q(166, 62, 124), q(166, 50, 196), .35, em); }); Q.da(2.5, () => y.D[0].p, .9, 1); at(2.5, () => { hai(q(190, 47, 124), q(190, 44, 172), .24, vao); cang(4); k.toi(q(140, 34, 176), .25, bung); }, -.24);
    at(2.5, () => { const p = q(182, 46, 148); Q.cu(p, h(1, 0, 0), MD, .85, { bui: 0, t: ['chem', 'choang'] }); T.hat.lua(p, h(-1, .3, 0), 90, 80, [1, .4, .3], 1); tg.sap.gay(Q.N(5), 45, h(1, 0, -.1), { toc: .5, nga: .5 }); Q.keu('sap_nha', p, .9, .9); Q.keu('vo_kinh_to', p, .8, 1); hai(q(208, 50, 124), q(196, 58, 182), .3, bung); }); at(3.6, () => { hai(q(126, 60, 140), q(172, 40, 146), .5, em); y.chungD = 6; });
    // ba nhịp đâm, chỉ căng chéo đỡ từng nhịp
    [[5, 124, 58, 144, 174, 36, 146, 140, 50, 170, .3, -.1, -.9, .5], [6, 124, 34, 138, 172, 58, 140, 164, 50, 164, -.5, -.05, -.85, .6], [7, 126, 40, 130, 170, 40, 130, 148, 76, 154, 0, -.8, -.6, .9]].forEach(([x, a, b, e, a2, b2, e2, X, yy, z, u, v, w, m]) => { at(x - .85, () => { hai(q(a, b, e), q(a2, b2, e2), .25, em); y.chungD = 0; thu(q(X, yy + 4, z + 14), h(-u, .3, -.7), .24); k.gocD += 3.14; }); Q.da(x, () => k.p, .6, 1.1); at(x, () => dam(q(X, yy, z), h(u, v, w), .15, 36), -.15); at(x, () => { const p = q((a + a2) / 2, (b + b2) / 2, (e + e2) / 2); Q.cu(p, h(u * .4, 0, -1), MK, m, { t: ho, kinh: 32 }); y.rung = 10 + 10 * m; y.sang = 4; k.lo(p, h(0, .1, 1), 6 + 5 * m, .5); hai(q(a, b + 4, e - 8), q(a2, b2 + 4, e2 - 8), .3, bung); k.toi(q(X, yy + 6, z + 12), .3, bung); }); });
    // chỉ quấn lấy chìa, giật văng vào toà nhà
    at(8.1, () => { thu(q(150, 58, 162), h(0, -1, .05), .35); hai(q(134, 66, 160), q(168, 34, 164), .4, em); y.chungD = 2; Q.quan_ = 1; Q.keu('lao_toi', k.p, .7, 1); }); at(9.1, () => { cang(8); Q.keu('chem', k.p, .7, 1.1); T.giatMay(2, k.p, Y, .35); k.toi(q(162, 66, 162), .42, em); hai(q(148, 78, 164), q(178, 46, 160), .42, em); }); Q.da(11, () => k.p, 1, .75); at(11, () => { k.toi(q(121, 52, 180), .36, vao); k.toc = 14; k.dD.copy(h(-.6, -.75, .1)); hai(q(118, 72, 182), q(144, 40, 176), .36, vao); }, -.36);
    at(11, () => { const p = q(114, 44, 180); Q.cu(p, h(-1, 0, .1), MD, 1, { kinh: 52, t: ho }); Q.vaoNha(Q.N(2), p, 17, h(-1, -.05, .1), 34, 1); Q.quan_ = 0; T.hen(.2, () => Q.keu('loat_ten', p, .6, .9)); hai(q(140, 70, 196), q(172, 54, 170), .6, bung); y.chungD = 10; });
    // nóc nhà đổ xuống: chìa tra vào giữa khối nhà, vặn một vòng, cả khối tự rã
    at(11.5, () => { Q.dN = q(130, 44, 181); Q.doNha(2, 47, h(1, 0, .08), Q.dN, 18, p => { Q.cu(p.clone().setY(p.y + 5), Y, MK, 1, { t: ho, kinh: 60 }); van(2); k.lo(p.clone().add(P(0, 6, 14)), h(.3, .1, 1), 15, .9); T.hen(.14, () => { tg.sap.thoi(q(130, 46, 182), 66, 64); Q.keu('loat_ten', p, .8, .8); }); }); }); at(12.6, () => { k.toc = 9; k.dD.copy(h(.08, 1, .05)); k.toi(q(130, 18, 182), .9, em); k.sangD = 2; }); at(18, () => k.toi(q(130, 28, 182), .2, vao), -.2);
    // lật kèo: chìa đánh vòng, khoá sập từng đầu dây
    at(18.9, () => { hai(q(130, 60, 196), q(168, 44, 186), .5, em); cang(4); thu(q(146, 58, 206), h(.3, -.5, -.8), .55); }); Q.da(21, () => k.p, 1, .9); at(21, () => { dam(q(148, 54, 196), h(.1, -.2, -.95), .18, 34); hai(q(134, 58, 184), q(166, 42, 182), .18, vao); }, -.18); at(21, () => { const p = q(150, 48, 186); Q.cu(p, h(.2, 0, -1), MK, .95, { t: ho }); van(1); y.rung = 18; y.sang = 5; k.lo(y.D[0].p.clone(), h(0, .1, 1), 9, 1.6); T.dungT = .12; }); at(22, () => { k.lo(y.D[1].p.clone(), h(0, .1, 1), 9, 1.6); Q.keu('khoa', y.D[1].p, 1, .7); Q.keu('chem', y.D[1].p, .7, .9); T.giatMay(2, y.D[1].p, h(0, 0, 1), .4); y.chungD = 12; y.sangD = .8; });
    // kết: chìa đóng cả sợi chỉ vào toà nhà rồi vặn
    at(23.3, () => { thu(q(122, 46, 188), h(1, -.05, 0), .5); hai(q(166, 58, 176), q(166, 22, 194), .5, em); y.chungD = 0; k.sangD = 2.6; }); Q.da(25, () => k.p, 1, .7); at(25, () => { dam(q(160, 38, 184), h(1, -.12, 0), .26, 40); hai(q(180, 54, 172), q(180, 14, 196), .26, vao); }, -.26);
    at(25, () => { const p = q(181, 34, 184); Q.cu(p, h(1, -.2, 0), MK, 1, { kinh: 60, t: ho }); Q.vaoNha(Q.N(6), p, 18, h(1, -.1, 0), 38, 1); T.dungT = .16; k.lo(q(179, 36, 184), h(-1, 0, .1), 17, 1.3); van(1); y.rung = 20; T.hen(.2, () => Q.keu('loat_ten', p, .7, .75)); });
    at(25.6, () => { Q.sapNha(6, 30, h(-1, 0, .12)); van(1); }); at(26.6, () => { k.toi(q(142, 56, 190), .8, em); k.toc = 6; k.dD.copy(h(.1, -1, .05)); hai(q(150, 30, 200), q(176, 16, 190), 1.2, em); y.chungD = 9; y.sangD = .6; }); at(29.8, () => { k.toi(q(148, 58, 188), 2, em); hai(q(166, 8, 196), q(178, 5, 184), 1.4, em); k.sangD = 1.2; }); at(32.5, () => { van(1); k.lo(k.p.clone().add(P(0, -8, 8)), h(0, .1, 1), 12, 2.2); });
  },
  khung(Q, c, d) { const y = c.day; y.quan += ((Q.quan_ ? 1 : 0) - y.quan) * (1 - Math.exp(-d * 9)); if (y.quan < .01) y.quan = 0; y.quanP.copy(c.khoa.p).addScaledVector(c.khoa.d, 10); y.khung(d); c.khoa.khung(d); },
  vong: [{ k: .6, a: [60, -12], R: [72, 84], h: [14, 30], cao: 40, rong: 8, an: [4, 5, 6, 7] }, VONG[1], VONG[2]],
  canh: canhMacDinh()
};
