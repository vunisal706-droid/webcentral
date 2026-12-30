import json
s=open('post_f.py').read();exec(s[:s.index("guarda(ao('cabf'")])
n=L('duelo').copy();d=L('_duelo')[...,0];o=oc(d,(n[...,3]>.5).astype(np.float32),[(3,.6),(12,.8)],9)
c=np.clip(color(n[...,:3]*(1-.5*o[...,None]),1.25,.42,1.3),0,1);al=n[...,3];h,w=al.shape;P=json.load(open('img/duelo.json'))
F=llama(w,h,*P[1],26,1.2,2,3);fa=F[...,3]
yy,xx=np.mgrid[0:h,0:w].astype(np.float32)
def hoja(p,an):
    p0,p1=[np.array(q) for q in p];D=p1-p0;l=np.hypot(*D);D/=l;a=((xx-p0[0])*D[0]+(yy-p0[1])*D[1])/l;q=np.abs(-(xx-p0[0])*D[1]+(yy-p0[1])*D[0]);return ((a>-.02)&(a<1.04)&(q<an)).astype(np.float32)
h1=hoja(P[1],15)*al;h0=hoja(P[0],17)*al
hal=np.clip(cv2.GaussianBlur(fa,(0,0),14)*.6+cv2.GaussianBlur(fa,(0,0),50)*1.1,0,1)[...,None];base=c.copy();c=1-(1-c)*(1-hal*np.array([1,.45,.12])*.5)
ca=1-(1-c)*(1-np.array([1,.62,.22])*.72);sola=h1*(1-h0);c=c*(1-sola[...,None])+ca*sola[...,None]
k=fa*(1-h1*.6)*(1-h0*.88);A=np.maximum(al,fa*(1-h0*(al<.5)));c=c*(1-k[...,None])+F[...,:3]*k[...,None]
# chispazo donde se cruzan
a0,a1=[np.array(q,float) for q in P[0]];b0,b1=[np.array(q,float) for q in P[1]];M_=np.array([a1-a0,-(b1-b0)]).T;t=np.linalg.solve(M_,b0-a0);X=a0+(a1-a0)*t[0];print('cruce',t,X)
r=np.hypot(xx-X[0],yy-X[1]);an=np.arctan2(yy-X[1],xx-X[0]);st=np.exp(-r/13)*1.5+np.exp(-r/ (22+34*np.abs(np.cos(an*4))**14))*.8;st=np.clip(st,0,1);c=1-(1-np.clip(c,0,1))*(1-st[...,None]*np.array([1,.97,.8]));c=np.where((A<.05)[...,None],np.array([1,.95,.72]),c);st=st*np.clip((150-r)/90,0,1);A=np.maximum(A,st)
g=np.clip(cv2.GaussianBlur(fa,(0,0),14)*.45,0,.5)*(1-A);AA=A+g;c=(c*A[...,None]+np.array([1,.5,.12])*g[...,None])/np.maximum(AA,1e-3)[...,None]
im=Image.fromarray((np.dstack([c,AA]).clip(0,1)*255).astype(np.uint8));bb=im.split()[3].point(lambda v:255 if v>8 else 0).getbbox();print(bb);im=im.crop(bb)
im.thumbnail((640,640),Image.LANCZOS);im.save('/home/claude/webcentral/img/duelo3d.webp',quality=86,method=6);print(im.size)
b=Image.new('RGB',im.size,'#f3c9c9');b.paste(im,(0,0),im);b.save('/tmp/a/duelo.jpg')
