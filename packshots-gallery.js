(()=>{
const root=document.querySelector('#packshots'), q=s=>root.querySelector(s),en=document.documentElement.lang.startsWith('en');
const motion=q('.pk-motion'),pause=q('.pk-pause'),front=q('.pk-motion img'),main=q('.pk-main img'),thumbs=q('.pk-thumbs');
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false;
motion.classList.toggle('still',!playing);
function sync(){
 motion.classList.toggle('running',playing&&visible);
 pause.textContent=playing?'Ⅱ':'▶';
 pause.setAttribute('aria-label',playing?'Pause':en?'Play animation':'Lire l’animation');
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(motion);
pause.onclick=()=>{playing=!playing;motion.classList.remove('still');sync()};
const labels=en?['Three-quarter view','Dial detail','Bracelet','Front','Profile','Case back']:['Trois quarts','Détail du cadran','Bracelet','Face','Profil','Fond de boîte'];
let index=0,colour,files,name;
function show(i){
 index=(i+6)%6;
 main.src=files[index];main.alt=labels[index]+(index<4?' · '+name:'');
 q('.pk-main span').textContent='0'+(index+1)+' / 06';
 [...thumbs.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===index));
}
labels.forEach((l,i)=>{
 const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',l);
 b.innerHTML='<img alt="" loading="lazy">';b.onclick=()=>show(i);thumbs.append(b);
});
const colours=[...root.querySelectorAll('[data-colour]')];
function choose(b){
 colour=b.dataset.colour;name=b.title;
 colours.forEach(c=>c.setAttribute('aria-pressed',c===b));
 q('.pk-choice>div').textContent=name;
 files=[colour+'2',colour,colour+'side','front'+colour,'side','back'].map(f=>'packshots-'+f+'.webp');
 front.src=files[3];[...thumbs.children].forEach((el,i)=>el.firstChild.src=files[i]);
 show(index<4?index:0);
}
colours.forEach(b=>b.onclick=()=>choose(b));choose(colours[0]);
let start;
main.ontouchstart=e=>start=e.touches[0].clientX;
main.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>50)show(index-Math.sign(dx))};
})();
