/*! Studio Rage | studiorage.ch */(function e(){const t=document.querySelector(".hero-reel");const r=document.documentElement.lang.toLowerCase().startsWith("fr");const n=t&&t.querySelector(".hero-reel__video");const i=t&&t.querySelector(".hero-reel__frame");const s=t&&t.querySelector(".hero-reel__label span:last-child");if(!t||!n||!i)return;const o=window.matchMedia("(prefers-reduced-motion: reduce)");let a=false;let l=false;let d=0;let c=false;let u=false;n.autoplay=false;n.removeAttribute("autoplay");n.pause();const y=e=>Math.min(1,Math.max(0,e));const f=e=>1-Math.pow(1-e,3);function p(){l=false;window.clearTimeout(d);t.classList.add("is-ready");t.classList.remove("is-error")}function h(){l=true;window.clearTimeout(d);d=window.setTimeout(()=>{if(l&&n.readyState===0)t.classList.add("is-error")},1800)}function m(){a=false;if(o.matches){t.style.setProperty("--reel-inset-x","0px");t.style.setProperty("--reel-inset-y","0px");t.style.setProperty("--reel-radius","0px");t.style.setProperty("--reel-scale","1");t.style.setProperty("--reel-opacity","1");return}const e=t.getBoundingClientRect();const n=window.innerHeight||document.documentElement.clientHeight;const i=Math.max(1,e.height-n);const l=y(-e.top/i);const d=f(y(l/.56));const c=(1-d)*Math.min(window.innerWidth*.08,150);const u=(1-d)*Math.min(n*.12,110);t.style.setProperty("--reel-inset-x",`${c.toFixed(2)}px`);t.style.setProperty("--reel-inset-y",`${u.toFixed(2)}px`);t.style.setProperty("--reel-radius",`${((1-d)*24).toFixed(2)}px`);t.style.setProperty("--reel-scale",`${(.96+d*.04).toFixed(4)}`);t.style.setProperty("--reel-opacity",`${(.55+y(l/.24)*.45).toFixed(3)}`);t.classList.toggle("is-fullscreen",d>.995);if(s)s.textContent=d>.995?r?"Plein écran":"Full frame":r?"Faire défiler pour découvrir":"Scroll to reveal"}function v(){if(a)return;a=true;requestAnimationFrame(m)}function w(){const e=()=>{try{n.currentTime=0}catch(e){}};if(n.readyState>=1)e();else n.addEventListener("loadedmetadata",e,{once:true})}function x(){if(document.querySelector(".sr-cinema[open]")||!c||document.visibilityState==="hidden")return;if(n.readyState===0)n.load();const e=n.play();if(e&&typeof e.catch==="function")e.catch(()=>{})}function E(){if(!u){w();u=true}x()}function L(){n.pause();w();u=false}n.addEventListener("loadedmetadata",p);n.addEventListener("loadeddata",p);n.addEventListener("canplay",p);n.addEventListener("playing",p);n.addEventListener("error",h);n.querySelectorAll("source").forEach(e=>e.addEventListener("error",h));if(n.readyState>=1)p();const g=new IntersectionObserver(e=>{e.forEach(e=>{c=e.isIntersecting;if(e.isIntersecting)E();else L()})},{threshold:.15,rootMargin:"0px"});g.observe(i);["pointerdown","touchstart","keydown"].forEach(e=>{window.addEventListener(e,x,{passive:e!=="keydown"})});document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")n.pause();else if(c)x()});window.addEventListener("scroll",v,{passive:true});window.addEventListener("resize",v,{passive:true});o.addEventListener("change",v);v()})();;
/* On-demand film. The scroll preview keeps its original sources. */
(() => {
  const section = document.querySelector('#studio-reel');
  const sticky = section?.querySelector('.hero-reel__sticky');
  const preview = sticky?.querySelector('.hero-reel__video');
  if (!preview || sticky.querySelector('.sr-watch')) return;

  const fr = document.documentElement.lang.startsWith('fr');
  const watch = fr ? 'Voir le film' : 'Play film';
  const close = fr ? 'Fermer' : 'Close';
  const sound = fr ? 'avec le son' : 'with sound';
  const film = new URL('../videos/studio-rage-motion-v2.mp4', document.currentScript.src).href;
  const style = document.createElement('style');
  style.textContent = `
    .sr-watch,.sr-dismiss{
      display:flex;align-items:center;justify-content:center;gap:12px;
      background:rgba(12,12,14,.66);color:white;border:1px solid #ffffff50;
      border-radius:99px;cursor:pointer;white-space:nowrap;font:500 15px/1 "Helvetica Neue",Helvetica,Arial,sans-serif;
      letter-spacing:-.02em;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)
    }
    .sr-watch{
      position:absolute;top:50%;left:50%;z-index:4;padding:7px 19px 7px 7px;
      opacity:0;visibility:hidden;transform:translate(-50%,-40%);
      transition:opacity .35s,transform .4s,visibility .35s,background .25s
    }
    .sr-watch.is-visible,.sr-watch:focus-visible{opacity:1;visibility:visible;transform:translate(-50%,-50%)}
    .sr-watch small{font:11px/1 var(--font-mono,monospace);letter-spacing:.02em;color:#ffffffc9}
    .sr-watch i{display:grid;place-items:center;color:#111;background:white;border-radius:50%;width:44px;height:44px;transition:color .25s,background .25s}
    .sr-watch.is-visible i{animation:sr-breathe 2.4s ease-in-out infinite}
    @keyframes sr-breathe{0%,100%{box-shadow:0 0 0 0 #ffffff00}50%{box-shadow:0 0 0 6px #ffffff36}}
    .sr-watch:hover,.sr-dismiss:hover{background:#09090bea}
    .sr-watch:hover i,.sr-watch:focus-visible i{background:var(--blue,#06f);color:#fff}
    .sr-watch:focus-visible,.sr-dismiss:focus-visible{outline:2px solid white;outline-offset:5px}
    .sr-cinema{
      position:fixed;inset:0;margin:auto;padding:0;border:0;color:white;background:transparent;
      width:min(88vw,1120px,134vh);width:min(88vw,1120px,134dvh);
      max-width:none;max-height:none;overflow:visible
    }
    .sr-cinema::backdrop{background:rgba(0,0,0,.83)}
    .sr-cinema video{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain;background:#000;border-radius:10px;box-shadow:0 20px 80px #0008}
    .sr-dismiss{position:absolute;right:0;bottom:calc(100% + 12px);font-size:13px;padding:0 14px;height:40px;gap:8px}
    .sr-cinema a{color:white;text-decoration:underline}
    .sr-cinema p{margin:16px 0;text-align:center}
    html:has(.sr-cinema[open]),html:has(.sr-cinema[open]) body{overflow:hidden!important}
    @media(max-width:700px){.sr-cinema{width:94vw}}
    @media(max-height:480px){.sr-cinema{width:min(80vw,120vh,120dvh)}.sr-dismiss{bottom:calc(100% + 6px)}}
    @media(prefers-reduced-motion:reduce){.sr-watch,.sr-watch i{transition:none}.sr-watch.is-visible i{animation:none}}
  `;
  document.head.append(style);

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'sr-watch';
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.setAttribute('aria-label', watch + ' ' + sound + ' · 36 s');
  trigger.innerHTML = `<i aria-hidden="true"><svg width="18" height="18" viewBox="0 0 18 18"><path fill="currentColor" d="M5 2.3 16 9 5 15.7Z"/></svg></i>${watch}<small>0:36</small>`;
  sticky.append(trigger);

  const dialog = document.createElement('dialog');
  dialog.className = 'sr-cinema';
  dialog.setAttribute('aria-label','Studio Rage — Motion V2');
  dialog.innerHTML = `<button autofocus type="button" class="sr-dismiss">${close}<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"><path stroke="currentColor" stroke-width="1.5" d="M2 2l12 12M14 2 2 14"/></svg></button>
    <video playsinline controls controlslist="nofullscreen" preload="none" aria-label="Studio Rage — Motion V2"></video>
    <p hidden><a>${fr ? 'Ouvrir la vidéo' : 'Open video'}</a></p>`;
  document.body.append(dialog);
  const video = dialog.querySelector('video');
  const error = dialog.querySelector('p');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const sync = () => trigger.classList.toggle('is-visible',motion.matches || section.classList.contains('is-fullscreen'));
  new MutationObserver(sync).observe(section,{attributes:true,attributeFilter:['class']});
  motion.addEventListener('change',sync);
  sync();

  trigger.addEventListener('click', () => {
    if (!dialog.showModal) { location.assign(film); return; }
    dialog.showModal();
    preview.pause();
    error.hidden = true;
    video.src = film;
    video.muted = false;
    video.play().catch(() => { /* Native controls remain available. */ });
  });
  video.addEventListener('error', () => {
    if (!dialog.open) return;
    error.querySelector('a').href = film;
    error.hidden = false;
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    trigger.focus({preventScroll:true});
    const box = sticky.getBoundingClientRect();
    if (!document.hidden && box.bottom > 0 && box.top < innerHeight) preview.play().catch(() => {});
  });
})();
