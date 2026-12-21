(()=>{
 const en=document.documentElement.lang.startsWith('en');
 for(const group of document.querySelectorAll('.sr-work')){
  const trigger=group.querySelector('button'),links=group.querySelector('.sr-links');
  function open(on){trigger.setAttribute('aria-expanded',String(on));links.hidden=!on}
  trigger.onclick=()=>open(links.hidden);
  group.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!links.hidden){e.stopPropagation();open(false);trigger.focus()}
   if(e.key==='ArrowDown'&&e.target===trigger){e.preventDefault();open(true);links.firstElementChild.focus()}
  });
  links.addEventListener('click',e=>{if(e.target.closest('a'))open(false)});
  document.addEventListener('click',e=>{if(!group.contains(e.target))open(false)});
  group.addEventListener('focusout',e=>{if(e.relatedTarget&&!group.contains(e.relatedTarget)) open(false)});
 }
 const tracks=[...document.querySelectorAll('.sr-track')],status=document.querySelector('.sr-credits span');
 const fmt=s=>'0:'+String(Math.round(s)).padStart(2,'0');
 let active;
 for(const item of tracks){
  const find=s=>item.querySelector(s),player=find('audio'),button=find('button'),seek=find('input'),time=find('time'),name=find('h3').textContent;
  const playing=on=>{
   button.setAttribute('aria-pressed',String(on));
   button.setAttribute('aria-label',(on?(en?'Pause ':'Mettre en pause '):(en?'Play ':'Lire '))+name);
  };
  function refresh(){
   if(Number.isFinite(player.duration))seek.max=player.duration;
   const v=player.currentTime;
   seek.value=v;seek.parentElement.style.setProperty('--played',(100*v/seek.max)+'%');
   time.textContent=fmt(v>0?v:Number(seek.max));
   seek.setAttribute('aria-valuetext',fmt(v)+' / '+fmt(Number(seek.max)));
  }
  button.onclick=async()=>{
   if(!player.paused){player.pause();return}
   if(active&&active!==player)active.pause();
   active=player;status.textContent='';
   try{await player.play()}catch(e){if(e.name!=='AbortError')status.textContent=en?'Playback unavailable.':'Lecture indisponible.'}
  };
  player.onplay=()=>playing(true);
  player.onpause=()=>playing(false);
  player.onended=()=>{player.currentTime=0;playing(false);refresh()};
  player.ontimeupdate=player.onloadedmetadata=refresh;
  seek.oninput=()=>{player.currentTime=Number(seek.value);refresh()};
  refresh();
 }
 document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO'&&!e.target.muted)active?.pause()},true)
})();
