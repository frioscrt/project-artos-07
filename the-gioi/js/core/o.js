// Parasol: chiếc ô đen. Vải có nếp, tám nan, mũi và chốt đồng, cán gỗ cong. Cụp mở thật theo khớp nan.
import * as THREE from 'three';
import { U, vatLieuCore as vatLieu, cong, LOP, LOAI } from '../vatlieu.js';
import { Xuong, V3, theo, kep, em } from '../toan.js';
const T3 = THREE, _q = new T3.Quaternion(), _q2 = new T3.Quaternion(), Y = V3(0, 1, 0), _v = V3(), _w = V3();
export const MAU_O = [.89, .72, .43];                                  // #f0dca8 trong không gian tuyến tính, đẩy đậm hơn chút cho ánh sáng
const HAM_O = `uniform float moO,rungO,quayO;const float LN=2.15;
vec3 hinhO(float a,float s,float cl){float t0=mix(.055,1.46,moO),c=mix(.02,.72,moO);float r=LN*(cos(t0-c*s)-cos(t0))/c,y=-LN*(sin(t0)-sin(t0-c*s))/c;float m=abs(sin(a*4.));
  float ngoai=mix(.045+.05*s,0.,moO);r+=.035+ngoai;if(cl>.5){r*=1.-m*(.105*s*s+.02*s)*moO;y+=m*s*(.20-.10*s)*moO*.6;r*=mix(1.-.42*m*(.3+.7*s),1.,smoothstep(0.,.5,moO));a+=(1.-moO)*.35*m*s;float g=rungO*(sin(uT*23.+a*5.+s*7.)+.6*sin(uT*37.-a*3.))*m*s*.035;y+=g;r-=g*.5;}
  y+=.05*exp(-s*9.)*moO;return vec3(cos(a)*r,1.12+y,sin(a)*r);}
void bienHinh(inout vec3 p,inout vec3 n){if(p.x<50.)return;float k=floor(p.x/100.+.5);float a=aUv.x,s=aUv.y;
  if(k<1.5){vec3 o=hinhO(a,s,1.),da=hinhO(a+.02,s,1.)-hinhO(a-.02,s,1.),ds=hinhO(a,min(s+.02,1.),1.)-hinhO(a,s-.02,1.);n=normalize(cross(ds,da));p=o;vUv=vec2(a*1.6,s*2.1);}
  else if(k<2.5){vec3 o=hinhO(a,s,0.),ds=normalize(hinhO(a,s+.02,0.)-hinhO(a,s-.02,0.)),t=vec3(-sin(a),0.,cos(a)),b=normalize(cross(ds,t));float x=p.y,y=p.z;n=normalize(t*x+b*y);p=o+t*x*.012-b*(.018-y*.012);}
  else{vec3 A=vec3(cos(a)*.05,1.12-mix(1.5,.72,moO),sin(a)*.05),B=hinhO(a,.52,0.)-vec3(0.,.02,0.);vec3 d=normalize(B-A),t=vec3(-sin(a),0.,cos(a)),b=cross(d,t);n=normalize(t*p.y+b*p.z);p=mix(A,B,s)+(t*p.y+b*p.z)*.009;}}`;
