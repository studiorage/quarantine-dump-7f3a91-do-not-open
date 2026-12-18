(()=>{
const $=id=>document.getElementById(id),input=$('url15'),err=$('err15'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
function siteURL(raw){
 let text=raw.trim();
 if(!text||/\s|\\/.test(text))return '';
 if(!/^https?:\/\//i.test(text))text='https://'+text;
 try{
 const u=new URL(text);
 if(!/^https?:$/.test(u.protocol)||u.username||u.password||!/^([a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}$/i.test(u.hostname))return '';
 return u.origin+(u.pathname==='/'?'':u.pathname);
 }catch{return ''}
}
if(!reduce.matches){
 let i=0;input.placeholder='';
 const typing=setInterval(()=>{if(input.value||input===document.activeElement){clearInterval(typing);return}
 input.placeholder='studiorage.ch'.slice(0,++i);if(i>=13)clearInterval(typing)},78)
}
input.onfocus=()=>{input.placeholder='www.votre-site.ch'};
input.oninput=()=>{err.textContent='';input.removeAttribute('aria-invalid');$('example15').hidden=!!input.value.trim()};
$('test15').onsubmit=e=>{
 e.preventDefault();const url=siteURL(input.value);
 if(!url){input.focus();input.setAttribute('aria-invalid','true');err.textContent='Entrez une adresse valide, par exemple www.votre-site.ch';return}
 $('site15').value=url;
 window.projectChoice('Diagnostic du site');
 $('precision15').open=false;
 if(location.hash!=='#contact')history.pushState(null,'','#contact');
 $('request').elements.namedItem('name').focus({preventScroll:true});
 $('contact').scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});
};
const logo=$('logosPause15'),roll=logo.previousElementSibling;
let still=reduce.matches;
function setLogos(){roll.style.animationPlayState=still?'paused':'running';logo.textContent=still?'▶':'Ⅱ';logo.setAttribute('aria-label',still?'Faire défiler les logos':'Suspendre le défilement des logos')}
logo.onclick=()=>{still=!still;setLogos()};setLogos();
const deck=document.querySelector('.deck15'),slides=[...deck.children],play=$('play15');
let current=0,paused=reduce.matches,visible=false,timer=0;
function layout(){
 const width=deck.clientWidth;if(!width)return;
 const mobile=width<550,base=mobile?420:1240,scale=width/base,height=mobile?560:740;
 deck.style.setProperty('--viewport',Math.round(height*scale)+'px');
 deck.style.setProperty('--base',base+'px');deck.style.setProperty('--height',height+'px');deck.style.setProperty('--zoom',scale);
}
function mount(n){
 const box=slides[n].firstElementChild;
 if(box.querySelector('iframe')||!navigator.onLine)return;
 const frame=document.createElement('iframe');
 frame.title=box.textContent;frame.tabIndex=-1;frame.setAttribute('aria-hidden','true');
 frame.setAttribute('sandbox','allow-scripts allow-same-origin');frame.referrerPolicy='no-referrer';
 frame.src=box.dataset.preview;box.append(frame);
}
function schedule(){
 clearTimeout(timer);play.textContent=paused?'Lecture':'Pause';
 if(!paused&&visible&&!document.hidden)timer=setTimeout(()=>show(current+1),11000)
}
function show(n){
 current=(n+slides.length)%slides.length;
 slides.forEach((s,i)=>{
 const active=i===current;
 s.setAttribute('aria-hidden',String(!active));s.querySelector('a').tabIndex=active?0:-1;
 if(!active&&i!==(current+1)%slides.length&&i!==(current+slides.length-1)%slides.length)s.querySelector('iframe')?.remove();
 });
 $('index15').textContent=(current+1)+' / '+slides.length;
 if(visible){mount(current);if(!paused)mount((current+1)%slides.length)}
 schedule()
}
function manual(n){paused=true;show(n)}
$('left15').onclick=()=>manual(current-1);$('right15').onclick=()=>manual(current+1);
play.onclick=()=>{paused=!paused;show(current)};
deck.addEventListener('focusin',()=>{paused=true;schedule()});
let startX,startY;
deck.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true});
deck.addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-startX,y=e.changedTouches[0].clientY-startY;if(Math.abs(x)>Math.max(55,Math.abs(y)*1.5))manual(current+(x<0?1:-1))},{passive:true});
new ResizeObserver(layout).observe(deck);layout();
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;show(current)},{threshold:0.1}).observe(deck);
document.addEventListener('visibilitychange',schedule);window.addEventListener('online',()=>show(current));
$('concepts15').addEventListener('toggle',()=>{if($('concepts15').open&&$('concepts15').contains(document.activeElement)){paused=true;schedule();window.dispatchEvent(new Event('resize'))}});
schedule()
})();
