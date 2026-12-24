import sys,os,math,glob; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from ler_fbx import *
REST=None
m=lambda p:[-p[0],p[1],p[2]]
B0=[[0.063,1.475,-0.04],[0.19,1.446,-0.044],[0.45,1.446,-0.044],[0.70,1.446,-0.044],[0.80,1.446,-0.044]]; L0=[[0.094,0.99,0.014],[0.098,0.56,0.012],[0.102,0.112,-0.01],[0.112,0.014,0.125]]
REST=[[0,1.045,0.02],[0,1.14,0.012],[0,1.36,-0.018],[0,1.493,-0.04],[0,1.557,-0.014]]+B0+[m(x) for x in B0]+L0+[m(x) for x in L0]+[[0,1.243,0]]
def cad(P0,Q,L):
    p=P0;a=0;r=[]
    for b in L: v=qv(Q[a],[REST[b][i]-REST[a][i] for i in range(3)]); p=[p[i]+v[i] for i in range(3)]; r.append(p); a=b
    return r
base='E:/Mixamo_bruto_extraido_2026-12-23/3_MIXAMO_BRUTO/animacoes/'
print('nome;s;desloca_m;raiz x,z;vel;pe frente;pe tras;quadril min-max;fecha(graus);maos rel quadril (E | D)')
for a in sys.argv[1:]:
    for f in sorted(glob.glob(base+a)):
        try:
            d,F,B=clipe(f); H=[[c*1.045 for c in h] for h,_ in F]; pes=[[cad(H[k],F[k][1],l) for l in ([15,16,17,18],[19,20,21,22])] for k in range(len(F))]
            dx,dz=H[-1][0]-H[0][0],H[-1][2]-H[0][2]; desl=math.hypot(dx,dz); ap=[]
            for k in range(len(F)-1):
                for i in (0,1):
                    p,q=pes[k][i][3],pes[k+1][i][3]
                    if p[1]<.04 and q[1]<.04: ap.append(math.hypot((q[0]-p[0]),(q[2]-p[2]))*20)
            v=desl/d if desl>.3 else (sorted(ap)[len(ap)//2] if ap else 0); z=[pes[k][i][2][2]-H[k][2] for k in range(len(F)) for i in (0,1)]; hy=[h[1] for h in H]
            fe=max(math.degrees(2*math.acos(min(1,abs(sum(x*y for x,y in zip(F[0][1][j],F[-1][1][j])))))) for j in range(24))
            M=[]
            for l in ([1,23,2,5,6,7,8],[1,23,2,10,11,12,13]):
                w=[cad(H[k],F[k][1],l)[-1] for k in range(len(F))]; M.append('%.2f %.2f %.2f'%tuple(sum(w[k][i]-H[k][i] for k in range(len(F)))/len(F) for i in range(3)))
            print(f'{a.split("/")[0][:14]}/{os.path.basename(f)[:-4]};{d:.2f};{desl:.2f};{dx:.2f},{dz:.2f};{v:.2f};{max(z):.2f};{min(z):.2f};{min(hy):.2f}-{max(hy):.2f};{fe:.0f};{M[0]} | {M[1]}')
        except Exception as e: print(a,os.path.basename(f),'ERRO',repr(e)[:90])
