// Vật liệu chung của cả thế giới: một chương trình tô duy nhất, đọc 16 lớp vật liệu quét thật.
// Mọi thứ (phố, xích, ô, mảnh vỡ) đi qua đây nên ăn cùng ánh trăng, cùng đèn, cùng sương và cùng độ ướt.
import * as THREE from 'three';

export const LOP = { VUA: 0, SON: 1, BTONG: 2, BTONG_CU: 3, GACH: 4, GACH_SON: 5, GACH_MEN: 6, DA: 7, NHUA: 8, VIAHE: 9, TON: 10, RI: 11, KIMLOAI: 12, GO: 13, VAI: 14, THEP: 15 };
export const LOAI = { BEMAT: 0, KINH: 1, PHAT: 2, BIEN: 3, DUONG: 4, UV: 5 };
const CO = [2.6, 2.2, 3.6, 3, 1.5, 1.7, .9, 1.9, 3.4, 2, 1.25, 2.4, 1.6, 1.5, .6, 1.1];   // cỡ thật của mỗi lớp (mét)
export const SO_DEN = 12;                                                                    // đèn động tối đa mỗi khung

export const U = {   // các biến dùng chung, mọi vật liệu trỏ vào cùng một chỗ
  uChan: { value: Array.from({ length: 4 }, () => new THREE.Vector4()) },
  uAl: { value: null }, uNr: { value: null }, uBan: { value: null }, uNhieu: { value: null }, uVet: { value: null }, uBien: { value: null }, uToa: { value: null }, uCuaVo: { value: null },
  uStu: { value: new THREE.Vector4(1.15, 1.7, .26, 1.0) }, uT: { value: 0 }, uB: { value: 0 }, uTat: { value: 1e4 }, uMua: { value: 0 }, uUot: { value: 1 },
  uBP: { value: new THREE.Vector4(0, 0, 0, 0) }, uTraV: { value: new THREE.Vector4(0, 0, 0, 0) }, uTrang: { value: new THREE.Vector3(-.045, .46, -.89).normalize() }, uTrangMau: { value: new THREE.Color() },
  uAmTren: { value: new THREE.Color() }, uAmDuoi: { value: new THREE.Color() },
  uLuoi: { value: null }, uLuoiH: { value: null }, uLuoiGoc: { value: new THREE.Vector3() }, uLuoiCo: { value: new THREE.Vector3(1, 1, 1) },
  uBong: { value: null }, uBongMT: { value: new THREE.Matrix4() }, uBongCo: { value: 2048 },
  uMtA: { value: null }, uMtB: { value: null }, uMtHs: { value: 0 },
  uDenP: { value: Array.from({ length: SO_DEN }, () => new THREE.Vector4(0, -999, 0, 1)) }, uDenM: { value: Array.from({ length: SO_DEN }, () => new THREE.Vector4()) }, uSoDen: { value: 0 },
  uMat: { value: new THREE.Vector3() }, uSuong: { value: new THREE.Vector4(.012, .05, 0, 0) }, uSuongMau: { value: new THREE.Color() },
};

// ---- biến dạng thành phố ở mặt B: nhà mọc dài và vặn quanh tâm của chính nó ----
export const BIEN_DANG = `
uniform sampler2D uToa;uniform float uB;uniform vec4 uChan[4];
// sóng dư chấn: nhà cao thì ngọn lắc mạnh, đồ trên đường nảy lên khi sóng đi qua
vec3 lac(vec2 g,float h){vec3 o=vec3(0.);for(int i=0;i<4;i++){float k=uChan[i].w;if(k<=0.)continue;vec2 e=g-uChan[i].xy;float d=length(e)+.01,s=uChan[i].z-d;if(s<0.)continue;k*=exp(-s*.022)/(1.+d*.004);o.xz+=e/d*sin(s*.11)*k*h*.05;o.y+=sin(min(s*.11,3.1416))*k*.8;}return o;}
vec3 nay(vec2 g){vec3 o=vec3(0.);for(int i=0;i<4;i++){float k=uChan[i].w;if(k<=0.)continue;vec2 e=g-uChan[i].xy;float d=length(e)+.01,s=uChan[i].z-d;if(s<0.||s>60.)continue;o.y+=abs(sin(s*.16))*exp(-s*.05)*k*2.2;o.xz+=e/d*sin(s*.0524)*k*.7;}return o;}
vec3 bienDang(vec3 p,float id){ if(id<0.||uB<=0.)return p; vec4 t=texelFetch(uToa,ivec2(int(mod(id,64.)),int(id/64.)),0);if(t.w>90.)return vec3(p.x,-999.,p.z);
  float h=max(p.y,0.);p.y+=h*t.z*uB;float a=t.w*uB*p.y*.01;vec2 q=p.xz-t.xy;float c=cos(a),s=sin(a);p.xz=t.xy+vec2(c*q.x-s*q.y,s*q.x+c*q.y);p+=lac(t.xy,h);return p;}`;

