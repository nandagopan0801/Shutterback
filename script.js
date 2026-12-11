/* ---------- Light / Dark theme (kept first so the toggle works even if a later script fails) ---------- */
(function initTheme(){
  const root=document.documentElement, btn=document.getElementById('theme-btn'), KEY='sb-theme';
  const meta=document.querySelector('meta[name="theme-color"]');
  const system=window.matchMedia('(prefers-color-scheme: dark)');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const saved=()=>{try{const v=localStorage.getItem(KEY);return v==='light'||v==='dark'?v:null}catch(e){return null}};

  function apply(theme){
    root.setAttribute('data-theme',theme);
    if(meta)meta.content=theme==='dark'?'#0B0B0B':'#ffffff';
    const label=theme==='dark'?'Switch to light mode':'Switch to dark mode';
    if(btn){btn.setAttribute('aria-label',label);btn.title=label;}
  }
  /* Cross-fade the whole page where the browser supports it; otherwise switch instantly */
  function change(theme){
    if(document.startViewTransition&&!reduced.matches)document.startViewTransition(()=>apply(theme));
    else apply(theme);
  }

  apply(root.getAttribute('data-theme')==='dark'?'dark':'light');
  if(btn){
    btn.addEventListener('click',()=>{
      const next=root.getAttribute('data-theme')==='dark'?'light':'dark';
      try{localStorage.setItem(KEY,next)}catch(e){}
      change(next);
    });
  }
  /* Follow the device setting until the visitor picks a theme */
  const onSystem=e=>{if(!saved())change(e.matches?'dark':'light');};
  if(system.addEventListener)system.addEventListener('change',onSystem);else system.addListener(onSystem);
  /* Keep other open tabs in step */
  addEventListener('storage',e=>{if(e.key===KEY)apply(saved()||(system.matches?'dark':'light'));});
})();

/* ---------- Currency formatter (Indian Rupee / en-IN) & Pricing helpers ---------- */
function money(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}
const PRICING = (typeof window !== 'undefined' && window.SHUTTERBACK_PRICING) ? window.SHUTTERBACK_PRICING : {};
const hasPrice = c => typeof c.price === 'number' && c.price > 0;
const priceLabel = c => hasPrice(c) ? money(c.price) : 'Price on Verification';

/* ---------- Camera data (12 pre-owned bodies — prices linked from pricing-data.js) ---------- */
const CAMS = [
 {pricingId:'canon-ae-1',brand:'Canon',model:'AE-1',year:1976,img:'canon-ae1.jpg',blend:1,type:'slr',kind:'35mm SLR',era:'film',grade:'A-',body:'#1a1a1a',plate:'#c9ccd0',grip:'#2a2a2a',hue:8,desc:'Classic 35mm film SLR camera body with shutter-priority and manual exposure control.',useCase:'Learning 35mm film, everyday street shooting, and vintage portraiture'},
 {pricingId:'nikon-fm2',brand:'Nikon',model:'FM2',year:1982,img:'nikon-fm2.jpg',type:'slr',kind:'35mm SLR',era:'film',grade:'A',body:'#1a1a1a',plate:'#d4d6da',grip:'#2a2a2a',hue:42,desc:'Mechanical 35mm SLR body known for tactile manual operation and dependable build quality.',useCase:'Field photography, travel, and purist manual film shooting'},
 {pricingId:'sony-a7-iii',brand:'Sony',model:'A7 III',year:2018,img:'sony-a7iii.jpg',type:'ml',kind:'Full-frame mirrorless',era:'digital',grade:'A',body:'#26292e',plate:'#3a3e45',grip:'#33373d',hue:215,desc:'Full-frame digital mirrorless body built for balanced stills and video workflows.',useCase:'Hybrid content creation, events, travel, and commercial portraits'},
 {pricingId:'leica-m6',brand:'Leica',model:'M6',year:1984,img:'leica-m6.jpg',fit:'contain',type:'rf',kind:'35mm rangefinder',era:'film',grade:'A-',body:'#0f0f0f',plate:'#d9dbde',grip:'#1c1c1c',hue:355,desc:'Compact 35mm mechanical rangefinder body with built-in metering and quiet operation.',useCase:'Documentary, street photography, and discreet travel storytelling'},
 {pricingId:'olympus-om-1',brand:'Olympus',model:'OM-1',year:1972,img:'olympus-om1.png',fit:'contain',blend:1,type:'slr',kind:'35mm SLR',era:'film',grade:'B+',body:'#1b1b1b',plate:'#bfc3c8',grip:'#2a2a2a',hue:28,desc:'Compact mechanical 35mm SLR body offering a bright viewfinder in a lightweight footprint.',useCase:'Travel film photography, street walks, and everyday carry'},
 {pricingId:'pentax-k1000',brand:'Pentax',model:'K1000',year:1976,img:'pentax-k1000.png',fit:'contain',blend:1,type:'slr',kind:'35mm SLR',era:'film',grade:'B+',body:'#202020',plate:'#c4c7cb',grip:'#2e2e2e',hue:140,desc:'Straightforward mechanical 35mm SLR camera body focused purely on aperture, shutter speed, and focus.',useCase:'Film photography beginners, students, and rugged daily shooting'},
 {pricingId:'fujifilm-x100v',brand:'Fujifilm',model:'X100V',year:2020,img:'fujifilm-x100v.jpg',blend:1,type:'rf',kind:'Digital compact',era:'digital',grade:'A',body:'#c8cbd0',plate:'#e3e5e8',grip:'#1a1a1a',label:'#222',hue:165,desc:'Compact digital rangefinder-styled camera designed for fast, intuitive everyday shooting.',useCase:'Street photography, travel diaries, and everyday creative carry'},
 {pricingId:'minolta-x-700',brand:'Minolta',model:'X-700',year:1981,img:'minolta-x700.png',fit:'contain',blend:1,type:'slr',kind:'35mm SLR',era:'film',grade:'B',body:'#1a1a1a',plate:'#242424',grip:'#2a2a2a',hue:270,desc:'35mm film SLR camera body featuring programmed, aperture-priority, and manual exposure modes.',useCase:'Casual analogue shooting, portraits, and budget-friendly film entry'},
 {pricingId:'canon-eos-5d-mark-iv',brand:'Canon',model:'EOS 5D Mark IV',year:2016,img:'canon-5d-mark-iv.jpg',fit:'contain',blend:1,type:'slr',kind:'Full-frame DSLR',era:'digital',grade:'B+',body:'#222',plate:'#2c2c2c',grip:'#303030',hue:350,desc:'Full-frame digital DSLR body suited for demanding assignment and studio work.',useCase:'Weddings, studio portraits, commercial work, and editorial shoots'},
 {pricingId:'nikon-d700',brand:'Nikon',model:'D700',year:2008,img:'nikon-d700.png',fit:'contain',blend:1,type:'slr',kind:'Full-frame DSLR',era:'digital',grade:'A-',body:'#1e1e1e',plate:'#2a2a2a',grip:'#303030',hue:52,desc:'Full-frame digital DSLR body valued for solid ergonomics and dependable optical viewfinder shooting.',useCase:'Documentary, events, portraiture, and classic DSLR workflows'},
 {pricingId:'contax-t2',brand:'Contax',model:'T2',year:1990,img:'contax-t2.png',fit:'contain',blend:1,type:'rf',lr:36,kind:'35mm compact',era:'film',grade:'A',body:'#b8bcc2',plate:'#cfd2d6',grip:'#a9adb3',label:'#222',hue:195,desc:'Compact 35mm point-and-shoot film camera crafted for portable, unobtrusive shooting.',useCase:'Candid lifestyle, street photography, and travel moments'},
 {pricingId:'yashica-electro-35-gsn',brand:'Yashica',model:'Electro 35 GSN',year:1973,img:'yashica-electro-35-gsn.png',fit:'contain',blend:1,type:'rf',lr:52,kind:'35mm rangefinder',era:'film',grade:'B',body:'#1a1a1a',plate:'#aeb2b7',grip:'#262626',hue:90,desc:'Vintage aperture-priority 35mm rangefinder body built for quiet rangefinder framing.',useCase:'Low-light street walks, casual film portraits, and vintage collecting'}
];
CAMS.forEach((c,i)=>{
  c.id=i;
  c.cut=c.img.replace('.jpg','.png');
  const p=PRICING[c.pricingId]||{};
  c.pricing=p;
  c.price=typeof p.shutterbackPriceINR==='number'?p.shutterbackPriceINR:null;
});

