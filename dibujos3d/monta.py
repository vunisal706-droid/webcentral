import re,subprocess
s=subprocess.run('git show 72f0463:index.html',shell=True,capture_output=True,text=True).stdout
C=re.findall(r'<a href="([^"]+)" class="app-card"[^>]*--card-color-1: (#\w+); --card-color-2: (#\w+);">.*?<h2>(.*?)</h2>\s*<p>(.*?)</p>\s*<span class="app-badge">(.*?)</span>',s,re.S);assert len(C)==26
K='''r|m|mlr|i|i|o|o|m|m|m|m|l|o|li|m|m|r|r|r|o|o|l|l|m|l|m'''.split('|');assert len(K)==26
# un color por juego, los de su dibujo
COL='#8b3fe0 #e8781c #e8650f #b0702e #5f74d8 #1a9c56 #d32f2f #d93a3a #1c9a5e #3a9c46 #4a37a0 #1f66c8 #c96a14 #2466c4 #b98300 #b4760c #7a45d6 #2463bd #b98300 #d64a78 #1f86d6 #a35c22 #12907c #cf3434 #cc3b3b #8f5428'.split();assert len(COL)==26
from PIL import Image
W,H=map(str,Image.open('img/duelo3d.webp').size)
cards=''
for i,((h,a,b,t,p,g),k,c) in enumerate(zip(C,K,COL)):
    g=re.sub(r'^[^\w]+','',g).strip()
    cards+=f'''            <a href="{h}" class="juego" data-m="{k}" target="_blank" rel="noopener" style="--c:{c};--x:{i%7};--y:{i//7}">
                <span class="escena">{'<img class="duelo" src="img/duelo3d.webp?v=1" width="'+W+'" height="'+H+'" alt="">' if '/caballero/' in h else '<i class="dib" aria-hidden="true"></i>'}</span>
                <span class="txt"><h2>{t}</h2><p>{p}</p><span class="area">{g}</span></span>
            </a>\n'''
