// Chain đấu Parasol: xích thép trồi khỏi mặt phố quật nát hai dãy nhà, chiếc ô xoay làm khiên rồi hoá lưỡi cưa cắt đứt từng sợi.
import { V3, em, ra, vao, kep, pha, bam } from '../../toan.js';
import { bung, canhMacDinh, VONG } from './chung.js';
const P = V3, _v = V3(), _d = V3(), Y = V3(0, 1, 0);
/** một sợi xích lớn có đích riêng: ngoài lúc phóng thì đong đưa quanh đích như rắn */
function soi(Q, g, { c = 4.6, n = 30, p = null } = {}) { const { T } = Q, s = T.c.xich.them({ goc: g, n, c, dai: 2 }), o = { s, g: g.clone(), p: g.clone(), nghi: (p || g.clone().setY(g.y + 40)).clone(), day: null, song: 1, h: bam(g.x * 3.1 + g.z) * 9 };
  s.keo = g.clone(); s.g = 9; s.sang = .5; s.fn = (s, dt) => { const t = Q.t; if (o.day) { const d = o.day; d.t += dt; const u = kep(d.t / d.T); o.p.lerpVectors(d.a, d.b, d.kieu(u)); if (d.vong) o.p.addScaledVector(d.vong, 4 * u * (1 - u)); if (u >= 1) { o.nghi.copy(d.b); o.day = null; } } else if (o.theo) o.p.copy(o.theo()); else { _v.copy(o.nghi).add(_d.set(Math.sin(t * 2.1 + o.h) * 5, Math.sin(t * 2.7 + o.h * 2) * 4, Math.cos(t * 1.9 + o.h) * 5)); o.p.lerp(_v, 1 - Math.exp(-dt * 5)); } s.keo.copy(o.p); s.dai = Math.max(2, o.p.distanceTo(o.g) * (o.cang ? 1.005 : 1.10)); };
  o.lao = (b, T_, kieu = vao, vong = null) => { o.theo = null; o.day = { a: o.p.clone(), b: b.clone(), t: 0, T: T_, kieu, vong }; }; Q.X.push(o); return o; }