/* ---------- Camera illustration (inline SVG) ---------- */
let uidc = 0;
function camSVG(c){
  const u='g'+(uidc++), L=c.lr||60, ring='#cfd3d8', lab=c.label||'#f2f2f2';
  const topY = c.type==='slr'?70:c.type==='ml'?78:86;
  const cy = c.type==='slr'?150:c.type==='ml'?148:158;
  let s='';
  if(c.type==='slr'){
    s+=`<path d="M150 74L168 40H232L250 74Z" fill="${c.plate}"/><rect x="180" y="33" width="40" height="7" rx="2" fill="#999"/>`+
       `<rect x="40" y="70" width="320" height="150" rx="14" fill="${c.body}"/><rect x="40" y="70" width="320" height="36" rx="14" fill="${c.plate}"/>`+
       `<rect x="40" y="104" width="62" height="116" rx="10" fill="${c.grip}"/><rect x="300" y="104" width="60" height="116" rx="10" fill="${c.grip}"/>`;
  } else if(c.type==='ml'){
    s+=`<rect x="165" y="46" width="70" height="38" rx="10" fill="${c.plate}"/><rect x="40" y="78" width="320" height="132" rx="22" fill="${c.body}"/>`+
       `<rect x="40" y="78" width="320" height="30" rx="16" fill="${c.plate}"/><rect x="296" y="100" width="64" height="110" rx="18" fill="${c.grip}"/>`;
  } else {
    s+=`<rect x="30" y="86" width="340" height="124" rx="10" fill="${c.body}"/><rect x="30" y="124" width="340" height="86" rx="10" fill="${c.grip}"/>`+
       `<rect x="30" y="86" width="340" height="38" rx="10" fill="${c.plate}"/>`+
       `<rect x="78" y="98" width="30" height="16" rx="3" fill="#0d1a22" stroke="${ring}"/><rect x="292" y="98" width="30" height="16" rx="3" fill="#0d1a22" stroke="${ring}"/><rect x="250" y="100" width="24" height="12" rx="2" fill="#1b2a33"/>`;
  }
  s+=`<circle cx="92" cy="${topY-6}" r="9" fill="#b9bdc2"/><rect x="296" y="${topY-12}" width="44" height="14" rx="3" fill="${ring}"/>`+
     `<path d="M304 ${topY-12}v14M312 ${topY-12}v14M320 ${topY-12}v14M328 ${topY-12}v14" stroke="#777" stroke-width="1.5"/>`+
     `<circle cx="34" cy="${topY+24}" r="5" fill="#555"/><circle cx="366" cy="${topY+24}" r="5" fill="#555"/>`+
     `<text x="${c.type==='rf'?50:58}" y="${topY+24}" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="13" letter-spacing="2" fill="${lab}">${c.brand.toUpperCase()}</text>`+
     `<text x="${c.type==='rf'?352:342}" y="${topY+24}" text-anchor="end" font-family="Arial,sans-serif" font-size="9" letter-spacing="1" fill="${lab}" opacity=".8">${c.model.toUpperCase()}</text>`;
  s+=`<circle cx="200" cy="${cy}" r="${L+8}" fill="#0b0b0c"/><circle cx="200" cy="${cy}" r="${L}" fill="#141416" stroke="${ring}" stroke-width="5"/>`+
     `<circle cx="200" cy="${cy}" r="${L*.82}" fill="none" stroke="#444" stroke-width="2" stroke-dasharray="2 5"/>`+
     `<circle cx="200" cy="${cy}" r="${L*.7}" fill="#0a0a0c" stroke="#3a3a3e" stroke-width="3"/>`+
     `<circle cx="200" cy="${cy}" r="${L*.5}" fill="url(#${u})"/><circle cx="200" cy="${cy}" r="${L*.22}" fill="#050608"/>`+
     `<ellipse cx="${200-L*.18}" cy="${cy-L*.22}" rx="${L*.12}" ry="${L*.07}" fill="#fff" opacity=".55" transform="rotate(-30 ${200-L*.18} ${cy-L*.22})"/>`+
     `<circle cx="${200+L*.15}" cy="${cy+L*.18}" r="${L*.08}" fill="#7a4ea8" opacity=".5"/>`;
  return `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="${u}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#5a7fa8"/><stop offset=".55" stop-color="#1d3550"/><stop offset="1" stop-color="#070b12"/></radialGradient></defs>${s}</svg>`;
}

/* ---------- Shelf photo (real image, falls back to the illustration) ---------- */
function shelfImg(c){
  if(!c.img) return camSVG(c);
  const cls=[c.fit==='contain'?'contain':'',c.blend?'blend':''].join(' ').trim();
  return `<img src="images/${c.img}" alt="${esc(c.brand+' '+c.model)}" data-id="${c.id}" loading="lazy" decoding="async"${cls?` class="${cls}"`:''}>`;
}

/* ---------- Floating accessory glyphs ---------- */
const G = {
  lens:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#1c1c1e" stroke="#cfd3d8" stroke-width="4"/><circle cx="50" cy="50" r="38" fill="none" stroke="#888" stroke-width="2" stroke-dasharray="2 4"/><circle cx="50" cy="50" r="30" fill="#0c0c0e" stroke="#555" stroke-width="2"/><circle cx="50" cy="50" r="20" fill="#1d3b5c"/><circle cx="50" cy="50" r="9" fill="#0a1522"/><circle cx="41" cy="41" r="5" fill="#fff" opacity=".6"/></svg>`,
  roll:`<svg viewBox="0 0 100 100"><rect x="38" y="12" width="24" height="10" rx="3" fill="#bbb"/><rect x="30" y="20" width="40" height="62" rx="6" fill="#e8b23a"/><rect x="30" y="38" width="40" height="22" fill="#c0281c"/><text x="50" y="54" text-anchor="middle" font-family="Arial" font-weight="900" font-size="14" fill="#fff">35</text><rect x="44" y="82" width="12" height="8" fill="#999"/></svg>`,
  polaroid:`<svg viewBox="0 0 100 100"><rect x="14" y="8" width="72" height="84" rx="3" fill="#f4f1ea"/><rect x="22" y="16" width="56" height="52" fill="#2b4a4f"/><circle cx="64" cy="31" r="6" fill="#f6c667"/><path d="M22 68L42 40L56 58L64 48L78 68Z" fill="#17302f"/></svg>`,
  cube:`<svg viewBox="0 0 100 100"><rect x="22" y="22" width="56" height="56" rx="6" fill="#ddd"/><g fill="#fff" stroke="#999" stroke-width="2"><rect x="28" y="28" width="20" height="20" rx="3"/><rect x="52" y="28" width="20" height="20" rx="3"/><rect x="28" y="52" width="20" height="20" rx="3"/><rect x="52" y="52" width="20" height="20" rx="3"/></g></svg>`,
  dial:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#2a2a2a" stroke="#cfd3d8" stroke-width="3"/><circle cx="50" cy="50" r="38" fill="none" stroke="#777" stroke-width="5" stroke-dasharray="2 4"/><path d="M50 14V30" stroke="#ffd58a" stroke-width="4" stroke-linecap="round"/><text x="50" y="58" text-anchor="middle" font-family="Arial" font-size="14" fill="#eee">1/250</text></svg>`,
  cap:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#1a1a1a" stroke="#888" stroke-width="3"/><circle cx="50" cy="50" r="34" fill="none" stroke="#444" stroke-width="2"/><text x="50" y="55" text-anchor="middle" font-family="Arial" font-weight="700" font-size="13" fill="#ddd">50mm</text></svg>`,
  strip:`<svg viewBox="0 0 100 100"><rect x="6" y="28" width="88" height="44" rx="2" fill="#1a1a1a"/><path d="M6 33H94M6 67H94" stroke="#ddd" stroke-width="4" stroke-dasharray="4 4"/><rect x="12" y="38" width="22" height="24" fill="#8a6a3a"/><rect x="39" y="38" width="22" height="24" fill="#6a8a8a"/><rect x="66" y="38" width="22" height="24" fill="#a07a50"/></svg>`,
  sd:`<svg viewBox="0 0 100 100"><path d="M28 8H62L74 20V92H28Z" fill="#1f4fa8" stroke="#cfd3d8" stroke-width="2"/><path d="M36 10v12M44 10v12M52 10v12" stroke="#e8c04a" stroke-width="4"/><text x="51" y="66" text-anchor="middle" font-family="Arial" font-weight="900" font-size="16" fill="#fff">SD</text></svg>`,
  batt:`<svg viewBox="0 0 100 100"><rect x="40" y="10" width="20" height="9" rx="2" fill="#cfd3d8"/><rect x="24" y="18" width="52" height="72" rx="7" fill="#222" stroke="#cfd3d8" stroke-width="3"/><path d="M54 30L40 56H50L46 78L62 50H52Z" fill="#ffd58a"/></svg>`
};
const POOL_FILM=['lens','roll','polaroid','cube','dial','cap','strip'];
const POOL_DIGI=['lens','sd','batt','cap','dial','sd','batt'];
const pick=(era,i)=>G[(era==='digital'?POOL_DIGI:POOL_FILM)[i%7]];

