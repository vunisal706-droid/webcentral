// El CEIP Capitulaciones de verdad (según la foto): ladrillo, tejas, planta baja blanca con mural, porche de colores
const coleReal=()=>{sem=9;const G=new T.Group,bl=PL('#fdfbf6',.8),ma=PL('#aab6c6',.45),ne=PL('#262c38',.35),gz=PL('#b9b8b2',.85);
const lad=lienzo(512,512,x=>{x.fillStyle='#e3b38f';x.fillRect(0,0,512,512);for(let j=0;j<32;j++)for(let i=-1;i<9;i++){const v=rr(-16,16);x.fillStyle=`rgb(${212+v},${120+v*.8},${76+v*.7})`;x.fillRect(i*64+(j%2)*32+2,j*16+2,60,12.5)}});
const ladr=(u,v)=>new T.MeshStandardMaterial({map:tx(lad,u,v),bumpMap:tx(lad,u,v,0),bumpScale:.02,roughness:.9,envMapIntensity:.5});
const cub=(w,h,d,m,x,y,z)=>M(new T.BoxGeometry(w,h,d),m,x,y,z);
// suelo
G.add(caja(15.5,.9,9.4,.45,PL('#7cc35a',.95),0,-.45,0,.2),caja(15.2,.7,9.1,.4,PL('#a9764a',.95),0,-1.0,0,.2));
const enPista=(x,z)=>x>-.1&&x<7.2&&z>.9&&z<4.35,enPat=(x,z)=>z<.95&&z>-1.2||(x>-2.6&&x<-.1&&z>.5);
{const I=new T.InstancedMesh(new T.ConeGeometry(.035,.2,4),new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),4600),q=new T.Object3D,a=col('#5fae3f'),b=col('#a8d96a');for(let i=0;i<4600;i++){const x=rr(-7.5,7.5),z=rr(-4.45,4.45),f=enPista(x,z)||enPat(x,z);q.position.set(x,.07,z);q.rotation.set(rr(-.3,.3),rnd()*3,rr(-.3,.3));q.scale.setScalar(f?0:rr(.6,1.3));q.updateMatrix();I.setMatrixAt(i,q.matrix);I.setColorAt(i,a.clone().lerp(b,rnd()))}I.receiveShadow=true;G.add(I)}
G.add(caja(15.0,.1,2.2,.04,PL('#e7a998',.95),0,.05,-.1,.03),caja(2.4,.1,3.9,.04,PL('#e7a998',.95),-1.35,.052,2.45,.03));
// edificio
const L=12.6,D=3.3,X0=.45,Z0=-2.75,F=Z0+D/2,H1=1.55,H=4.55;const E=new T.Group;G.add(E);
E.add(cub(L,H1,D,bl,X0,H1/2,Z0),cub(L+.04,.42,D+.04,gz,X0,.21,Z0),cub(L-.02,H-H1,D-.02,ladr(9,3.2),X0,(H+H1)/2,Z0));
const xi=X0-L/2,xd=X0+L/2;
// ala baja de la izquierda
E.add(cub(1.5,1.75,2.6,bl,xi-.74,.875,Z0+.32),cub(1.56,.42,2.64,gz,xi-.74,.21,Z0+.32),cub(1.6,.1,2.7,ma,xi-.74,1.79,Z0+.32));
// alero y tejado de tejas a cuatro aguas
const V=.42,a=L/2+V,d=D/2+V,TA=.46;E.add(caja(2*a,.2,2*d,.05,PL('#9aa8a4',.7),X0,H+.06,Z0,.04));
{const g=new T.BufferGeometry(),h=d*TA,r=a-d,P=[[-a,0,d],[a,0,d],[r,h,0],[-r,h,0],[a,0,-d],[-a,0,-d]].map(([x,y,z])=>[x+X0,y+H+.16,z+Z0]);const t=[0,1,2,0,2,3,1,4,2,4,5,3,4,3,2,5,0,3],v=[];t.forEach(i=>v.push(...P[i]));g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();E.add(M(g,PL('#a5603c',.9)));
const cg=new T.CylinderGeometry(.075,.085,1,10),L2=[];const an=Math.atan(TA);for(let i=0;i<82;i++){const x=-a+.08+i*(2*a-.16)/81,run=Math.min(d,a-Math.abs(x));for(let k=0;k<run-.05;k+=.3){const l=Math.min(.34,run-k);L2.push([x+X0,H+.19+(k+l/2)*TA,d-k-l/2+Z0,l*1.06/Math.cos(an),0])}}for(const s of[-1,1])for(let i=0;i<27;i++){const z=-d+.08+i*(2*d-.16)/26,run=d-Math.abs(z);for(let k=0;k<run-.05;k+=.3){const l=Math.min(.34,run-k);L2.push([s*(a-k-l/2)+X0,H+.19+(k+l/2)*TA,z+Z0,l*1.06/Math.cos(an),s])}}
const I=new T.InstancedMesh(cg,new T.MeshStandardMaterial({color:0xffffff,roughness:.85,envMapIntensity:.5}),L2.length),q=new T.Object3D,c1=col('#c87a4c'),c2=col('#8d5436');L2.forEach(([x,y,z,l,s],i)=>{q.position.set(x,y,z);if(s)q.rotation.set(0,0,s*(PI/2-an));else q.rotation.set(-(PI/2-an),0,0);q.scale.set(1,l,1);q.updateMatrix();I.setMatrixAt(i,q.matrix);I.setColorAt(i,c1.clone().lerp(c2,rnd()))});I.castShadow=I.receiveShadow=true;E.add(I);const cu=caps(.1,2*r,PL('#a5603c',.85));cu.rotation.z=PI/2;cu.position.set(X0,H+.2+h,Z0);E.add(cu)}
// ventanas: con rejas u cerradas con persiana
const ven=(x,y,w,h,per)=>{const g=[caja(w+.1,h+.1,.1,.03,PL('#dfe6ee',.5),x,y,F+.03,.025),cub(w,h,.06,per?PL('#c3ccd8',.6):ne,x,y,F+.07)];if(per)for(let i=1;i<6;i++)g.push(cub(.018,h,.03,PL('#97a3b4',.6),x-w/2+w*i/6,y,F+.105));else for(let i=0;i<8;i++)g.push(cub(.026,h,.03,PL('#dfe6ee',.4),x-w/2+.03+(w-.06)*i/7,y,F+.12));E.add(...g)};
const VI=[-5.35,-4.3,-3.2,-2.25,-1.3,-.4],VD=[2.4,3.03,3.66,4.29,4.92,5.55,6.18];
VI.forEach((x,i)=>{ven(x+X0-.45,3.93,.74,.68,[0,1,0,0,0,1][i]);ven(x+X0-.45,2.42,.74,.68,[1,0,0,0,1,0][i])});VD.forEach((x,i)=>{ven(x,3.93,.44,.6,[0,1,1,1,0,1,0][i]);ven(x,2.42,.44,.6,[1,0,0,1,0,0,0][i])});
E.add(cub(.95,2.35,.05,PL('#6f2d22',.9),1.15,2.95,F+.02));
// letras
const rot3=(t,x,y,k)=>{const c=lienzo(1500,150,(q,w)=>{q.font='900 128px Arial';q.textAlign='left';q.fillStyle='#fff';let X=6;for(const l of t){q.fillText(l,X,122);X+=q.measureText(l).width+13}});const m=M(new T.PlaneGeometry(k*10,k),new T.MeshStandardMaterial({color:col('#2d1712'),transparent:true,roughness:.7,map:tx(c)}),x+k*5,y,F+.035);m.castShadow=false;return m};
E.add(rot3('COLEGIO',-5.72,3.34,.27),rot3('PUBLICO',-4.42,3.13,.27),rot3('CAPITULACIONES',-5.72,2.92,.27));
// mural
const mur=lienzo(1200,330,(x,w,h)=>{x.fillStyle='#1d5fae';x.fillRect(0,0,w,h);const o=(y,A,c,f)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,h);for(let i=0;i<=w;i+=6)x.lineTo(i,y+Math.sin(i*f)*A+Math.sin(i*f*2.3+1)*A*.4);x.lineTo(w,h);x.fill()};o(80,14,'#3f9be0',.012);o(140,16,'#8ed0f5',.009);o(215,18,'#6cc04a',.008);o(262,12,'#3f9c3c',.011);
for(const[a,b,s]of[[60,215,1.1],[395,205,1],[470,215,1.3],[820,205,1.2],[1120,215,1]]){x.fillStyle='#1b6b4a';for(let k=0;k<3;k++){x.beginPath();x.moveTo(a-34*s+k*6,b-k*26*s);x.lineTo(a+34*s-k*6,b-k*26*s);x.lineTo(a,b-(52+k*26)*s);x.fill()}}
const n=(a,pe,ro,la)=>{x.fillStyle=pe;if(la){x.beginPath();x.ellipse(a,190,82,98,0,0,7);x.fill()}x.fillStyle=ro;x.beginPath();x.ellipse(a,335,74,66,0,0,7);x.fill();x.fillStyle='#ffd9b8';x.beginPath();x.ellipse(a,192,62,64,0,0,7);x.fill();x.fillStyle=pe;x.beginPath();x.ellipse(a-4,142,68,34,-.12,0,7);x.fill();for(const s of[-1,1]){x.fillStyle='#22160f';x.beginPath();x.ellipse(a+s*25,198,11,15,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(a+s*25-3,192,4,0,7);x.fill()}x.strokeStyle='#a5452f';x.lineWidth=5;x.beginPath();x.arc(a,222,15,.3,2.8);x.stroke()};n(190,'#1d2233','#3b5fc4',1);n(620,'#7a3d1e','#ffb81f',0);
x.fillStyle='#8a4b26';x.fillRect(880,170,250,84);x.fillRect(910,250,18,60);x.fillRect(1080,250,18,60);x.fillStyle='#ffe9c4';x.font='900 34px Arial';x.textAlign='center';x.fillText('EDUCAMOS',1005,206);x.fillText('EN VALORES',1005,242)});
{const m=new T.MeshStandardMaterial({map:tx(mur),roughness:.8,envMapIntensity:.4});const p=M(new T.PlaneGeometry(4.3,1.18),m,xi+2.18,.98,F+.03);const p2=M(new T.PlaneGeometry(1.44,1.18),new T.MeshStandardMaterial({map:(()=>{const t=tx(mur);t.repeat.set(.3,1);t.offset.set(.32,0);return t})(),roughness:.8}),xi-.76,.98,Z0+.32+1.32);E.add(p,p2)}
// rejas grises y puerta de la planta baja, cartel
for(const x of[-1.25,-.35])E.add(caja(.72,.72,.06,.03,PL('#8f9bab',.6),x,.92,F+.04,.02));
E.add(caja(1.0,1.35,.08,.03,PL('#5d6b80',.5),1.05,.68,F+.04,.02),cub(.025,1.25,.04,BL(),1.05,.68,F+.1));for(const x of[2.7,3.5,4.3,5.1,5.9])E.add(caja(.55,.6,.06,.03,ne,x,.95,F+.04,.02));
E.add(caja(2.0,.36,.1,.04,BL(),-4.4,1.75,F+.06,.03),caja(.42,.34,.12,.03,PL('#0b7a45',.5),-5.2,1.75,F+.07,.02),barra(1.1,.03,GR(),-4.2,1.8,F+.13),barra(.7,.03,GR(),-4.0,1.7,F+.13));
// banderas
const band=(x,C,rz)=>{const p=cil(.03,3.0,GR(),x,1.75,F+.35);const g=new T.PlaneGeometry(.82,.52,20,4),q=g.attributes.position;for(let i=0;i<q.count;i++)q.setZ(i,Math.sin(q.getX(i)*6)*.07);g.computeVertexNormals();const m=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.8,map:tx(lienzo(80,80,y=>{let Y=0;C.forEach(([c,h])=>{y.fillStyle=c;y.fillRect(0,Y,80,h);Y+=h})}))});return gg(p,M(g,m,x+.42,2.95,F+.35),esf(.05,DO(),x,3.27,F+.35))};
E.add(band(-2.95,[['#c8202c',20],['#ffc72c',40],['#c8202c',20]]),band(-2.0,[['#0f7f43',27],['#ffffff',26],['#0f7f43',27]]));
// porche blanco con postes de colores
{const x0=.35,x1=7.1,z0=F,z1=F+2.05,y=1.72;const c=caja(x1-x0,.12,z1-z0,.04,BL(),(x0+x1)/2,y,(z0+z1)/2,.03);c.rotation.x=.05;G.add(c);for(let i=0;i<34;i++){const b=cub(.035,.03,z1-z0-.06,PL('#dfe5ee',.6),x0+.1+i*(x1-x0-.2)/33,y+.075,(z0+z1)/2);b.rotation.x=.05;G.add(b)}
['#1f5fd0','#c22f38','#f2b01e','#16804a','#1f5fd0','#f2b01e','#c22f38','#16804a'].forEach((k,i)=>{const X=x0+.2+Math.floor(i/2)*2.12+(i%2)*.0,z=i%2?z1-.95:z1-.12;G.add(cil(.075,y-.08,PL(k,.4),X+(i%2)*.55,(y-.08)/2+.05,z))})}
// pista azul y canastas
const pis=lienzo(730,350,(x,w,h)=>{x.fillStyle='#1d6fd8';x.fillRect(0,0,w,h);x.fillStyle='#5aa8f2';x.fillRect(0,85,145,180);x.fillRect(w-145,85,145,180);x.beginPath();x.arc(w/2,h/2,56,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=7;x.strokeRect(14,14,w-28,h-28);x.strokeRect(14,85,131,180);x.strokeRect(w-145,85,131,180);x.beginPath();x.moveTo(w/2,14);x.lineTo(w/2,h-14);x.stroke();x.beginPath();x.arc(w/2,h/2,56,0,7);x.stroke()});
const P=M(new T.PlaneGeometry(7.1,3.3),new T.MeshPhysicalMaterial({map:tx(pis),roughness:.6,clearcoat:.2}),3.55,.13,2.65);P.rotation.x=-PI/2;G.add(caja(7.2,.12,3.4,.08,PL('#2468c4',.7),3.55,.06,2.65,.03),P);
for(const s of[-1,1]){const c=gg(cil(.08,2.0,PL('#14563f',.5),0,1.0),cub(.14,.8,1.2,BL(),-s*.3,2.15,0),cub(.1,.9,1.3,NA(),-s*.3,2.15,0),cub(.16,.36,.48,NA(),-s*.3,2.05,0),cub(.18,.26,.38,BL(),-s*.3,2.05,0),en(aro(.23,.035,RO()),-s*.62,1.93,0,1,PI/2));c.position.set(3.55+s*3.35,.1,2.65);G.add(c)}
G.add(esf(.2,PL('#f07a2a',.6),4.05,1.85,2.3));
const K=[[3.35,2.6,.6,{ropa:'#f25c4a',w:.5,arriba:1,coleta:1,pelo:'#6b3a1c'}],[4.85,2.2,-.9,{ropa:'#ffc02e',w:.45,piel:'#b87748',pelo:'#24150e',arriba:1}],[1.7,3.4,.5,{ropa:'#28b06c',w:-.5}],[5.9,3.6,-.5,{ropa:'#7a4fc9',w:.4,coleta:1,pelo:'#c98a3a'}]];
if(!window.SINM)K.push([-1.9,3.7,PI*.96,{ropa:'#7a4fc9',mochila:'#ffc02e',w:.4,coleta:1,pelo:'#8a4a1e'}],[-1.0,2.6,PI*1.04,{ropa:'#28b06c',mochila:'#ea4b4b',w:-.4,piel:'#8d5a35',pelo:'#1c110b'}],[-1.9,1.5,PI,{ropa:'#f07a2a',mochila:'#2f6fe0',w:.35}]);
K.push([-5.0,2.8,.2,{ropa:'#2f6fe0',arriba:1,piel:'#e0a173'}],[-5.9,2.7,.3,{ropa:'#ff7fa8',coleta:1,pelo:'#c98a3a'}]);
K.forEach(([x,z,a,o])=>{const n=nino(o);n.position.set(x,.1,z);n.rotation.y=a;n.scale.setScalar(.6);G.add(n)});
{const m=nino({ropa:'#1fa39a',pan:'#3b3f52',pelo:'#3a2214'});m.position.set(-3.3,.1,2.9);m.rotation.y=.7;m.scale.setScalar(.8);G.add(m)}
[[-7.0,3.7,.55,'#4fa53c']].forEach(([x,z,k,c])=>{const a=arb(k,c);a.position.set(x,.05,z);G.add(a)});
[[7.25,-3.9,1.15],[7.3,-2.4,.8],[-7.1,-4.0,1.25],[-5.6,-4.35,1.0]].forEach(([x,z,k])=>{const a=pinoE(k);a.position.set(x,.05,z);G.add(a)});
{const b=gg(caja(1.5,.1,.45,.04,PL('#c98a42',.7),0,.42),caja(1.5,.4,.08,.04,PL('#c98a42',.7),0,.78,-.2),...[-.55,.55].map(x=>caja(.1,.42,.4,.03,NA(),x,.21)));b.position.set(-5.2,.1,3.8);b.rotation.y=.25;G.add(b)}
for(let i=0;i<40;i++){const x=rr(-7.3,-3.0),z=rr(1.5,4.3);G.add(esf(.075,PL(['#ffffff','#ffc02e','#ff7fa8','#ea4b4b'][i%4],.6),x,.24,z,[1,.7,1]))}
const nub=(x,y,z,k)=>{const n=PL('#ffffff',.9);const g=gg(esf(.9,n),esf(.65,n,-.9,-.15,0),esf(.7,n,.9,-.12,0),esf(.5,n,1.55,-.28,0),esf(.45,n,-1.5,-.3,0));g.children.forEach(c=>c.castShadow=false);g.position.set(x,y,z);g.scale.set(k,k*.85,k);G.add(g)};nub(-5.6,7.0,-3,.75);nub(5.3,7.0,-3,.95);
return G};
const vista=(cp)=>()=>{const W=1500,H=1040,K=2;R.toneMappingExposure=.86;R.setClearColor(0,0);const s=new T.Scene;window.SINM=cp;s.add(coleReal());window.SINM=0;if(cp){const k=nuevo(.15);k.scale.setScalar(.62);k.position.set(-1.3,.55,3.7);s.add(k)}s.environment=env;const l=new T.DirectionalLight('#fff0d4',2.0);l.position.set(-9,17,13);l.castShadow=true;l.shadow.mapSize.set(4096,4096);l.shadow.radius=4;l.shadow.normalBias=.025;Object.assign(l.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:.1,far:60});s.add(l);const b=new T.DirectionalLight('#9fd0ff',.7);b.position.set(9,6,-9);s.add(b);const C=new T.PerspectiveCamera(24,W/H,.1,120);C.position.set(-7.5,12.5,34);C.lookAt(0,1.85,0);R.setSize(W*K,H*K);if(window.PROF)prof(s,28,48);else{normal();retoca(s,.7)}R.render(s,C);return lienzo(W,H,x=>{x.imageSmoothingQuality='high';x.drawImage(R.domElement,0,0,W,H)}).toDataURL('image/png')};
HOJAS.portal=vista(1);HOJAS.real=vista(0);
HOJAS.capi=()=>tira([()=>capi({salta:1,fiero:1})],700,860,[-3,3,6.9,-.5],.95);
