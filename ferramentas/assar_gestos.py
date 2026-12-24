# Converte as animações (GLB, esqueleto Mixamo) do pacote para um arquivo só: giros por osso em relação à pose em T, 20 quadros/s.
# Uso: python -I ferramentas/assar_gestos.py <pasta animacoes> recursos/gestos.bin
import json, struct, sys, os, math, array
SRC, OUT = sys.argv[1], sys.argv[2]; FPS = 20
OSSOS = ['Hips','Spine','Spine2','Neck','Head','LeftShoulder','LeftArm','LeftForeArm','LeftHand','LeftHandMiddle1','RightShoulder','RightArm','RightForeArm','RightHand','RightHandMiddle1','LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase','RightUpLeg','RightLeg','RightFoot','RightToeBase','Spine1']
def qm(a,b): ax,ay,az,aw=a; bx,by,bz,bw=b; return (aw*bx+ax*bw+ay*bz-az*by, aw*by-ax*bz+ay*bw+az*bx, aw*bz+ax*by-ay*bx+az*bw, aw*bw-ax*bx-ay*by-az*bz)
def qv(q,v): x,y,z,w=q; a,b,c=v; tx=2*(y*c-z*b); ty=2*(z*a-x*c); tz=2*(x*b-y*a); return (a+w*tx+y*tz-z*ty, b+w*ty+z*tx-x*tz, c+w*tz+x*ty-y*tx)
def nl(a,b,t):
    d=sum(p*q for p,q in zip(a,b)); s=-1 if d<0 else 1; r=[p+(s*q-p)*t for p,q in zip(a,b)]; l=math.sqrt(sum(p*p for p in r)) or 1; return tuple(p/l for p in r)
clips=[]; dados=bytearray()
for f in sorted(os.listdir(SRC)):
    if not f.endswith('.glb'): continue
    b=open(os.path.join(SRC,f),'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); base=20+n+8; N=j['nodes']; pai=[-1]*len(N)
    for i,x in enumerate(N):
        for c in x.get('children',[]): pai[c]=i
    def ler(a):
        a=j['accessors'][a]; v=j['bufferViews'][a['bufferView']]; k={'SCALAR':1,'VEC3':3,'VEC4':4}[a['type']]; o=base+v.get('byteOffset',0)+a.get('byteOffset',0); assert a['componentType']==5126; r=array.array('f'); r.frombytes(b[o:o+4*k*a['count']]); return r if k==1 else [tuple(r[i:i+k]) for i in range(0,len(r),k)]
    idx={x.get('name','').replace('mixamorig','').replace(':',''):i for i,x in enumerate(N)}; alvo=[idx[o] for o in OSSOS]
    ordem=[]; 
    def visita(i):
        ordem.append(i)
        for c in N[i].get('children',[]): visita(c)
    for i in range(len(N)):
        if pai[i]<0: visita(i)
    prec=set()
    for i in alvo:
        while i>=0: prec.add(i); i=pai[i]
    ordem=[i for i in ordem if i in prec]
    R0=[tuple(x.get('rotation',(0,0,0,1))) for x in N]; T0=[tuple(x.get('translation',(0,0,0))) for x in N]; S0=[x.get('scale',(1,1,1))[0] for x in N]
    def fk(R,T):
        W=[None]*len(N)
        for i in ordem:
            p=pai[i]
            if p<0: W[i]=(R[i],T[i],S0[i])
            else:
                q,t,s=W[p]; v=qv(q,tuple(c*s for c in T[i])); W[i]=(qm(q,R[i]),(t[0]+v[0],t[1]+v[1],t[2]+v[2]),s*S0[i])
        return W
    B=fk(R0,T0); inv=[(-B[i][0][0],-B[i][0][1],-B[i][0][2],B[i][0][3]) for i in alvo]
    if not clips: print('T:',{o:[round(v,3) for v in B[i][1]] for o,i in zip(OSSOS,alvo)})
    hq=B[alvo[0]][1][1]
    for a in j['animations']:
        ch=[]; dur=0
        for c in a['channels']:
            nd=c['target']['node']
            if nd not in prec: continue
            s=a['samplers'][c['sampler']]; t=ler(s['input']); v=ler(s['output']); dur=max(dur,t[-1]); ch.append((nd,c['target']['path'],t,v,[0]))
        nq=max(2,int(round(dur*FPS))+1); o=len(dados); 
        for k in range(nq):
            tt=min(dur,k/FPS); R=list(R0); T=list(T0)
            for nd,pa,t,v,p in ch:
                i=p[0]
                while i<len(t)-2 and t[i+1]<tt: i+=1
                p[0]=i
                if len(t)<2 or tt<=t[0]: x=v[0]
                else:
                    u=min(1,(tt-t[i])/((t[i+1]-t[i]) or 1)); x=nl(v[i],v[i+1],u) if pa=='rotation' else tuple(m+(n-m)*u for m,n in zip(v[i],v[i+1]))
                if pa=='rotation': R[nd]=x
                elif pa=='translation': T[nd]=x
            W=fk(R,T); h=W[alvo[0]][1]; dados+=struct.pack('<3h',*[max(-32767,min(32767,int(round(c/hq*4096)))) for c in h])
            for i,q0 in zip(alvo,inv):
                q=qm(W[i][0],q0); l=math.sqrt(sum(c*c for c in q)); s=(1 if q[3]>=0 else -1)/l; dados+=struct.pack('<3h',*[int(round(c*s*32767)) for c in q[:3]])
        clips.append({'n':a['name'],'q':nq,'d':round(dur,4),'o':o})
    print(f,len(clips),len(dados))
cab=json.dumps({'fps':FPS,'clips':clips},ensure_ascii=False,separators=(',',':')).encode('utf8'); cab+=b' '*((4-len(cab)%4)%4)
open(OUT,'wb').write(struct.pack('<I',len(cab))+cab+dados); print('total',len(dados)/1e6,'MB')