const DINH = `
attribute vec4 aMau,aMat,aPhu;attribute vec2 aUv;
#ifdef TOA
attribute float aId;attribute float aCua;
#endif
#ifdef NHIEUBAN
attribute mat4 iMt;attribute vec4 iMau;attribute vec2 iThem;
#endif
uniform float uT;
varying vec3 vP,vP0,vN,vN0;varying vec4 vMau,vPhu;flat varying vec4 vMat;varying vec2 vUv;flat varying vec2 vThem;flat varying float vCua;
${BIEN_DANG}
#ifdef BIEN_HINH
BIEN_HINH_MA
#endif
void main(){
  vec3 p=position,n=normal;vMau=aMau;vMat=aMat;vPhu=aPhu;vUv=aUv;vThem=vec2(0.,0.);vCua=-1.;
#ifdef BIEN_HINH
  bienHinh(p,n);
#endif
  vP0=p;vN0=n;float id=-1.;
#ifdef TOA
  id=aId;vCua=aCua;
#endif
#ifdef NHIEUBAN
  mat3 m3=mat3(iMt);vec3 s2=vec3(dot(m3[0],m3[0]),dot(m3[1],m3[1]),dot(m3[2],m3[2]));p=(iMt*vec4(p,1.)).xyz;n=normalize(m3*(n/max(s2,1e-9)));
  vMau.rgb*=iMau.rgb;vThem=iThem;vMau.a=aMau.a;id=iThem.x;vP0+=vec3(iThem.y*7.,iThem.y*3.,iThem.y*5.);vThem=vec2(iMau.a,iThem.y);
#ifdef THEO_TOA
  vP0=p;vN0=n;
#endif
#endif
  p=(modelMatrix*vec4(p,1.)).xyz;n=normalize(mat3(modelMatrix)*n);
#if defined(NHIEUBAN)&&!defined(THEO_TOA)
  {vec3 g=(modelMatrix*vec4(iMt[3].xyz,1.)).xyz;p+=bienDang(g,id)-g;
#ifndef CORE
  if(id<0.&&id>-1.5)p+=nay(g.xz);
#endif
  }
#else
  p=bienDang(p,id);
#endif
  vP=p;vN=n;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;

export const HAM = `
uniform sampler2DArray uAl,uNr;uniform sampler2D uBan,uNhieu,uVet,uBien,uCuaVo;uniform highp sampler3D uLuoi,uLuoiH;uniform vec3 uLuoiGoc,uLuoiCo;
uniform float uT,uB,uTat,uMua,uUot,uBongCo,uMtHs;uniform vec3 uTrang,uTrangMau,uAmTren,uAmDuoi,uMat,uSuongMau;uniform vec4 uSuong,uBP,uTraV,uStu;uniform highp sampler2D uBong;uniform mat4 uBongMT;
uniform samplerCube uMtA,uMtB;uniform vec4 uDenP[${SO_DEN}],uDenM[${SO_DEN}];uniform int uSoDen;
const float CO[16]=float[16](${CO.map(x => x.toFixed(2)).join(',')});
float b1(float n){return fract(sin(n*127.1)*43758.5453);}float b2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float dienTat(vec3 p){return smoothstep(uTat+6.,uTat-6.,length(p.xz)+b2(floor(p.xz/9.))*30.);}   // mất điện lan theo dãy phố
float D_(float h,float a){float a2=a*a,d=h*h*(a2-1.)+1.;return a2/(3.14159*d*d+1e-5);}
float Vis(float nl,float nv,float a){float k=a*.5;return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k));}
vec3 mot(vec3 L,vec3 I,vec3 n,vec3 V,vec3 kt,vec3 F0,float nham){float nl=dot(n,L);if(nl<=0.)return vec3(0.);vec3 H=normalize(L+V);float a=max(nham*nham,.012),nv=max(dot(n,V),.05);
  vec3 F=F0+(1.-F0)*pow(1.-max(dot(H,V),0.),5.);return I*nl*(kt*.318+F*min(D_(max(dot(n,H),0.),a)*Vis(nl,nv,a),40.));}
