# Lê FBX binário do Mixamo sem programas de fora: devolve os giros por osso em relação à pose em T, como recursos/gestos.bin
import struct,zlib,array,math
OSSOS=['Hips','Spine','Spine2','Neck','Head','LeftShoulder','LeftArm','LeftForeArm','LeftHand','LeftHandMiddle1','RightShoulder','RightArm','RightForeArm','RightHand','RightHandMiddle1','LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase','RightUpLeg','RightLeg','RightFoot','RightToeBase','Spine1']
def arvore(b):
    v=struct.unpack('<I',b[23:27])[0]; G=v>=7500; cab='<QQQB' if G else '<IIIB'; tc=struct.calcsize(cab)
    def no(p):
        fim,n,_,l=struct.unpack_from(cab,b,p); 
        if fim==0: return None,p+tc
        nome=b[p+tc:p+tc+l].decode('latin1'); q=p+tc+l; P=[]
        for _ in range(n):
            t=chr(b[q]); q+=1
            if t in 'YCIFDL': f={'Y':'<h','C':'<b','I':'<i','F':'<f','D':'<d','L':'<q'}[t]; P.append(struct.unpack_from(f,b,q)[0]); q+=struct.calcsize(f)
            elif t in 'SR': k=struct.unpack_from('<I',b,q)[0]; P.append(b[q+4:q+4+k]); q+=4+k
            else:
                k,e,c=struct.unpack_from('<III',b,q); d=b[q+12:q+12+c]; q+=12+c; a=array.array({'f':'f','d':'d','l':'q','i':'i','b':'b'}[t]); a.frombytes(zlib.decompress(d) if e else d); P.append(a)
        F=[]
        while q<fim:
            x,q=no(q)
            if x is None: break
            F.append(x)
        return (nome,P,F),fim
    R=[];p=27
    while p<len(b)-200:
        x,p=no(p)
        if x is None: break
        R.append(x)
    return R
def qm(a,b): ax,ay,az,aw=a; bx,by,bz,bw=b; return (aw*bx+ax*bw+ay*bz-az*by, aw*by-ax*bz+ay*bw+az*bx, aw*bz+ax*by-ay*bx+az*bw, aw*bw-ax*bx-ay*by-az*bz)
def qv(q,v): x,y,z,w=q; a,b,c=v; tx=2*(y*c-z*b); ty=2*(z*a-x*c); tz=2*(x*b-y*a); return (a+w*tx+y*tz-z*ty, b+w*ty+z*tx-x*tz, c+w*tz+x*ty-y*tx)
def eul(e): x,y,z=[math.radians(v)/2 for v in e]; return qm(qm((0,0,math.sin(z),math.cos(z)),(0,math.sin(y),0,math.cos(y))),(math.sin(x),0,0,math.cos(x)))
def clipe(arq,FPS=20):
    T={n:(P,F) for n,P,F in arvore(open(arq,'rb').read())}; M={};AC={};CN={}; KT=46186158000
    for n,P,F in T['Objects'][1]:
        if n=='Model':
            d={}; [d.__setitem__(p[1][0].decode(),p[1][4:]) for f in F if f[0]=='Properties70' for p in f[2]]; nm=P[1].split(b'\0')[0].decode().split(':')[-1]; nm=nm[9:] if nm.startswith('mixamorig') else nm; nm=nm.lstrip('0123456789_')
            M[P[0]]=[nm,d.get('Lcl Translation',(0,0,0)),d.get('Lcl Rotation',(0,0,0)),d.get('PreRotation',(0,0,0)),d.get('Lcl Scaling',(1,1,1))]
        elif n=='AnimationCurve': g={f[0]:f[1] for f in F}; AC[P[0]]=(g['KeyTime'][0],g['KeyValueFloat'][0])
        elif n=='AnimationCurveNode': CN[P[0]]=[{},[p[1][4] if len(p[1])>4 else 0 for f in F if f[0]=='Properties70' for p in f[2]]]
    pai={};U={}
    for n,P,F in T['Connections'][1]:
        if n!='C': continue
        t,a,c=P[0],P[1],P[2]
        if a in M and c in M: pai[a]=c
        elif a in AC and c in CN: CN[c][0][P[3].decode()[-1]]=AC[a]
        elif a in CN and c in M: U[(c,P[3].decode())]=CN[a][0]
    def val(m,pr,base,t):
        k=U.get((m,pr)); 
        if not k: return base
        o=list(base)
        for i,e in enumerate('XYZ'):
            if e in k:
                T0,V=k[e]; x=t*KT
                if x<=T0[0]: o[i]=V[0]
                elif x>=T0[-1]: o[i]=V[-1]
                else:
                    import bisect; j=bisect.bisect_right(T0,x)-1; u=(x-T0[j])/(T0[j+1]-T0[j]); o[i]=V[j]+(V[j+1]-V[j])*u
        return o
    dur=max(c[0][-1] for c in AC.values())/KT; por={}; [por.setdefault(v[0],k) for k,v in M.items()]; alvo=[por[o] for o in OSSOS]
    def mundo(t):
        W={}
        def w(m):
            if m in W: return W[m]
            nm,tr,ro,pre,sc=M[m]; T1=val(m,'Lcl Translation',tr,t) if t is not None else tr; R1=val(m,'Lcl Rotation',ro,t) if t is not None else ro; q=qm(eul(pre),eul(R1))
            if m in pai: Q,P,s=w(pai[m]); v=qv(Q,[c*s for c in T1]); W[m]=(qm(Q,q),[P[i]+v[i] for i in range(3)],s*sc[0])
            else: W[m]=(q,list(T1),sc[0])
            return W[m]
        return [w(a)[:2] for a in alvo]
    B=mundo(None); hq=B[0][1][1]; inv=[(-q[0],-q[1],-q[2],q[3]) for q,_ in B]; Q=[]
    for k in range(max(2,round(dur*FPS)+1)):
        W=mundo(min(dur,k/FPS)); Q.append(([c/hq for c in W[0][1]],[qm(W[i][0],inv[i]) for i in range(24)]))
    return dur,Q,B
