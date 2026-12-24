// Toán dùng chung: ngẫu nhiên có hạt cố định, nội suy, dựng lưới tam giác theo định dạng chung của thế giới.
import * as THREE from 'three';
export const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const kep = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
export const pha = (a, b, t) => a + (b - a) * t;
export const qua = (x, a, b) => kep((x - a) / (b - a));
export const em = x => x * x * (3 - 2 * x), ra = x => 1 - (1 - x) ** 3, vao = x => x ** 3;
export const bam = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
export const mau = (r, g, b) => typeof r === 'string' ? new THREE.Color(r).convertLinearToSRGB().toArray().map(x => x) : [r, g, b];
export function ngau(hat) { let a = hat >>> 0; const f = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.k = (x, y) => x + (y - x) * f(); f.n = n => Math.floor(f() * n); f.c = L => L[Math.floor(f() * L.length)]; f.co = p => f() < p; return f; }
// giảm chấn mượt, không phụ thuộc số khung mỗi giây
export const theo = (a, b, toc, dt) => b + (a - b) * Math.exp(-toc * dt);

/** Xưởng dựng lưới: mọi khối của phố, của Core đều gom vào một định dạng đỉnh duy nhất. */
export class Xuong {
  constructor(toa = false) { this.toa = toa; this.P = []; this.N = []; this.M = []; this.A = []; this.F = []; this.UV = []; this.I = []; this.D = []; this.C = []; this.n = 0; this.id = -1; this.dat(); }
  dat({ mau = [.7, .7, .7], lop = 0, loai = 0, nham = .7, kl = 0, ao = 1, phu = [0, 0, 0, 0] } = {}) { this.m = [mau[0] * 255, mau[1] * 255, mau[2] * 255, ao * 255]; this.a = [lop, loai, loai == 2 || loai == 3 ? nham : nham * 255, kl * 255]; this.f = phu; return this; }
  dinh(x, y, z, nx, ny, nz, u = 0, v = 0, ao = 1) { this.P.push(x, y, z); this.N.push(nx * 127, ny * 127, nz * 127, 0); const m = this.m; this.M.push(m[0], m[1], m[2], m[3] * ao); this.A.push(...this.a); this.F.push(...this.f); this.UV.push(u, v); if (this.toa) { this.D.push(this.id); this.C.push(this.cua ?? -1); } return this.n++; }
  /** bốn góc theo thứ tự ngược kim đồng hồ nhìn từ phía ngoài */
  tu(a, b, c, d, uv = null, ao = null) { const e1x = b[0] - a[0], e1y = b[1] - a[1], e1z = b[2] - a[2], e2x = d[0] - a[0], e2y = d[1] - a[1], e2z = d[2] - a[2]; let x = e1y * e2z - e1z * e2y, y = e1z * e2x - e1x * e2z, z = e1x * e2y - e1y * e2x; const l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
    const u = uv || [0, 0, 1, 0, 1, 1, 0, 1], o = ao || [1, 1, 1, 1], i = this.n; [a, b, c, d].forEach((p, k) => this.dinh(p[0], p[1], p[2], x, y, z, u[k * 2], u[k * 2 + 1], o[k])); this.I.push(i, i + 1, i + 2, i, i + 2, i + 3); return this; }
  /** khối hộp có thể xoay quanh trục đứng, bỏ được mặt đáy */
  hop(cx, cy, cz, w, h, d, ry = 0, bo = '') { const c = Math.cos(ry), s = Math.sin(ry), p = (x, y, z) => [cx + x * c + z * s, cy + y, cz - x * s + z * c], a = w / 2, b = h / 2, e = d / 2;
    if (!bo.includes('+z')) this.tu(p(-a, -b, e), p(a, -b, e), p(a, b, e), p(-a, b, e)); if (!bo.includes('-z')) this.tu(p(a, -b, -e), p(-a, -b, -e), p(-a, b, -e), p(a, b, -e)); if (!bo.includes('+x')) this.tu(p(a, -b, e), p(a, -b, -e), p(a, b, -e), p(a, b, e)); if (!bo.includes('-x')) this.tu(p(-a, -b, -e), p(-a, -b, e), p(-a, b, e), p(-a, b, -e));
    if (!bo.includes('+y')) this.tu(p(-a, b, e), p(a, b, e), p(a, b, -e), p(-a, b, -e)); if (!bo.includes('-y')) this.tu(p(-a, -b, -e), p(a, -b, -e), p(a, -b, e), p(-a, -b, e)); return this; }
  /** ống theo đường điểm, r là số hoặc hàm(u) */
  ong(D, r, canh = 6, kin = false, nap = false) { const n = D.length, R = typeof r == 'function' ? r : () => r, t = V3(), nx = V3(), bx = V3(), up = V3(0, 1, 0), goc = this.n; let cu = null;
    for (let i = 0; i < n; i++) { const a = D[kin ? (i + n - 1) % n : Math.max(0, i - 1)], b = D[kin ? (i + 1) % n : Math.min(n - 1, i + 1)]; t.set(b.x - a.x, b.y - a.y, b.z - a.z).normalize(); if (!cu) nx.crossVectors(Math.abs(t.y) > .95 ? V3(1, 0, 0) : up, t).normalize(); else nx.copy(cu).addScaledVector(t, -cu.dot(t)).normalize(); cu = nx.clone(); bx.crossVectors(t, nx);
      const rr = R(i / (n - 1)); for (let k = 0; k <= canh; k++) { const g = k / canh * Math.PI * 2, c = Math.cos(g), s = Math.sin(g), X = nx.x * c + bx.x * s, Y = nx.y * c + bx.y * s, Z = nx.z * c + bx.z * s; this.dinh(D[i].x + X * rr, D[i].y + Y * rr, D[i].z + Z * rr, X, Y, Z, k / canh, i / (n - 1)); } }
    const w = canh + 1; for (let i = 0; i < n - 1; i++) for (let k = 0; k < canh; k++) { const a = goc + i * w + k; this.I.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); }
    if (nap) for (const [i, s] of [[0, -1], [n - 1, 1]]) { const a = D[Math.max(0, i - 1)], b = D[Math.min(n - 1, i + 1)]; t.set(b.x - a.x, b.y - a.y, b.z - a.z).normalize().multiplyScalar(s); const m = this.dinh(D[i].x, D[i].y, D[i].z, t.x, t.y, t.z), k0 = this.n; for (let k = 0; k <= canh; k++) { const q = (goc + i * w + k) * 3; this.dinh(this.P[q], this.P[q + 1], this.P[q + 2], t.x, t.y, t.z); } for (let k = 0; k < canh; k++) s > 0 ? this.I.push(m, k0 + k, k0 + k + 1) : this.I.push(m, k0 + k + 1, k0 + k); }
    return this; }
  /** khối tròn xoay quanh trục y: H = [[bán kính, cao], ...] từ dưới lên */
  tien(H, cx = 0, cy = 0, cz = 0, canh = 16, goc0 = 0, gocT = Math.PI * 2) { for (let j = 0; j < H.length - 1; j++) { const [r0, y0] = H[j], [r1, y1] = H[j + 1], l = Math.hypot(r1 - r0, y1 - y0) || 1, ny = (r0 - r1) / l, nr = (y1 - y0) / l, g = this.n; for (let k = 0; k <= canh; k++) { const a = goc0 + k / canh * gocT, c = Math.cos(a), s = Math.sin(a); this.dinh(cx + c * r0, cy + y0, cz + s * r0, c * nr, ny, s * nr, k / canh, j / (H.length - 1)); this.dinh(cx + c * r1, cy + y1, cz + s * r1, c * nr, ny, s * nr, k / canh, (j + 1) / (H.length - 1)); } for (let k = 0; k < canh; k++) { const a = g + k * 2; this.I.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } } return this; }
  /** gộp một hình có sẵn của three vào, theo ma trận */
  gop(g, mt = null) { const p = g.attributes.position, nn = g.attributes.normal, uv = g.attributes.uv, a = V3(), b = V3(), k = this.n, m3 = mt && new THREE.Matrix3().getNormalMatrix(mt); for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(nn, i); if (mt) { a.applyMatrix4(mt); b.applyMatrix3(m3).normalize(); } this.dinh(a.x, a.y, a.z, b.x, b.y, b.z, uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0); } if (g.index) for (let i = 0; i < g.index.count; i++) this.I.push(k + g.index.getX(i)); else for (let i = 0; i < p.count; i++) this.I.push(k + i); return this; }
  xong() { const g = new THREE.BufferGeometry(), B = THREE.BufferAttribute; g.setAttribute('position', new B(new Float32Array(this.P), 3)); g.setAttribute('normal', new B(new Int8Array(this.N), 4, true)); g.setAttribute('aMau', new B(new Uint8ClampedArray(this.M), 4, true)); g.setAttribute('aMat', new B(new Uint8ClampedArray(this.A), 4)); g.setAttribute('aPhu', new B(new Uint8ClampedArray(this.F), 4)); g.setAttribute('aUv', new B(new Float32Array(this.UV), 2)); if (this.toa) { g.setAttribute('aId', new B(new Float32Array(this.D), 1)); g.setAttribute('aCua', new B(new Float32Array(this.C), 1)); } g.setIndex(this.n > 65535 ? new B(new Uint32Array(this.I), 1) : new B(new Uint16Array(this.I), 1)); g.computeBoundingSphere(); return g; }
}