/** cắt đứt sợi: đầu ngoài rơi thành khúc, gốc tụt xuống */
function dut(Q, o, i, luc) { if (o.dut) return; o.dut = 1; const { T } = Q, s = o.s, p = s.P[i].clone(); s.fn = null; s.keo = null; s.dut(i, luc); T.hat.lua(p, _v.set(0, .6, 0), 60, 60, [1, .8, .5], 1.2); T.chop(p, [1, .85, .6], 500, .2, 90); for (let k = 0; k < 7; k++) T.dv.tha('mat', { p: p.clone(), v: P((T.r() - .5) * 60, 10 + T.r() * 30, (T.r() - .5) * 60), co: 2.4 + 1.8 * T.r(), song: 7, nguy: .2 }); Q.keu('chem', p, .9, .95 + .2 * T.r()); Q.keu('xich_va', p, .8, .8); }
export default {
  k: ['xich', 'o'], ten: 'Chain đấu Parasol', den: [120, 260],
  viA: Q => { let n = 0; Q.tamN.set(0, 0, 0); for (const o of Q.X) if (!o.dut) { Q.tamN.add(o.p); n++; } return n ? Q.tamN.multiplyScalar(1 / n) : Q.B; },
  don(Q, c) { for (const s of c.xich.L) s.het = true; c.xich.L.length = 0; c.o.truc.set(0, 1, 0); },
  dau(Q, c) { Q.X = []; c.xich.L.length = 0; const o = c.o; o.co = 9.6; o.day = null; o.p.copy(Q.q(156, 86, 150)); o.nen = o.p.clone(); o.mo = o.moD = .1; o.w = o.wD = 2.5; o.truc.set(0, -1, 0); o.trucD.copy(o.truc); o.sang = .8; o.tocMo = 9; o.tocT = 7; },
  kich(Q, c) {
    const { T, tg } = Q, o = c.o, at = (b, f, d) => Q.at(b, f, d), q = (...a) => Q.q(...a), h = (...a) => Q.h(...a), MX = Q.mA, MO = Q.mB, chem = ['choang', 'chem'], X = Q.X, moc = (b, g, p) => at(b, () => { Q.nut(g, .7); const x = soi(Q, g.clone().setY(.2), { p }); x.lao(p, .75, ra, P(0, 16, 0)); Q.keu('xich_re', g, .7, .7); });
    const oToi = (p, T_, k = em, v = null) => o.toi(p, T_, k, v), huong = d => o.trucD.copy(d);
    // mở: ô cụp cắm từ trời xuống, sáu sợi xích xé mặt đường vọt lên quanh nó
    at(-9, () => oToi(q(154, 40, 146), 1.0, vao)); at(-6.9, () => { Q.nut(q(154, 0, 146), .9); o.wD = .8; huong(h(0, 1, 0)); oToi(q(154, 48, 146), .8, bung); });
    [[-6.4, 126, 168, 132, 46, 168], [-5.9, 176, 172, 172, 58, 172], [-5.4, 124, 128, 130, 62, 132], [-4.9, 174, 122, 170, 40, 124], [-4.5, 120, 190, 124, 30, 184], [-4.2, 150, 108, 150, 74, 116]].forEach(([b, x, z, a, y, e]) => moc(b, q(x, 0, z), q(a, y, e)));
    // chậm: sáu đầu xích dừng một thoáng rồi cùng lao vào, ô bung mở đúng phách
    at(-2.9, () => { for (const x of X) { x.cang = 1; const v = x.p.clone().sub(o.p).setLength(44); x.lao(o.p.clone().add(v), .4, em); } o.wD = 5; o.moD = .18; huong(h(-.35, .25, 1)); }); Q.da(0, () => o.p, .9, .9);
    at(0, () => { for (const x of X) x.lao(o.p.clone().add(x.p.clone().sub(o.p).setLength(13)), .2, vao); }, -.2);
    at(0, () => { o.moD = 1.04; o.tocMo = 26; o.wD = 26; o.sang = 1.8; Q.cu(o.p.clone().add(h(-.1, .1, 1).multiplyScalar(9)), h(0, .2, 1), MO, .95, { t: chem }); X.forEach((x, i) => { const v = x.p.clone().sub(o.p).normalize(); x.lao(x.p.clone().addScaledVector(v, 32 + 12 * T.r()).setY(Math.max(6, x.p.y + v.y * 20)), .4, bung); T.hat.lua(x.p.clone(), v, 26, 50, [1, .82, .5], .8); x.cang = 0; }); });
    // một sợi quật ngang đại lộ, ô hụp xuống, toà nhà lãnh đủ
    at(1.4, () => { oToi(q(150, 60, 150), .35, em); X[1].lao(q(132, 62, 206), .38, em); }); Q.da(2.5, () => X[1].p, .9, .75);
    at(2.5, () => { X[1].lao(q(188, 42, 150), .3, vao, h(.2, 0, 1).multiplyScalar(26)); oToi(q(146, 26, 146), .25, bung); huong(h(.3, 1, .3)); o.moD = .4; }, -.3);
    at(2.5, () => { const p = q(182, 42, 150); Q.cu(p, h(1, 0, 0), MX, .8, { bui: 0, t: ['choang', 'xich_va'] }); Q.vaoNha(Q.N(5), p, 14, h(1, -.05, .1), 32, 1); }); at(4, () => { X[1].lao(q(168, 54, 172), .5, em); Q.vaoNha(Q.N(5), q(181, 34, 154), 9, h(-.9, -.2, 0), -17, .45); });
    // ba mũi đâm liền, mỗi mũi một lần gạt: ô vừa đỡ vừa lùi
    at(3.9, () => { oToi(q(150, 44, 144), .4, em); huong(h(-.3, .1, 1)); o.moD = 1; o.wD = 22; });
    [[5, 0, .5, -.2, 0, 152, 46, 136], [6, 4, .6, .1, -.5, 147, 42, 130], [7, 2, .9, -.6, .5, 143, 34, 126]].forEach(([b, i, m, hx, hy, x, y, z]) => { Q.da(b, () => X[i].p, .6, 1.15); at(b, () => { X[i].cang = 1; X[i].lao(o.p.clone().add(o.trucD.clone().multiplyScalar(11)), .17, vao); }, -.17); at(b, () => { const p = X[i].p.clone(), d = h(hx, hy, -1); Q.cu(p, d, MX, m, { t: chem, kinh: 34 }); huong(h(-hx, -hy * .6, 1)); oToi(q(x, y, z), .32, bung); X[i].cang = 0; X[i].lao(p.clone().add(h(hx > 0 ? -1 : 1, .5, .7).multiplyScalar(34)), .35, bung); }); });
    // bị quấn cán, văng nguyên cây vào toà nhà, nửa trên gãy
    at(8.2, () => { for (const i of [0, 3, 4]) { X[i].cang = 1; X[i].lao(o.p.clone(), .3, vao); T.hen(.3, () => { X[i].theo = () => o.p; }); } o.moD = .2; o.wD = 3; }); at(8.95, () => { Q.keu('xich_va', o.p, 1, .8); T.giatMay(2, o.p, Y, .3); oToi(q(158, 66, 158), .42, em); }); Q.da(11, () => o.p, 1, .75);
    at(11, () => { huong(h(1, .1, 0)); oToi(q(119, 45, 180), .36, vao); }, -.36);
    at(11, () => { const p = q(114, 44, 180); Q.cu(p, h(-1, 0, .1), MX, 1, { kinh: 52, t: chem }); Q.vaoNha(Q.N(2), p, 17, h(-1, -.05, .1), 34, 1); T.hen(.2, () => Q.keu('loat_ten', p, .6, .9)); for (const i of [0, 3, 4]) { X[i].theo = null; X[i].cang = 0; X[i].lao(q(150 + i * 5, 40 + i * 6, 190 - i * 8), .6, bung); } });
    at(11.5, () => { Q.dich_ = o.p; Q.doNha(2, 47, h(1, 0, .08), o.p, 18, p => { o.moD = 1.05; o.wD = 34; o.sang = 2.4; Q.cu(p.clone().setY(p.y + 6), P(0, 1, 0), MO, 1, { t: chem, kinh: 60 }); oToi(q(130, 40, 181), .2, bung); T.hen(.16, () => { tg.sap.thoi(q(130, 46, 182), 62, 56); Q.keu('loat_ten', p, .8, .85); }); }); for (const i of [1, 5]) { X[i].cang = 1; X[i].lao(q(112 + i, 58, 172 + i * 3), .3, vao); } });
    at(12.6, () => { oToi(q(128, 37, 181), .9, em); huong(h(.25, 1, .2)); o.moD = .5; o.wD = 9; o.sang = 1.4; });
    // lật kèo: ô xoay thành lưỡi cưa, lượn một vòng cắt đứt từng sợi
    at(19.4, () => { huong(h(.2, .9, .5)); o.wD = 44; o.moD = 1; oToi(q(140, 50, 190), .35, em); X.forEach((x, i) => { x.cang = 1; x.lao(q([150, 168, 148, 172, 158, 160][i], [34, 52, 60, 40, 28, 66][i], [200, 186, 168, 164, 204, 178][i]), .5, em); }); }); Q.da(21, () => o.p, 1, .9);
    at(21, () => { oToi(q(152, 46, 190), .15, vao); }, -.15); at(21, () => { Q.cu(q(154, 44, 192), h(1, .1, 0), MO, .95, { t: chem }); dut(Q, X[0], 18, h(1, .3, .2).multiplyScalar(60)); oToi(q(166, 50, 172), .4, em, h(.4, 0, 1).multiplyScalar(14)); }); at(22, () => { dut(Q, X[4], 16, h(.6, .3, 1).multiplyScalar(60)); T.giatMay(2, o.p, h(1, 0, 0), .5); Q.keu('nen_to', o.p, .6, 1.1); });
    at(23, () => { dut(Q, X[3], 17, h(1, .4, -.4).multiplyScalar(60)); dut(Q, X[2], 20, h(-.4, .4, -1).multiplyScalar(60)); Q.cu(o.p.clone(), h(.3, 0, -1), MO, .7, { t: chem }); oToi(q(136, 58, 186), .5, em, P(0, 10, 0)); });
    // kết: cụp thành mũi khoan, đâm xuyên hai sợi cuối vào toà nhà
    at(24, () => { o.moD = 0; o.tocMo = 14; huong(h(1, -.35, 0)); o.wD = 50; Q.keu('rut_kiem', o.p, 1, .85); X[1].lao(q(172, 40, 180), .35, em); X[5].lao(q(174, 48, 190), .35, em); }); Q.da(25, () => o.p, 1, .75);
    at(25, () => { oToi(q(179, 36, 184), .24, vao); }, -.24); at(25, () => { const p = q(182, 34, 184); Q.cu(p, h(1, -.2, 0), MO, 1, { kinh: 60, t: chem }); Q.vaoNha(Q.N(6), p, 18, h(1, -.1, 0), 38, 1); dut(Q, X[1], 14, h(-1, .4, .5).multiplyScalar(50)); dut(Q, X[5], 14, h(-1, .5, -.4).multiplyScalar(50)); T.dungT = .16; T.hen(.2, () => Q.keu('loat_ten', p, .7, .75)); });
    at(25.6, () => { Q.sapNha(6, 30, h(-1, 0, .12)); o.moD = .6; o.wD = 12; huong(h(-.3, 1, .2)); oToi(q(150, 60, 190), .7, bung); });
    at(29.6, () => { huong(h(.08, 1, .05)); o.moD = 1; o.wD = 1.6; o.sang = 1.6; oToi(q(150, 38, 190), 2.4, em); });
  },
  khung(Q, c, d) { c.xich.khung(d); c.xich.xong(); c.o.khung(d); },
  vong: [{ k: 1, a: [58, -14], R: [60, 70], h: [16, 30], cao: 37, rong: 4, an: [4, 5, 6, 7] }, VONG[1], VONG[2]],
  canh: canhMacDinh({ mo: (u, v, n) => { v.set(pha(130, 133, u), 5, pha(240, 230, em(u))); n.set(152, pha(56, 46, em(u)), 146); return 66; } })
};
