// Hậu kỳ: bóng đổ, sương khối ăn đèn, đường ướt soi gương (dò tia trong màn hình), che khuất, loé sáng, pha màu phim, ống kính Gale.
import * as THREE from 'three';
import { U, HAM, SO_DEN } from './vatlieu.js';

const TAM = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)), null); TAM.frustumCulled = false;
const V = 'varying vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const sc = new THREE.Scene(); sc.add(TAM); const cm = new THREE.Camera();
const mt = (fs, uniforms, defines = {}) => new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: fs, uniforms, defines, depthTest: false, depthWrite: false });
const DS = `uniform highp sampler2D tD;uniform mat4 uIP,uIV,uPr,uVi;uniform vec2 uGanXa;
vec3 xem(vec2 u){float z=texture2D(tD,u).r;vec4 q=uIP*vec4(vec3(u,z)*2.-1.,1.);return q.xyz/q.w;}`;

export class HauKy {
  constructor(R, muc, o = null) {
    this.R = R; this.muc = muc; const h = THREE.HalfFloatType;
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: h, samples: muc.khu, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
    const nho = () => new THREE.WebGLRenderTarget(4, 4, { type: h, depthBuffer: false });
    this.sg = nho(); this.sg2 = nho(); this.ao = nho(); this.ghep = nho(); this.L = [...Array(muc.loe)].map(nho); this.K = [...Array(muc.loe - 1)].map(nho); this.cu = nho();
    this.bong = new THREE.WebGLRenderTarget(muc.bong, muc.bong, { depthTexture: new THREE.DepthTexture(muc.bong, muc.bong, THREE.UnsignedIntType) }); this.bong.depthTexture.minFilter = this.bong.depthTexture.magFilter = THREE.NearestFilter; U.uBong.value = this.bong.depthTexture; U.uBongCo.value = muc.bong;
    this.mtBong = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 400);
    const c = this.c = { tM: { value: this.rt.texture }, tD: { value: this.rt.depthTexture }, uIP: { value: new THREE.Matrix4() }, uIV: { value: new THREE.Matrix4() }, uPr: { value: new THREE.Matrix4() }, uVi: { value: new THREE.Matrix4() }, uGanXa: { value: new THREE.Vector2() }, uPx: { value: new THREE.Vector2() }, uKhung: { value: 0 } };
    // sương khối: bước tia qua lưới đèn phố + bóng trăng; đèn động tính bằng công thức kín
    this.mSuong = mt(`varying vec2 u;${HAM}${DS}uniform float uKhung;
  void main(){vec3 v=xem(u);float z=texture2D(tD,u).r;vec3 P=(uIV*vec4(v,1.)).xyz;vec3 rd=P-uMat;float d=length(rd);rd/=d;float D=min(d,TAMXA);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+uKhung*.618);
    vec3 s=vec3(0.);float T=1.,dd=D/float(BUOC);float mu=max(dot(rd,uTrang),0.);float pg=.25+1.6*pow(mu,6.)+3.*pow(mu,40.);
    for(int i=0;i<BUOC;i++){float x=(float(i)+j)/float(BUOC);x*=x;float t=x*D,dt=2.*sqrt(x)*dd;vec3 p=uMat+rd*t;float nh=texture(uNhieu,p.xz*.011+vec2(uT*.004,p.y*.013)).r;float m=uSuong.y*exp(-max(p.y,0.)*uSuong.z)*(.35+1.5*nh*nh);
      vec3 g=(p-uLuoiGoc)/uLuoiCo;vec3 l=uAmTren*.35;if(all(greaterThan(g,vec3(0.)))&&all(lessThan(g,vec3(1.))))l+=texture(uLuoi,g).rgb*.20*dienTat(p);
      vec4 q=uBongMT*vec4(p,1.);vec3 b=q.xyz*.5+.5;float bs=max(abs(q.x),abs(q.y))<.99?step(b.z,texture(uBong,b.xy).r):.7;l+=uTrangMau*pg*mix(.055,.026,uB)*bs;
      s+=l*m*T*dt;T*=exp(-m*dt*.22);}
    for(int i=0;i<uSoDen;i++){vec3 q=uDenP[i].xyz-uMat;float b=dot(q,rd);vec3 k=q-rd*b;float h=max(sqrt(dot(k,k)),.25);float a=(atan((d-b)/h)+atan(b/h))/h;float r=uDenP[i].w;s+=uDenM[i].rgb*uDenM[i].w*a*uSuong.y*.16*smoothstep(r*1.6,0.,h);}
    gl_FragColor=vec4(s,T);}`, { ...U, ...c }, { ...(muc.sieu ? { SIEU: 1 } : {}), BUOC: muc.buoc, TAMXA: '110.' });
    this.mMo = mt(`varying vec2 u;uniform sampler2D tS;uniform vec2 uH;${DS}void main(){float z0=xem(u).z;vec4 s=vec4(0.);float w=0.;for(int i=-3;i<=3;i++){vec2 q=u+uH*float(i);float k=exp(-float(i*i)*.14)*exp(-abs(xem(q).z-z0)*1.2/(1.+abs(z0)*.06));s+=texture2D(tS,q)*k;w+=k;}gl_FragColor=s/w;}`, { ...c, tS: { value: null }, uH: { value: new THREE.Vector2() } });
    this.mAo = mt(`varying vec2 u;${DS}uniform float uKhung;void main(){vec3 p=xem(u);if(p.z<-140.){gl_FragColor=vec4(1.);return;}vec3 n=normalize(cross(dFdx(p),dFdy(p)));float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584)))+uKhung*.618)*6.283,o=0.;
    for(int i=0;i<MAU;i++){float f=(float(i)+.5)/float(MAU),a=j+f*6.283*3.;float r=1.3*f;vec2 q=u+vec2(cos(a),sin(a))*r*vec2(uPr[0][0],uPr[1][1])*.5/max(-p.z,.4);vec3 d=xem(q)-p;float l=length(d);o+=max(0.,dot(n,d/l)-.12)*smoothstep(2.2,.3,l);}
    gl_FragColor=vec4(pow(clamp(1.-o*2.1/float(MAU),0.,1.),1.4));}`, { ...c }, { MAU: Math.max(1, muc.aoMau) });
    // ghép: che khuất + phản chiếu mặt đường ướt + sương
    this.mGhep = mt(`varying vec2 u;uniform sampler2D tM,tS,tO;uniform float uKhung;${HAM}${DS}
  vec4 soi(vec3 p,vec3 r){float j=b2(gl_FragCoord.xy+fract(uKhung*.37)*91.);float t=.12+.25*j,b=.22;vec3 q;for(int i=0;i<TIA;i++){q=p+r*t;vec4 c=uPr*vec4(q,1.);vec2 s=c.xy/c.w*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.||c.w<0.)return vec4(0.);float z=xem(s).z,d=z-q.z;
      if(d>0.&&d<b*2.2+.35){float lo=t-b,hi=t;for(int k=0;k<4;k++){float m=(lo+hi)*.5;q=p+r*m;c=uPr*vec4(q,1.);s=c.xy/c.w*.5+.5;if(xem(s).z>q.z)hi=m;else lo=m;}vec2 e=smoothstep(vec2(0.),vec2(.09),s)*smoothstep(vec2(1.),vec2(.91),s);return vec4(min(texture2D(tM,s).rgb,vec3(9.)),e.x*e.y);}b*=1.14;t+=b;}return vec4(0.);}
  void main(){vec4 m=texture2D(tM,u);vec3 c=m.rgb;float z=texture2D(tD,u).r;
#ifdef SIEU
    float ao=1.;
#else
    float ao=texture2D(tO,u).r;
#endif
    
    if(z<1.){float L=dot(c,vec3(.3,.6,.1));c*=mix(ao,1.,smoothstep(.25,1.6,L));
#ifndef SIEU
      if(m.a>.02){vec3 p=xem(u);vec3 P=(uIV*vec4(p,1.)).xyz;float xa=-p.z;vec2 g=uMua>0.&&xa<34.?gon(P.xz,uT)*uMua*smoothstep(34.,6.,xa):vec2(0.);float nh=(1.-smoothstep(.35,.95,m.a));vec3 rn=texture(uNhieu,P.xz*.9).rgb-.5,r2=vec3(b2(gl_FragCoord.xy)-.5,0.,b2(gl_FragCoord.yx+7.)-.5);
        vec3 N=normalize(vec3(0.,1.,0.)+vec3(g.x,0.,g.y)*.05+rn*vec3(.05,0.,.05)*(.25+nh*1.3)+r2*nh*.09);vec3 v=normalize(P-uMat),r=reflect(v,N);r.y=abs(r.y);float F=.03+.97*pow(1.-max(dot(-v,N),0.),5.);vec4 s=soi(p,mat3(uVi)*r);
        vec3 k=s.rgb*s.a;c+=k*F*m.a*mix(1.15,.62,nh)*1.25;}
#endif
    }
    vec4 s=texture2D(tS,u);gl_FragColor=vec4(c*mix(s.a,1.,.0)+s.rgb,1.);}`, { ...U, ...c, tS: { value: null }, tO: { value: null } }, { TIA: muc.tia, ...(muc.sieu ? { SIEU: 1 } : {}) });
    this.mXuong = mt(`varying vec2 u;uniform sampler2D tM;uniform vec2 uPx;uniform float dau;void main(){vec3 s=vec3(0.);float w=0.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec3 c=texture2D(tM,u+vec2(x,y)*uPx).rgb;float k=(x==0?2.:1.)*(y==0?2.:1.);if(dau>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.55,1.7,l);k/=1.+l*.6;}s+=c*k;w+=k;}gl_FragColor=vec4(min(s/w,vec3(40.)),1.);}`, { tM: { value: null }, uPx: { value: new THREE.Vector2() }, dau: { value: 0 } });
    this.mLen = mt(`varying vec2 u;uniform sampler2D tM,tN;uniform vec2 uPx;uniform float k;void main(){vec3 s=vec3(0.);s+=texture2D(tM,u+uPx*vec2(-1.,-1.)).rgb+texture2D(tM,u+uPx*vec2(1.,-1.)).rgb+texture2D(tM,u+uPx*vec2(-1.,1.)).rgb+texture2D(tM,u+uPx*vec2(1.,1.)).rgb;s+=2.*(texture2D(tM,u+uPx*vec2(-1.4,0.)).rgb+texture2D(tM,u+uPx*vec2(1.4,0.)).rgb+texture2D(tM,u+uPx*vec2(0.,-1.4)).rgb+texture2D(tM,u+uPx*vec2(0.,1.4)).rgb);gl_FragColor=vec4(texture2D(tN,u).rgb+s/12.*k,1.);}`, { tM: { value: null }, tN: { value: null }, uPx: { value: new THREE.Vector2() }, k: { value: .82 } });
    // khung cuối: giọt mưa trên ống kính, nhiễu sóng, nhoè hướng, pha màu phim
    this.o = o || { uNhieuS: { value: 0 }, uGiot: { value: 0 }, uGioK: { value: new THREE.Vector2() }, uNhoe: { value: new THREE.Vector3() }, uPhoi: { value: 1 }, uDoMat: { value: 0 }, uVien: { value: 1 }, uTra: { value: 0 }, uTrang_: { value: 0 }, uVe: { value: 0 }, uDen: { value: 0 }, uTi: { value: 1 }, uDap: { value: new THREE.Vector4(.5, .5, 0, 0) } };
    this.mCuoi = mt(`varying vec2 u;uniform sampler2D tM,tL,uNhieu;uniform float uT,uB,uNhieuS,uGiot,uPhoi,uVien,uTra,uTrang_,uVe,uDen,uTi,uDoMat;uniform vec2 uGioK,uPx;uniform vec3 uNhoe;uniform vec4 uDap;
  float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  vec3 giot(vec2 p){vec3 o=vec3(0.);for(int k=0;k<3;k++){float n=k==0?7.:k==1?13.:23.;vec2 q=p*n-uGioK*uT*.06*n*.15;float cot=floor(q.x);if(k==0)q.y+=uT*.05*h1(vec2(cot,3.));vec2 i=floor(q)+40.,f=fract(q)-.5;float h=h1(i+float(k)*17.);float t=fract(uT*.045+h*7.);float r=(.055+.11*h1(i+3.)*h1(i+8.))*smoothstep(0.,.03,t)*smoothstep(1.,.35,t)*step(h1(i+31.),uGiot*(k==0?.30:k==1?.24:.13));vec2 c=(vec2(h1(i+5.),h1(i+9.))-.5)*.6;vec2 d=f-c;d.x+=.12*r*sin(d.y*9./r*.2+h*20.);d.y*=d.y>0.?.62:.95;float l=length(d);if(l<r){float x=l/r;o.xy+=d/r*x*x*.55+d*.5;o.z=max(o.z,smoothstep(1.,.75,x)*(.5+.5*d.y/r));}}return o;}
  vec3 phim(vec3 x){x=max(vec3(0.),x);const mat3 I=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 O=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=I*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(O*(a/b),0.,1.);}
  void main(){vec2 p=u,c=u-.5;vec2 as=vec2(uTi,1.);
    if(uNhieuS>0.){float y=floor(p.y*70.),b=h1(vec2(y,floor(uT*24.)));p.x+=(b-.5)*.11*uNhieuS*step(1.-uNhieuS*.55,b)+(h1(vec2(floor(p.y*9.),floor(uT*11.)))-.5)*.05*uNhieuS*uNhieuS;}
    vec3 g=uGiot>0.?giot(c*as):vec3(0.);p-=g.xy*.06/as;float r2=dot(c,c);
    float ca=(.0011+.010*uNhieuS)*(1.+uNhoe.z*2.);vec3 s=vec3(0.);
    #if NHOE>1
    vec2 dv=uNhoe.xy+mix(c,u-uDap.xy,.6)*uNhoe.z*.10;float j=h1(gl_FragCoord.xy+fract(uT))-.5;for(int i=0;i<NHOE;i++){vec2 q=p+dv*((float(i)+j)/float(NHOE)-.5);s+=vec3(texture2D(tM,q+c*ca*2.).r,texture2D(tM,q).g,texture2D(tM,q-c*ca*2.).b);}s/=float(NHOE);
    #else
    s=vec3(texture2D(tM,p+c*ca*2.).r,texture2D(tM,p).g,texture2D(tM,p-c*ca*2.).b);
    #endif
    vec3 L=texture2D(tL,p).rgb;s+=L*mix(.055,.075,uB)*(1.+uDoMat);s*=1.+g.z*.10;
    if(uTra>0.){float k=texture2D(uNhieu,p*.7).r*.6+texture2D(uNhieu,p*2.1).g*.4;float m=smoothstep(1.-uTra,1.4-uTra,k+r2);s=mix(s,(s+L*.05)*vec3(.62,.36,.16)*.8+vec3(.02,.009,.003),m*.88);}
    s*=uPhoi*(1.-uVien*r2*1.15);s=phim(s*1.12);
    // tông Deadly Card: tối ngả xanh đen (A) hoặc đỏ rất sâu (B), sáng ngả bạc
    float l=dot(s,vec3(.3,.59,.11));vec3 bt=mix(vec3(.86,.97,1.16),vec3(1.10,.93,1.0),uB);s=mix(s*bt,s,smoothstep(0.,.5,l));s=mix(vec3(l),s,1.08);
    s=pow(s,vec3(1./2.2));if(uVe>0.){vec2 e=uPx*1.6;vec2 v=u;float a=dot(texture2D(tM,v+vec2(-e.x,-e.y)).rgb,vec3(.33)),b=dot(texture2D(tM,v+vec2(e.x,-e.y)).rgb,vec3(.33)),c=dot(texture2D(tM,v+vec2(-e.x,e.y)).rgb,vec3(.33)),d=dot(texture2D(tM,v+e).rgb,vec3(.33));float g=length(vec2(a+c-b-d,a+b-c-d))/(a+b+c+d+.02);vec2 q=u/uPx;float vai=texture2D(uNhieu,q/420.).r,soi=.5+.25*sin(q.x*1.7)+.25*sin(q.y*1.7);float lu=dot(s,vec3(.3,.59,.11));float bt=smoothstep(.10,.55,g*(.7+.8*vai));float nh=texture2D(uNhieu,q/1300.).g;float ch=smoothstep(.0,.16,.20-lu)*smoothstep(.45,.95,.5+.5*sin((q.x+q.y*.8)*.62+nh*42.))*(.25+.6*vai)*.5+smoothstep(.0,.08,.09-lu)*smoothstep(.45,.95,.5+.5*sin((q.x*.7-q.y)*.66+nh*38.))*.3*vai;vec3 giay=vec3(.955,.94,.905)*(.955+.045*soi);vec3 mu=mix(giay,min(giay,s*1.5+.22),.62*(1.-smoothstep(.55,1.,uVe)));vec3 tr=mu*(1.-.82*max(bt,ch*.8));float mep=smoothstep(0.,.18,uVe*1.35-vai*.75-.35*length(u-.5));s=mix(s,tr,mep);}
    if(uDap.z>0.){vec2 e=(u-uDap.xy)*as;float an=atan(e.y,e.x),d=length(e);float t=texture2D(uNhieu,vec2(an*1.9,uDap.w*.37+.1)).r*.6+texture2D(uNhieu,vec2(an*5.3,uDap.w*.61+.4)).g*.4;float lu=dot(s,vec3(.3,.59,.11));float tia=smoothstep(.50,.62,t+d*.22-.05);float am=0.;for(int i=0;i<10;i++){float g=float(i)*2.4;am+=pow(max(dot(phim(texture2D(tM,u+vec2(cos(g),sin(g))/as*(.02+.016*float(i))).rgb*uPhoi*1.12),vec3(.3,.59,.11)),0.),.4545);}float ng=clamp(am*.104,.20,.80);float v=smoothstep(ng,ng+.06,lu+(.10-d*.24)*(1.-tia)*(1.-ng)+.02);v=max(v,smoothstep(.13,.10,d+(t-.5)*.16));vec3 xu=vec3(.95,.92,.87),muc=vec3(.035,.02,.03),doo=vec3(.72,.05,.09);vec3 q=mix(muc,xu,v);q=mix(q,doo,tia*(1.-v)*.85);if(uDap.w>.5)q=mix(xu,mix(doo,muc,smoothstep(.05,.5,d)),v);s=mix(s,q,uDap.z);}
    s=mix(s,vec3(.955,.94,.905)*(.97+.03*sin(u.x/uPx.x*1.7)*sin(u.y/uPx.y*1.7)),uTrang_);s*=1.-uDen;float n=h1(gl_FragCoord.xy+fract(uT*7.)*113.);s+=(n-.5)*(.026+.25*uNhieuS*step(.6,h1(vec2(floor(u.y*220.),floor(uT*30.)))));gl_FragColor=vec4(s,1.);}`, { tM: { value: null }, tL: { value: null }, uNhieu: U.uNhieu, uT: U.uT, uB: U.uB, uPx: { value: new THREE.Vector2() }, ...this.o }, { NHOE: muc.nhoe });
    this.mKhu = mt(`varying vec2 u;uniform sampler2D tM;uniform vec2 uPx;float l(vec2 o){return dot(texture2D(tM,u+o*uPx).rgb,vec3(.3,.59,.11));}void main(){float a=l(vec2(-1,-1)),b=l(vec2(1,-1)),c=l(vec2(-1,1)),d=l(vec2(1,1)),m=l(vec2(0));float mn=min(m,min(min(a,b),min(c,d))),mx=max(m,max(max(a,b),max(c,d)));vec2 r=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float k=max((a+b+c+d)*.03,.008);r=clamp(r/(min(abs(r.x),abs(r.y))+k),-8.,8.)*uPx;vec3 A=.5*(texture2D(tM,u+r*(1./3.-.5)).rgb+texture2D(tM,u+r*(2./3.-.5)).rgb),B=A*.5+.25*(texture2D(tM,u-r*.5).rgb+texture2D(tM,u+r*.5).rgb);float x=dot(B,vec3(.3,.59,.11));gl_FragColor=vec4(x<mn||x>mx?A:B,1.);}`, { tM: { value: null }, uPx: { value: new THREE.Vector2() } });
    this.bo = () => { for (const r of [this.rt, this.sg, this.sg2, this.ao, this.ghep, this.cu, this.bong, this.ldr, ...this.L, ...this.K]) { r.depthTexture?.dispose(); r.dispose(); } for (const m of [this.mSuong, this.mMo, this.mAo, this.mGhep, this.mXuong, this.mLen, this.mCuoi, this.mKhu]) m.dispose(); };
    this.ldr = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
  }
  co(w, h) { const m = this.muc; this.w = w; this.h = h; this.rt.setSize(w, h); this.ghep.setSize(w, h); this.ldr.setSize(w, h); const k = m.suongTi; for (const r of [this.sg, this.sg2]) r.setSize(Math.ceil(w * k), Math.ceil(h * k)); this.ao.setSize(Math.ceil(w * k), Math.ceil(h * k)); let a = w, b = h; this.L.forEach((r, i) => { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); r.setSize(a, b); this.K[i]?.setSize(a, b); }); this.o.uTi.value = w / h; }
  ve(m, d) { TAM.material = m; this.R.setRenderTarget(d); this.R.render(sc, cm); }
  /** bóng trăng: chỉ khu quanh Gale, vẽ những thứ ở tầng 1 */
  bongDo(S, cam, bk) { if (this.muc.sieu) return; const c = this.mtBong, L = U.uTrang.value; c.left = c.bottom = -bk; c.right = c.top = bk; const buoc = bk * 2 / this.muc.bong * 4; const f = this._f || (this._f = new THREE.Vector3()); cam.getWorldDirection(f); f.multiplyScalar(bk * .45).add(cam.position); f.y = Math.min(f.y, 30); f.set(Math.round(f.x / buoc) * buoc, Math.round(f.y / buoc) * buoc, Math.round(f.z / buoc) * buoc);
    c.position.copy(f).addScaledVector(L, 200); c.lookAt(f); c.updateMatrixWorld(); c.updateProjectionMatrix(); U.uBongMT.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse); c.layers.set(1);
    const doi = []; S.traverseVisible(o => { if (o.isMesh && o.layers.isEnabled(1) && o.material.bong) { doi.push(o, o.material); o.material = o.material.bong; } }); const t = U.uBong.value; U.uBong.value = null; this.R.setRenderTarget(this.bong); this.R.clear(); this.R.render(S, c); U.uBong.value = t; for (let i = 0; i < doi.length; i += 2) doi[i].material = doi[i + 1]; }
  xong(S, cam, ra = null) {
    const R = this.R, c = this.c, m = this.muc; R.setRenderTarget(this.rt); R.clear(); R.render(S, cam);
    c.uIP.value.copy(cam.projectionMatrixInverse); c.uIV.value.copy(cam.matrixWorld); c.uPr.value.copy(cam.projectionMatrix); c.uVi.value.copy(cam.matrixWorldInverse); c.uKhung.value = (c.uKhung.value + 1) % 64;
    this.ve(this.mSuong, this.sg); const u = this.mMo.uniforms, kx = 1 / this.sg.width, ky = 1 / this.sg.height; u.tS.value = this.sg.texture; u.uH.value.set(kx, 0); this.ve(this.mMo, this.sg2); u.tS.value = this.sg2.texture; u.uH.value.set(0, ky); this.ve(this.mMo, this.sg);
    if (!m.sieu) { this.ve(this.mAo, this.ao); u.tS.value = this.ao.texture; u.uH.value.set(kx, 0); this.ve(this.mMo, this.sg2); u.tS.value = this.sg2.texture; u.uH.value.set(0, ky); this.ve(this.mMo, this.ao); }
    const g = this.mGhep.uniforms; g.tS.value = this.sg.texture; g.tO.value = this.ao.texture; this.ve(this.mGhep, this.ghep);
    let t = this.ghep; const x = this.mXuong.uniforms; this.L.forEach((r, i) => { x.tM.value = t.texture; x.uPx.value.set(1 / t.width, 1 / t.height); x.dau.value = i ? 0 : 1; this.ve(this.mXuong, r); t = r; });
    const l = this.mLen.uniforms; for (let i = this.L.length - 2; i >= 0; i--) { l.tM.value = t.texture; l.tN.value = this.L[i].texture; l.uPx.value.set(1 / t.width, 1 / t.height); this.ve(this.mLen, this.K[i]); t = this.K[i]; }
    const k = this.mCuoi.uniforms; k.tM.value = this.ghep.texture; k.tL.value = t.texture; k.uPx.value.set(1 / this.w, 1 / this.h); if (m.fxaa) { this.ve(this.mCuoi, this.ldr); this.mKhu.uniforms.tM.value = this.ldr.texture; this.mKhu.uniforms.uPx.value.copy(k.uPx.value); this.ve(this.mKhu, ra); } else this.ve(this.mCuoi, ra);
  }
}
