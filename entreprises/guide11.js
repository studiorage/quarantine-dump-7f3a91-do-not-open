(()=>{const el=id=>document.getElementById(id);
const choices=new Map(),box=el('context');
function render(){
box.replaceChildren();box.hidden=!choices.size;
el('choice').value=[...choices.values()].join(' | ')||'Premier échange gratuit';
choices.forEach((label,key)=>{
const btn=document.createElement('button');btn.type='button';btn.textContent=label+' ×';btn.setAttribute('aria-label','Retirer '+label);
btn.onclick=()=>{choices.delete(key);if(key==='Pack Maintenance'){document.getElementById('care13').checked=false;window.updateBudget?.()}render();(box.firstChild||el('request').elements.namedItem('name')).focus()};box.append(btn)
})}
window.removeCare=()=>{choices.delete('Pack Maintenance');render()};
window.projectChoice=value=>{
if(!value){choices.clear();document.getElementById('care13').checked=false;window.updateBudget?.()}
else if(value==='Pack Maintenance'){choices.set(value,value);document.getElementById('care13').checked=true;window.updateBudget?.()}

else choices.set(value.startsWith('Site internet')?'example':/^Site (Starter|Business|Essential)$/.test(value)?'plan':value,value);
render()
};
})();