const MANH_O = `uniform float sangO,moO;void themMa(inout Be b,vec3 Ng,vec3 V){if(vMau.a<.5)return;float s=vUv.y/2.1,a=vUv.x/1.6,m=abs(sin(a*4.));if(int(vMat.x+.5)!=${LOP.VAI})return;float vien=smoothstep(.945,.955,s);vec3 K=vec3(1.,.72,.36);
  if(!gl_FrontFacing){b.mau=mix(vec3(.10,.075,.05),vec3(.42,.32,.18),vien);float g=pow(1.-m,7.);b.phat+=K*sangO*.38*(.05+.55*g*(1.-.6*s)+.35*exp(-s*5.)+.5*vien*(.4+.6*g));}
  else{ // lụa đen bóng: nếp chạy từ mũi ra vành, mỗi múi căng phồng giữa hai nan, viền thêu vàng
    vec3 d1=dFdx(vP),d2=dFdy(vP);vec2 u1=dFdx(vUv),u2=dFdy(vUv);float dt=u1.x*u2.y-u2.x*u1.y;vec3 Tv=normalize((d1*u2.y-d2*u1.y)*sign(dt)+1e-6);float mui=fract(a*1.27324*.5*2.);
    float nep=(sin(a*56.+s*3.)*.5+sin(a*88.-s*5.)*.3+sin(a*24.+s*9.)*.5)*smoothstep(.02,.5,s);float cang=(mui-.5)*2.;float xa=smoothstep(.02,.25,fwidth(a)*56.);
    b.n=normalize(mix(b.n,Ng,.8)+Tv*(cang*.42*smoothstep(0.,.4,s)+nep*.09*(1.-xa)));
    float m1=smoothstep(.0,.16,m);b.mau=vec3(.0045,.0035,.0065)*(.55+.45*m1);b.nham=.27;
    float px=max(fwidth(s),.002);float cung=.80+.085*sqrt(max(m,0.)),k1=1.-smoothstep(.004,.004+px,abs(s-cung)),k2=1.-smoothstep(.002,.002+px,abs(s-cung+.022));vec2 h2=vec2(abs(cang)*.62*s,s-.70);float k4=1.-smoothstep(.016,.016+px,abs(h2.x)*1.6+abs(h2.y)*.6);
    float thu=max(max(k1,k2*.8),max(k4,vien));gPC=mix(.06,.6,thu);b.ao*=mix(.5,.7,thu);vec3 vang=mix(vec3(.62,.36,.10),vec3(.36,.19,.05),vien*(.5+.5*sin(a*400.))*(1.-xa));
    b.mau=mix(b.mau,vang,thu);b.kl=thu*.95;b.nham=mix(b.nham,.30,thu);b.phat+=K*sangO*(thu*.05+.04*pow(1.-m,30.)*s);
    float ra=pow(1.-max(dot(b.n,V),0.),3.);b.phat+=vec3(.30,.10,.13)*ra*.10;}}`;
function luoi() { const x = new Xuong(); x.dat({ mau: [.075, .062, .085], lop: LOP.VAI, loai: LOAI.UV, nham: .82, phu: [0, 0, 0, 0] }); const nA = 80, nS = 14, g = x.n; for (let j = 0; j <= nS; j++) for (let i = 0; i <= nA; i++) x.dinh(100, 0, 0, 0, 1, 0, i / nA * 6.28318, .015 + j / nS * .985); for (let j = 0; j < nS; j++) for (let i = 0; i < nA; i++) { const a = g + j * (nA + 1) + i; x.I.push(a, a + 1, a + nA + 1, a + 1, a + nA + 2, a + nA + 1); }
  const thanh = (k, m, nS, goc) => { x.dat(m); for (let r = 0; r < 8; r++) { const a = r / 8 * 6.28318, g = x.n; for (let j = 0; j <= nS; j++) for (let i = 0; i <= 4; i++) { const f = i * 1.5708; x.dinh(k * 100, Math.cos(f), Math.sin(f), 0, 1, 0, a, .02 + j / nS * (goc - .02)); } for (let j = 0; j < nS; j++) for (let i = 0; i < 4; i++) { const b = g + j * 5 + i; x.I.push(b, b + 5, b + 1, b + 1, b + 5, b + 6); } } };
  const DONG = { mau: [.80, .62, .36], lop: LOP.THEP, nham: .30, kl: 1 }, THEP = { mau: [.34, .33, .34], lop: LOP.THEP, nham: .34, kl: 1 }; thanh(2, THEP, 12, 1.035); thanh(3, THEP, 1, 1);
  x.dat(THEP).tien([[.026, -1.5], [.026, 1.1]], 0, 0, 0, 12); x.dat(DONG).tien([[.07, 1.08], [.075, 1.13], [.05, 1.17], [.034, 1.20], [.030, 1.30], [.042, 1.32], [.030, 1.35], [.0, 1.86]], 0, 0, 0, 16).tien([[.036, -1.52], [.048, -1.49], [.048, -1.40], [.03, -1.37]], 0, 0, 0, 14); x.dat({ mau: [.42, .26, .16], lop: LOP.GO, nham: .32 }); const D = []; for (let i = 0; i <= 3; i++) D.push(V3(0, -1.48 - i * .14, 0)); for (let i = 1; i <= 14; i++) { const a = i / 14 * 3.5; D.push(V3(.19 - .19 * Math.cos(a), -1.9 - .19 * Math.sin(a), 0)); } x.ong(D, u => .040 + .008 * Math.sin(u * 3.1), 12, false, true); return x.xong(); }

