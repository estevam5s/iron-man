# Trilha original (riff e arranjo próprios), sintetizada do zero: guitarra, baixo e bateria.
import numpy as np, sys
from scipy.signal import butter, sosfilt, lfilter
from scipy.io import wavfile
SR=44100; BPM=112; S=60/BPM/4; rng=np.random.default_rng(85)
COMP=32; N=int(COMP*16*S*SR); TAIL=SR*3
def f(m): return 440*2**((m-69)/12)
def corda(fr,dur,brilho=.5,amort=.996):
    n=int(dur*SR); P=SR/fr; p=int(P); x=np.zeros(n); b=rng.uniform(-1,1,p); b=lfilter([brilho],[1,-(1-brilho)],b); b-=b.mean(); x[:p]=b[:n]
    a=np.zeros(p+2); a[0]=1; a[p]=-amort*(1-(P-p))*.9; a[p]-=amort*(P-p)*.0
    g=P-p; a=np.zeros(p+3); a[0]=1; a[p]=-amort*(.5*(1-g)); a[p+1]=-amort*.5; a[p+2]=-amort*(.5*g)
    y=lfilter([1],a,x); r=int(.006*SR); y[-r:]*=np.linspace(1,0,r); return y/(np.abs(y).max()+1e-9)
def poe(t,passo,y,g=1.):
    i=int(passo*S*SR); e=min(len(t),i+len(y)); t[i:e]+=g*y[:e-i]
# riff próprio, em ré menor dórico: (passo, nota, duração, abafado)
A=[(0,38,3,0),(3,38,1,1),(4,38,1,1),(6,41,2,0),(8,43,3,0),(11,38,1,1),(12,38,1,1),(14,36,2,0)]
B=[(0,38,3,0),(3,38,1,1),(4,38,1,1),(6,45,2,0),(8,43,2,0),(10,41,2,0),(12,40,2,0),(14,36,2,0)]
C=[(0,34,6,0),(6,34,2,1),(8,36,6,0),(14,36,2,1)]
D=[(0,43,6,0),(6,43,2,1),(8,41,4,0),(12,36,4,0)]
sec=lambda c:[A,B][c%2] if c%16<8 or c%16>=12 else [C,D][c%2]
def guitarra(oit):
    t=np.zeros(N+TAIL)
    for c in range(COMP):
        for p,n,d,ab in sec(c):
            dur=d*S*(.6 if ab else .97)
            for k,(iv,g) in enumerate([(0,1),(7,.8),(12,.6)]):
                y=corda(f(n+iv)*(1+rng.normal(0,.0009)),dur,.28 if ab else .6,.93 if ab else .9985)
                poe(t,c*16+p+.02*k+oit,y,g*(.75 if ab else 1))
    return t
def amp(x):
    x=sosfilt(butter(2,110,'hp',fs=SR,output='sos'),x); x=np.tanh(7*x+.25)-np.tanh(.25); x=np.tanh(2.2*x)
    x=sosfilt(butter(4,4300,'lp',fs=SR,output='sos'),x); x=sosfilt(butter(2,85,'hp',fs=SR,output='sos'),x)
    m=sosfilt(butter(1,[1300,2900],'bp',fs=SR,output='sos'),x); return x+.55*m
L=amp(guitarra(.03)); R=amp(guitarra(-0.0))
baixo=np.zeros(N+TAIL)
for c in range(COMP):
    for p,n,d,ab in sec(c): poe(baixo,c*16+p,corda(f(n-12+(12 if n<36 else 0)),d*S*.95,.25,.998))
baixo=sosfilt(butter(3,1400,'lp',fs=SR,output='sos'),np.tanh(2.5*baixo))
def env(n,t): return np.exp(-np.arange(n)/SR/t)
def bumbo():
    n=int(.3*SR); t=np.arange(n)/SR; fr=48+95*np.exp(-t/.025); return np.tanh(1.8*np.sin(2*np.pi*np.cumsum(fr)/SR)*env(n,.1))+.25*rng.normal(0,1,n)*env(n,.004)
def caixa():
    n=int(.35*SR); t=np.arange(n)/SR; r=sosfilt(butter(2,[900,8500],'bp',fs=SR,output='sos'),rng.normal(0,1,n))
    return .9*np.sin(2*np.pi*(190+60*np.exp(-t/.01))*t)*env(n,.06)+.9*r*env(n,.09)
def prato(d,lo=6500): 
    n=int(d*4*SR); return sosfilt(butter(3,lo,'hp',fs=SR,output='sos'),rng.normal(0,1,n))*env(n,d)
bat=np.zeros(N+TAIL); pr=np.zeros(N+TAIL)
for c in range(COMP):
    for p in ([0,6,8.0,10] if c%2 else [0,8,10]): 
        if p!=8.0: poe(bat,c*16+p,bumbo(),1.0)
    if c%2==0: poe(bat,c*16+7,bumbo(),.7)
    for p in (4,12): poe(bat,c*16+p,caixa(),.85)
    if c%8==7:
        for p in (13,14,15): poe(bat,c*16+p,caixa(),.5+.12*(p-13))
    for p in range(0,16,2): poe(pr,c*16+p,prato(.16 if 8<=c%16<12 else .045),.32 if p%4==0 else .2)
    if c%4==0: poe(pr,c*16,prato(.7,4200),.5)
def rms(x): return x/np.sqrt((x**2).mean())
L,R,baixo,bat,pr=rms(L)*.8,rms(R)*.8,rms(baixo)*.62,rms(bat)*1.0,rms(pr)*.2
m=np.stack([L*1+R*.18+baixo+bat+pr,R*1+L*.18+baixo+bat+pr*.8],1)
# sala curta e emenda perfeita: a cauda volta para o começo
for d,g in ((.031,.16),(.047,.12),(.071,.08)):
    k=int(d*SR); m[k:]+=g*m[:-k,::-1]
m[:TAIL]+=m[N:N+TAIL]; m=m[:N]
m=np.tanh(m/np.abs(m).max()*2.1); m=m/np.abs(m).max()*.89
wavfile.write(sys.argv[1],SR,(m*32767).astype(np.int16)); print(N/SR,'s')
