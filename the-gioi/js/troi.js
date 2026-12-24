// Bầu trời, mặt trăng (nâng từ mẫu của Clair: hố va chạm, vết nứt, mở mắt, vành đá), mưa.
import * as THREE from 'three';
import { U, HAM, cong } from './vatlieu.js';
import { V3, ngau, bam, em, qua } from './toan.js';

const VUONG = new THREE.PlaneGeometry(2, 2);
const NEN_V = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}';

export function taoTroi(R, S, canh) {
  /* ---- mây và nền trời: vẽ sau cùng vào chỗ chưa có gì che ---- */
  const uni = { ...U, uIM: { value: new THREE.Matrix4() }, uTrangG: { value: new THREE.Vector4() }, uChop: { value: 0 } };
  const nen = new THREE.Mesh(VUONG, new THREE.ShaderMaterial({ uniforms: uni, depthWrite: false, depthFunc: THREE.LessEqualDepth, vertexShader: NEN_V, fragmentShader: `varying vec2 u;uniform mat4 uIM;uniform vec4 uTrangG;uniform float uChop;
${HAM}
float may(vec2 p){float a=0.,k=.5;vec2 g=vec2(uT*.0016,uT*.0007);for(int i=0;i<4;i++){a+=k*texture(uNhieu,p+g*float(i+1)).r;p=p*2.07+vec2(.37,.11);k*=.5;}return a;}
vec3 troi(vec3 d){float y=max(d.y,0.);vec3 A=mix(vec3(.030,.042,.066),vec3(.006,.010,.020),pow(y,.45)),B=mix(vec3(.060,.010,.014),vec3(.010,.003,.007),pow(y,.45));
  A+=vec3(.05,.036,.022)*exp(-y*9.);vec3 c=mix(A,B,uB);float m=dot(d,uTrang);
  vec2 p=d.xz/(y+.16)*.075;float a=may(p),e=.5*(may(p+uTrang.xz*.012)-a);float day=smoothstep(.40,.66,a);float g=pow(max(m,0.),mix(24.,7.,uB));
  vec3 sm=mix(vec3(.30,.36,.46),vec3(.62,.07,.075),uB);vec3 mm=sm*(.10+.9*g+.55*pow(max(m,0.),3.)*uB)*clamp(.55-e*7.,.05,1.6)*(1.-.55*day)+c*.4;
  c+=sm*(g*.35+pow(max(m,0.),180.)*.9);
  vec2 sp=d.xz/(1.+y)*170.;float s=b2(floor(sp));c+=step(.9975,s)*vec3(.55,.62,.75)*smoothstep(.5,.1,length(fract(sp)-.5))*(1.-day)*(1.-uB*.7)*smoothstep(.05,.4,y);
  c=mix(c,mm,day*smoothstep(-.02,.22,d.y));return c+vec3(.55,.6,.75)*uChop*(.15+a*.5);}
void main(){vec4 q=uIM*vec4(u*2.-1.,1.,1.);vec3 d=normalize(q.xyz/q.w-uMat);vec3 c=d.y<0.?mix(troi(vec3(d.x,.0,d.z)),uSuongMau,smoothstep(0.,-.08,d.y)):troi(d);c=mix(c,uSuongMau,exp(-max(d.y,0.)*13.)*.8);gl_FragColor=vec4(c,0.);}` }));
  nen.frustumCulled = false; nen.onBeforeRender = (r, s, c) => { uni.uIM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse).invert(); nen.material.uniformsNeedUpdate = true; }; nen.renderOrder = 5; S.add(nen);

  /* ---- mặt trăng ---- */
  const w = canh.trang, rt = new THREE.WebGLRenderTarget(w, w / 2, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping, depthBuffer: false }); rt.texture.anisotropy = 8;
  { const sc = new THREE.Scene(), nung = new THREE.Mesh(VUONG, new THREE.ShaderMaterial({ depthTest: false, uniforms: { px: { value: 1 / w } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 u;uniform float px;
  vec3 h3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
  float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=0.;for(int k=0;k<8;k++){vec3 o=vec3(k&1,(k>>1)&1,k>>2);vec3 w=mix(1.-f,f,o);a+=w.x*w.y*w.z*h3(i+o).x;}return a;}
  float ho(vec3 p,float s,float d){vec3 q=p*s,i=floor(q);float h=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 c=i+vec3(x,y,z),r=h3(c);if(r.x<d)continue;float R=.22+.4*r.y*r.y;vec3 dq=q-(c+.2+.6*r.zxy);float l=length(dq)/R*(1.+.12*(vn(p*s*6.)-.5));
    h+=(l<1.?(l*l-1.)*.9+.35*smoothstep(.55,1.,l)+(r.y>.6?.35*smoothstep(.22,0.,l):0.):.35*exp(-(l-1.)*5.))*R*step(l,2.2);}return h/s;}
  float cao(vec2 u){float a=u.x*6.28318,b=(u.y-.5)*3.14159;vec3 p=vec3(cos(b)*cos(a),sin(b),cos(b)*sin(a))+4.;float r=0.,k=.5;for(int i=0;i<5;i++){r+=k*(1.-abs(vn(p*5.*pow(2.1,float(i)))*2.-1.));k*=.5;}
    return ho(p,1.7,.55)*.8+ho(p,3.6,.5)*.8+ho(p,8.,.45)*.75+ho(p,17.,.4)*.7+ho(p,37.,.4)*.7+(vn(p*3.)-.5)*.10+(r-.5)*.035;}
  void main(){float h=cao(u),e=px*1.2,b=max(.12,cos((u.y-.5)*3.14159));float dx=(cao(u+vec2(e,0.))-h)/(e*6.283*b),dy=(cao(u+vec2(0.,e))-h)/(e*3.1416);float a=u.x*6.28318,l=(u.y-.5)*3.14159;vec3 p=vec3(cos(l)*cos(a),sin(l),cos(l)*sin(a))+4.;float bien=smoothstep(.40,.62,vn(p*1.9)*.6+vn(p*4.3)*.3+vn(p*11.)*.1);gl_FragColor=vec4(dx,dy,bien,h);}` })); sc.add(nung); R.setRenderTarget(rt); R.render(sc, new THREE.Camera()); R.setRenderTarget(null); }
  const mu = { B: { value: rt.texture }, uNhieu: U.uNhieu, uB: U.uB, nut: { value: 0 }, mo: { value: 0 }, t: U.uT, nh: { value: new THREE.Vector2() }, sang: { value: 1 }, uMay: { value: 0 }, dong: { value: .22 } };
  const mm = new THREE.ShaderMaterial({ uniforms: mu, vertexShader: `uniform sampler2D B;varying vec3 n,T,K,w;varying vec2 u;void main(){float a=uv.x*6.28318,l=(uv.y-.5)*3.14159;vec3 o=vec3(-cos(l)*cos(a),sin(l),cos(l)*sin(a));u=uv;n=normalize(normalMatrix*o);T=normalize(normalMatrix*vec3(sin(a),0.,cos(a)));K=normalize(normalMatrix*vec3(sin(l)*cos(a),cos(l),-sin(l)*sin(a)));vec4 q=modelViewMatrix*vec4(o*(1.+textureLod(B,uv,1.).a*.09),1.);w=normalize(-q.xyz);gl_Position=projectionMatrix*q;}`,
    fragmentShader: `varying vec3 n,T,K,w;varying vec2 u;uniform sampler2D B,uNhieu;uniform float nut,mo,t,uB,sang,dong;uniform vec2 nh;
  float fb(vec2 p){return texture2D(uNhieu,p).r*.6+texture2D(uNhieu,p*2.7+.3).g*.4;}
  void main(){vec4 d=texture2D(B,u);vec3 M=normalize(n-(T*d.r+K*d.g)*.85);vec3 L=normalize(mix(vec3(-.5,.42,.75),vec3(-.62,.5,.52),uB));float s=max(0.,dot(M,L)),g=max(0.,dot(n,L)+.18);s*=smoothstep(0.,.3,g);
  float al=mix(.42,1.,d.b)*(.78+1.6*clamp(d.a,-.3,.3))*(.85+.3*fb(u*vec2(8.,4.)));
  vec3 A=mix(vec3(.05,.065,.10),vec3(.86,.92,1.),s)*al*(s*1.5+.05);
  vec3 c=mix(vec3(.20,.006,.022),vec3(1.,.20,.17),clamp(s*1.05,0.,1.))*al*(s*1.45+.05);c+=vec3(1.,.5,.36)*pow(s,5.)*.28*al;
  float f=pow(1.-max(0.,dot(n,w)),3.);c+=vec3(.95,.10,.13)*f*(.2+.9*g);
  // rãnh nứt: chỉ sáng ở đáy rãnh, mép rãnh sẫm lại
  if(nut>0.){vec2 qn=u*vec2(.44,.22)+(texture2D(uNhieu,u*vec2(1.6,.8)).rg-.5)*.03;float x=abs(textureLod(uNhieu,qn,3.5).r-.5),y=abs(textureLod(uNhieu,qn*2.3+.3,3.5).r-.5);float r=.0025+.004*nut;float v=smoothstep(r,0.,x)+.35*smoothstep(r*.7,0.,y)*smoothstep(.05,.0,x);c*=1.-.6*smoothstep(r*5.,r,x)*nut;c+=vec3(1.,.22,.07)*v*nut*1.5;}
  vec2 e=n.xy-nh*.13;float rr=length(e),X=.93;
  float cong=1.-pow(min(abs(e.x)/X,1.),2.1);float mi=mo*.62*cong;float yy=e.y+.04*(1.-e.x*e.x)*(1.-mo);float y=abs(yy);
  // mí mắt: khi nhắm chỉ là một đường khép có nếp gấp trên đá
  float khe=smoothstep(.028,.0,y)*step(abs(e.x),X)*cong;float nep=smoothstep(.05,.0,abs(y-mi-.075-.03*cong))*cong*step(abs(e.x),X);
  float hien=uB*max(dong,mo);c*=1.-.75*khe*hien*(1.-mo);c*=1.-.45*nep*hien;c+=vec3(1.,.13,.08)*smoothstep(.012,0.,y)*cong*step(abs(e.x),X)*hien*(1.-smoothstep(0.,.1,mo))*.9;
  if(mo>0.001){float tr=smoothstep(mi+.006,mi-.006,y)*step(abs(e.x),X);float an=atan(e.y,e.x),R=.46,pu=.13+.02*sin(t*.9)+.012*sin(t*2.7)+.05*(1.-mo);
    float so=.42+.75*fb(vec2(an*1.1,rr*.22-.02*t*.2))+.30*sin(an*58.+9.*fb(vec2(an*.7,.2)))+.18*sin(an*131.);so*=.8+.5*smoothstep(.0,.12,abs(rr-R*.62));
    vec3 tg=mix(vec3(.17,.02,.025),vec3(.02,0.,.005),smoothstep(.4,.95,rr));float ma=smoothstep(.03,.0,abs(fb(e*.55+.2)-.5))*smoothstep(R,.95,rr);tg+=vec3(.55,.03,.02)*ma*.7;
    vec3 ir=mix(vec3(1.35,.62,.22),vec3(.62,.02,.05),smoothstep(pu,R*.88,rr))*so*1.25;ir+=vec3(1.6,.9,.4)*smoothstep(.05,0.,rr-pu)*.9;ir*=smoothstep(R,R-.09,rr);
    vec3 m=mix(tg,ir,smoothstep(R,R-.015,rr));m*=smoothstep(pu-.010,pu+.014,rr);m*=.25+.75*smoothstep(0.,.24,mi-y)*(yy>0.?smoothstep(.0,.34,mi-y)*.6+.4:1.);
    vec2 h=e-vec2(-.16,.17);m+=vec3(1.4,1.2,1.1)*smoothstep(.05,.02,length(h*vec2(1.,1.4)))*step(pu*.6,rr);m+=vec3(.5,.35,.3)*smoothstep(.03,.0,length(e-vec2(.14,-.13)))*.6;
    c=mix(c,m,tr);c+=vec3(1.,.16,.11)*smoothstep(.045,0.,abs(y-mi))*step(abs(e.x),X)*mo*.8;}
  gl_FragColor=vec4(mix(A*1.5,c*1.35,uB)*sang,0.);}` });
  const trang = new THREE.Group(), cau = new THREE.Mesh(new THREE.SphereGeometry(1, canh.trang > 2000 ? 160 : 96, canh.trang > 2000 ? 100 : 64), mm); trang.add(cau); S.add(trang);
  // vành đá vỡ quanh trăng, chỉ hiện ở mặt B
  const nd = 260, da = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), new THREE.ShaderMaterial({ uniforms: { uB: U.uB }, vertexShader: 'varying vec3 n;void main(){n=normalize(normalMatrix*mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 n;uniform float uB;void main(){vec3 N=normalize(n);float s=max(0.,dot(N,normalize(vec3(-.62,.5,.52))));gl_FragColor=vec4((vec3(.62,.10,.09)*s*s+vec3(.03,.004,.008))*uB,0.);}' }), nd); da.frustumCulled = false; const vd = new THREE.Group(); vd.add(da); vd.rotation.set(.3, 0, -.22); trang.add(vd);
  const J = new THREE.Object3D(), nhinV = V3(), P = { mo: 0, nut: 0, dich: 0 };

  /* ---- mưa: vị trí là hàm của thời gian mưa riêng, nên khựng lại hay rơi ngược đều được ---- */
  const nm = canh.mua, g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const h = new Float32Array(nm * 4), rg = ngau(77); for (let i = 0; i < nm * 4; i++) h[i] = rg(); g.setAttribute('h', new THREE.InstancedBufferAttribute(h, 4)); g.instanceCount = nm;
  const mua = { tm: { value: 0 }, luong: { value: 0 }, dai: { value: 1 }, gio: { value: new THREE.Vector3() }, vcam: { value: new THREE.Vector3() }, uO: { value: new THREE.Vector4(0, -999, 0, 0) } };
  const M = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...cong, side: THREE.DoubleSide, uniforms: { ...U, ...mua }, vertexShader: `attribute vec4 h;uniform float tm,luong,dai;uniform vec3 gio,uMat,vcam;uniform vec4 uO;varying float a;varying vec2 q;varying vec3 vW;
  void main(){float xa=h.w<.72?0.:1.;float R=mix(9.,34.,xa);vec3 v=vec3(gio.x,-(8.5+3.*h.x),gio.z);vec3 p=vec3(h.x,h.y,h.z)*2.*R+v*tm;p=mod(p-uMat+R,2.*R)-R+uMat;
    if(uO.w>0.){vec3 d=p-uO.xyz;float l=length(d);p+=normalize(d+1e-3)*max(0.,uO.w-l)*step(l,uO.w);}
    vec3 dir=normalize(v*sign(dai)-vcam*.55*step(.01,abs(dai)));vec3 c=normalize(cross(dir,p-uMat));float d=length(p-uMat);float L=mix(.028,.30+.25*h.y,min(abs(dai),1.))*(1.+xa);float r=mix(.0035,.0055,xa)*(1.+1.5*(1.-min(abs(dai),1.)));
    p+=c*position.x*r*max(1.,d*.10)+dir*(position.y-.5)*L;a=step(h.y*.999,luong)*smoothstep(R,R*.7,d)*smoothstep(.25,.9,d);q=vec2(position.x,position.y*2.-1.);vW=p;gl_Position=a<=0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `varying float a;varying vec2 q;varying vec3 vW;${HAM}
  void main(){vec3 g=(vW-uLuoiGoc)/uLuoiCo;vec3 c=uAmTren*.8+uTrangMau*.05;float dt=dienTat(vW);if(all(greaterThan(g,vec3(0.)))&&all(lessThan(g,vec3(1.))))c+=texture(uLuoi,g).rgb*.5*dt;
    for(int i=0;i<uSoDen;i++){vec3 d=uDenP[i].xyz-vW;float r=uDenP[i].w,l=dot(d,d);if(l<r*r)c+=uDenM[i].rgb*.10*(1.-l/(r*r))/(l*.6+1.);}
    float s=max(0.,1.-q.x*q.x)*max(0.,1.-q.y*q.y);gl_FragColor=vec4(min(c,vec3(3.))*s*a*.62,0.);}` })); M.frustumCulled = false; M.renderOrder = 20; S.add(M);

  return { uni, trang, mu, mua, hat: M, P,
    /** dat(t, B, cam): đặt trăng, mí mắt, mưa cho khung hình này */
    khung(t, B, cam, dt) {
      const e = em(B), xa = 1500, bk = xa * (.032 + .215 * e); trang.position.copy(U.uTrang.value).multiplyScalar(xa).add(cam.position); trang.scale.setScalar(bk); trang.quaternion.copy(cam.quaternion); trang.lookAt(cam.position);
      const nhin = P.nhin || nhinV.set(0, 0, 0); mu.nh.value.set(nhin.x, nhin.y); mu.mo.value = P.mo; mu.nut.value = P.nut * e; mu.dong.value = .25 + .75 * P.mo; vd.visible = B > .02;
      if (vd.visible) { for (let i = 0; i < nd; i++) { const a = i * 2.39996 + t * (.02 + .015 * bam(i)), r = 1.32 + .8 * bam(i + .4) ** 1.6 + (1 - e) * 2; J.position.set(r * Math.cos(a), (bam(i + .7) - .5) * .10, r * Math.sin(a)); J.rotation.set(t * .1 + i, t * .07 + i, 0); J.scale.setScalar((.004 + .034 * bam(i + .2) ** 5) * e || 1e-4); J.updateMatrix(); da.setMatrixAt(i, J.matrix); } da.instanceMatrix.needsUpdate = true; }
      M.visible = mua.luong.value > .001;
    } };
}
