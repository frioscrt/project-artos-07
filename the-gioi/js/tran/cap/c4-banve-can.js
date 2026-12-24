// Blueprint đấu Counterweight: khung dây vẽ ra dầm thép làm lao, chiếc cân khổng lồ quăng đĩa cân chém ngang phố.
import { V3, em, ra, vao, kep, pha, bam } from '../../toan.js';
import { bung, canhMacDinh, VONG } from './chung.js';
const P = V3, _v = V3(), _w = V3(), Y = V3(0, 1, 0);
export default {
  k: ['bv', 'can'], ten: 'Blueprint đấu Counterweight', den: [260, 200],
  viB: (Q, c) => Q.vB ||= P(), 
  don(Q, c) { c.bv.them_.length = 0; c.can.xoay = 0; c.can.cungN = 12; c.can.W.k = 'treo'; for (const d of c.can.D) d.k = 'treo'; },
  dau(Q, c) { const n = c.can, b = c.bv; n.G.visible = true; n.day = null; n.co = n.coD = 2.5; n.p.copy(Q.q(146, .1, 138)); n.xoay = Q.xoD = 0; n.ng = n.ngD = 0; n.ngV = 0; n.cungN = 30; n.W.k = 'treo'; Q.vB = n.p.clone().setY(36); n.D.forEach((d, i) => { d.k = 'treo'; d.v.set(0, 0, 0); n.dau(i ? 1 : -1, d.p); d.p.y -= 17; }); n.W.p.copy(n.D[1].p); b.co = 4.4; b.mo = 0; b.moD = .1; b.day = null; b.p.copy(Q.q(158, 70, 182)); b.them_.length = 0; Q.LAO = []; Q.net = []; Q.boc = null; },
  kich(Q, c) {
    const { T, tg } = Q, n = c.can, b = c.bv, at = (x, f, d) => Q.at(x, f, d), q = (...a) => Q.q(...a), h = (...a) => Q.h(...a), MV = Q.mA, MC = Q.mB, ho = ['choang', 'chem'];
    /** dầm thép: vẽ nét xanh trước, thành thép rồi phóng */
    const lao = (a, den, tre, T_, dai = 26) => { const e = [a.clone(), a.clone(), 1], d = den.clone().sub(a).normalize(), o = { e, a: a.clone(), b: den.clone(), d, t: -tre, T: T_, dai }; b.them_.push(e); e[1].addScaledVector(d, dai); Q.LAO.push(o); return o; }, chem = (i, pts, T_) => { n.chem(i, pts, T_); Q.keu('rut_kiem', n.D[i].p, .8, .8); };
    const dia = i => n.D[i].p;
    at(-9, () => { Q.keu('dat_ren', n.p, .7, .7); Q.nut(q(146, 0, 138), 1); b.moD = 1; }); at(-7, () => { b.toi(q(154, 56, 172), 1.6, em); n.ngD = .12; Q.boc = 0; Q.keu('rut_kiem', b.p, .5, 1.3); }); at(-5.2, () => { n.ngD = -.16; Q.keu('choang', dia(0), .4, .8); });
    // chậm: hai đĩa cân bứt dây xoay tới, khung dây bung nét đỡ
    at(-2.9, () => { b.toi(q(150, 46, 178), .4, em); n.ngD = .3; chem(0, [q(116, 44, 150), q(128, 46, 172), q(147, 46, 176), q(172, 46, 176), q(176, 40, 150)], 1.55); }); Q.da(0, () => b.p, .95, .85);
    at(0, () => { const p = q(146, 46, 174); Q.cu(p, h(.3, .1, 1), MC, .95, { t: ho }); b.moD = .35; b.toi(q(158, 54, 196), .4, bung); T.hat.lua(p, h(1, .2, .3), 70, 70, [1, .8, .45], .8); });
    at(1.3, () => { b.moD = 1; b.toi(q(140, 66, 160), .5, em); chem(1, [q(176, 58, 172), q(196, 44, 156), q(184, 40, 146), q(160, 44, 146)], 1.15); }); Q.da(2.5, () => dia(1), .9, .8);
    at(2.5, () => { const p = q(182, 44, 152); Q.cu(p, h(1, 0, -.2), MC, .8, { bui: 0, t: ho }); Q.vaoNha(Q.N(5), p, 14, h(1, -.05, -.1), 32, 1); }); at(3.4, () => Q.vaoNha(Q.N(5), q(181, 40, 142), 9, h(-.9, -.2, 0), -17, .5));
    // ba lao thép phóng xuống trụ cân, mỗi lao cân nghiêng một nhịp
    [[5, 170, 74, 190, -.34, .5], [6, 128, 80, 186, .42, .6], [7, 150, 96, 176, -.55, .9]].forEach(([x, X, y, z, ng, m], i) => { const den = q(146 + (i - 1) * 5, 40 - i * 5, 141); at(x - 2, () => { lao(q(X, y, z), den, .62, .2); b.toi(q(150 + (i - 1) * 14, 60 + i * 4, 166), .4, em); }); Q.da(x, () => den, .7, 1.1); at(x, () => { const d = den.clone().sub(q(X, y, z)).normalize(); Q.cu(den, d, MV, m, { t: ho, kinh: 32 }); n.ngD = ng * (Q.lat_ ? -1 : 1); n.ngV += ng * 3; T.dv.vang('mat', den, d.clone().negate(), 5, { toc: 40, xoe: .9, co: [1.4, 2.6], song: 6 }); }); });
    // cân trả đòn: xoay cả đòn cân, hất khung dây văng vào toà nhà
    at(8.1, () => { Q.xoV = 0; n.ngD = 0; b.toi(q(156, 45, 158), .35, em); b.moD = .8; Q.xoD += 3.14; Q.keu('lao_toi', n.p.clone().setY(40), .8, .6); }); at(9.1, () => { Q.cu(b.p.clone(), h(-.3, .3, 1), MC, .6, { t: ho, kinh: 30 }); b.toi(q(160, 66, 176), .4, bung); }); at(9.9, () => { Q.xoD += 3.14; chem(0, [q(170, 60, 172), q(158, 58, 180), q(130, 46, 180), q(120, 40, 160)], .95); }); Q.da(11, () => b.p, 1, .75); at(11, () => b.toi(q(120, 45, 180), .3, vao), -.3);
    at(11, () => { const p = q(114, 44, 180); b.moD = .15; Q.cu(p, h(-1, 0, .1), MC, 1, { kinh: 52, t: ho }); Q.vaoNha(Q.N(2), p, 18, h(-1, -.05, .1), 34, 1); T.hen(.2, () => Q.keu('loat_ten', p, .6, .9)); });
    // nửa toà nhà đổ xuống: khung dây dựng bốn cột thép chống, giữ được một nhịp rồi hất đi
    at(11.5, () => { Q.doNha(2, 47, h(1, 0, .08), b.p, 18, p => { Q.cu(p.clone().setY(p.y + 8), Y, MV, 1, { t: ho, kinh: 60 }); b.moD = 1.3; T.hen(.16, () => { tg.sap.thoi(q(130, 46, 182), 62, 56); Q.keu('loat_ten', p, .8, .8); }); }); }); at(12.4, () => { b.toi(q(129, 37, 181), .7, em); b.moD = .9; for (const [x, z] of [[122, 172], [138, 172], [122, 192], [138, 192]]) { const o = lao(q(x, -30, z), q(x + 2, 52, z), .02, .5, 50); o.giu = 1; } Q.keu('rut_kiem', b.p, .8, .7); });
    // lật kèo: dầm thép vẽ thành lồng, khoá hai đầu đòn cân
    at(18.6, () => { b.toi(q(142, 62, 192), .6, em); b.moD = 1.1; n.toi(q(152, .1, 158), .8, em); for (const o of Q.LAO) if (o.giu) o.giu = 0; for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; lao(q(152 + Math.cos(a) * 40, 84, 158 + Math.sin(a) * 40), q(152 + Math.cos(a) * 9, 16, 158 + Math.sin(a) * 9), .75 + i * .04, .22, 34); } }); Q.da(21, () => n.p.clone().setY(40), 1, .85);
    at(21, () => { const p = q(152, 38, 160); Q.cu(p, h(.2, -1, 0), MV, .95, { t: ho }); Q.nut(q(152, 0, 160), .9); n.ngD = .5; n.ngV += 4; }); at(22, () => { chem(1, [q(178, 56, 190), q(160, 60, 202), q(130, 48, 196)], 1.1); }); at(23, () => { Q.cu(b.p.clone(), h(-.4, .2, .5), MC, .6, { t: ho, kinh: 0 }); b.toi(q(134, 68, 196), .4, bung); b.moD = .6; });
    // kết: gom hết dầm thành một mũi lao khổng lồ, bẻ gục chiếc cân vào toà nhà
    at(23.6, () => { b.moD = 1.2; for (let i = 0; i < 7; i++) { const o = lao(q(128, 62 + 3 * Math.cos(i), 196 + 3 * Math.sin(i)), q(180, 34 + 3 * Math.cos(i), 184 + 3 * Math.sin(i)), .42, .24, 40); o.giu = 1; } n.toi(q(166, .1, 176), .6, em); }); Q.da(25, () => q(160, 44, 188), 1, .7); at(25, () => b.toi(q(166, 42, 186), .26, vao), -.26);
    at(25, () => { const p = q(182, 34, 184); Q.cu(p, h(1, -.2, 0), MV, 1, { kinh: 60, t: ho }); Q.vaoNha(Q.N(6), p, 18, h(1, -.1, 0), 38, 1); n.ngD = 1.15 * (Q.lat_ ? 1 : -1); n.ngV -= 6; n.cungN = 14; T.dungT = .16; T.hen(.2, () => Q.keu('loat_ten', p, .7, .75)); });
    at(25.6, () => { Q.sapNha(6, 30, h(-1, 0, .12)); for (const o of Q.LAO) o.giu = 0; b.toi(q(140, 60, 192), .8, bung); }); at(29.6, () => { b.toi(q(138, 46, 192), 2.4, em); b.moD = 1; n.ngD = .5; Q.boc = 0; });
  },
  khung(Q, c, d) { const n = c.can, b = c.bv, t = Q.t; n.xoay += (Q.xoD - n.xoay) * (1 - Math.exp(-d * 5)); Q.vB.copy(n.p).setY(38);
    for (let i = Q.LAO.length - 1; i >= 0; i--) { const o = Q.LAO[i], e = o.e; o.t += d; if (o.t < 0) { e[2] = kep(1 + o.t * 2.2, .05, 1); e[0].copy(o.a).addScaledVector(o.d, -8 * kep(1 + o.t * 2)); } else { const u = kep(o.t / o.T), k = u * u; e[2] = 1; e[0].copy(o.a).lerp(_v.copy(o.b).addScaledVector(o.d, -o.dai), k); if (u >= 1 && !o.giu) { o.r = (o.r || 0) + d; e[2] = kep(1 - (o.r - .5) * 2); if (o.r > 1) { b.them_.splice(b.them_.indexOf(e), 1); Q.LAO.splice(i, 1); continue; } } } e[1].copy(e[0]).addScaledVector(o.d, o.dai); }
    c.net.bat(); if (Q.boc != null) { Q.boc += d; const k = em(kep(Q.boc * .8)) * kep((3.4 - Q.boc) * 1.6), v = [28, 14]; if (k > .01) for (let i = -2; i <= 2; i++) for (const s of [-1, 1]) { const x = b.p.x + i * v[1], z = b.p.z + s * 14; c.net.ke(P(x, 0, z), P(x, 76 * k, z), .12, .55 * k); for (let y = 1; y < 5; y++) c.net.ke(P(b.p.x - v[0], y * 15 * k, z), P(b.p.x + v[0], y * 15 * k, z), .12, .55 * k); } } for (const o of Q.LAO) if (o.t < 0) c.net.ke(o.a, o.b, .22, 1.2 * kep(-o.t * 6)); c.net.ke(b.p, _v.copy(b.p).setY(0), .10, .5);
    b.khung(d, c.net); c.net.xong(); n.khung(d); },
  vong: [{ k: .7, a: [64, -12], R: [70, 84], h: [14, 30], cao: 42, rong: 8, an: [4, 5, 6, 7] }, VONG[1], VONG[2]],
  canh: canhMacDinh({ mo: (u, v, n) => { v.set(pha(128, 132, u), 5, pha(244, 234, em(u))); n.set(148, pha(34, 44, u), 150); return 68; } })
};
