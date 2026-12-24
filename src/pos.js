// Acabamento da imagem: oclusão, visão do personagem, névoa, brilho, cor de filme.
import * as THREE from 'three';
import { U, Q } from './grafico.js';

const VS = 'out vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }';
const FS = b => 'precision highp float; in vec2 v; out vec4 o;\n' + b;
export const VIS_MEIA = 34;
export class Pos {
  constructor(r) {
    this.r = r; this.cena = new THREE.Scene(); this.cam = new THREE.Camera(); this.tri = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3))); this.tri.frustumCulled = false; this.cena.add(this.tri);
    const M = (fs, un) => new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS(fs), uniforms: un, depthTest: false, depthWrite: false });
    const u = this.u = { tC: { value: null }, tP: { value: null }, tA: { value: null }, tB: { value: null }, tV: { value: null }, iVP: { value: new THREE.Matrix4() }, iP: { value: new THREE.Matrix4() }, P: { value: new THREE.Matrix4() }, tam: { value: new THREE.Vector2() }, cam: { value: new THREE.Vector3() }, vC: { value: new THREE.Vector2() }, jog: { value: new THREE.Vector3() }, olhar: { value: new THREE.Vector2(0, 1) }, exp: { value: 1 }, tempo: U.uTempo, esc: { value: 0.5 }, dentro: { value: 0 }, nevC: { value: new THREE.Vector3() }, nevD: { value: 0.3 }, uRuido: U.uRuido, uMundo: U.uMundo, dor: { value: 0 }, fraco: { value: 0 }, apagar: { value: 0 }, sat_: { value: 1 }, usaAO: { value: 1 }, noite: { value: 0 }, dir: { value: new THREE.Vector2() } };
    this.mAO = M(`uniform sampler2D tP; uniform mat4 iP,P; uniform vec2 tam;
      vec3 vp(vec2 q){ float d=textureLod(tP,q,0.).r; vec4 p=iP*vec4(vec3(q,d)*2.-1.,1.); return p.xyz/p.w; }
      void main(){ vec3 p=vp(v); vec2 e=1./tam; vec3 a=vp(v+vec2(e.x,0.))-p,b=p-vp(v-vec2(e.x,0.)),c=vp(v+vec2(0.,e.y))-p,d=p-vp(v-vec2(0.,e.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
        float an=6.2832*fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))); float s=0.; float rw=.55; float rs=rw*P[1][1]/(-p.z)*.5;
        for(int i=0;i<12;i++){ float t=(float(i)+.5)/12.; float r=rs*t; float g=an+float(i)*2.4; vec2 q=v+vec2(cos(g)*tam.y/tam.x,sin(g))*r; vec3 w=vp(q)-p; float l2=dot(w,w); float nd=max(dot(w,n)-.012,0.); s+=nd/(l2+.012)*smoothstep(rw*rw*1.6,0.,l2)*.34; }
        o=vec4(clamp(1.-s*.52,0.,1.),-p.z,0.,1.); }`, { tP: u.tP, iP: u.iP, P: u.P, tam: u.tam });
    this.mBl = M(`uniform sampler2D tA; uniform vec2 dir; void main(){ vec2 c=textureLod(tA,v,0.).rg; float s=c.r,w=1.; for(int i=-3;i<=3;i++){ if(i==0) continue; vec2 q=textureLod(tA,v+dir*float(i),0.).rg; float k=exp(-abs(q.g-c.g)*9.)*exp(-float(i*i)*.12); s+=q.r*k; w+=k; } o=vec4(s/w,c.g,0.,1.); }`, { tA: { value: null }, dir: u.dir });
    this.mDn = M(`uniform sampler2D tC; uniform vec2 dir; uniform float prim; void main(){ vec3 s=vec3(0.); float w=0.; for(int y=0;y<2;y++)for(int x=0;x<2;x++){ vec3 c=textureLod(tC,v+(vec2(x,y)*2.-1.)*dir,0.).rgb; if(prim>.5){ c=min(c,vec3(24.)); float l=max(c.r,max(c.g,c.b)); c*=max(l-1.35,0.)/max(l,.001); } float k=1./(1.+max(c.r,max(c.g,c.b))*.25); s+=c*k; w+=k; } o=vec4(s/w,1.); }`, { tC: { value: null }, dir: { value: new THREE.Vector2() }, prim: { value: 0 } });
    this.mUp = M(`uniform sampler2D tC; uniform vec2 dir; void main(){ vec3 s=vec3(0.); s+=textureLod(tC,v+dir*vec2(-1.,0.),0.).rgb*2.; s+=textureLod(tC,v+dir*vec2(1.,0.),0.).rgb*2.; s+=textureLod(tC,v+dir*vec2(0.,1.),0.).rgb*2.; s+=textureLod(tC,v+dir*vec2(0.,-1.),0.).rgb*2.; s+=textureLod(tC,v+dir*vec2(1.,1.),0.).rgb+textureLod(tC,v+dir*vec2(-1.,1.),0.).rgb+textureLod(tC,v+dir*vec2(1.,-1.),0.).rgb+textureLod(tC,v+dir*vec2(-1.,-1.),0.).rgb; s+=textureLod(tC,v,0.).rgb*4.; o=vec4(s/16.,1.); }`, { tC: { value: null }, dir: { value: new THREE.Vector2() } }); this.mUp.blending = THREE.AdditiveBlending; this.mUp.transparent = true;
    this.mF = M(`uniform sampler2D tC,tP,tA,tB,tV,uRuido,uMundo; uniform mat4 iVP; uniform vec2 tam,vC,olhar; uniform vec3 cam,jog,nevC; uniform float exp_,tempo,esc,dentro,nevD,dor,fraco,apagar,sat_,usaAO,noite;
      vec3 aces(vec3 x){ x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x; vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.432951)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.); }
      float visEm(vec2 xz){ vec2 q=(xz-vC)/${(VIS_MEIA * 2).toFixed(1)}+.5; if(q.x<0.||q.y<0.||q.x>1.||q.y>1.) return 1.; q.y=1.-q.y; float s=0.; for(int i=0;i<8;i++){ float a=float(i)*2.4; s+=textureLod(tV,q+vec2(cos(a),sin(a))*(.0008+.0011*float(i)*.25),0.).r; } return s/8.; }
      void main(){ vec2 q=v; if(fraco>.01) q+=vec2(sin(v.y*9.+tempo*1.7),cos(v.x*8.+tempo*1.3))*.0022*fraco; vec3 c=textureLod(tC,q,0.).rgb; if(fraco>.01||dor>.01){ float k=(fraco*.006+dor*.006)*length(v-.5); c.r=textureLod(tC,q+(v-.5)*k,0.).r; c.b=textureLod(tC,q-(v-.5)*k,0.).b; }
        float d=textureLod(tP,q,0.).r; vec4 wp4=iVP*vec4(vec3(q,d)*2.-1.,1.); vec3 wp=wp4.xyz/wp4.w; if(usaAO>.5) c*=mix(1.,textureLod(tA,q,0.).r,.92);
        // o que ele não vê escurece
        vec2 dj=wp.xz-jog.xz; float dl=length(dj); vec2 dn=dj/max(dl,.001); float vis=visEm(wp.xz-dn*min(.2,dl)); float cone=smoothstep(-.42,-.05,dot(dn,olhar)); cone=max(cone,smoothstep(3.6,2.2,dl)); float alt=smoothstep(3.6,2.75,wp.y); float vv=mix(1.,vis,alt); float lum=dot(c,vec3(.3,.55,.15)); vec3 esq=mix(vec3(lum),c,.35)*vec3(.78,.9,1.08)*mix(.42,.13,dentro); c=mix(esq,c,vv); c*=mix(1.,mix(.74,1.,cone),alt*vv);
        // névoa baixa
        float dist=length(wp-cam); float r1=texture(uRuido,wp.xz*.012+tempo*.004).r, r2=texture(uRuido,wp.xz*.031-tempo*.006).g; float foraM=smoothstep(.6,.95,texture(uMundo,wp.xz/400.+.5).r); float nb=exp(-max(wp.y,0.)*.75)*smoothstep(.35,.95,r1*.6+r2*.5)*nevD*foraM; float nd=1.-exp(-max(dist-14.,0.)*.008*nevD); c=mix(c,nevC,clamp(nb*.3+nd,0.,.8));
        c+=textureLod(tB,q,0.).rgb*.055; c*=exp_; float vg=smoothstep(1.25,.35,length((v-.5)*vec2(1.15,1.))); c*=mix(.5,1.,vg); c=aces(c*1.12); c=pow(c,vec3(1./2.2));
        float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat_*mix(1.02,.78,noite)); c=mix(c,c*vec3(.98,1.,1.02),(1.-l)*.55); c=mix(c,c*vec3(1.045,1.005,.94),l*.6);
        float bd=smoothstep(.28,.78,length((v-.5)*vec2(1.05,1.))); c=mix(c,c*vec3(.55,.06,.04)+vec3(.08,0.,0.),bd*dor); c=mix(c,vec3(l*.35),bd*fraco*.85);
        c+=(fract(sin(dot(gl_FragCoord.xy+fract(tempo)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*mix(.018,.034,noite); c*=1.-apagar; o=vec4(c,1.); }`.replace(/exp_/g, 'expo'), Object.fromEntries(['tC', 'tP', 'tA', 'tB', 'tV', 'uRuido', 'uMundo', 'iVP', 'tam', 'vC', 'olhar', 'cam', 'jog', 'nevC', 'tempo', 'esc', 'dentro', 'nevD', 'dor', 'fraco', 'apagar', 'sat_', 'usaAO', 'noite'].map(k => [k, u[k]]))); this.mF.uniforms.expo = u.exp;
  }
  tamanho(w, h) {
    w = Math.max(2, Math.floor(w * Q.escala)); h = Math.max(2, Math.floor(h * Q.escala)); if (this.w === w && this.h === h && this.ms === Q.msaa) return; this.w = w; this.h = h; this.ms = Q.msaa; this.rt?.dispose(); this.ao?.forEach(x => x.dispose()); this.bl?.forEach(x => x.dispose());
    const H = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: Q.msaa, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) });
    const aw = Math.ceil(w / 2), ah = Math.ceil(h / 2); this.ao = [0, 1].map(() => new THREE.WebGLRenderTarget(aw, ah, H)); this.bl = []; let bw = w, bh = h; for (let i = 0; i < 6; i++) { bw = Math.max(2, bw >> 1); bh = Math.max(2, bh >> 1); this.bl.push(new THREE.WebGLRenderTarget(bw, bh, H)); }
  }
  passo(m, alvo, limpar = true) { this.tri.material = m; this.r.setRenderTarget(alvo); const ac = this.r.autoClear; this.r.autoClear = limpar; this.r.render(this.cena, this.cam); this.r.autoClear = ac; }
  desenhar(scene, cam, visTex) {
    const r = this.r, u = this.u; r.setRenderTarget(this.rt); r.render(scene, cam);
    u.tC.value = this.rt.texture; u.tP.value = this.rt.depthTexture; u.P.value.copy(cam.projectionMatrix); u.iP.value.copy(cam.projectionMatrixInverse); u.iVP.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse); u.cam.value.copy(cam.position); u.usaAO.value = Q.ao ? 1 : 0; u.tV.value = visTex;
    if (Q.ao) { u.tam.value.set(this.ao[0].width, this.ao[0].height); this.passo(this.mAO, this.ao[0]); this.mBl.uniforms.tA.value = this.ao[0].texture; u.dir.value.set(1 / this.ao[0].width, 0); this.passo(this.mBl, this.ao[1]); this.mBl.uniforms.tA.value = this.ao[1].texture; u.dir.value.set(0, 1 / this.ao[0].height); this.passo(this.mBl, this.ao[0]); u.tA.value = this.ao[0].texture; }
    let s = this.rt; for (let i = 0; i < this.bl.length; i++) { this.mDn.uniforms.tC.value = s.texture; this.mDn.uniforms.prim.value = i === 0 ? 1 : 0; this.mDn.uniforms.dir.value.set(0.5 / s.width, 0.5 / s.height); this.passo(this.mDn, this.bl[i]); s = this.bl[i]; }
    for (let i = this.bl.length - 1; i > 0; i--) { this.mUp.uniforms.tC.value = this.bl[i].texture; this.mUp.uniforms.dir.value.set(1 / this.bl[i].width, 1 / this.bl[i].height); this.passo(this.mUp, this.bl[i - 1], false); }
    u.tB.value = this.bl[0].texture; this.passo(this.mF, null);
  }
}
// Máscara de visão: cada parede projeta sombra a partir dos olhos do personagem
export class Visao {
  constructor(r) {
    this.r = r; this.rt = new THREE.WebGLRenderTarget(768, 768, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.cena = new THREE.Scene(); this.cam = new THREE.Camera(); this.u = { olho: { value: new THREE.Vector2() }, c: { value: new THREE.Vector2() } };
    this.mat = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, side: THREE.DoubleSide, depthTest: false, depthWrite: false, uniforms: this.u, vertexShader: `in vec4 aSeg; in vec2 aK; uniform vec2 olho,c; void main(){ vec2 p=aK.x<.5?aSeg.xy:aSeg.zw; vec2 d=p-olho; if(aK.y>.5) p+=normalize(d+1e-5)*220.; vec2 n=(p-c)/${VIS_MEIA.toFixed(1)}; gl_Position=vec4(n.x,-n.y,0.,1.); }`, fragmentShader: 'precision mediump float; out vec4 o; void main(){ o=vec4(0.,0.,0.,1.); }' });
  }
  montar(fixos, moveis) { // fixos: Float32Array/array de segmentos [x0,z0,x1,z1]; moveis: quantidade de portas
    const n = fixos.length / 4 + moveis; this.nf = fixos.length / 4; const s = new Float32Array(n * 16), k = new Float32Array(n * 8), ix = new Uint32Array(n * 6); for (let i = 0; i < n; i++) { for (let j = 0; j < 4; j++) { if (i < this.nf) for (let q = 0; q < 4; q++) s[i * 16 + j * 4 + q] = fixos[i * 4 + q]; k[i * 8 + j * 2] = j & 1; k[i * 8 + j * 2 + 1] = j >> 1; } ix.set([0, 1, 3, 0, 3, 2].map(x => x + i * 4), i * 6); }
    const g = new THREE.BufferGeometry(); this.aSeg = new THREE.BufferAttribute(s, 4); this.aSeg.setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 12), 3)); g.setAttribute('aSeg', this.aSeg); g.setAttribute('aK', new THREE.BufferAttribute(k, 2)); g.setIndex(new THREE.BufferAttribute(ix, 1)); const m = new THREE.Mesh(g, this.mat); m.frustumCulled = false; this.cena.add(m);
  }
  movel(i, x0, z0, x1, z1) { const a = this.aSeg.array, o = (this.nf + i) * 16; for (let j = 0; j < 4; j++) { a[o + j * 4] = x0; a[o + j * 4 + 1] = z0; a[o + j * 4 + 2] = x1; a[o + j * 4 + 3] = z1; } this.aSeg.needsUpdate = true; }
  desenhar(ox, oz, cx, cz) { this.u.olho.value.set(ox, oz); this.u.c.value.set(cx, cz); const r = this.r, cc = new THREE.Color(); r.getClearColor(cc); const ca = r.getClearAlpha(); r.setClearColor(0xffffff, 1); r.setRenderTarget(this.rt); r.clear(); r.render(this.cena, this.cam); r.setClearColor(cc, ca); return this.rt.texture; }
}