css='''
        :root{--tinta:#1d2b53;--gris:#4d5d80;--azul:#1f63d6;--azul-d:#14459b;
            --luz:inset 0 2px 0 rgba(255,255,255,.95),inset 2px 0 0 rgba(255,255,255,.6)}
        *{margin:0;padding:0;box-sizing:border-box}
        body{font-family:'Nunito',system-ui,sans-serif;color:var(--tinta);background:#e9f3ff;min-height:100vh;overflow-x:hidden;font-size:17px;line-height:1.5}
        /* Cielo claro que va cambiando de color */
        body::before{content:"";position:fixed;inset:-25%;z-index:-1;background:radial-gradient(40% 36% at 22% 20%,#bfdcff 0,transparent 70%),radial-gradient(38% 34% at 80% 22%,#ffe3bd 0,transparent 70%),radial-gradient(42% 38% at 74% 82%,#c9f1e1 0,transparent 70%),radial-gradient(38% 38% at 16% 84%,#e6d9ff 0,transparent 70%),#e9f3ff;animation:cielo 60s ease-in-out infinite alternate}
        @keyframes cielo{50%{transform:translate3d(4%,-3%,0) scale(1.06);filter:hue-rotate(30deg)}100%{transform:translate3d(-4%,3%,0) scale(1.03);filter:hue-rotate(-26deg)}}
        .container{max-width:1500px;margin:0 auto;padding:clamp(14px,2.4vw,36px)}

        header{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:22px;margin-bottom:14px}
        header .logo{height:clamp(70px,7vw,104px);width:auto;display:block}
        header h1{font-family:'Fredoka',system-ui,sans-serif;font-weight:700;font-size:clamp(1.9rem,3.8vw,3.3rem);line-height:1.02;letter-spacing:-.02em;color:var(--azul-d);text-wrap:balance}
        header p{font-size:clamp(1.05rem,1.5vw,1.35rem);font-weight:700;color:var(--gris);margin-top:6px}
        header .cole{width:clamp(220px,24vw,330px);height:auto;display:block;animation:flota 7s ease-in-out infinite}
        @keyframes flota{50%{transform:translateY(-10px)}}

        .filtros{display:flex;flex-wrap:wrap;gap:12px;margin:8px 0 26px}
        .filtros button{font:700 1.1rem 'Fredoka',system-ui,sans-serif;color:var(--azul-d);min-height:56px;padding:12px 24px;border:0;border-radius:20px;background:linear-gradient(170deg,#fff,#edf4ff);box-shadow:var(--luz),0 0 0 1.5px #cfdff7,0 6px 0 #c3d6f3,4px 14px 18px -8px rgba(26,60,130,.3);cursor:pointer;transition:transform .1s,box-shadow .1s}
        .filtros button:active{transform:translateY(5px);box-shadow:var(--luz),0 0 0 1.5px #cfdff7,0 1px 0 #c3d6f3}
        .filtros button[aria-pressed=true]{color:#fff;background:linear-gradient(170deg,#4b8cf5,var(--azul));box-shadow:inset 0 2px 0 rgba(255,255,255,.45),0 6px 0 var(--azul-d),4px 16px 20px -8px rgba(26,80,190,.5)}

        .juegos{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:26px}
        .juego{--cd:color-mix(in srgb,var(--c) 62%,#12204a);display:flex;flex-direction:column;text-decoration:none;color:inherit;background:#fff;border-radius:30px;box-shadow:0 0 0 1.5px color-mix(in srgb,var(--c) 26%,#fff),0 8px 0 color-mix(in srgb,var(--c) 42%,#fff),8px 26px 34px -16px rgba(26,50,110,.42);transition:transform .16s ease,box-shadow .16s ease}
        .juego[hidden]{display:none}
        .escena{position:relative;display:grid;place-items:center;height:212px;border-radius:28px 28px 60% 60%/28px 28px 34px 34px;background:radial-gradient(58% 60% at 34% 22%,rgba(255,255,255,.95),transparent 70%),linear-gradient(165deg,color-mix(in srgb,var(--c) 16%,#fff),color-mix(in srgb,var(--c) 40%,#fff))}
        .escena::after{content:"";position:absolute;bottom:20px;left:50%;width:128px;height:20px;margin-left:-58px;border-radius:50%;background:color-mix(in srgb,var(--c) 45%,#1a2c5e);opacity:.28;filter:blur(8px);transition:.2s}
        .dib{position:relative;z-index:1;width:206px;height:206px;margin-top:-14px;background:url(img/juegos3d.webp?v=2) calc(var(--x)*100%/6) calc(var(--y)*100%/3)/700% 400% no-repeat;transition:transform .25s cubic-bezier(.2,.8,.3,1)}
        .duelo{position:relative;z-index:1;width:calc(100% - 16px);height:auto;max-height:206px;object-fit:contain;margin-top:-10px;transition:transform .25s cubic-bezier(.2,.8,.3,1)}
        .escena:has(.duelo)::after{width:72%;margin-left:-36%}
        .txt{display:flex;flex-direction:column;flex:1;padding:18px 22px 22px}
        .juego h2{font-family:'Fredoka',system-ui,sans-serif;font-weight:600;font-size:1.5rem;line-height:1.15;color:var(--cd);text-wrap:balance}
        .juego p{margin:8px 0 14px;color:var(--gris);font-weight:600;font-size:1rem;flex:1}
        .area{align-self:flex-start;font-weight:800;font-size:.92rem;color:var(--cd);background:color-mix(in srgb,var(--c) 13%,#fff);border-radius:12px;padding:5px 13px}
        @media(hover:hover){.juego:hover{transform:translateY(-6px);box-shadow:0 0 0 2px var(--c),0 14px 0 color-mix(in srgb,var(--c) 42%,#fff),8px 36px 40px -16px rgba(26,50,110,.45)}.juego:hover :is(.dib,.duelo){transform:translateY(-10px) scale(1.09)}.juego:hover .escena::after{transform:scale(.82);opacity:.2}}
        .juego:active{transform:translateY(6px);box-shadow:0 0 0 1.5px var(--c),0 2px 0 color-mix(in srgb,var(--c) 42%,#fff)}
        :is(a,button):focus-visible{outline:4px solid #ffb300;outline-offset:4px}
        footer{text-align:center;color:var(--gris);font-weight:700;padding:46px 10px 20px}

        @media(max-width:860px){header{grid-template-columns:1fr;text-align:center;gap:4px;justify-items:center}header .logo{height:68px}header .cole{width:min(62vw,250px)}.filtros{justify-content:center;gap:10px}.filtros button{font-size:1rem;min-height:48px;padding:9px 16px;border-radius:16px}}
        @media(max-width:620px){.juegos{grid-template-columns:1fr;gap:20px}.juego{flex-direction:row;border-radius:24px}.escena{width:124px;flex:none;height:auto;min-height:150px;border-radius:24px 0 0 24px}.dib{width:128px;height:128px;margin:0 -4px}.duelo{width:122px;margin-top:0}.escena:has(.duelo)::after{display:none}.escena::after{width:80px;margin-left:-40px;bottom:calc(50% - 70px)}.txt{padding:14px 16px;min-width:0}.juego h2{font-size:1.2rem}.juego p{font-size:.93rem;line-height:1.4;margin:5px 0 9px}.area{font-size:.84rem}}
        @media(prefers-reduced-motion:reduce){body::before,header .cole{animation:none}.juego,.dib,.duelo,.filtros button{transition:none}}
    '''
