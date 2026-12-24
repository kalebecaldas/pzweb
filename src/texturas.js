// Texturas PBR geradas na placa de vídeo ao abrir o jogo. Cada material é uma "camada" de uma textura em pilha,
// para o mundo inteiro usar um material só (poucas chamadas de desenho).
import * as THREE from 'three';

const GL_BASE = /* glsl */`
precision highp float; precision highp int;
in vec2 vUv; out vec4 outC; uniform int uPass;
uint pcg(uint v){ uint s=v*747796405u+2891336453u; uint w=((s>>((s>>28u)+4u))^s)*277803737u; return (w>>22u)^w; }
float h1(ivec2 p,int per,int sd){ p=((p%per)+per)%per; return float(pcg(uint(p.x)+pcg(uint(p.y)+pcg(uint(sd)))))/4294967295.0; }
vec2 h2(ivec2 p,int per,int sd){ return vec2(h1(p,per,sd),h1(p,per,sd+91)); }
float vn(vec2 p,int per,int sd){ ivec2 i=ivec2(floor(p)); vec2 f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h1(i,per,sd),h1(i+ivec2(1,0),per,sd),f.x),mix(h1(i+ivec2(0,1),per,sd),h1(i+ivec2(1,1),per,sd),f.x),f.y); }
float vn2(vec2 p,ivec2 per,int sd){ ivec2 i=ivec2(floor(p)); vec2 f=fract(p); f=f*f*(3.-2.*f);
  #define HH(o) (float(pcg(uint(((i.x+o.x)%per.x+per.x)%per.x)+pcg(uint(((i.y+o.y)%per.y+per.y)%per.y)+pcg(uint(sd)))))/4294967295.0)
  return mix(mix(HH(ivec2(0,0)),HH(ivec2(1,0)),f.x),mix(HH(ivec2(0,1)),HH(ivec2(1,1)),f.x),f.y); }
float fbm(vec2 u,int per,int o,int sd){ float s=0.,a=.5,n=0.; vec2 p=u*float(per); for(int i=0;i<o;i++){ s+=a*vn(p,per,sd+i*7); n+=a; a*=.5; p*=2.; per*=2; } return s/n; }
float fbm2(vec2 u,ivec2 per,int o,int sd){ float s=0.,a=.5,n=0.; vec2 p=u*vec2(per); for(int i=0;i<o;i++){ s+=a*vn2(p,per,sd+i*7); n+=a; a*=.5; p*=2.; per*=2; } return s/n; }
vec3 voro(vec2 u,int per,int sd){ vec2 p=u*float(per); ivec2 c=ivec2(floor(p)); vec2 f=fract(p); float a=9.,b=9.,id=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ ivec2 o=ivec2(x,y); vec2 q=vec2(o)+h2(c+o,per,sd)-f; float d=dot(q,q); if(d<a){b=a;a=d;id=h1(c+o,per,sd+33);} else if(d<b)b=d; }
  return vec3(sqrt(a),sqrt(b),id); }
float sm(float a,float b,float x){ return smoothstep(a,b,x); }
struct M{ vec3 a; float r; float h; float m; float ao; };
`;
const GL_MAIN = /* glsl */`
void main(){ M c=mat(vUv); outC= uPass==0 ? vec4(sqrt(clamp(c.a,0.,1.)),clamp(c.r,0.03,1.)) : vec4(c.h,c.ao,c.m,1.); }`;
const GL_NORMAL = /* glsl */`
precision highp float; in vec2 vUv; out vec4 outC; uniform sampler2D uH; uniform float uTile; uniform int uN;
void main(){ ivec2 p=ivec2(gl_FragCoord.xy); int k=uN-1; vec4 c=texelFetch(uH,p,0);
  float hx=texelFetch(uH,(p+ivec2(1,0))&k,0).r-texelFetch(uH,(p-ivec2(1,0))&k,0).r; float hy=texelFetch(uH,(p+ivec2(0,1))&k,0).r-texelFetch(uH,(p-ivec2(0,1))&k,0).r;
  vec3 n=normalize(vec3(-hx,-hy,2.*uTile/float(uN))); outC=vec4(n.xy*.5+.5,c.g,c.b); }`;

