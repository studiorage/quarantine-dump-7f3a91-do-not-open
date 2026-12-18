(()=>{
 const care=document.querySelector('#care13'), tags=[...document.querySelectorAll('#tarifs .plans>a>strong')], base=tags.map(el=>el.textContent);
 const ranges=['CHF 800 à 950','CHF 1’300 à 1’450','Sur devis'];
 window.updateBudget=()=>{
  tags.forEach((el,i)=>el.textContent=care.checked?ranges[i]:base[i]);
  document.querySelector('#details13').textContent=care.checked?'Exemples pour la première année au prix de départ, maintenance comprise. Le montant final dépend du devis.':'Prix de création seuls. La maintenance reste facultative.';
 };
 care.onchange=()=>{if(care.checked)window.projectChoice('Pack Maintenance');else window.removeCare();window.updateBudget()};
 window.updateBudget();
})();
