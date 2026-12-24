// Ghép phố, trời, ánh sáng, hậu kỳ thành một thế giới; giữ trạng thái hai mặt A (Halcyon) và B (ảo cảnh).
import * as THREE from 'three';
import { U, napAnh, SO_DEN, datSieu } from './vatlieu.js';
import { veBien } from './bien.js';
import { taoTroi } from './troi.js';
import { Pho } from './pho.js';
import { HauKy } from './hau.js';
import { V3, em, kep, pha, qua } from './toan.js';

export class TheGioi {
  constructor(R, muc) { this.R = R; this.muc = muc; this.S = new THREE.Scene(); this.S.matrixWorldAutoUpdate = true; this.cam = new THREE.PerspectiveCamera(70, 1, .07, 2600); this.S.add(this.cam); this.t = 0; this.B = 0; this.denL = []; this.nghe = []; }
  async dung(tien = () => { }) {
    datSieu(!!this.muc.sieu); let n = 0; const b = () => tien(Math.min(.9, ++n / 37 * .7)); await Promise.all([napAnh(this.muc.tex, b), veBien().then(b)]); await nghi();
    this.pho = new Pho(this.S, this.muc); this.pho.dung(); tien(.85); await nghi();
    this.hau = new HauKy(this.R, this.muc); this.troi = taoTroi(this.R, this.S, this.muc); tien(.92); await nghi();
    this.moiTruong(); tien(1);
  }
  /** chụp môi trường quanh ngã phố cho kim loại và kính phản chiếu, mỗi mặt một tấm */
  moiTruong() { const giu = [U.uB.value, U.uTat.value, U.uMat.value.clone()]; const tao = () => new THREE.WebGLCubeRenderTarget(128, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); const den = new THREE.CubeTexture(Array.from({ length: 6 }, () => { const c = document.createElement('canvas'); c.width = c.height = 2; return c; })); den.needsUpdate = true; U.uMtA.value = U.uMtB.value = den; U.uMtHs.value = 0; const kq = [];
    for (const B of [0, 1]) { const rt = tao(), c = new THREE.CubeCamera(.5, 1800, rt); c.position.set(-104, 8.5, 120.5); U.uMat.value.copy(c.position); this.anhSang(B, 0); U.uTat.value = B ? -100 : 1e4; this.pho.kho.capNhat(c.position, true); this.cam.position.copy(c.position); this.cam.updateMatrixWorld(); this.troi.khung(3, B, this.cam, 0); U.uSoDen.value = 0; this.hau.bongDo(this.S, this.cam, 70); c.update(this.R, this.S); kq.push(rt.texture); }
    U.uMtA.value = kq[0]; U.uMtB.value = kq[1]; U.uMtHs.value = 1; [U.uB.value, U.uTat.value] = giu; U.uMat.value.copy(giu[2]); this.anhSang(this.B, 0); }
  /** màu trăng, màu nền, sương theo mức pha giữa hai mặt */
  anhSang(B, chop = 0) { U.uB.value = B; const m = (a, b) => a.map((v, i) => pha(v, b[i], B)); U.uTrangMau.value.setRGB(...m([1.05, 1.32, 1.85], [5.2, .80, .62])); U.uAmTren.value.setRGB(...m([.075, .10, .155], [.120, .098, .170])); U.uAmDuoi.value.setRGB(...m([.045, .042, .046], [.066, .036, .056])); U.uSuongMau.value.setRGB(...m([.022, .029, .045], [.036, .0085, .014])); U.uSuong.value.set(pha(.0034, .0040, B), pha(.017, .021, B), .045, 0); if (chop) { U.uAmTren.value.addScalar(chop * .5); } }
  /** đèn động: ai cần thì thêm mỗi khung, chọn những đèn gần và sáng nhất */
  den(x, y, z, r, g, b, tam, mu = 1, uu = 1) { const d = [x, y, z, r, g, b, tam, mu]; d.uu = uu; this.denL.push(d); }
  capDen() { const c = this.cam.position, L = this.denL; for (const d of L) { const q = (d[0] - c.x) ** 2 + (d[1] - c.y) ** 2 + (d[2] - c.z) ** 2; d.w = d.uu * (d[3] + d[4] + d[5]) * d[6] / (20 + q) / (1 + (q / (d[6] * d[6] * 3 + 200)) ** 2); } L.sort((a, b) => b.w - a.w); const n = Math.min(this.muc.den || SO_DEN, L.length); for (let i = 0; i < n; i++) { const d = L[i]; U.uDenP.value[i].set(d[0], d[1], d[2], d[6]); U.uDenM.value[i].set(d[3], d[4], d[5], d[7]); } U.uSoDen.value = n; L.length = 0; }
  ve(ra = null) { const c = this.cam; c.updateMatrixWorld(); U.uMat.value.copy(c.position); U.uT.value = this.t; this.capDen(); this.pho.kho.capNhat(c.position); this.troi.khung(this.t, this.B, c, 0); this.hau.bongDo(this.S, c, this.muc.tamBong); this.hau.xong(this.S, c, ra); }
  /** hạ xuống mức Siêu nhẹ ngay trong lúc bay, không phải nạp lại trang */
  haMuc(muc) { this.muc = muc; const cu = this.hau; datSieu(true); this.hau = new HauKy(this.R, muc, cu.o); cu.bo(); for (const k in this.pho.kho.B) this.pho.kho.B[k].xa *= .55; this.pho.kho.capNhat(this.cam.position, true); this.troi.hat.geometry.instanceCount = Math.min(this.troi.hat.geometry.instanceCount, muc.mua); if (this.no) this.no.max = 60; this.co(cu.w, cu.h); }
  co(w, h) { this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.hau.co(w, h); }
}
export const nghi = () => new Promise(r => setTimeout(r, 0));
