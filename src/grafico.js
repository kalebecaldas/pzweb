// Motor gráfico: renderizador, uniformes compartilhados e o material único do mundo (PBR em camadas).
import * as THREE from 'three';
import { texturaRuido } from './texturas.js';

export const MUNDO_TAM = 400, MEIO = MUNDO_TAM / 2; // metros de lado do mapa de dados
export const MAPA_RES = 2048;            // resolução do mapa de dados (luz interna, grama, terra, folhas)
export const N_LUZ = 10;                 // luzes locais simultâneas (lâmpadas, postes, clarão do tiro)
export const CORTES = 64 * 96;

export const U = {
  uTempo: { value: 0 }, uMolhado: { value: 0 }, uVento: { value: 0.5 }, uAlb: { value: null }, uNor: { value: null }, uRuido: { value: null }, uMundo: { value: null },
  uCorte: { value: null }, uJog: { value: new THREE.Vector3() }, uFuro: { value: 0 }, uLP: { value: Array.from({ length: N_LUZ }, () => new THREE.Vector4()) },
  uLC: { value: Array.from({ length: N_LUZ }, () => new THREE.Vector3()) }, uLA: { value: Array.from({ length: N_LUZ }, () => new THREE.Vector4(0, 0, 1e4, 1e4)) }, uLD: { value: Array.from({ length: N_LUZ }, () => new THREE.Vector2(1, 0)) }, uNL: { value: 0 },
  uAmbInt: { value: new THREE.Vector3(1, 1, 1) }, uCamDir: { value: new THREE.Vector3() },
};
export const cortes = new Float32Array(CORTES).fill(100);

export function criarRenderizador(canvas) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: false });
  r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.info.autoReset = false;
  U.uRuido.value = texturaRuido();
  const t = new THREE.DataTexture(cortes, 64, CORTES / 64, THREE.RedFormat, THREE.FloatType); t.needsUpdate = true; U.uCorte.value = t; return r;
}

// Trechos GLSL compartilhados pelo mundo, pelas pessoas e pela vegetação
export const GLSL_COMUM = /* glsl */`
uniform float uTempo,uMolhado,uFuro; uniform vec3 uJog,uAmbInt; uniform sampler2D uRuido,uMundo; uniform vec4 uLP[${N_LUZ}]; uniform vec3 uLC[${N_LUZ}]; uniform vec4 uLA[${N_LUZ}]; uniform vec2 uLD[${N_LUZ}]; uniform int uNL;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
vec4 mundoEm(vec2 xz){ return texture2D(uMundo, xz/${MUNDO_TAM.toFixed(1)}+.5); }
vec3 luzLocal(vec3 wp, vec3 n, vec3 v, vec3 alb, float rug){
  vec3 s=vec3(0.); for(int i=0;i<${N_LUZ};i++){ if(i>=uNL) break; vec4 a=uLA[i]; vec2 q=wp.xz-a.xy, e=uLD[i]; if(abs(q.x*e.x-q.y*e.y)>a.z||abs(q.x*e.y+q.y*e.x)>a.w) continue;
    vec3 l=uLP[i].xyz-wp; float d2=dot(l,l); float r=uLP[i].w; float f=clamp(1.-d2*d2/(r*r*r*r),0.,1.); f=f*f/(d2+.35); l*=inversesqrt(d2+1e-4); float nl=dot(n,l)*.86+.14; if(nl<=0.) continue;
    vec3 h=normalize(l+v); float nh=max(dot(n,h),0.); float al=rug*rug; float dd=nh*nh*(al*al-1.)+1.; float sp=al*al/(3.14159*dd*dd)*.04; s+=uLC[i]*f*nl*(alb*.3183+min(sp,4.)); } return s; }
`;
export function ligarUniformes(sh) { for (const k in U) sh.uniforms[k] = U[k]; }