/* ---------- Real photo cutouts: hero camera, floating parts ---------- */
const camImg=c=>`<img src="images/${c.cut}" alt="${c.brand} ${c.model}" draggable="false">`;
const BIG_SLOTS=['b1','b3','b6'];
const PARTS_BIG=['inner-sensor','inner-shutter-unit','inner-lens-mount','inner-lens-module','inner-pcb-1','inner-pcb-3','inner-flex-cable-1','inner-flex-cable-2','inner-frame-bracket'];
const PARTS_SMALL=['inner-pcb-2','inner-motor','inner-gear','inner-spring','inner-connector-blue','inner-pcb-strip','inner-connector-long','inner-coil','inner-buzzer','inner-housing','inner-actuator'];
let heroNext=null;
function floater(cls){
  const pool=BIG_SLOTS.includes(cls)?PARTS_BIG:PARTS_SMALL;
  const shown=[...document.querySelectorAll('.berry img')].map(i=>i.getAttribute('src'));
  const free=pool.filter(p=>!shown.includes('images/'+p+'.png'));
  const p=(free.length?free:pool)[Math.floor(Math.random()*(free.length||pool.length))];
  return `<img src="images/${p}.png" alt="" draggable="false">`;
}

/* ---------- Build DOM ---------- */
const modelViewer = document.querySelector('#product-model');
const camEl = document.querySelector('#cam');
const berriesFG = document.querySelector('.berries-container');
const berriesBG = document.querySelector('.berries-container-bg');
const leavesBG = document.querySelector('.leaves-container');
let current = CAMS[0];
camEl.innerHTML = camImg(current);

['b1','b3','b6'].forEach((cls)=>{const d=document.createElement('div');d.className='berry '+cls;d.innerHTML=floater(cls);berriesBG.appendChild(d);});
['b2','b4','b5','b7','b8','b9'].forEach((cls)=>{const d=document.createElement('div');d.className='berry '+cls;d.innerHTML=floater(cls);berriesFG.appendChild(d);});
['l1','l2','l3','l4'].forEach((cls,k)=>{const d=document.createElement('div');d.className='leaf '+cls;d.innerHTML=`<img src="images/${['inner-gear','inner-connector-block','inner-bracket-small','inner-spring'][k]}.png" alt="" draggable="false">`;leavesBG.appendChild(d);});

const allBerries = document.querySelectorAll('.berry');
let isSwitching = false;
let switchSpin = 0;

/* ---------- Theme colours per camera ---------- */
function hsl2hex(h,s,l){s/=100;l/=100;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return '#'+f(0)+f(8)+f(4);}
const theme=c=>({inner:hsl2hex(c.hue,70,30),mid:hsl2hex(c.hue,75,16),outer:hsl2hex(c.hue,70,5)});
gsap.set(document.body,{'--bg-inner':theme(current).inner,'--bg-mid':theme(current).mid,'--bg-outer':theme(current).outer});

/* ---------- Meta + carousel ---------- */
const metaName=document.getElementById('meta-name'), metaDetail=document.getElementById('meta-detail');
function setMeta(c){if(window.__cartReady)refreshHeroAdd(c);metaName.textContent=`${c.brand} ${c.model}`;metaDetail.textContent=`${c.year} · ${c.kind} · Grade ${c.grade} · ${priceLabel(c)}`;}
setMeta(current);

const cardsWrap=document.getElementById('cards'), countEl=document.getElementById('count');
let start=0;
function renderCards(){
  cardsWrap.innerHTML='';
  CAMS.slice(start,start+2).forEach(c=>{
    const card=document.createElement('div');
    card.className='card'+(c.id===current.id?' active':'');
    card.dataset.id=c.id;
    card.innerHTML=`<div class="thumb">${camImg(c)}</div><div class="card-info"><span>${c.brand} ${c.model}</span><span>${priceLabel(c)}</span></div>`;
    card.addEventListener('click',()=>{
      if(isSwitching||c.id===current.id)return;
      cardsWrap.querySelectorAll('.card').forEach(x=>x.classList.remove('active'));
      card.classList.add('active');
      switchCamera(c);
    });
    cardsWrap.appendChild(card);
  });
  countEl.textContent=`${start+1}–${Math.min(start+2,CAMS.length)} of ${CAMS.length}`;
}
function page(dir){
  gsap.to(cardsWrap,{opacity:0,duration:.2,onComplete:()=>{start=(start+dir*2+CAMS.length)%CAMS.length;renderCards();gsap.to(cardsWrap,{opacity:1,duration:.25});}});
}
document.getElementById('prev').addEventListener('click',()=>page(-1));
document.getElementById('next').addEventListener('click',()=>page(1));
renderCards();