float bongTrang(vec3 p,vec3 n){
#ifdef SIEU
  return .8;
#endif
  vec4 q=uBongMT*vec4(p+n*.06,1.);vec3 s=q.xyz*.5+.5;vec2 b=abs(q.xy);if(max(b.x,b.y)>.98||s.z>1.)return 1.;
  float g=b2(gl_FragCoord.xy)*6.283,o=0.;mat2 r=mat2(cos(g),sin(g),-sin(g),cos(g));const vec2 K[5]=vec2[5](vec2(0.),vec2(.8,.3),vec2(-.4,.75),vec2(-.7,-.5),vec2(.35,-.8));
  for(int i=0;i<5;i++){float d=texture(uBong,s.xy+r*K[i]*1.7/uBongCo).r;o+=step(s.z-.0006,d);}return mix(o/5.,1.,smoothstep(.85,.98,max(b.x,b.y)));}
vec3 moiTruong(vec3 R,float nham){float l=nham*5.5;return mix(textureLod(uMtA,R,l).rgb,textureLod(uMtB,R,l).rgb,uB)*uMtHs;}
vec3 suongMo(vec3 c,vec3 p){float d=length(p-uMat);float k=1.-exp(-d*uSuong.x);return mix(c,uSuongMau,k);}
struct Be{vec3 mau;float nham,kl;vec3 n;float ao;vec3 phat;float guong;};
float gPC=1.;   // độ phản chiếu riêng của vải tối, 1 là như thường
#ifdef CORE
// dàn đèn phim riêng cho Core: ba tấm hắt sáng đi theo ống kính nên khối nào cũng có mặt sáng, mặt tối và viền
float tam(float x,float a,float b,float m){return smoothstep(a-m,a+m,x)*(1.-smoothstep(b-m,b+m,x));}
vec3 phongChup(Be b,vec3 P,vec3 V,vec3 R,vec3 kt,vec3 F0,vec3 Fr){
  vec3 X=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x),Yc=vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y),Z=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z),Y=normalize(Yc+vec3(0.,.8,0.));
  vec3 A=vec3(.90,.95,1.),B=mix(vec3(.62,.78,1.),vec3(1.,.50,.46),uB);vec3 c=vec3(0.);float nh=max(b.nham,.16);
  c+=mot(normalize(-X*.62+Y*.80+Z*.55),A*uStu.x,b.n,V,kt,F0,nh);c+=mot(normalize(X*.85+Y*.30-Z*.55),B*uStu.y,b.n,V,kt,F0,nh);c+=kt*mix(vec3(.10,.09,.13),vec3(.34,.38,.46),dot(b.n,Y)*.5+.5)*uStu.z;
  float x=dot(R,X),y=dot(R,Y),z=dot(R,Z),m=.03+b.nham*.55;
  float tren=tam(y,.42,.93,m)*(.55+.45*smoothstep(.6,-.6,x)),trai=tam(x,-.92,-.52,m)*tam(y,-.35,.62,m+.05),phai=tam(x,.70,.88,m)*tam(y,-.55,.55,m+.05),chan=.025+.13*smoothstep(-.25,-.95,y);
  c+=(A*(tren*1.5+trai*1.15+chan)+B*(phai*1.7+.10*smoothstep(-.5,.4,-z)))*Fr*uStu.w;
  return c*mix(b.ao,1.,.3);}
