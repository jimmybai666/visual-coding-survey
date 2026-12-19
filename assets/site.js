'use strict';
(async function () {
 const $ = id => document.getElementById(id);
 const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 try {
  const responses = await Promise.all([fetch('data/references.json'),fetch('data/navigation.json')]);
  if(responses.some(r=>!r.ok))throw Error('Bibliography unavailable');
  const [papers,nav] = await Promise.all(responses.map(r=>r.json()));
  const extras=[{name:'Applications',title:'Visual coding across artifact domains',summary:'Match the representation and evaluation to the operations that matter.',topics:nav.domains.slice(0,6)},{name:'Frontiers',title:'Generalization, reliability, efficiency, human control',summary:'Nine testable research directions beyond the initial rendering.',topics:[]}];
  $('perspective-grid').innerHTML=[...nav.chapters,...extras].map(c=>`<article><span class="tag">${escape(c.name.toUpperCase())}</span><h3>${escape(c.title)}</h3><p>${escape(c.summary)}</p>${c.topics.length?`<ul>${c.topics.slice(0,4).map(t=>`<li>${escape(t.name)}</li>`).join('')}</ul>`:''}</article>`).join('');
  const descriptions=['Layout, local edits, responsive behavior, and functional state transitions.','Data validity, visual encodings, reconstruction, and iterative refinement.','Semantic objects, vector structure, relationships, and editable scientific figures.','Geometry, constraints, assemblies, multi-view evidence, and procedural control.','Temporal correspondence, engine execution, gameplay, and interactive explanations.','Content, composition, native editing, and continued human authorship.'];
  $('domain-grid').innerHTML=nav.domains.slice(0,6).map((d,i)=>`<a href="#library" data-domain="${escape(d.name)}"><h3>${escape(d.name)}</h3><p>${descriptions[i]}</p></a>`).join('');
  for(const d of nav.domains)$('domain').add(new Option(d.name,d.name));
  for(const c of nav.chapters)$('perspective').add(new Option(c.name,c.name));
  for(const y of [...new Set(papers.map(p=>p.year))].sort().reverse())$('year').add(new Option(y,y));
  let limit=15;
  function render(reset=true){
   if(reset)limit=15;
   const q=$('search').value.toLowerCase().trim(),d=$('domain').value,y=$('year').value,c=nav.chapters.find(c=>c.name===$('perspective').value);
   const ids=c?new Set(c.topics.flatMap(t=>t.ids)):null;
   const results=papers.filter(p=>(!q||(p.reference+' '+p.title+' '+p.id).toLowerCase().includes(q))&&(!d||p.domains.includes(d))&&(!y||p.year===y)&&(!ids||ids.has(p.id)));
   $('result-count').textContent=`${results.length} ${results.length===1?'paper':'papers'} found · showing ${Math.min(limit,results.length)}`;
   $('papers').innerHTML=results.length?results.slice(0,limit).map(p=>`<article class="paper"><div class="year">${escape(p.year)}</div><div><h3><a href="${escape(p.url)}" target="_blank" rel="noopener noreferrer">${escape(p.title)}</a></h3><div class="meta">${escape(p.domains.join(' · '))}</div></div><div class="ref">[${p.id}]</div></article>`).join(''):'<p class="empty">No papers match these filters. Try a broader search or reset the domain, perspective, and year.</p>';
   $('load-more').hidden=results.length<=limit;
  }
  $('search').addEventListener('input',()=>render());
  for(const id of ['domain','year','perspective'])$(id).addEventListener('change',()=>render());
  $('load-more').addEventListener('click',()=>{limit+=15;render(false);});
  document.querySelectorAll('[data-domain]').forEach(a=>a.addEventListener('click',()=>{$('domain').value=a.dataset.domain;$('perspective').value='';$('search').value='';$('year').value='';render();}));
  render();
 }catch(e){$('result-count').textContent='The bibliography could not be loaded. Please use the Markdown paper index in the repository.';const a=document.createElement('a');a.href='https://github.com/micky-li-hd/visual-coding-survey/blob/main/docs/papers.md';a.textContent='Open the complete paper index';$('papers').appendChild(a);}
})();