// nome: [metros por repetição, código]
export const MATERIAIS = {
  grama: [3, `M mat(vec2 u){ M m; float n=fbm(u,4,5,1); float f=fbm(u+vec2(fbm(u,8,3,5))*.05,64,3,9); float b=fbm2(u,ivec2(200,60),2,3)*.5+fbm2(u,ivec2(60,200),2,4)*.5;
    vec3 g=mix(vec3(.066,.077,.028),vec3(.086,.09,.036),sm(.2,.85,n)); g*=.62+b*.76; g=mix(g,vec3(.115,.1,.048),sm(.56,.75,f)*.45);
    m.a=g; m.r=1.; m.h=(f*.6+b*.6)*.03; m.m=0.; m.ao=.55+.45*b; return m; }`],
  terra: [3, `M mat(vec2 u){ M m; float n=fbm(u,5,6,11); vec3 v=voro(u+fbm(u,9,3,3)*.02,34,4); float st=sm(.34,.2,v.x)*step(.88,v.z); vec3 v2=voro(u,90,8); float s2=sm(.3,.2,v2.x)*step(.8,v2.z);
    vec3 c=mix(vec3(.085,.058,.036),vec3(.17,.125,.08),n); c=mix(c,vec3(.24,.21,.17)*(.6+v.z*.6),st*.8); c=mix(c,vec3(.2,.17,.13),s2*.5); c*=.8+.4*fbm(u,120,2,2);
    m.a=c; m.r=.95; m.h=n*.03+st*.012+s2*.004+fbm(u,70,3,6)*.006; m.m=0.; m.ao=.75+.25*n; return m; }`],
  asfalto: [5, `M mat(vec2 u){ M m; float g=fbm(u,220,2,2); vec3 v=voro(u,170,3); float ag=sm(.45,.15,v.x); float big=fbm(u,3,4,8);
    vec2 w=u+(vec2(fbm(u,6,4,21),fbm(u,6,4,22))-.5)*.16; vec3 cr=voro(w,3,17); float e=cr.y-cr.x; float mask=sm(.42,.62,fbm(u,2,3,31)); float crack=sm(.022,.004,e)*mask; vec3 c2=voro(w*1.,13,19); crack=max(crack,sm(.05,.012,c2.y-c2.x)*sm(.6,.72,fbm(u,3,3,37)));
    vec3 c=mix(vec3(.052,.052,.054),vec3(.1,.098,.094),ag*.7+g*.4); c*=.84+big*.3; c=mix(c,vec3(.018,.017,.015),crack*.92);
    float oil=sm(.66,.8,fbm(u,5,3,77)); c=mix(c,c*.5,oil*.7);
    m.a=c; m.r=mix(.9,.6,oil)-ag*.05; m.h=ag*.0028+g*.002-crack*.014; m.m=0.; m.ao=1.-crack*.6; return m; }`],
  calcada: [3, `M mat(vec2 u){ M m; vec2 q=u*2.; vec2 id=floor(q); vec2 f=fract(q); float ed=min(min(f.x,1.-f.x),min(f.y,1.-f.y)); float j=sm(.004,.012,ed); float t=h1(ivec2(id),2,5); float n=fbm(u,6,6,9); float g=fbm(u,180,2,2);
    vec2 w=u+(vec2(fbm(u,7,3,21),fbm(u,7,3,22))-.5)*.14; vec3 cr=voro(w,3,44); float crack=sm(.014,.003,cr.y-cr.x)*sm(.5,.6,fbm(u,3,2,61));
    vec3 c=vec3(.31,.295,.265)*(.62+.42*n+.12*t)*(.86+.28*g); c=mix(c,vec3(.075,.07,.05),(1.-j)*.85); c=mix(c,vec3(.05,.045,.035),crack*.85); float st=sm(.55,.78,fbm(u,4,5,91)); c=mix(c,c*vec3(.55,.55,.48),st*.65);
    m.a=c; m.r=.88; m.h=j*.007+g*.0016-crack*.008+n*.002; m.m=0.; m.ao=mix(.6,1.,j)*(1.-crack*.4); return m; }`],
  cascalho: [2, `M mat(vec2 u){ M m; vec3 v=voro(u,26,4), w=voro(u+.37,46,7), x=voro(u+.71,90,9); float a=sm(.62,.0,v.x), b=sm(.62,.0,w.x)*.7, d=sm(.6,0.,x.x)*.4; float h=max(max(a,b),d); float id=a>=b?v.z:w.z; 
    vec3 c=mix(vec3(.15,.14,.125),vec3(.36,.34,.31),id)*(.35+.75*h)*(.8+.4*fbm(u,90,2,5)); m.a=c; m.r=.92; m.h=h*.022; m.m=0.; m.ao=.35+.65*h; return m; }`],
  tabuas: [2, `M mat(vec2 u){ M m; float k=u.y*14.; float f=fract(k); int id=int(floor(k)); float g=fbm2(u+vec2(h1(ivec2(id,0),64,3),0.),ivec2(10,160),4,5); float w=fbm(u,5,5,12);
    float sh=sm(0.,.06,f); float peel=sm(.62,.7,fbm2(u,ivec2(14,40),5,33)+.12*sm(.25,0.,f)); vec3 c=vec3(.72)*(.88+.14*g)*(.86+.2*w); c=mix(c,vec3(.32,.27,.21)*(.6+.7*g),peel*.75); c*=mix(.42,1.,sh); 
    float jx=fract(u.x*1.+h1(ivec2(id,3),64,7)); float jt=sm(.0,.0022,min(jx,1.-jx)); c*=mix(.5,1.,jt);
    m.a=c; m.r=mix(.62,.9,peel); m.h=(1.-f)*.013*sh+g*.0008-peel*.0012; m.m=0.; m.ao=mix(.5,1.,sh); return m; }`],
  tijolo: [2, `M mat(vec2 u){ M m; vec2 q=u*vec2(9.,28.); float row=floor(q.y); q.x+=.5*mod(row,2.); vec2 id=floor(q), f=fract(q); f+= (vec2(fbm(u,40,2,3),fbm(u,40,2,4))-.5)*vec2(.05,.14); vec2 d=min(f,1.-f)*vec2(2./9.,2./28.); float e=min(d.x,d.y); float b=sm(.003,.0075,e);
    ivec2 ii=ivec2(int(mod(id.x,9.)),int(row)); float t=h1(ii,1024,6), t2=h1(ii,1024,16); float g=fbm(u,80,3,8); vec3 c=mix(vec3(.2,.075,.048),vec3(.33,.145,.09),t); c=mix(c,vec3(.11,.05,.042),step(.86,t2)*.7); c*=.7+.55*g; vec3 mo=vec3(.33,.305,.27)*(.65+.5*fbm(u,60,3,9)); c=mix(mo,c,b); c*=.8+.3*fbm(u,4,4,50);
    m.a=c; m.r=.9; m.h=b*.008*(.8+.35*t)+g*.002; m.m=0.; m.ao=mix(.6,1.,b); return m; }`],
  telha: [3, `M mat(vec2 u){ M m; float ky=u.y*18.; float row=floor(ky); float fy=fract(ky); float kx=u.x*12.+h1(ivec2(int(row),1),18,3)*1.; float id=floor(kx); float fx=fract(kx); float t=h1(ivec2(int(mod(id,12.)),int(row)),512,4); float tab=min(fx,1.-fx); float g=fbm(u,260,2,7);
    float edge=sm(0.,.1,fy); float gap=sm(.0,.035,tab); vec3 c=vec3(.42)*(.55+.6*t)*(.55+.85*g); c*=mix(.32,1.,edge)*mix(.45,1.,gap); c*=.75+.45*fbm(u,4,4,3); float moss=sm(.62,.8,fbm(u,6,5,40)); c=mix(c,vec3(.1,.11,.05),moss*.55);
    m.a=c; m.r=.94; m.h=(1.-fy)*.011*edge*gap+t*.003+g*.0022; m.m=0.; m.ao=mix(.5,1.,edge*gap); return m; }`],
  assoalho: [2, `M mat(vec2 u){ M m; float kx=u.x*20.; float id=floor(kx); float fx=fract(kx); float off=h1(ivec2(int(id),2),20,5); float ky=u.y*1.+off; float fy=fract(ky*2.); float iy=floor(ky*2.); float t=h1(ivec2(int(id),int(mod(iy,2.))),64,9);
    float g=fbm2(u+vec2(0.,t),ivec2(160,8),4,int(t*50.)); float r2=fbm2(u+vec2(0.,t*3.),ivec2(60,3),3,12); float e=min(min(fx,1.-fx)*.05*2.,min(fy,1.-fy)*.5*2.); float j=sm(.0012,.0045,e);
    vec3 c=mix(vec3(.15,.075,.034),vec3(.33,.19,.095),t*.55+r2*.5); c*=.62+.62*g; c=mix(c*.18,c,j); float wear=fbm(u,4,5,71); c*=.8+.3*wear; m.a=c; m.r=mix(.62,.38,sm(.4,.7,wear))+.18*(1.-j); m.h=j*.0022+g*.0005; m.m=0.; m.ao=mix(.55,1.,j); return m; }`],
  madeira: [1.5, `M mat(vec2 u){ M m; float w=fbm2(u,ivec2(3,2),3,4); float g=fbm2(u+vec2(w*.05,0.),ivec2(90,5),4,7); float ring=.5+.5*sin((u.x*6.+w*2.2)*6.2832*2.); vec3 c=vec3(.72)*(.5+.6*g)*(.82+.2*ring); m.a=c; m.r=.5+.2*g; m.h=g*.0008; m.m=0.; m.ao=1.; return m; }`],
  reboco: [3, `M mat(vec2 u){ M m; float g=fbm(u,90,3,4); float n=fbm(u,4,5,8); vec3 c=vec3(.78)*(.93+.09*g)*(.9+.14*n); float st=sm(.62,.85,fbm(u,5,5,14)); c=mix(c,c*vec3(.78,.7,.55),st*.5); m.a=c; m.r=.86; m.h=g*.0011+n*.0015; m.m=0.; m.ao=1.; return m; }`],
  papel: [1.5, `M mat(vec2 u){ M m; vec2 q=u*vec2(6.,6.); q.y+=.5*mod(floor(q.x),2.); vec2 f=fract(q)-.5; float d=length(f*vec2(1.,.8)); float a=atan(f.y,f.x); float fl=sm(.02,.0,abs(d-.2-.07*cos(a*4.)))+sm(.08,.06,d); float st=sm(.03,.02,abs(fract(u.x*6.)-.02)); float n=fbm(u,4,5,6); vec3 c=vec3(.74)*(.9+.15*n); c=mix(c,c*vec3(.56,.52,.45),fl*.7); c=mix(c,c*.72,st*.7); m.a=c; m.r=.85; m.h=fbm(u,120,2,3)*.0005; m.m=0.; m.ao=1.; return m; }`],
  azulejo: [1.2, `M mat(vec2 u){ M m; vec2 q=u*8.; vec2 f=fract(q); ivec2 id=ivec2(floor(q)); vec2 d=min(f,1.-f); float e=min(d.x,d.y); float b=sm(.012,.04,e); float t=h1(id,8,4); vec3 c=vec3(.8)*(.93+.08*t); float gr=fbm(u,6,4,9); c=mix(vec3(.3,.27,.22)*(.6+.6*gr),c,b); c*=.9+.12*gr; m.a=c; m.r=mix(.85,.16+.12*gr,b); m.h=b*.0025; m.m=0.; m.ao=mix(.7,1.,b); return m; }`],
  linoleo: [2, `M mat(vec2 u){ M m; vec2 q=u*6.; vec2 f=fract(q); vec2 id=floor(q); float ck=mod(id.x+id.y,2.); vec2 d=min(f,1.-f); float b=sm(.0,.014,min(d.x,d.y)); float sp=fbm(u,140,2,5); float n=fbm(u,4,5,8); vec3 c=mix(vec3(.66,.62,.52),vec3(.2,.215,.2),ck)*(.85+.25*sp)*(.72+.42*n); c*=mix(.55,1.,b); m.a=c; m.r=.34+.3*n; m.h=b*.0008; m.m=0.; m.ao=1.; return m; }`],
  carpete: [1.5, `M mat(vec2 u){ M m; float f=fbm(u,170,2,5); float n=fbm(u,5,5,7); vec3 c=vec3(.62)*(.5+.75*f)*(.8+.32*n); m.a=c; m.r=1.; m.h=f*.006; m.m=0.; m.ao=.6+.5*f; return m; }`],
  tecido: [.6, `M mat(vec2 u){ M m; vec2 q=u*64.; float a=abs(sin(q.x*3.1416)), b=abs(sin(q.y*3.1416)); float ck=mod(floor(q.x)+floor(q.y),2.); float w=mix(a,b,ck); float n=fbm(u,6,5,7); vec3 c=vec3(.66)*(.55+.5*w)*(.82+.32*n); m.a=c; m.r=.95; m.h=w*.0012+n*.004; m.m=0.; m.ao=.7+.3*w; return m; }`],
  pintura: [2, `M mat(vec2 u){ M m; float n=fbm(u,5,5,7), g=fbm(u,150,2,3); vec3 c=vec3(.82)*(.93+.1*n); float ru=sm(.69,.76,fbm(u,8,6,21)); float dirt=sm(.45,.8,fbm(u,4,5,31)); c=mix(c,c*vec3(.7,.62,.5),dirt*.45); c=mix(c,vec3(.16,.066,.03)*(.6+.8*g),ru*.85); m.a=c; m.r=mix(.28+.25*dirt,.92,ru); m.h=g*.0002-ru*.0006; m.m=.15*(1.-ru); m.ao=1.; return m; }`],
  ferrugem: [2, `M mat(vec2 u){ M m; float n=fbm(u,6,6,7), g=fbm(u,110,3,3); float r=sm(.38,.62,n); vec3 c=mix(vec3(.24,.24,.24),mix(vec3(.13,.05,.024),vec3(.3,.125,.05),g),r); c*=.75+.4*fbm(u,20,3,9); m.a=c; m.r=mix(.45,.93,r); m.h=r*g*.0025; m.m=mix(.8,.1,r); m.ao=1.; return m; }`],
  casca: [1, `M mat(vec2 u){ M m; vec2 w=u+vec2(fbm2(u,ivec2(6,3),3,5)*.12,0.); float r=abs(fbm2(w,ivec2(14,4),4,8)*2.-1.); float k=sm(.0,.32,r); float g=fbm(u,60,3,4); vec3 c=mix(vec3(.035,.026,.02),vec3(.165,.13,.1),k)*(.65+.6*g); c=mix(c,vec3(.12,.14,.07),sm(.6,.8,fbm(u,5,4,30))*.4); m.a=c; m.r=.96; m.h=k*.026+g*.004; m.m=0.; m.ao=.35+.65*k; return m; }`],
  bloco: [2.4, `M mat(vec2 u){ M m; vec2 q=u*vec2(6.,12.); float row=floor(q.y); q.x+=.5*mod(row,2.); vec2 f=fract(q); vec2 d=min(f,1.-f)*vec2(.4,.2); float b=sm(.003,.01,min(d.x,d.y)); float g=fbm(u,120,3,4), n=fbm(u,4,5,9); vec3 c=vec3(.6)*(.78+.3*g)*(.72+.42*n); c*=mix(.72,1.,b); float drip=sm(.55,.8,fbm2(u,ivec2(26,3),4,17)); c=mix(c,c*vec3(.6,.56,.48),drip*.5); m.a=c; m.r=.92; m.h=b*.004+g*.0018; m.m=0.; m.ao=mix(.75,1.,b); return m; }`],
  liso: [2, `M mat(vec2 u){ M m; float n=fbm(u,6,5,7); m.a=vec3(.86)*(.95+.07*n); m.r=.4+.16*n; m.h=fbm(u,100,2,3)*.0002; m.m=0.; m.ao=1.; return m; }`],
  colcha: [1.2, `M mat(vec2 u){ M m; vec2 q=u*5.; vec2 f=abs(fract(q)-.5)*2.; vec2 g=abs(fract(q+.5)-.5)*2.; float puff=(1.-pow(f.x,4.))*(1.-pow(f.y,4.)); float st=mod(floor(q.x)+floor(q.y),2.); float w=fbm(u,110,2,3), n=fbm(u,4,5,8); vec3 c=mix(vec3(.72),vec3(.5),st*.55)*(.72+.4*w)*(.8+.3*n); c*=.6+.4*puff; m.a=c; m.r=.96; m.h=puff*.012+n*.02; m.m=0.; m.ao=.6+.4*puff; return m; }`],
  ondulado: [2, `M mat(vec2 u){ M m; float w=.5+.5*sin(u.x*6.2832*18.); float n=fbm(u,5,6,7), g=fbm2(u,ivec2(60,4),4,3); float r=sm(.55,.74,n*.6+g*.45); vec3 c=mix(vec3(.4,.42,.43),mix(vec3(.15,.06,.03),vec3(.3,.14,.06),g),r)*(.7+.4*w); m.a=c; m.r=mix(.42,.9,r); m.h=w*.016; m.m=mix(.7,.1,r); m.ao=.65+.35*w; return m; }`],
  folhas: [2.5, `M mat(vec2 u){ M m; vec3 c=vec3(.055,.042,.026)*(.6+.8*fbm(u,40,3,2)); float h=0.; float ao=.5; for(int k=0;k<4;k++){ int per=16+k*5; vec2 p=(u+float(k)*.217)*float(per); ivec2 ci=ivec2(floor(p)); vec2 f=fract(p); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ ivec2 o=ivec2(x,y); float r1=h1(ci+o,per,5+k*9); vec2 q=f-vec2(o)-h2(ci+o,per,70+k*9); float an=r1*6.283; q=mat2(cos(an),-sin(an),sin(an),cos(an))*q; float wd=.24*(1.-pow(abs(q.x)/.52,2.)); float d=abs(q.y)-wd*(.8+.25*sin(q.x*34.)); if(abs(q.x)<.52&&d<0.){ float r2=h1(ci+o,per,140+k*9); vec3 lc=mix(vec3(.2,.085,.026),vec3(.42,.215,.05),r2); lc=mix(lc,vec3(.3,.05,.022),step(.8,h1(ci+o,per,200+k*9))); lc=mix(lc,vec3(.11,.065,.035),step(.55,h1(ci+o,per,240+k*9))*.8); lc*=.68+.5*sm(.0,.05,abs(q.y)); c=lc; h=.004*float(k)+.012*(-d); ao=.7+.1*float(k);} } } m.a=c; m.r=.86; m.h=h; m.m=0.; m.ao=ao; return m; }`],
  livros: [1, `M mat(vec2 u){ M m; float ky=u.y*3.; float row=floor(ky); float fy=fract(ky); float kx=u.x*26.; float id=floor(kx); float t=h1(ivec2(int(id),int(row)),26,5), t2=h1(ivec2(int(id),int(row)),26,15), t3=h1(ivec2(int(id),int(row)),26,25); float fx=fract(kx); float top=.62+.3*t; float bk=step(fy,top)*step(.08,fy)*step(.05,fx)*step(fx,.96)*step(.09,t3); vec3 c=.5+.5*cos(6.283*(t2+vec3(0.,.33,.6))); c=mix(vec3(dot(c,vec3(.33))),c,.55)*mix(.08,.42,t3); float band=step(abs(fy-top*.75),.03)+step(abs(fy-top*.25),.02); c=mix(c,vec3(.45,.36,.2),band*.6*step(.5,t)); c*=.6+.5*sin(fx*3.14); c=mix(vec3(.018,.014,.01),c,bk); m.a=c; m.r=.7; m.h=bk*.012; m.m=0.; m.ao=mix(.3,1.,bk); return m; }`],
  caixas: [1, `M mat(vec2 u){ M m; float ky=u.y*3.; float row=floor(ky); float fy=fract(ky); float per=row==1.?14.:9.; float kx=u.x*per; float id=floor(kx); float fx=fract(kx); int grp=int(floor(id/2.)); float t=h1(ivec2(grp,int(row)),32,5), t2=h1(ivec2(grp,int(row)),32,9), t4=h1(ivec2(int(id),int(row)),32,19); float has=step(.16,t4); float top=.5+.34*t2; float bk=step(fy,top)*step(.07,fy)*step(.05,fx)*step(fx,.95)*has; vec3 c=.5+.5*cos(6.283*(t+vec3(0.,.33,.67))); c=mix(vec3(dot(c,vec3(.33))),c,.7)*(.15+.4*t2); float lab=step(abs(fy/top-.5),.2)*step(abs(fx-.5),.36); c=mix(c,vec3(.6,.57,.5)*(.55+.45*step(.4,fract(fx*9.+fy*13.))),lab*.8); if(row==1.) c*=.6+.5*sin(fx*3.14); c=mix(vec3(.025,.022,.02),c,bk); m.a=c; m.r=.55; m.h=bk*.02; m.m=0.; m.ao=mix(.3,1.,bk); return m; }`],
  cerca: [2, `M mat(vec2 u){ M m; float g=fbm2(u,ivec2(120,7),4,7); float n=fbm(u,5,5,9); vec3 c=mix(vec3(.13,.11,.09),vec3(.33,.3,.26),g)*(.65+.55*n); m.a=c; m.r=.95; m.h=g*.003; m.m=0.; m.ao=.7+.3*g; return m; }`],
  faixa: [3, `M mat(vec2 u){ M m; float g=fbm(u,160,2,2); float w=fbm(u,24,5,6); m.a=vec3(.62)*(.7+.3*g); m.r=.8; m.h=g*.0015; m.m=0.; m.ao=sm(.3,.52,w+g*.12); return m; }`],
  borracha: [1, `M mat(vec2 u){ M m; float g=fbm(u,60,3,2); m.a=vec3(.9)*(.8+.25*g); m.r=.86; m.h=g*.0006; m.m=0.; m.ao=1.; return m; }`],
  metal: [1, `M mat(vec2 u){ M m; float g=fbm2(u,ivec2(6,240),3,2); float n=fbm(u,5,5,7); m.a=vec3(.85)*(.8+.2*g)*(.85+.2*n); m.r=.26+.22*n+.1*g; m.h=g*.0001; m.m=.95; m.ao=1.; return m; }`],
};
export const CAMADA = {}; export const ESCALA = [];
Object.keys(MATERIAIS).forEach((k, i) => { CAMADA[k] = i; ESCALA[i] = MATERIAIS[k][0]; });