/* ---------- Switch transition ---------- */
async function switchCamera(cam) {
    if (isSwitching) return;
    isSwitching = true;
    const body = document.body;
    const berries = document.querySelectorAll('.berry');
    const heroCenter = document.querySelector('.hero-center');
    const t = theme(cam); heroNext = cam;

    // 1. Background Animation
    gsap.to(body, { '--bg-inner': t.inner, '--bg-mid': t.mid, '--bg-outer': t.outer, duration: 1.5, ease: 'power2.inOut' });

    // 2. Camera spin + blur, swap body at the peak
    const spinObj = { val: 0, blur: 0 };
    gsap.to(spinObj, {
        val: 360, blur: 15, duration: 0.6, ease: "power2.in",
        onUpdate: () => { switchSpin = spinObj.val; modelViewer.style.filter = `blur(${spinObj.blur}px)`; },
        onComplete: () => {
            current = cam;
            camEl.innerHTML = camImg(cam);
            setMeta(cam);
            gsap.to(spinObj, {
                val: 720, blur: 0, duration: 1.5, ease: "back.out(0.7)",
                onUpdate: () => { switchSpin = spinObj.val; modelViewer.style.filter = `blur(${spinObj.blur}px)`; },
                onComplete: () => { switchSpin = 0; modelViewer.style.filter = 'none'; }
            });
        }
    });

    // 3. Accessories implode, swap glyph, explode to new positions
    let completed = 0;
    berries.forEach((berry) => {
        const bW = berry.offsetWidth / 2, bH = berry.offsetHeight / 2;
        const centerX = (window.innerWidth / 2 - berry.offsetLeft - bW);
        const centerY = (window.innerHeight / 2 - berry.offsetTop - bH);
        const startAngle = parseFloat(berry.dataset.angle) || 0;
        const currentBaseX = parseFloat(berry.dataset.baseX) || 0;
        const currentBaseY = parseFloat(berry.dataset.baseY) || 0;
        const nextBaseX = (Math.random() - 0.5) * 200;
        const nextBaseY = (Math.random() - 0.5) * 200;

        gsap.set(berry, { rotation: startAngle, x: currentBaseX, y: currentBaseY });

        gsap.timeline()
        .to(berry, {
            x: centerX, y: centerY, rotation: startAngle + 45, scale: 0.1, opacity: 0,
            duration: 0.5, ease: "power2.in",
            onComplete: () => { berry.innerHTML = floater(berry.classList[1]); heroCenter.style.zIndex = 50; }
        })
        .to(berry, { duration: 0.3 })
        .to(berry, {
            onStart: () => { heroCenter.style.zIndex = 1; },
            x: nextBaseX, y: nextBaseY, rotation: berry.querySelector('.cam-f') ? 0 : startAngle + 90, scale: 1, opacity: 1,
            duration: 0.9, ease: "back.out(1.5)",
            onComplete: () => {
                berry.dataset.angle = startAngle + 90;
                berry.dataset.baseX = nextBaseX;
                berry.dataset.baseY = nextBaseY;
                berry.dataset.rx = 0;
                berry.dataset.ry = 0;
                completed++;
                if (completed === berries.length) isSwitching = false;
            }
        });
    });
}

/* ---------- Pointer tracking + main loop ---------- */
allBerries.forEach(b => {
    b.dataset.rx = 0; b.dataset.ry = 0; b.dataset.angle = b.querySelector('.cam-f') ? 0 : Math.random() * 360;
    b.dataset.baseX = 0; b.dataset.baseY = 0;
});

let mouse = { x: 0, y: 0, px: 0, py: 0 };
let currentMouse = { x: 0, y: 0 };

window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) - 0.5;
    mouse.y = (e.clientY / window.innerHeight) - 0.5;
    mouse.px = e.clientX;
    mouse.py = e.clientY;
});

function animate() {
    if (scrollY > innerHeight * 1.1) { requestAnimationFrame(animate); return; }
    const time = Date.now() * 0.001;
    currentMouse.x += (mouse.x - currentMouse.x) * 0.05;
    currentMouse.y += (mouse.y - currentMouse.y) * 0.05;

    camEl.style.transform = `rotateY(${(-currentMouse.x * 40) + switchSpin}deg) rotateX(${-currentMouse.y * 20}deg)`;

    berriesFG.style.transform = `translate(${currentMouse.x * 60}px, ${currentMouse.y * 60}px)`;
    berriesBG.style.transform = `translate(${currentMouse.x * -30}px, ${currentMouse.y * -30}px)`;
    leavesBG.style.transform = `translate(${currentMouse.x * -15}px, ${currentMouse.y * -15}px)`;

    if (!isSwitching) {
        allBerries.forEach((berry, i) => {
            const r = berry.getBoundingClientRect();
            const bx = r.left + r.width / 2, by = r.top + r.height / 2;
            const diffX = mouse.px - bx, diffY = mouse.py - by;
            const distance = Math.sqrt(diffX * diffX + diffY * diffY);

            let targetRx = 0, targetRy = 0, speedMult = 1;
            if (distance < 400 && distance > 0.001) {
                const force = (400 - distance) / 400;
                targetRx = (diffX / distance) * force * -80;
                targetRy = (diffY / distance) * force * -80;
                speedMult = 1 + force * 5;
            }

            let rx = parseFloat(berry.dataset.rx) || 0;
            let ry = parseFloat(berry.dataset.ry) || 0;
            let angle = parseFloat(berry.dataset.angle) || 0;
            const baseX = parseFloat(berry.dataset.baseX) || 0;
            const baseY = parseFloat(berry.dataset.baseY) || 0;

            rx += (targetRx - rx) * 0.1;
            ry += (targetRy - ry) * 0.1;
            const isCam = !!berry.querySelector('.cam-f'); angle += (isCam ? 0 : 0.08) * speedMult;
            berry.dataset.rx = rx; berry.dataset.ry = ry; berry.dataset.angle = angle;

            const dur = [5, 7, 6, 8, 5.5, 6.5, 9, 11, 10][i % 9];
            const phase = (time + i * 0.7) * (Math.PI * 2 / dur);
            const floatY = Math.sin(phase) * 15;
            const floatAngle = Math.cos(phase) * 6;
            berry.style.transform = `translate(calc(${rx + baseX}px), calc(${ry + baseY}px + ${floatY}px)) rotate(calc(${isCam ? 0 : angle}deg + ${floatAngle}deg))`;
        });
    }

    document.querySelectorAll('.leaf').forEach((leaf, i) => {
        const dur = 10 + i * 2;
        const phase = (time + i * 1.2) * (Math.PI * 2 / dur);
        leaf.style.transform = `translate(${Math.cos(phase * 0.5) * 15}px, ${Math.sin(phase) * 20}px) rotate(${Math.sin(phase * 0.3) * 15}deg)`;
    });

    requestAnimationFrame(animate);
}
animate();

/* ---------- Rising light bokeh ---------- */
const bubblesContainer = document.getElementById('bubbles-container');
function createBubble() {
    const b = document.createElement('div');
    b.className = 'bubble-img';
    b.style.width = (Math.random() * 20 + 10) + 'px';
    b.style.left = Math.random() * 100 + '%';
    b.style.bottom = '-50px';
    b.style.opacity = Math.random() * 0.4 + 0.2;
    const duration = Math.random() * 6 + 4;
    b.style.animation = `floatUpImg ${duration}s linear forwards`;
    bubblesContainer.appendChild(b);
    setTimeout(() => b.remove(), duration * 1000);
}
let bubbleTimer=null;
function startBubbles(){ if(!bubbleTimer) bubbleTimer=setInterval(createBubble, 400); }

/* ---------- Page: helpers ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const emailOK=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2400);}
const goTo=id=>{const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});};
function msg(el,text,ok){el.textContent=text;el.className='form-msg '+(ok?'ok':'err');}

/* ---------- Grading definitions ---------- */
const GRADES=[
 {g:'A',t:'Like new',d:'Minimal cosmetic signs of use. Every primary function is verified, optical elements appear clean and clear, and the body shows at most faint handling marks.'},
 {g:'A-',t:'Excellent',d:'Light cosmetic wear such as minor edge marks from normal handling. Mechanically and optically ready for regular shooting.'},
 {g:'B+',t:'Very good',d:'Visible handling wear, light brassing, or minor surface marks. Fully operational with clean functional performance.'},
 {g:'B',t:'Good',d:'Noticeable cosmetic wear from years of active use. Passes functional inspection and offers strong value for practical shooting.'}
];
const gradeTitle=g=>(GRADES.find(x=>x.g===g)||{}).t||'Verified Grade';