F=[('','Todos'),('m','Matemáticas'),('l','Lengua'),('i','Infantil y TEA'),('r','Retos'),('o','Inglés y más')]
i=s.index('<style>')+7;j=s.index('</style>');s=s[:i]+css+s[j:]
i=s.index('<body>')+7;j=s.index('<script src="/agenda/calendario.js"')
s=s[:i]+'''    <div class="container">
        <header>
            <img class="logo" src="img/colegio.png" alt="Logo del CEIP Capitulaciones, Santa Fe">
            <div>
                <h1>CEIP Capitulaciones</h1>
                <p>Elige un juego y aprende con Capitulín</p>
            </div>
            <img class="cole" src="img/portal3d.webp?v=2" width="900" height="656" alt="Capitulín saltando delante del cole">
        </header>
        <div data-calendario-cole style="max-width:620px;margin:0 0 18px"></div>
        <div class="filtros" role="group" aria-label="Elegir por tema">
'''+''.join(f'            <button type="button" data-f="{k}" aria-pressed="{"true" if not k else "false"}">{n}</button>\n' for k,n in F)+'''        </div>
        <main class="juegos">
'''+cards+'''        </main>
        <footer><p>CEIP Capitulaciones, Santa Fe (Granada)</p></footer>
    </div>

    <script>
        if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('service-worker.js').catch(() => {}));
        // Botones de tema: enseñan solo los juegos de ese tema
        document.querySelector('.filtros').addEventListener('click', e => {
            const b = e.target.closest('button'); if (!b) return;
            document.querySelectorAll('.filtros button').forEach(x => x.setAttribute('aria-pressed', x === b));
            document.querySelectorAll('.juego').forEach(j => { j.hidden = !!b.dataset.f && !j.dataset.m.includes(b.dataset.f); });
        });
    </script>
'''+s[j:]
def r(a,b):
    global s;assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
r("ID='2026-11-24-iguales'","ID='2026-12-30-aspecto2'")
r('<span style="font-size:2rem;line-height:1">💜</span>','')
r('Nuevo: Iguales Quest','El portal estrena dibujos');r('El videojuego de la igualdad con mujeres pioneras. Lo tienes el primero de la lista.','Y ahora puedes elegir los juegos por tema.')
r('content="#6366f1"','content="#1f63d6"')
open('index.html','w').write(s)
w=subprocess.run('git show 72f0463:service-worker.js',shell=True,capture_output=True,text=True).stdout;w=re.sub(r"v7-b\d+","v8-b2612302345",w);w=w.replace("  './icon-512.png'\n","  './icon-512.png',\n  './img/colegio.png',\n  './img/portal3d.webp?v=2',\n  './img/juegos3d.webp?v=2',\n  './img/duelo3d.webp?v=1'\n") if 'portal3d' not in w else w;open('service-worker.js','w').write(w)
