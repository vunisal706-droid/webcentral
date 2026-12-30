import cv2,numpy as np
from PIL import Image
O='/home/claude/webcentral/img/'
lee=lambda k:np.asarray(Image.open(f'/home/claude/por/img/{k}.png').convert('RGBA'),np.float32)/255
for NOM,SAL in(('portal','/home/claude/webcentral/img/portal3d.webp'),('real','/home/claude/programas/img/cole3d.webp')):
    n=lee(NOM).copy();d=lee('_'+NOM)[...,0];a=(n[...,3]>.5).astype(np.float32);o=np.zeros_like(d)
    for s,w in[(9,.6),(22,.6)]:
        b=cv2.GaussianBlur(d*a,(0,0),s)/np.maximum(cv2.GaussianBlur(a,(0,0),s),1e-3);o+=w*np.clip((b-d)*7-.03,0,1)
    o=cv2.GaussianBlur(np.clip(o-.10,0,1),(0,0),2.5);c=n[...,:3]*(1-.26*o[...,None]*np.array([.95,1,1.02]))
    l=c.mean(-1,keepdims=True);c=np.clip(l+(c-l)*1.16,0,1);c=c*.8+(c*c*(3-2*c))*.2
    al=n[...,3];H,W=al.shape
    # sombra en el aire, bajo la isla
    isla=al.copy();isla[:int(H*.6)]=0;sh=cv2.GaussianBlur(np.roll(isla,46,0),(0,0),24)*.30*(1-al)
    sh*=np.clip((H-np.arange(H)[:,None])/60,0,1)*np.clip((W-np.arange(W)[None])/60,0,1);A=al+sh;C=(c*al[...,None]+np.array([.13,.2,.42])*sh[...,None])/np.maximum(A,1e-3)[...,None]
    im=Image.fromarray((np.dstack([C,A]).clip(0,1)*255).astype(np.uint8));bb=Image.fromarray((A*255).astype(np.uint8)).point(lambda v:255 if v>1 else 0).getbbox();im=im.crop(bb);print(im.size)
    im=im.resize((900,im.height*900//im.width),Image.LANCZOS);im.save(SAL,quality=84,method=6);print(SAL,im.size)
    b=Image.new('RGB',im.size,'#e4effc');b.paste(im,(0,0),im);b.save(f'/tmp/a/{NOM}.jpg')
p=Image.open('/home/claude/por/img/ju.png');k=p.width//288;o=Image.new('RGBA',(288*7,288*4))
for i in range(k):o.paste(p.crop((i*288,0,i*288+288,288)),(i%7*288,i//7*288))
v=np.asarray(o,np.float32)/255;l=v[...,:3].mean(-1,keepdims=True);v=v.copy();v[...,:3]=np.clip(l+(v[...,:3]-l)*1.12,0,1);o=Image.fromarray((v*255).astype(np.uint8));o.save(O+'juegos3d.webp',quality=84,method=6)
f=Image.new('RGB',o.size,'#eef4fd');f.paste(o,(0,0),o);f.save('/tmp/a/ju.jpg')