/* ---------- Cart ---------- */
let cart=store.get('sb-cart',[]).filter(id=>Number.isInteger(id)&&CAMS[id]&&hasPrice(CAMS[id]));
const cartEl=$('#cart'), overlay=$('#overlay');
function openCart(o=true){cartEl.classList.toggle('open',o);overlay.classList.toggle('show',o);cartEl.setAttribute('aria-hidden',String(!o));}
function syncAddButtons(){$$('[data-add]').forEach(b=>{const c=CAMS[+b.dataset.add];if(!c||!hasPrice(c))return;const inC=cart.includes(c.id);b.textContent=inC?'In cart ✓':'Add to cart';b.classList.toggle('in',inC);});}
function refreshHeroAdd(c=current){const b=$('#hero-add');if(!b)return;b.textContent=!hasPrice(c)?'Enquire for Price':(cart.includes(c.id)?'In cart ✓':`Add to cart · ${money(c.price)}`);}
function updateCart(){
  const n=$('#cart-count');n.textContent=cart.length;n.hidden=!cart.length;
  $('#cart-items').innerHTML=cart.length?cart.map(id=>{const c=CAMS[id];return `<li class="ci"><div class="ci-img">${camImg(c)}</div><div class="ci-info"><b>${c.brand} ${c.model}</b><span>${c.year} · Grade ${c.grade}</span></div><div class="ci-right"><b>${money(c.price)}</b><button class="link" data-rm="${id}">Remove</button></div></li>`}).join(''):'<li class="empty-msg">Your cart is empty. Explore the catalogue to add a camera.</li>';
  $('#cart-total').textContent=money(cart.reduce((s,id)=>s+CAMS[id].price,0));
  $('#checkout').disabled=!cart.length;
  syncAddButtons();
  if(window.__cartReady)refreshHeroAdd();
}
function enquireCamera(id){
  const c=CAMS[id];if(!c)return;
  closeModal();
  const msgEl=$('#ct-msg');
  if(msgEl&&!msgEl.value.trim())msgEl.value=`Hi SHUTTERBACK team, I would like to verify current INR pricing and availability for the ${c.brand} ${c.model} (${c.year}, Grade ${c.grade}).`;
  goTo('contact');
}
function addToCart(id){
  const c=CAMS[id];if(!c)return;
  if(!hasPrice(c)){toast('Price verification pending — please enquire with our team');openProductModal(id);return;}
  if(cart.includes(id)){toast('Already in your cart — each camera is an individual unit');openCart(true);return;}
  cart.push(id);store.set('sb-cart',cart);updateCart();toast(`${c.brand} ${c.model} added to cart`);
}
$('#cart-btn').addEventListener('click',()=>{$('#cart-body').hidden=false;$('#cart-done').hidden=true;openCart(true);});
$('#cart-close').addEventListener('click',()=>openCart(false));
overlay.addEventListener('click',()=>openCart(false));
$('#cart-items').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(!b)return;cart=cart.filter(x=>x!==+b.dataset.rm);store.set('sb-cart',cart);updateCart();});
$('#checkout').addEventListener('click',()=>{
  const total=cart.reduce((s,id)=>s+CAMS[id].price,0);
  $('#order-ref').textContent='SB-'+Math.random().toString(36).slice(2,7).toUpperCase();
  const ot=$('#order-total');if(ot)ot.textContent=money(total);
  $('#cart-body').hidden=true;$('#cart-done').hidden=false;
  cart=[];store.set('sb-cart',cart);updateCart();
});
$('#cart-continue').addEventListener('click',()=>{$('#cart-body').hidden=false;$('#cart-done').hidden=true;openCart(false);goTo('cameras');});
$('#hero-add').addEventListener('click',()=>hasPrice(current)?addToCart(current.id):enquireCamera(current.id));

