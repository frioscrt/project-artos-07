// Hiệu ứng sáng dùng chung cho mọi trận: vòng sóng, chớp, vệt chém, dải đuôi. Chỉ phụ cho hình khối thật, không thay nó.
import * as THREE from 'three';
import { U, cong } from './vatlieu.js';
import { V3 } from './toan.js';
const T3 = THREE, _q = new T3.Quaternion(), _q2 = new T3.Quaternion(), _z = V3(0, 0, 1), _a = V3(), _b = V3(), _c = V3();
export const VONG = { CONG: 0, SOC: 1, CHOP: 2, CHEM: 3, TIA: 4 };
/** Vòng, chớp, vệt: mỗi cái là một tấm phẳng sống tự lập trên card. */
export class Hieu {
  constructor(S, n = 220) { this.n = n; this.i = 0; this.t = 0; const g = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.B = {}; for (const k of ['eP', 'eQ', 'eM', 'eK']) { const b = new T3.InstancedBufferAttribute(new Float32Array(n * 4), 4); b.setUsage(T3.DynamicDrawUsage); g.setAttribute(k, b); this.B[k] = b.array; } this.B.eP.fill(-999); g.instanceCount = n; this.g = g;
    this.m = new T3.Mesh(g, new T3.ShaderMaterial({ ...cong, side: T3.DoubleSide, uniforms: { uT: U.uT, uNhieu: U.uNhieu, uMat: U.uMat }, vertexShader: `attribute vec4 eP,eQ,eM,eK;uniform float uT;varying vec2 q;varying float a,k,h;varying vec3 m;vec3 xq(vec4 r,vec3 v){return v+2.*cross(r.xyz,cross(r.xyz,v)+r.w*v);}
    void main(){a=(uT-eP.w)/eK.y;k=eM.w;h=eK.w;m=eM.rgb;q=position.xy;if(a<0.||a>1.){gl_Position=vec4(2.,2.,2.,1.);return;}float e=k<.5?1.-pow(1.-min(a*4.,1.),3.):1.-pow(1.-a,k<1.5?3.:2.);float s=mix(eK.z,eK.x,e);vec3 o=vec3(position.xy*s,0.);if(k>3.5)o.y*=.07;if(k>1.5&&k<2.5){vec4 v=viewMatrix*vec4(eP.xyz,1.);v.xy+=o.xy;gl_Position=projectionMatrix*v;}else gl_Position=projectionMatrix*viewMatrix*vec4(eP.xyz+xq(eQ,o),1.);}`,
      fragmentShader: `varying vec2 q;varying float a,k,h;varying vec3 m;uniform sampler2D uNhieu;uniform float uT;
    void main(){float r=length(q),an=atan(q.y,q.x),v=0.;if(r>1.&&k<3.5)discard;float n=texture2D(uNhieu,vec2(an*.32+h,r*.3-uT*.12)).r;
      if(k<.5){float d=smoothstep(0.,.12,a)*smoothstep(1.,.65,a);float R=.80+.22*(n-.5);v=exp(-pow((r-R)*(20.+40.*n),2.))*1.5*(.4+1.2*n)+exp(-pow((r-R*(.35+.5*fract(a*2.+h)))*30.,2.))*.5*(.3+n);v+=smoothstep(R,.0,r)*.10*n;v+=pow(max(0.,1.-abs(r-R)*5.),3.)*.25*n;v*=d;}
      else if(k<1.5){v=exp(-pow((r-.93)*(26.+30.*a),2.))*(.55+.9*n)+.20*smoothstep(.55,.93,r)*step(r,.93)*n;v*=pow(1.-a,1.6);}
      else if(k<2.5){float s=max(0.,1.-r);v=(pow(s,6.)*3.+pow(s,2.2)*.35)*pow(1.-a,2.2);float x=max(0.,1.-abs(q.y)*24.)*pow(max(0.,1.-abs(q.x)),3.);v+=x*.7*pow(1.-a,3.);}
      else if(k<3.5){float w=an+1.5708;float d=.10*(1.-pow(w/1.9,2.));float R=.88;v=abs(w)<1.9?smoothstep(d,0.,abs(r-R+d*.4))*step(r,.99)*(.6+n):0.;v*=smoothstep(-1.9,1.9,w+(1.-a)*2.4-1.2)*pow(1.-a,1.5)*1.6;}
      else{v=pow(max(0.,1.-abs(q.y)),2.)*pow(max(0.,1.-q.x*q.x),1.5)*pow(1.-a,1.6)*1.8;}
      gl_FragColor=vec4(m*v,0.);}` })); this.m.frustumCulled = false; this.m.renderOrder = 24; S.add(this.m); }
  /** kieu theo VONG; n = pháp tuyến; to = bán kính cuối; to0 = bán kính đầu */
  tha(kieu, p, n, m, to, song = .6, manh = 1, to0 = 0, lan = 0, tre = 0) { const i = (this.i++ % this.n) * 4; _q.setFromUnitVectors(_z, n || _z); if (lan) _q.multiply(_q2.setFromAxisAngle(_z, lan)); this.B.eP.set([p.x, p.y, p.z, this.t + tre], i); this.B.eQ.set([_q.x, _q.y, _q.z, _q.w], i); this.B.eM.set([m[0] * manh, m[1] * manh, m[2] * manh, kieu], i); this.B.eK.set([to, song, to0, (this.i * .377) % 1], i); this.doi = 1; }
  khung(t) { this.t = t; if (this.doi) { for (const k of ['eP', 'eQ', 'eM', 'eK']) this.g.attributes[k].needsUpdate = true; this.doi = 0; } }
}
/** Dải đuôi: hai mép a,b mỗi khung; mờ dần theo tuổi. */
export class Dai {
  constructor(S, m, n = 28, manh = 1) { this.n = n; this.P = Array.from({ length: n }, () => [V3(), V3(), -9]); const g = this.g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('u', new T3.BufferAttribute(new Float32Array(n * 4), 2)); const I = []; for (let i = 0; i < n - 1; i++) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3); g.setIndex(I); this.k = { value: manh }; this.mau = { value: new T3.Vector3(...m) }; this.m = new T3.Mesh(g, new T3.ShaderMaterial({ ...cong, side: T3.DoubleSide, uniforms: { k: this.k, m: this.mau }, vertexShader: 'attribute vec2 u;varying vec2 w;void main(){w=u;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 w;uniform float k;uniform vec3 m;void main(){float s=w.x*w.x;float v=.35+.65*pow(.5+.5*sin(w.y*31.+sin(w.y*13.)*3.),2.);gl_FragColor=vec4(m*k*s*(.16*v*smoothstep(0.,.35,w.y)+1.4*pow(w.y,9.)),0.);}' })); this.m.frustumCulled = false; this.m.renderOrder = 23; S.add(this.m); this.c = 0; }
  them(a, b, t) { const x = this.P.pop(); x[0].copy(a); x[1].copy(b); x[2] = t; this.P.unshift(x); }
  khung(t, song = .3) { const P = this.g.attributes.position, W = this.g.attributes.u; let c = 0; for (let i = 0; i < this.n; i++) { const [a, b, s] = this.P[i], k = Math.max(0, 1 - (t - s) / song); if (k > 0) c++; const u = i && k <= 0 ? this.P[Math.max(0, c - 1)] : this.P[i]; P.setXYZ(i * 2, u[0].x, u[0].y, u[0].z); P.setXYZ(i * 2 + 1, u[1].x, u[1].y, u[1].z); W.setXY(i * 2, k, 0); W.setXY(i * 2 + 1, k, 1); } this.m.visible = c > 1; P.needsUpdate = W.needsUpdate = true; }
}