const VERT_DECL = /* glsl */`
attribute vec4 aCor; attribute vec4 aInfo; varying vec4 vCor; varying vec2 vUvT; flat varying float vCam; varying vec3 vWP; varying vec3 vWN; varying float vVis; uniform sampler2D uCorte;
float lerCorte(float i){ return texelFetch(uCorte,ivec2(int(mod(i,64.)),int(floor(i/64.))),0).r; }
`;
export function materialMundo({ vidro = false, dupla = false } = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, side: dupla ? THREE.DoubleSide : THREE.FrontSide, transparent: vidro, depthWrite: !vidro, envMapIntensity: 1 });
  m.onBeforeCompile = sh => {
    ligarUniformes(sh);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_DECL)
      .replace('#include <begin_vertex>', /* glsl */`vec3 transformed=position; vVis=1.; if(aInfo.y>.5) transformed.y=min(transformed.y,lerCorte(aInfo.y-1.)); if(aInfo.z>.5) vVis=lerCorte(aInfo.z-1.); vCor=aCor; vUvT=uv; vCam=aInfo.x;`)
      .replace('#include <project_vertex>', /* glsl */`#include <project_vertex>
        vec4 wpT=vec4(transformed,1.); vec3 wnT=objectNormal;
        #ifdef USE_INSTANCING
          wpT=instanceMatrix*wpT; wnT=mat3(instanceMatrix)*wnT;
        #endif
        vWP=(modelMatrix*wpT).xyz; vWN=normalize(mat3(modelMatrix)*wnT);`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nprecision highp sampler2DArray; uniform sampler2DArray uAlb,uNor; varying vec4 vCor; varying vec2 vUvT; flat varying float vCam; varying vec3 vWP; varying vec3 vWN; varying float vVis;\n' + GLSL_COMUM)
      .replace('#include <map_fragment>', /* glsl */`
        float dt=ign(gl_FragCoord.xy); if(vVis<.995 && vVis<=dt) discard;
        if(uFuro>.01 && vWP.y>uJog.y+1.0){ vec3 dc=uJog+vec3(0.,1.,0.)-cameraPosition; float Lc=length(dc); dc/=Lc; vec3 rc=vWP-cameraPosition; float tc=dot(rc,dc); if(tc<Lc-.5){ float rr=length(rc-dc*tc); if(smoothstep(1.25,2.5,rr)+(1.-uFuro)<=dt) discard; } }
        vec3 wn=normalize(vWN); if(!gl_FrontFacing) wn=-wn; vec4 nz=texture2D(uRuido,(vWP.xz+vWP.y*.7)*.023); vec4 nz2=texture2D(uRuido,(vWP.xz-vWP.y*.5)*.11+.37);
        vec4 ta=texture(uAlb,vec3(vUvT,vCam)); vec4 tn=texture(uNor,vec3(vUvT,vCam)); vec3 alb=ta.rgb*ta.rgb; float rug=ta.a; vec4 mw=mundoEm(vWP.xz+wn.xz*.24); float fora=smoothstep(.55,.95,mw.r); if(vWP.y>3.05) fora=1.;
        if(vCam>1.5&&vCam<2.5){ vec2 ub=mat2(.8,-.6,.6,.8)*vUvT*.77+.31; vec4 b1=texture(uAlb,vec3(ub,2.)),b2=texture(uNor,vec3(ub,2.)); float kb=smoothstep(.46,.54,nz.b); alb=mix(alb,b1.rgb*b1.rgb,kb); tn=mix(tn,b2,kb); alb*=mix(1.,.66,smoothstep(.56,.6,nz.r)*.7); }
        if(vCam<.5){ // gramado: mistura com terra e folhas secas
          vec4 mg=mundoEm(vWP.xz); float te=clamp(mg.b*1.5+smoothstep(.62,.8,nz.r)*.7+(nz2.g-.5)*.9*step(.02,mg.b+nz.r-.5),0.,1.); float fo=clamp(mg.a*1.7-.35+(nz2.b-.5)*1.5,0.,1.);
          vec2 ut=vUvT*1.07; vec4 a1=texture(uAlb,vec3(ut,1.)),n1=texture(uNor,vec3(ut,1.)); vec4 a2=texture(uAlb,vec3(vUvT*1.2,23.)),n2=texture(uNor,vec3(vUvT*1.2,23.));
          te=smoothstep(.3,.7,te); fo=smoothstep(.35,.65,fo); alb=mix(alb,a1.rgb*a1.rgb,te); tn=mix(tn,n1,te); alb=mix(alb,a2.rgb*a2.rgb*.8,fo); tn=mix(tn,n2,fo); rug=mix(rug,.9,max(te,fo));
        }
        alb*=vCor.rgb*vCor.rgb; if(vCam>26.5&&vCam<27.5&&tn.b<.5) discard;
        alb*=.8+.4*nz.g; // manchas grandes
        float bx=exp(-max(vWP.y-.12,0.)*3.2)*(1.-abs(wn.y))*fora; alb=mix(alb,alb*vec3(.46,.4,.31),bx*(.35+.75*nz2.r));
        float cima=clamp(wn.y,0.,1.); float molh=uMolhado*fora; float poca=0.;
        if(molh>.01){ poca=(vCam>1.5&&vCam<4.5||vCam<1.5&&nz.r>.6)?smoothstep(.79,.85,nz.b*.6+nz2.r*.4+molh*.12)*cima*smoothstep(.35,.9,molh):0.; float w=molh*mix(.45,1.,cima); alb*=mix(1.,vCam<.5?.8:.56,w*smoothstep(.2,.75,rug)); rug=mix(rug,rug*.45,w); rug=mix(rug,.045,poca); alb=mix(alb,alb*.55,poca); }
        diffuseColor.rgb=alb; ${vidro ? 'diffuseColor.a=.62; rug=.06;' : ''}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(rug,.04,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=tn.a*(1.-poca);')
      .replace('#include <normal_fragment_maps>', /* glsl */`{ vec3 pv=-vViewPosition; vec3 q0=dFdx(pv),q1=dFdy(pv); vec2 s0=dFdx(vUvT),s1=dFdy(vUvT); vec3 Nn=normal; vec3 a1=cross(q1,Nn),a0=cross(Nn,q0); vec3 T=a1*s0.x+a0*s1.x,B=a1*s0.y+a0*s1.y; float dm=max(dot(T,T),dot(B,B)); float iv=dm==0.?0.:inversesqrt(dm);
        vec2 nxy=(tn.xy*2.-1.)*(1.-poca); if(poca>.0){ vec2 on=vWP.xz*3.+uTempo*1.3; nxy+=poca*.05*vec2(sin(on.x*3.1+on.y),cos(on.y*2.7-on.x))*uMolhado; } vec3 mn=vec3(nxy,sqrt(max(0.02,1.-dot(nxy,nxy)))); normal=normalize(T*iv*mn.x+B*iv*mn.y+Nn*mn.z); }`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=vCor.a*vCor.rgb*vCor.rgb*9.;')
      .replace('#include <aomap_fragment>', /* glsl */`{ float amb=vWP.y>3.05&&vVis>=0.&&mw.r<.9?mix(.75,1.,cima):mw.r; float aoT=mix(tn.b,1.,.25); vec3 kI=mix(uAmbInt*amb,vec3(1.),step(.93,amb)); reflectedLight.indirectDiffuse*=aoT*kI; reflectedLight.indirectSpecular*=aoT*kI*(.35+.65*smoothstep(.2,.95,amb)); if(vCam<.5){ reflectedLight.indirectSpecular*=.15+.85*poca; reflectedLight.directSpecular*=.15+.85*poca; } // gramado é fosco; só a poça reflete
        reflectedLight.indirectSpecular*=1.+3.5*poca; // de cima a água quase não espelha: reforço para a poça aparecer
        vec3 nw=inverseTransformDirection(normal,viewMatrix); vec3 vw=normalize(cameraPosition-vWP); reflectedLight.directDiffuse+=luzLocal(vWP,nw,vw,diffuseColor.rgb*(1.-metalnessFactor*.6),roughnessFactor); }`);
  };
  m.customProgramCacheKey = () => 'mundo' + (vidro ? 'V' : '') + (dupla ? 'D' : ''); return m;
}
export const MAT = {};
export function criarMateriais(T) { U.uAlb.value = T.albedo; U.uNor.value = T.normal; MAT.mundo = materialMundo(); MAT.vidro = materialMundo({ vidro: true }); MAT.dupla = materialMundo({ dupla: true }); }

// Mapa de dados do mundo visto de cima: R luz ambiente (0 dentro .. 1 fora), G altura da grama, B terra batida, A folhas secas
export const dados = new Uint8Array(MAPA_RES * MAPA_RES * 4);
export const mpx = v => Math.round((v / MUNDO_TAM + 0.5) * MAPA_RES);
export function pintar(canal, x0, z0, x1, z1, fn) {
  const a = Math.max(0, mpx(x0)), b = Math.min(MAPA_RES, mpx(x1)), c = Math.max(0, mpx(z0)), d = Math.min(MAPA_RES, mpx(z1)), k = MUNDO_TAM / MAPA_RES;
  if (typeof fn === 'number') { for (let j = c; j < d; j++) for (let i = a, o = (j * MAPA_RES + a) * 4 + canal; i < b; i++, o += 4) dados[o] = fn; return; }
  for (let j = c; j < d; j++) for (let i = a, o = (j * MAPA_RES + a) * 4 + canal; i < b; i++, o += 4) dados[o] = Math.max(0, Math.min(255, fn((i + 0.5) * k - MUNDO_TAM / 2, (j + 0.5) * k - MUNDO_TAM / 2, dados[o])));
}
// o mesmo, num retângulo girado {x,z,hx,hz,c,s}
export function pintarR(canal, R, fn) { const ex = Math.abs(R.c) * R.hx + Math.abs(R.s) * R.hz, ez = Math.abs(R.s) * R.hx + Math.abs(R.c) * R.hz, num = typeof fn === 'number'; pintar(canal, R.x - ex, R.z - ez, R.x + ex, R.z + ez, (x, z, v) => { const dx = x - R.x, dz = z - R.z; return Math.abs(dx * R.c - dz * R.s) <= R.hx && Math.abs(dx * R.s + dz * R.c) <= R.hz ? num ? fn : fn(x, z, v) : v; }); }
export const lerMapa = (canal, x, z) => { const i = mpx(x), j = mpx(z); return i < 0 || j < 0 || i >= MAPA_RES || j >= MAPA_RES ? 0 : dados[(j * MAPA_RES + i) * 4 + canal] / 255; };
export function enviarMapa() { if (!U.uMundo.value) { const t = new THREE.DataTexture(dados, MAPA_RES, MAPA_RES); t.minFilter = t.magFilter = THREE.LinearFilter; U.uMundo.value = t; } U.uMundo.value.needsUpdate = true; }

export const Q = { nome: 'alta', escala: 1, msaa: 4, sombra: 4096, ao: true, grama: 1, zumbis: 1 };
export const QUALIDADES = {
  baixa: { nome: 'baixa', escala: 0.7, msaa: 0, sombra: 1536, ao: false, grama: 0.35, zumbis: 0.6 },
  media: { nome: 'media', escala: 0.85, msaa: 2, sombra: 2048, ao: true, grama: 0.65, zumbis: 0.85 },
  alta: { nome: 'alta', escala: 1, msaa: 4, sombra: 4096, ao: true, grama: 1, zumbis: 1 },
};