/* ---------- Header + hero buttons ---------- */
$('#sell-btn').addEventListener('click',()=>goTo('tradein'));
$('#hero-sell-btn').addEventListener('click',()=>goTo('tradein'));
$('#shop-btn').addEventListener('click',()=>goTo('cameras'));
const award=$('#award');
award.addEventListener('click',()=>goTo('grading'));
award.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();goTo('grading');}});
$('.logo').addEventListener('click',e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'});});
$('#menu-btn').addEventListener('click',()=>$('.nav').classList.toggle('open'));
$$('.nav-item').forEach(a=>a.addEventListener('click',()=>$('.nav').classList.remove('open')));
$('#to-top').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
$$('.foot-links a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const href=a.getAttribute('href').slice(1);if(href==='home')scrollTo({top:0,behavior:'smooth'});else goTo(href);}));

/* ---------- Product details & Policy modal ---------- */
const modalBackdrop=$('#modal-backdrop'), mdBody=$('#md-body');
function closeModal(){modalBackdrop.hidden=true;}
function openModal(html){mdBody.innerHTML=html;modalBackdrop.hidden=false;}
function openProductModal(id){
  const c=CAMS[id];if(!c)return;
  const p=c.pricing||{};
  const gInfo=GRADES.find(x=>x.g===c.grade);
  const inC=cart.includes(c.id);
  const shutterNote=c.era==='digital'?'To be confirmed per unit on enquiry':'Mechanical shutter tested across speeds';
  const statusCls=p.verificationStatus||'requires_verification';
  const sourcesHtml=(p.sources&&p.sources.length)?`<div class="md-sources"><b>Price Research Sources (Checked ${esc(p.lastVerifiedDate||'N/A')}):</b><ul>${p.sources.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)}</a> — <span class="muted">${esc(s.note)}</span></li>`).join('')}</ul></div>`:'';
  const actionBtn=hasPrice(c)
    ? `<button type="button" class="btn-lg" data-md-add="${c.id}">${inC?'In cart ✓':'Add to cart'}</button>`
    : `<button type="button" class="btn-lg" data-md-enquire="${c.id}">Enquire for Verified Price</button>`;
  openModal(`
    <div class="md-grid">
      <div class="md-img">${shelfImg(c)}</div>
      <div>
        <span class="grade">Grade ${c.grade} · ${esc(gradeTitle(c.grade))}</span>
        <h3 class="md-title" id="md-title">${esc(p.exactModel||`${c.brand} ${c.model} (${c.year})`)}</h3>
        <p class="muted">${esc(c.kind)} · ${c.era==='film'?'35mm Film':'Digital'}</p>
        <div class="md-price">${priceLabel(c)}</div>
        <span class="price-status ${esc(statusCls)}">${esc(p.statusLabel||'Pending Verification')}</span>
        <p class="p-desc">${esc(c.desc)}</p>
        <p class="p-use"><b>Recommended for:</b> ${esc(c.useCase)}</p>
        <ul class="md-specs">
          <li><span>Variant / Kit Note</span><span>${esc(p.variantNote||'Confirm variant per unit')}</span></li>
          <li><span>New Retail (India)</span><span>${esc(p.newRetailNote||'Discontinued')}</span></li>
          <li><span>Est. Used Market Range</span><span>${esc(p.usedMarketRangeLabel||'Verification required')}</span></li>
          <li><span>Condition Grade</span><span>Grade ${c.grade} — ${esc(gInfo?gInfo.t:'')}</span></li>
          <li><span>Shutter Check</span><span>${shutterNote}</span></li>
          <li><span>Included Accessories</span><span>Confirmed per unit on enquiry</span></li>
        </ul>
        ${sourcesHtml}
        <div class="md-actions">
          ${actionBtn}
          <button type="button" class="ghost-btn" data-md-hero="${c.id}">Preview in Hero Stage</button>
        </div>
      </div>
    </div>
  `);
}
function openPolicyModal(kind){
  const policies={
    privacy:{
      title:'Privacy Policy',
      body:'SHUTTERBACK collects only the contact details you submit via our enquiry, trade-in, or stock-alert forms to respond to your request. Full legal privacy policy text and registered entity details are pending final confirmation by the business owner.'
    },
    terms:{
      title:'Terms & Conditions',
      body:'All pre-owned camera bodies are subject to availability and final unit verification before order confirmation. Accepted payment methods, GST invoicing details, and formal terms of sale are pending final confirmation by the business owner.'
    },
    returns:{
      title:'Return & Warranty Policy',
      body:'Warranty coverage duration and return eligibility terms are currently pending final confirmation. Please confirm the applicable return and warranty terms with the Shutterback team prior to completing payment.'
    }
  };
  const p=policies[kind];if(!p)return;
  openModal(`
    <div>
      <span class="benefit-tag">Policy Notice</span>
      <h3 class="md-title" id="md-title">${esc(p.title)}</h3>
      <p class="p-desc" style="margin-top:1rem">${esc(p.body)}</p>
      <div class="md-actions">
        <button type="button" class="btn-lg" id="md-contact-go">Contact Support</button>
      </div>
    </div>
  `);
}
$('#md-close').addEventListener('click',closeModal);
modalBackdrop.addEventListener('click',e=>{if(e.target===modalBackdrop)closeModal();});
mdBody.addEventListener('click',e=>{
  const a=e.target.closest('[data-md-add]');
  if(a){addToCart(+a.dataset.mdAdd);openProductModal(+a.dataset.mdAdd);return;}
  const q=e.target.closest('[data-md-enquire]');
  if(q){enquireCamera(+q.dataset.mdEnquire);return;}
  const h=e.target.closest('[data-md-hero]');
  if(h){closeModal();showInHero(+h.dataset.mdHero);return;}
  if(e.target.closest('#md-contact-go')){closeModal();goTo('contact');}
});
addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!modalBackdrop.hidden)closeModal();
    else openCart(false);
  }
});

/* ---------- Shop ---------- */
const shop={brand:'All',era:'all',grade:'all',q:'',sort:'feat'};
const BRANDS=['All',...new Set(CAMS.map(c=>c.brand))];
function renderChips(){
  $('#brand-chips').innerHTML=BRANDS.map(b=>`<button class="chip${shop.brand===b?' on':''}" data-brand="${b}">${b}</button>`).join('');
  const g=$('#grade-pill');g.hidden=shop.grade==='all';g.innerHTML=shop.grade==='all'?'':`Grade ${shop.grade} ✕`;
  $$('#era-seg button').forEach(b=>b.classList.toggle('on',b.dataset.era===shop.era));
}
function renderGrid(){
  let list=CAMS.filter(c=>(shop.brand==='All'||c.brand===shop.brand)&&(shop.era==='all'||c.era===shop.era)&&(shop.grade==='all'||c.grade===shop.grade)&&`${c.brand} ${c.model} ${c.year} ${c.kind} ${c.desc} ${c.useCase}`.toLowerCase().includes(shop.q));
  const sorts={
    plh:(a,b)=>(hasPrice(a)?a.price:Infinity)-(hasPrice(b)?b.price:Infinity),
    phl:(a,b)=>(hasPrice(b)?b.price:-Infinity)-(hasPrice(a)?a.price:-Infinity),
    old:(a,b)=>a.year-b.year,
    new:(a,b)=>b.year-a.year
  };
  if(sorts[shop.sort])list=[...list].sort(sorts[shop.sort]);
  $('#grid').innerHTML=list.map(c=>{
    const p=c.pricing||{};
    const statusCls=p.verificationStatus||'requires_verification';
    const priceHtml=hasPrice(c)?`<b>${money(c.price)}</b>`:`<b class="p-price-pending">Price on Verification</b>`;
    const actionHtml=hasPrice(c)?`<button class="btn-sm" data-add="${c.id}">Add to cart</button>`:`<button class="btn-sm" data-enquire="${c.id}">Enquire price</button>`;
    return `<article class="p-card"><div class="p-img">${shelfImg(c)}</div><h3>${esc(c.brand)} ${esc(c.model)}</h3><p class="muted">${c.year} · ${esc(c.kind)} · ${c.era==='film'?'Film':'Digital'}</p><p class="p-desc">${esc(c.desc)}</p><p class="p-use"><b>Use case:</b> ${esc(c.useCase)}</p><span class="price-status ${esc(statusCls)}">${esc(p.statusLabel||'Pending Verification')}</span><div class="p-row"><span class="grade" title="${esc(gradeTitle(c.grade))}">Grade ${c.grade}</span>${priceHtml}</div><div class="p-actions">${actionHtml}<button class="btn-sm ghost" data-detail="${c.id}">View details</button></div></article>`;
  }).join('');
  $('#empty').hidden=list.length>0;
  $('#result-count').textContent=`${list.length} of ${CAMS.length} cameras`;
  syncAddButtons();
  animateCards();
}
function applyShop(){renderChips();renderGrid();}
function showInHero(id){
  const c=CAMS[id];scrollTo({top:0,behavior:'smooth'});
  if(c.id===current.id)return;
  setTimeout(()=>{if(isSwitching){toast('One moment — the camera is still changing');return;}
    start=Math.floor(id/2)*2;renderCards();switchCamera(c);},550);
}
$('#brand-chips').addEventListener('click',e=>{const b=e.target.closest('[data-brand]');if(!b)return;shop.brand=b.dataset.brand;applyShop();});
$('#era-seg').addEventListener('click',e=>{const b=e.target.closest('[data-era]');if(!b)return;shop.era=b.dataset.era;applyShop();});
$('#grade-pill').addEventListener('click',()=>{shop.grade='all';applyShop();});
$('#search').addEventListener('input',e=>{shop.q=e.target.value.trim().toLowerCase();renderGrid();});
$('#sort').addEventListener('change',e=>{shop.sort=e.target.value;renderGrid();});
$('#reset-filters').addEventListener('click',()=>{Object.assign(shop,{brand:'All',era:'all',grade:'all',q:'',sort:'feat'});$('#search').value='';$('#sort').value='feat';applyShop();});
$('#grid').addEventListener('error',e=>{const im=e.target;if(im.tagName!=='IMG'||!im.dataset.id)return;im.parentNode.innerHTML=camSVG(CAMS[+im.dataset.id]);},true);
$('#grid').addEventListener('click',e=>{
  const a=e.target.closest('[data-add]');if(a){addToCart(+a.dataset.add);return;}
  const q=e.target.closest('[data-enquire]');if(q){enquireCamera(+q.dataset.enquire);return;}
  const d=e.target.closest('[data-detail]');if(d){openProductModal(+d.dataset.detail);return;}
  const h=e.target.closest('[data-hero]');if(h)showInHero(+h.dataset.hero);
});
applyShop();

/* ---------- Footer categories & policy triggers ---------- */
$('#foot-cats').addEventListener('click',e=>{
  const eraBtn=e.target.closest('[data-cat-era]');
  const qBtn=e.target.closest('[data-cat-q]');
  if(eraBtn){
    Object.assign(shop,{brand:'All',era:eraBtn.dataset.catEra,grade:'all',q:''});
    $('#search').value='';
    applyShop();goTo('cameras');return;
  }
  if(qBtn){
    const q=qBtn.dataset.catQ;
    Object.assign(shop,{brand:'All',era:'all',grade:'all',q:q.toLowerCase()});
    $('#search').value=q;
    applyShop();goTo('cameras');
  }
});
document.addEventListener('click',e=>{
  const p=e.target.closest('[data-policy]');
  if(p)openPolicyModal(p.dataset.policy);
});

/* ---------- Grading ---------- */
let gradeSel='A';
function renderGrades(){
  $('#grade-tabs').innerHTML=GRADES.map(x=>`<button role="tab" class="tab${x.g===gradeSel?' on':''}" data-grade="${x.g}" aria-selected="${x.g===gradeSel}">Grade ${x.g}</button>`).join('');
  const x=GRADES.find(y=>y.g===gradeSel), n=CAMS.filter(c=>c.grade===x.g).length;
  $('#grade-panel').innerHTML=`<h3 class="h3">${x.t}</h3><p class="muted big">${x.d}</p><p class="muted">${n} camera${n===1?'':'s'} currently listed in this grade.</p><button class="btn-lg" id="shop-grade">View Grade ${x.g} Cameras</button>`;
}
$('#grade-tabs').addEventListener('click',e=>{const b=e.target.closest('[data-grade]');if(!b)return;gradeSel=b.dataset.grade;renderGrades();});
$('#grade-panel').addEventListener('click',e=>{if(!e.target.closest('#shop-grade'))return;shop.grade=gradeSel;shop.brand='All';applyShop();goTo('cameras');});
renderGrades();

/* ---------- Trade-in ---------- */
const modelOpts=CAMS.map(c=>`<option value="${c.id}">${c.brand} ${c.model}</option>`).join('');
$('#ti-model').innerHTML=modelOpts+'<option value="other">Other camera…</option>';
let offer=0;
function calcOffer(){
  const sel=$('#ti-model').value, other=sel==='other';
  const cam=!other?CAMS[+sel]:null;
  const needsManual=other||!cam||!hasPrice(cam);
  $('#ti-other-wrap').hidden=!needsManual;
  const base=needsManual?(+$('#ti-other').value||0):cam.price;
  offer=Math.round(base*parseFloat($('#ti-cond').value)*($('#ti-work').checked?1:.4)*($('#ti-box').checked?1.06:1)/100)*100;
  $('#ti-offer').textContent=offer>0?money(offer):'—';
}
['ti-model','ti-other','ti-cond','ti-work','ti-box'].forEach(id=>$('#'+id).addEventListener('input',calcOffer));
$('#ti-form').addEventListener('submit',e=>{
  e.preventDefault();const m=$('#ti-msg');
  if(offer<=0)return msg(m,'Enter an estimated market value in ₹ to calculate your trade-in estimate.',false);
  if($('#ti-name').value.trim().length<2)return msg(m,'Please enter your name.',false);
  if(!emailOK($('#ti-email').value.trim()))return msg(m,'Please enter a valid email address.',false);
  msg(m,`Thank you, ${$('#ti-name').value.trim()}. Your indicative ${money(offer)} trade-in request has been noted for ${$('#ti-email').value.trim()}. Our team will follow up with inspection and handover details.`,true);
  e.target.reset();$('#ti-cond').value='.5';calcOffer();
});
calcOffer();

/* ---------- Contact + newsletter ---------- */
$('#ct-form').addEventListener('submit',e=>{
  e.preventDefault();const s=$('#ct-status');
  if($('#ct-name').value.trim().length<2)return msg(s,'Please enter your name.',false);
  if(!emailOK($('#ct-email').value.trim()))return msg(s,'Please enter a valid email address.',false);
  if($('#ct-msg').value.trim().length<5)return msg(s,'Please write a short message.',false);
  msg(s,'Thank you — your enquiry has been recorded. Our team will get back to you shortly.',true);e.target.reset();
});
$('#nl-form').addEventListener('submit',e=>{
  e.preventDefault();const s=$('#nl-msg');
  if(!emailOK($('#nl-email').value.trim()))return msg(s,'Please enter a valid email address.',false);
  msg(s,'Subscribed — you will be notified when new camera stock is added.',true);e.target.reset();
});

/* ---------- Scroll: header state, active nav, reveals ---------- */
const navSecs=['home','cameras','about','grading','tradein','faq'].map(id=>document.getElementById(id)).filter(Boolean);
function onScroll(){
  const y=scrollY;
  $('.header').classList.toggle('scrolled',y>40);
  let cur=navSecs[0];navSecs.forEach(s=>{if(s.getBoundingClientRect().top<=innerHeight*.4)cur=s;});
  $$('.nav-item').forEach(a=>a.classList.toggle('active',cur&&a.getAttribute('href')==='#'+cur.id));
  $('#to-top').classList.toggle('show',y>innerHeight*.6);
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}}),{threshold:.12});
  $$('.reveal').forEach(el=>io.observe(el));
}else $$('.reveal').forEach(el=>el.classList.add('in'));

window.__cartReady=true;updateCart();refreshHeroAdd();

/* ---------- Cinematic 9s Camera Aperture Reveal Intro ---------- */
(function initCameraIntro(){
  const intro = document.getElementById('intro');
  const reflectionEl = document.getElementById('intro-reflection');
  const lensEl = document.getElementById('shutter-lens');
  const bladesGroup = document.getElementById('shutter-blades');
  const ticksGroup = document.getElementById('lens-ticks');
  const lensGlowEl = document.getElementById('lens-glow');
  const lensCoatingEl = document.getElementById('lens-coating');
  const lensFlareEl = document.getElementById('lens-flare');
  const flashEl = document.getElementById('intro-flash');
  const flashBloomEl = document.getElementById('intro-flash-bloom');
  const brandEl = document.getElementById('intro-brand');
  const brandNameEl = brandEl ? brandEl.querySelector('.intro-brand-name') : null;
  const dividerEl = brandEl ? brandEl.querySelector('.intro-divider') : null;
  const taglineEl = brandEl ? brandEl.querySelector('.intro-tagline') : null;
  const skipBtn = document.getElementById('intro-skip');
  const soundBtn = document.getElementById('intro-sound');
  const soundLabel = document.getElementById('intro-sound-label');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false;
  try { seen = sessionStorage.getItem('sb-intro') === '1'; } catch (e) {}

  let finished = false;
  let siteRevealed = false;
  let soundEnabled = false;
  let audioCtx = null;
  let rafId = 0;
  let fadeTimer = 0;
  let safetyTimer = 0;

  function revealHomepage(withEntrance) {
    if (siteRevealed) return;
    siteRevealed = true;
    document.body.classList.add('ready');
    startBubbles();
    if (withEntrance && !prefersReduced && window.gsap) {
      gsap.from('.header', { opacity: 0, y: -18, duration: 0.9, ease: 'power2.out', clearProps: 'transform,opacity' });
      gsap.from('.hero-left,.hero-right', { opacity: 0, y: 26, duration: 1.0, ease: 'power3.out', stagger: 0.14, delay: 0.1, clearProps: 'transform,opacity' });
    }
  }

  function unlockAndRemove() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    clearTimeout(fadeTimer);
    clearTimeout(safetyTimer);
    document.documentElement.classList.remove('intro-lock');
    document.body.classList.remove('intro-lock');
    document.removeEventListener('keydown', onIntroKey);
    if (audioCtx && typeof audioCtx.close === 'function') {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
    if (intro && intro.parentNode) intro.remove();
  }

  function markSeen() {
    try { sessionStorage.setItem('sb-intro', '1'); } catch (e) {}
  }

  function onIntroKey(e) {
    if (e.key === 'Escape' && !finished) {
      e.stopPropagation();
      skipIntro();
    }
  }

  function skipIntro() {
    if (finished) return;
    finished = true;
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    markSeen();
    revealHomepage(true);
    if (!intro) { unlockAndRemove(); return; }
    intro.classList.add('is-fading');
    fadeTimer = setTimeout(unlockAndRemove, 1200);
  }

  if (seen || prefersReduced || !intro) {
    finished = true;
    revealHomepage(false);
    unlockAndRemove();
    return;
  }

  safetyTimer = setTimeout(() => {
    if (!finished) skipIntro();
    else unlockAndRemove();
  }, 11500);

  try {
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const BLADE_COUNT = 9;
    const bladeArms = [];
    for (let i = 0; i < BLADE_COUNT; i++) {
      const holder = document.createElementNS(SVG_NS, 'g');
      holder.setAttribute('transform', `translate(200,200) rotate(${i * (360 / BLADE_COUNT)}) translate(146,0)`);

      const arm = document.createElementNS(SVG_NS, 'g');
      arm.setAttribute('class', 'blade-arm');

      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('class', 'blade-path');
      path.setAttribute('d', 'M14 3 Q-72 -16 -147 0.4 L-140 -98 Q-58 -126 14 -58 Z');

      const edge = document.createElementNS(SVG_NS, 'path');
      edge.setAttribute('class', 'blade-edge');
      edge.setAttribute('d', 'M12 1.5 Q-72 -16 -146 0.4');

      arm.appendChild(path);
      arm.appendChild(edge);
      holder.appendChild(arm);
      bladesGroup.appendChild(holder);
      bladeArms.push(arm);
    }

    for (let i = 0; i < 48; i++) {
      const tick = document.createElementNS(SVG_NS, 'line');
      const deg = i * 7.5;
      const major = i % 4 === 0;
      tick.setAttribute('x1', '200');
      tick.setAttribute('y1', major ? '26' : '30');
      tick.setAttribute('x2', '200');
      tick.setAttribute('y2', '36');
      tick.setAttribute('stroke', major ? 'rgba(255,213,138,0.48)' : 'rgba(255,255,255,0.2)');
      tick.setAttribute('stroke-width', major ? '1.4' : '1');
      tick.setAttribute('transform', `rotate(${deg} 200 200)`);
      ticksGroup.appendChild(tick);
    }

    function playShutterClick(pitch = 1850, level = 0.24) {
      if (!soundEnabled) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;
        const len = Math.floor(audioCtx.sampleRate * 0.065);
        const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
        }
        const noise = audioCtx.createBufferSource();
        noise.buffer = buf;
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(pitch, now);
        filter.Q.setValueAtTime(1.5, now);
        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(level, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        noise.start(now);
      } catch (e) {}
    }

    if (soundBtn) {
      soundBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        soundEnabled = !soundEnabled;
        soundBtn.setAttribute('aria-pressed', String(soundEnabled));
        if (soundLabel) soundLabel.textContent = soundEnabled ? 'Sound: On' : 'Sound: Off';
        if (soundEnabled) {
          try {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC && !audioCtx) audioCtx = new AC();
            if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
          } catch (err) {}
        }
      });
    }

    if (skipBtn) {
      skipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        skipIntro();
      });
    }
    document.addEventListener('keydown', onIntroKey);

    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const seg = (t, a, b) => clamp01((t - a) / (b - a));
    const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);
    const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const easeOutQuart = (x) => 1 - Math.pow(1 - x, 4);
    function apertureCurve(x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      if (x < 0.22) return 0.14 * easeInOutCubic(x / 0.22);
      if (x < 0.72) return 0.14 + 0.64 * easeInOutCubic((x - 0.22) / 0.5);
      return 0.78 + 0.22 * easeOutCubic((x - 0.72) / 0.28);
    }

    let firedOpenSound = false;
    let firedFlashSound = false;
    let controlsShown = false;
    let startTs = 0;

    function renderFrame(ts) {
      if (finished) return;
      if (!startTs) startTs = ts;
      const t = (ts - startTs) / 1000;

      if (!controlsShown && t >= 0.5) {
        controlsShown = true;
        intro.classList.add('is-ready');
      }

      const reflIn = easeInOutCubic(seg(t, 0.35, 1.35));
      const reflOut = 1 - easeOutCubic(seg(t, 4.75, 5.35));
      const reflOp = reflIn * reflOut * 0.85;
      reflectionEl.style.opacity = reflOp.toFixed(3);
      reflectionEl.style.transform = `translate(-50%,-50%) scale(${(0.88 + 0.16 * reflIn).toFixed(4)})`;

      const lensIn = easeOutCubic(seg(t, 0.55, 1.5));
      const lensOut = 1 - easeOutCubic(seg(t, 4.82, 5.4));
      const lensOp = lensIn * lensOut;
      const lensScale = 0.95 + 0.05 * lensIn + 0.06 * (1 - lensOut);
      lensEl.style.opacity = lensOp.toFixed(3);
      lensEl.style.transform = `scale(${lensScale.toFixed(4)})`;

      const apP = apertureCurve(seg(t, 1.5, 4.5));
      if (!firedOpenSound && t >= 1.52) {
        firedOpenSound = true;
        playShutterClick(1400, 0.16);
      }

      const bladeDeg = apP * 78;
      for (let i = 0; i < bladeArms.length; i++) {
        bladeArms[i].style.transform = `rotate(${bladeDeg.toFixed(3)}deg)`;
      }
      ticksGroup.style.transform = `rotate(${(apP * 24).toFixed(3)}deg)`;

      const glowOp = 0.04 + 0.96 * easeOutCubic(apP);
      const glowScale = 0.35 + 0.65 * easeOutCubic(apP);
      lensGlowEl.style.opacity = glowOp.toFixed(3);
      lensGlowEl.style.transform = `scale(${glowScale.toFixed(4)})`;
      lensCoatingEl.style.opacity = (0.9 * easeOutCubic(apP)).toFixed(3);
      lensFlareEl.style.opacity = (0.04 + 0.28 * easeOutCubic(apP)).toFixed(3);

      if (!firedFlashSound && t >= 4.72) {
        firedFlashSound = true;
        playShutterClick(2200, 0.28);
      }
      let flashOp = 0;
      let bloomOp = 0;
      let bloomScale = 0.65;
      if (t >= 4.72 && t < 4.86) {
        const f = easeOutCubic(seg(t, 4.72, 4.86));
        flashOp = 0.94 * f;
        bloomOp = 0.95 * f;
        bloomScale = 0.65 + 0.45 * f;
      } else if (t >= 4.86 && t < 5.55) {
        const f = 1 - easeOutQuart(seg(t, 4.86, 5.55));
        flashOp = 0.94 * f;
        bloomOp = 0.95 * f;
        bloomScale = 1.1 + 0.18 * (1 - f);
      }
      flashEl.style.opacity = flashOp.toFixed(3);
      flashBloomEl.style.opacity = bloomOp.toFixed(3);
      flashBloomEl.style.transform = `translate(-50%,-50%) scale(${bloomScale.toFixed(4)})`;

      const brandIn = easeOutCubic(seg(t, 5.45, 6.45));
      const brandScale = 0.94 + 0.06 * brandIn;
      brandEl.style.opacity = brandIn.toFixed(3);
      brandEl.style.transform = `scale(${brandScale.toFixed(4)})`;
      if (brandNameEl) {
        brandNameEl.style.opacity = brandIn.toFixed(3);
      }

      const divP = easeOutCubic(seg(t, 5.95, 6.75));
      if (dividerEl) {
        dividerEl.style.opacity = divP.toFixed(3);
        dividerEl.style.transform = `scaleX(${divP.toFixed(4)})`;
      }

      const tagIn = easeOutCubic(seg(t, 6.2, 7.05));
      if (taglineEl) {
        taglineEl.style.opacity = tagIn.toFixed(3);
        taglineEl.style.transform = `translateY(${(10 * (1 - tagIn)).toFixed(2)}px)`;
      }

      if (t >= 8.05) {
        finished = true;
        markSeen();
        intro.classList.add('is-fading');
        brandEl.style.transition = 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)';
        brandEl.style.transform = 'scale(1.02)';
        revealHomepage(true);
        fadeTimer = setTimeout(unlockAndRemove, 1220);
        return;
      }

      rafId = requestAnimationFrame(renderFrame);
    }

    rafId = requestAnimationFrame(renderFrame);
  } catch (err) {
    skipIntro();
  }
})();

/* ---------- ScrollTrigger: staggered product-card entrance ---------- */
var cardST;
function animateCards(){
  (cardST||[]).forEach(t=>t.kill());cardST=[];
  if(!window.ScrollTrigger||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.set('.p-card',{opacity:0,y:40});
  cardST=ScrollTrigger.batch('.p-card',{start:'top 92%',once:true,onEnter:b=>gsap.to(b,{opacity:1,y:0,duration:.7,stagger:.08,ease:'power3.out',overwrite:true})});
}

/* ---------- Rotate the featured camera every few seconds ---------- */
let autoPaused=false;
document.querySelector('.hero-right').addEventListener('mouseenter',()=>autoPaused=true);
document.querySelector('.hero-right').addEventListener('mouseleave',()=>autoPaused=false);
setInterval(()=>{
  if(!document.body.classList.contains('ready')||document.hidden||isSwitching||autoPaused||scrollY>innerHeight*.5||innerWidth<900||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const nxt=CAMS[(current.id+1)%CAMS.length];start=Math.floor(nxt.id/2)*2;renderCards();switchCamera(nxt);
},7000);

/* ---------- Safety net: a missing photo never shows as a broken box ---------- */
document.addEventListener('error',e=>{
  const im=e.target;if(!im||im.tagName!=='IMG'||!im.isConnected||im.dataset.fb||im.closest('#grid'))return;
  im.dataset.fb='1';
  const c=CAMS.find(x=>im.getAttribute('src')==='images/'+x.cut);
  if(c&&im.closest('.cam,.thumb,.ci-img'))im.outerHTML=camSVG(c);else im.style.visibility='hidden';
},true);