export async function gerarTexturas(renderer, tam = 1024, progresso = () => {}) {
  const nomes = Object.keys(MATERIAIS), n = nomes.length;
  const mk = () => {
    const rt = new THREE.WebGLArrayRenderTarget(tam, tam, n, { depthBuffer: false });
    const t = rt.texture; t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.colorSpace = THREE.NoColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; return rt;
  };
  const rts = [mk(), mk()], cam = new THREE.Camera(), geo = new THREE.PlaneGeometry(2, 2);
  const alt = new THREE.WebGLRenderTarget(tam, tam, { type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
  const gl = renderer.getContext(), VS = 'in vec3 position; in vec2 uv; out vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
  const mk2 = (fs, un) => new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: un, vertexShader: VS, fragmentShader: fs });
  const mats = nomes.map(nm => mk2(GL_BASE + MATERIAIS[nm][1] + GL_MAIN, { uPass: { value: 0 } }));
  const mN = mk2(GL_NORMAL, { uH: { value: alt.texture }, uTile: { value: 1 }, uN: { value: tam } });
  const cena = new THREE.Scene(), malhas = [...mats, mN].map(m => { const q = new THREE.Mesh(geo, m); q.frustumCulled = false; cena.add(q); return q; });
  await renderer.compileAsync(cena, cam);
  const so = m => malhas.forEach(q => { q.visible = q === m; });
  for (let i = 0; i < n; i++) {
    so(malhas[i]); mats[i].uniforms.uPass.value = 0; renderer.setRenderTarget(rts[0], i); renderer.render(cena, cam);
    mats[i].uniforms.uPass.value = 1; mats[i].uniformsNeedUpdate = true; renderer.setRenderTarget(alt); renderer.render(cena, cam);
    so(malhas[n]); mN.uniforms.uTile.value = MATERIAIS[nomes[i]][0]; mN.uniformsNeedUpdate = true; renderer.setRenderTarget(rts[1], i); renderer.render(cena, cam);
    if (i % 4 === 3) { progresso(i / n); await new Promise(r => setTimeout(r)); }
  }
  renderer.setRenderTarget(null);
  const ext = gl.getExtension('EXT_texture_filter_anisotropic');
  for (const rt of rts) {
    renderer.state.bindTexture(gl.TEXTURE_2D_ARRAY, renderer.properties.get(rt.texture).__webglTexture);
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    if (ext) gl.texParameterf(gl.TEXTURE_2D_ARRAY, ext.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    renderer.state.unbindTexture();
  }
  mats.forEach(m => m.dispose()); mN.dispose(); geo.dispose(); alt.dispose();
  return { albedo: rts[0].texture, normal: rts[1].texture, nomes };
}

// Ruído repetível 256² com 4 canais, usado para manchas e variação em grande escala.
export function texturaRuido() {
  const N = 256, d = new Uint8Array(N * N * 4);
  const h = (x, y, s) => { let v = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1442695041); v = Math.imul(v ^ (v >>> 13), 1274126177); return ((v ^ (v >>> 16)) >>> 0) / 4294967296; };
  const vn = (x, y, p, s) => { const xi = Math.floor(x), yi = Math.floor(y); let u = x - xi, v = y - yi; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const X = i => ((i % p) + p) % p; const a = h(X(xi), X(yi), s), b = h(X(xi + 1), X(yi), s), c = h(X(xi), X(yi + 1), s), e = h(X(xi + 1), X(yi + 1), s); return (a + (b - a) * u) * (1 - v) + (c + (e - c) * u) * v; };
  for (let c = 0; c < 4; c++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let s = 0, a = 0.5, p = c === 3 ? 16 : 4; for (let o = 0; o < 5; o++) { s += a * vn(x / N * p, y / N * p, p, c * 13 + o); a *= 0.5; p *= 2; }
    d[(y * N + x) * 4 + c] = Math.max(0, Math.min(255, ((s / 0.97) - 0.5) * 1.7 * 255 + 128));
  }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