export class ChiecO {
  constructor(tg, G) { this.tg = tg; this.uni = { moO: { value: .3 }, rungO: { value: .3 }, quayO: { value: 0 }, sangO: { value: .4 } }; const vl = vatLieu({ haiMat: true, themDinh: HAM_O, themManh: MANH_O, uni: this.uni, khoa: 'o' }); this.G = new T3.Group(); this.m = new T3.Mesh(luoi(), vl); this.m.frustumCulled = false; this.m.layers.enable(1); this.G.add(this.m); G.add(this.G);
    // vệt lưỡi cưa: vành ô quay nhanh để lại vòng sáng mảnh có sợi
    const g = new T3.RingGeometry(1.55, 2.06, 96, 3).rotateX(-Math.PI / 2); this.cuaU = { k: { value: 0 }, t: U.uT, uNhieu: U.uNhieu }; this.cua = new T3.Mesh(g, new T3.ShaderMaterial({ ...cong, side: T3.DoubleSide, uniforms: this.cuaU, vertexShader: 'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 q;uniform float k,t;uniform sampler2D uNhieu;void main(){float r=length(q),a=atan(q.y,q.x);float n=texture2D(uNhieu,vec2(a*.16,r*1.3)).r;float s=pow(.5+.5*sin(a*4.),2.);float v=exp(-pow((r-1.93)*18.,2.))*1.3+smoothstep(1.55,1.93,r)*step(r,1.96)*.35*n*(.4+s);gl_FragColor=vec4(vec3(1.,.74,.40)*v*k,0.);}' })); this.cua.renderOrder = 23; this.G.add(this.cua); this.cua.position.y = .24;
    this.p = V3(); this.v = V3(); this.den = V3(); this.truc = V3(0, 1, 0); this.trucD = V3(0, 1, 0); this.mo = .3; this.moD = .3; this.goc = 0; this.w = 1; this.wD = 1; this.sang = .4; this.tocMo = 7; this.tocT = 6; this.co = 1.22; this.day = null; }
  /** bay tới b trong T giây; vong = độ võng của đường bay */
  toi(b, T, kieu = em, vong = null) { this.day = { a: this.p.clone(), b: b.clone(), t: 0, T, kieu, vong }; }
  khung(dt) { const cu = _w.copy(this.p); if (this.day) { const d = this.day; d.t += dt; const u = kep(d.t / d.T), k = d.kieu(u); this.p.lerpVectors(d.a, d.b, k); if (d.vong) this.p.addScaledVector(d.vong, 4 * k * (1 - k)); if (u >= 1) this.day = null; this.nen = this.p.clone(); } else { const t = this.tg.t; if (!this.nen) this.nen = this.p.clone(); const c = this.giat || 0; this.p.copy(this.nen); this.p.y += Math.sin(t * 1.3) * .16; this.p.x += Math.sin(t * .9) * .12 + c * Math.sin(t * 57) * .1; this.p.z += c * Math.sin(t * 49) * .1; }
    if (dt > 0) this.v.subVectors(this.p, cu).multiplyScalar(1 / dt); const mo0 = this.mo; this.mo = theo(this.mo, this.moD, this.tocMo, dt); this.w = theo(this.w, this.wD, 5, dt); this.goc += this.w * dt; this.truc.lerp(this.trucD, 1 - Math.exp(-this.tocT * dt)).normalize(); this.uni.moO.value = kep(this.mo, 0, 1.06); this.uni.rungO.value = .25 + kep(this.v.length() / 18) * 1.4 + Math.abs(this.mo - mo0) * 14; this.uni.sangO.value = this.sang; this.cuaU.k.value = kep((Math.abs(this.w) - 9) / 16) * this.mo * .14; this.cua.visible = this.cuaU.k.value > .01;
    this.G.position.copy(this.p); _q.setFromUnitVectors(Y, this.truc); this.G.quaternion.copy(_q).multiply(_q2.setFromAxisAngle(Y, this.goc)); this.G.scale.setScalar(this.co); }
  mui(o = V3()) { return o.copy(this.p).addScaledVector(this.truc, 1.86 * this.co); }
}