#endif
vec3 toSang(Be b,vec3 P,vec3 Ng){
  vec3 V=normalize(uMat-P),kt=b.mau*(1.-b.kl),F0=mix(vec3(.04),b.mau,b.kl)*gPC;float nv=max(dot(b.n,V),.02);
  vec3 c=kt*mix(uAmDuoi,uAmTren,b.n.y*.5+.5)*b.ao;
  float dt=dienTat(P);vec3 g=(P+Ng*1.2-uLuoiGoc)/uLuoiCo;
  if(dt>0.&&all(greaterThan(g,vec3(0.)))&&all(lessThan(g,vec3(1.)))){vec3 E=texture(uLuoi,g).rgb*dt;vec3 h=texture(uLuoiH,g).xyz*2.-1.;float m=length(h);vec3 L=h/max(m,.01);
    float nl=dot(b.n,L);c+=kt*E*b.ao*mix(.6,max(0.,nl*.72+.28),m);c+=mot(L,E*2.*m,b.n,V,vec3(0.),F0,max(b.nham,.28));}
  float bt=bongTrang(P,Ng);if(bt>0.)c+=mot(uTrang,uTrangMau*bt,b.n,V,kt,F0,max(b.nham,.12));
  for(int i=0;i<uSoDen;i++){vec3 d=uDenP[i].xyz-P;float r=uDenP[i].w,l2=dot(d,d);if(l2>r*r)continue;float w=1.-l2*l2/(r*r*r*r);c+=mot(d/sqrt(l2),uDenM[i].rgb*w*w/(l2+.35),b.n,V,kt,F0,max(b.nham,.1))*b.ao;}
  vec3 R=reflect(-V,b.n);vec4 q=b.nham*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a4=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;vec2 AB=vec2(-1.04,1.04)*a4+q.zw;
  c+=moiTruong(R,b.nham)*(F0*AB.x+AB.y*gPC)*b.ao;
#ifdef CORE
  c+=phongChup(b,P,V,R,kt,F0,F0*AB.x+AB.y*gPC);
#endif
  return c+b.phat;}
vec2 gon(vec2 p,float t){vec2 o=vec2(0.);for(int k=0;k<2;k++){vec2 q=p*(k==0?2.2:3.7)+float(k)*7.3,i=floor(q),f=fract(q)-.5;float h=b2(i+float(k)*31.),a=fract(t*1.4+h),r=length(f-(vec2(b2(i+3.),b2(i+9.))-.5)*.4);float w=sin((r-a*.55)*46.)*smoothstep(.09,0.,abs(r-a*.55))*(1.-a);o+=normalize(f+1e-4)*w;}return o;}
`;

const MANH = `
varying vec3 vP,vP0,vN,vN0;varying vec4 vMau,vPhu;flat varying vec4 vMat;varying vec2 vUv;flat varying vec2 vThem;flat varying float vCua;
uniform float uTanRa;
${HAM}
#ifdef THEM_MA
THEM_MA_MA
#endif
// phòng bên trong cửa sổ: dò tia vào một căn phòng hộp, có đồ đạc, rèm, bóng đèn
vec3 phong(vec2 uv,vec2 co,vec3 rd,float h,out float sangP){
  vec3 rm=vec3(max(co.x+1.4,2.8),2.75,2.6+2.*b1(h+3.));vec3 ro=vec3((uv.x-.5)*co.x,uv.y*co.y+.75,0.);vec3 lo=vec3(-rm.x*.5,0.,0.),hi=vec3(rm.x*.5,rm.y,rm.z);
  vec3 t3=(mix(lo,hi,step(0.,rd))-ro)/rd;float t=min(t3.x,min(t3.y,t3.z));vec3 q=ro+rd*t;
  vec3 tuong=mix(vec3(.62,.55,.44),mix(vec3(.42,.52,.55),vec3(.66,.6,.55),b1(h+1.)),step(.45,b1(h+7.)));vec3 c=tuong;
  if(t==t3.y)c=rd.y>0.?vec3(.7):vec3(.28,.2,.14)*(.75+.25*step(.06,fract(q.z*3.)));
  else{c*=.9+.1*texture(uBan,q.zy*.3+q.xx*.2).r;c*=q.y<.12?.5:1.;}
  if(t==t3.z){vec2 w=q.xy;float k=b1(h+11.);   // vách sau: cửa, tranh, kệ sách
    if(k<.35){vec2 d=abs(w-vec2(rm.x*.22*(b1(h)-.5)*2.,1.));if(d.x<.42&&d.y<1.)c=vec3(.2,.13,.09)*(.8+.3*step(.06,abs(d.x-.36)));}
    else if(k<.7){vec2 g=fract(vec2(w.x*7.,w.y*2.6));float o=step(abs(w.x),.75)*step(w.y,2.05);vec3 s=.18+.5*vec3(b2(floor(w*vec2(7.,2.6))),b2(floor(w*vec2(7.,2.6))+4.),b2(floor(w*vec2(7.,2.6))+8.));c=mix(c,s*step(.1,g.y)*(.55+.45*step(.12,g.x)),o);}
    else{vec2 d=abs(w-vec2(.3,1.65));if(d.x<.38&&d.y<.27)c=mix(vec3(.1),.25+.3*texture(uNhieu,w*.4+h).rgb,step(d.x,.34)*step(d.y,.23));}}
  // tủ và bàn đặt trong phòng (tấm phẳng ở nửa phòng)
  float zt=rm.z*(.45+.3*b1(h+5.)),tt=zt/rd.z;if(tt<t){vec3 z=ro+rd*tt;float cx=(b1(h+13.)-.5)*rm.x*.6,wd=.35+.4*b1(h+15.),ht=.75+1.1*step(.6,b1(h+17.));if(abs(z.x-cx)<wd&&z.y<ht){q=z;t=tt;c=vec3(.16,.11,.08)*(.7+.5*step(.03,abs(fract((z.x-cx)*2.2)-.5)));}}
  vec3 den=vec3(0.,rm.y-.35,rm.z*.5);float d=length(q-den);sangP=1.;c*=.25+1.5/(1.+d*d*.75);
  float g=length(cross(rd,den-ro))/max(dot(rd,den-ro),.01);c+=vec3(1.4)*smoothstep(.055,.03,g)*step(length(den-ro),t+.3);
  return c;}
vec3 mauDen(float h){float k=b1(h+21.);return k<.62?vec3(1.,.62,.3):k<.85?vec3(1.,.76,.5):k<.94?vec3(.72,.86,1.):vec3(.95,.45,.32);}
void main(){
  Be b;vec3 Ng=normalize(vN)*(gl_FrontFacing?1.:-1.);vec3 V=normalize(uMat-vP);int lop=int(vMat.x+.5),loai=int(vMat.y+.5);b.n=Ng;b.phat=vec3(0.);b.guong=0.;b.ao=vMau.a;b.kl=vMat.w/255.;b.nham=vMat.z/255.;b.mau=vMau.rgb*vMau.rgb;
  if(loai==${LOAI.PHAT}){float m=dienTat(vP);if(vPhu.x>1.)m=max(m,vPhu.x/255.*(.82+.18*sin(uT*31.+vP0.x))*step(.06,fract(sin(floor(uT*9.)+floor(vP0.x*.03)*7.1)*437.5)));
#ifdef SONG
    m=1.;
#endif
    b.phat=b.mau*vMat.z*.16*m;b.mau*=.2;b.nham=.4;}
  else if(loai==${LOAI.BIEN}){vec4 s=texture(uBien,vUv);float m=max(dienTat(vP),vPhu.x/255.);float nhay=vPhu.z>250.?step(.12,fract(sin(floor(uT*13.)*3.3+floor(vPhu.w+.5))*91.)):1.;b.phat=s.rgb*s.rgb*vMat.z*.02*m*nhay;b.mau=s.rgb*s.rgb*.55;b.nham=.35;b.kl=0.;}
  else if(loai==${LOAI.KINH}){
    vec3 T=normalize(cross(vec3(0.,1.,0.),Ng));vec2 co=max(vPhu.xy*.05,.2);float h=floor(vPhu.z+.5)*1.37+floor(vPhu.w+.5)*.171;
#ifdef NHIEUBAN
    h+=vThem.y;
#endif
   vec3 rd=normalize(vec3(dot(-V,T),-V.y,max(dot(V,Ng),.03)));
    float bat=step(b1(h+31.),b.nham)*dienTat(vP);float vo=vCua>=0.?texelFetch(uCuaVo,ivec2(int(mod(vCua,128.)),int(vCua/128.)),0).r:0.;
#ifdef SIEU
    vec3 p=vec3(.40,.44,.46)*(.45+.6*vUv.y);
#else
    float s;vec3 p=phong(vUv,co,rd,h,s);
#endif
    vec3 md=mauDen(h)*(.55+.9*b1(h+41.));
    vec3 trong_=p*(md*bat*1.15+uAmTren*.35);
    float k=b1(h+51.),re=0.;vec3 mr=mix(vec3(.75,.66,.52),mix(vec3(.5,.24,.2),vec3(.34,.44,.5),b1(h+53.)),step(.5,b1(h+55.)));float x=vUv.x+rd.x*.12/rd.z/co.x,nep=.78+.22*sin(x*co.x*46.+2.*sin(x*9.+h));
    if(k<.34)re=step(x,.16+.3*b1(h+57.))+step(1.-x,.12+.34*b1(h+59.));else if(k<.62)re=1.;else if(k<.76){re=step(.34+.4*b1(h+61.),vUv.y);nep=.65+.35*step(.22,fract(vUv.y*co.y*16.));}
    re=min(re,1.);trong_=mix(trong_,mr*nep*(md*bat*(.32+.2*vUv.y)+uAmTren*.8),re);
    vec2 e=min(vUv,1.-vUv)*co;float kh=step(min(e.x,e.y),.05);if(co.x>1.05)kh=max(kh,step(abs(fract(vUv.x*floor(co.x/.8+.5)+.5)-.5)*co.x/floor(co.x/.8+.5),.024));if(co.y>1.7)kh=max(kh,step(abs(vUv.y-.72)*co.y,.024));
    float ban=texture(uBan,vP0.xy*.21+vP0.z*.17).r;b.n=normalize(Ng+T*(b1(h)-.5)*.02+(texture(uNhieu,vP0.xy*.06+vP0.zz*.05).rgb-.5)*.012);
    // giọt nước đọng trên kính
    vec2 gq=vUv*co*34.;vec2 gi=floor(gq);float gr=.16+.2*b2(gi+h),gd=length(fract(gq)-.5-(vec2(b2(gi+1.),b2(gi+2.))-.5)*.5);float giot=smoothstep(gr,gr*.4,gd)*step(.72,b2(gi+5.))*smoothstep(26.,8.,length(uMat-vP));b.n=normalize(b.n+giot*vec3(b2(gi+7.)-.5,.6,b2(gi+8.)-.5)*.5);
    if(vo>0.){vec2 v=(vUv-.5-vec2(b1(h+71.)-.5,b1(h+73.)-.5)*.3)*co;float an=atan(v.y,v.x),rg=.18+.9*vo*(.6+.55*texture(uNhieu,vec2(an*.9,h)).r+.25*abs(fract(an*2.6+h)-.5));if(length(v)<rg&&kh<.5){gl_FragColor=vec4(suongMo(trong_*.9+uAmTren*.02,vP),0.);return;}kh=max(kh,0.);b.n=normalize(b.n+T*(texture(uNhieu,v*.9).r-.5)*.5);b.phat+=vec3(.05)*smoothstep(.03,0.,length(v)-rg);}
    b.phat+=trong_*(1.-kh)*(.55+.45*ban);b.mau=mix(vec3(.01),b.mau*.3,kh);b.nham=mix(.05+.18*ban,.5,kh);b.kl=0.;b.guong=0.;
  }else{
    vec3 n0=normalize(vN0),T,B;vec2 uv;float cs=CO[lop];
    if(loai==${LOAI.UV}){uv=vUv;T=normalize(cross(abs(n0.y)>.9?vec3(0.,0.,1.):vec3(0.,1.,0.),n0));B=cross(n0,T);}
    else if(abs(n0.y)>.62){uv=vP0.xz;T=vec3(1.,0.,0.);B=vec3(0.,0.,-1.);uv.y=-uv.y;}
    else{T=normalize(cross(vec3(0.,1.,0.),n0));B=cross(n0,T);uv=vec2(dot(vP0,T),vP0.y);}
    vec3 L3=vec3(uv/cs,float(lop));vec3 al=texture(uAl,L3).rgb;al*=al;vec3 nr=texture(uNr,L3).rgb;
    vec3 v1=texture(uBan,uv*.043+.13).rgb,v2=texture(uBan,uv*.19).rgb;
    b.mau*=al*2.;float ban=v1.r*1.35;
#ifdef CORE
    b.mau*=mix(1.,.62+.8*v1.g,.45);
#else
    b.mau*=mix(1.,.45+1.1*v1.g,.75);
#endif
    vec3 nt=vec3(nr.xy*2.-1.,0.);nt.y=-nt.y;
#ifdef TOA
    if(loai==${LOAI.BEMAT}&&abs(n0.y)<.5){   // nước chảy lâu ngày: vệt bẩn dọc tường, chân tường ẩm và sẫm
      float ve=texture(uBan,vec2(uv.x*.55,uv.y*.035)).b;b.mau*=mix(1.,.35+.9*ve,.6);float ch=smoothstep(2.6,0.,vP0.y+v2.r*1.6);b.mau*=1.-.55*ch;b.nham-=.15*ch;
      float ri=smoothstep(.62,.8,v1.b)*smoothstep(.35,.7,ve);b.mau=mix(b.mau,b.mau*vec3(1.1,.7,.45),ri*.6);}
#endif
    b.nham=clamp(b.nham+(nr.z-.55)*.7,.06,1.);
    float uot=uUot*smoothstep(-.2,.7,Ng.y)*step(vMau.a,1.);
    if(loai==${LOAI.DUONG}){                     // mặt đường: vá nhựa, vết nứt, vũng nước soi gương
      float va=texture(uBan,uv*.012).g,vu=smoothstep(.50,.62,texture(uNhieu,uv*.017).r*.62+texture(uNhieu,uv*.071+.4).g*.3+.1*(1.-al.g)+vPhu.x*.004);
      float va2=step(.80,b2(floor(uv/vec2(3.7,2.3)+.3)));b.mau*=1.-.28*va2*step(.06,min(fract(uv.x/3.7+.3),fract(uv.y/2.3+.3)));
      b.mau*=mix(1.,.42,uUot*.9);b.nham=mix(b.nham,.34,uUot*.8);b.mau=mix(b.mau,b.mau*.45,vu*uUot);b.nham=mix(b.nham,.035,vu*uUot);nt.xy*=mix(1.,.04,vu*uUot);
      float d=length(uMat-vP);vec2 g=uMua>0.&&d<38.?gon(vP.xz,uT)*uMua*smoothstep(38.,8.,d):vec2(0.);nt.xy+=g*(.12+.45*vu);b.guong=uUot*mix(.30+.25*(1.-nr.z),1.,vu);
    }else{b.mau*=mix(1.,.55,uot);b.nham=mix(b.nham,min(b.nham,.28),uot*.85);b.guong=uot*.35*step(.9,Ng.y);}
    vec3 Tw=normalize(vN);Tw=abs(n0.y)>.62?normalize(cross(vec3(0.,0.,1.),Tw)*sign(n0.y)+1e-5):normalize(cross(vec3(0.,1.,0.),Tw)+1e-5);vec3 Bw=cross(normalize(vN),Tw);
    b.n=normalize(Ng+(Tw*nt.x-Bw*nt.y)*(loai==${LOAI.DUONG}?.7:.95)*smoothstep(90.,25.,length(uMat-vP)));
    if(vMat.w>1.&&loai==${LOAI.BEMAT}){float xu=smoothstep(.55,.85,v2.r);b.mau=mix(b.mau,vec3(.16,.075,.035)*(.6+v1.g),xu*vPhu.x/255.);b.kl*=1.-xu*vPhu.x/255.;b.nham=mix(b.nham,.85,xu*vPhu.x/255.);}
  }
  {float ri=1.-max(dot(b.n,V),0.);b.phat+=(b.mau+.12)*vThem.x*(.22+3.2*ri*ri);}
#ifdef THEM_MA
  themMa(b,Ng,V);
#endif
  if(uTraV.w>.05){float d=distance(vP,uTraV.xyz);if(d<uTraV.w+2.){float n=texture(uNhieu,vP.xz*.09+vP.y*.11).r,m=texture(uNhieu,vP.zy*.31+vP.x*.23).g;float k=smoothstep(.0,.9,uTraV.w-d+(n-.5)*3.2+(m-.5));float v=smoothstep(.9,.35,abs(uTraV.w-d+(n-.5)*3.2+(m-.5)-.45))*k;b.mau=mix(b.mau,b.mau*vec3(.34,.15,.06)+vec3(.012,.005,.002),k*.9);b.mau*=1.-.5*v;b.nham=mix(b.nham,.12,k*.8);}}
  if(uBP.w>.5){float d=distance(vP,uBP.xyz);if(d<uBP.w){vec3 g=vP*.5,w=fwidth(g)+1e-4,l=1.-min(abs(fract(g+.5)-.5)/w,1.),G=vP*.1,W=fwidth(G)+1e-4,L=1.-min(abs(fract(G+.5)-.5)/W/1.6,1.);vec3 a=1.-smoothstep(.6,.95,abs(Ng));float e=smoothstep(uBP.w,uBP.w-7.,d),q=max(l.x*a.x,max(l.y*a.y,l.z*a.z))*.22*smoothstep(1.,.25,max(w.x,max(w.y,w.z))),Q=max(L.x*a.x,max(L.y*a.y,L.z*a.z));b.phat+=vec3(.10,.32,1.)*((q+Q*.75)*e+exp(-abs(uBP.w-1.-d)*1.6)*.9);}}
  vec3 c=toSang(b,vP,Ng);
  gl_FragColor=vec4(min(suongMo(c,vP),vec3(60.)),b.guong);
}`;

const kho = new Map(), moi = new Set(); let sieu = false;
/** bật bản tô rút gọn cho mức Siêu nhẹ, áp cả cho vật liệu đã dựng */
export function datSieu(b) { sieu = b; for (const m of moi) { if (b) m.defines.SIEU = 1; else delete m.defines.SIEU; m.needsUpdate = true; } }
/** Lấy vật liệu theo cờ: toa (thuộc nhà cửa), nhieuBan (vẽ hàng loạt), theoToa (hàng loạt nhưng gắn trên nhà). themDinh/themManh: mã riêng của từng Core. */
export function vatLieu({ toa = false, nhieuBan = false, theoToa = false, haiMat = false, song = !toa && !nhieuBan, core = false, themDinh = '', themManh = '', uni = {}, khoa = '' } = {}) {
  const k = [toa, nhieuBan, theoToa, haiMat, song, core, khoa].join(); if (!Object.keys(uni).length && kho.has(k)) return kho.get(k);
  const defines = {}; if (toa) defines.TOA = 1; if (song) defines.SONG = 1; if (core) defines.CORE = 1; if (nhieuBan) defines.NHIEUBAN = 1; if (theoToa) defines.THEO_TOA = 1; if (themDinh) defines.BIEN_HINH = 1; if (themManh) defines.THEM_MA = 1;
  if (sieu) defines.SIEU = 1; const vs = DINH.replace('BIEN_HINH_MA', themDinh), fs = MANH.replace('THEM_MA_MA', themManh), uniforms = { ...U, uTanRa: { value: 0 }, ...uni };
  const m = new THREE.ShaderMaterial({ defines, uniforms, vertexShader: vs, fragmentShader: fs, side: haiMat ? THREE.DoubleSide : THREE.FrontSide });
  m.bong = new THREE.ShaderMaterial({ defines, uniforms, vertexShader: vs, fragmentShader: 'void main(){gl_FragColor=vec4(1.);}', side: THREE.DoubleSide, colorWrite: false });
  moi.add(m); if (!Object.keys(uni).length) kho.set(k, m); return m;
}

/** Vật liệu của Core: thêm dàn đèn phim để ra khối. */
export const vatLieuCore = o => vatLieu({ ...o, core: true });

/** Hiệu ứng phát sáng cộng dồn: không ghi kênh alpha (kênh đó giữ độ soi gương của mặt đường). */
export const cong = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };
export const phuMo = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor };

/** Nạp ảnh vật liệu thành hai chồng ảnh trên card. co = 1024 (Cao) hoặc 512 (Vừa, Điện thoại). */
export async function napAnh(co, baoTien = () => {}) {
  const anh = async f => { const r = await fetch('tex/' + f); if (!r.ok) throw new Error(f); return createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); };
  const cv = document.createElement('canvas'); cv.width = cv.height = co; const cx = cv.getContext('2d', { willReadFrequently: true });
  const chong = async (p, dich) => { const d = new Uint8Array(co * co * 4 * 16); const L = await Promise.all(Array.from({ length: 16 }, (_, i) => anh(p + String(i).padStart(2, '0') + '.webp').then(b => (baoTien(), b))));
    L.forEach((b, i) => { cx.setTransform(1, 0, 0, -1, 0, co); cx.drawImage(b, 0, 0, co, co); d.set(cx.getImageData(0, 0, co, co).data, i * co * co * 4); b.close(); });
    const t = new THREE.DataArrayTexture(d, co, co, 16); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; U[dich].value = t; };
  const don = async (f, dich, lap = true) => { const b = await anh(f), t = new THREE.Texture(b); t.flipY = false; if (lap) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; U[dich].value = t; baoTien(); };
  await Promise.all([chong('a', 'uAl'), chong('n', 'uNr'), don('ban.webp', 'uBan'), don('nhieu.webp', 'uNhieu'), don('vet.webp', 'uVet', false)]);
}
