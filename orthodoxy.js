'use strict';

function faithPerspectives(){return window.FAITH_PERSPECTIVES;}
function markedQuote(q){
 const text=formatQuoteText(q.quote), lower=text.toLocaleLowerCase('ru-RU');
 const marks=(Array.isArray(q.mark)?q.mark:q.mark?[q.mark]:[]).map(mark=>{
  const part=quoteTypography(mark).trim();
  let index=lower.indexOf(part.toLocaleLowerCase('ru-RU')),len=part.length;
  if(index<0&&part.endsWith('.')){index=lower.indexOf(part.slice(0,-1).toLocaleLowerCase('ru-RU'));len--;}
  return {index,len};
 }).filter(m=>m.index>=0&&m.len>0).sort((a,b)=>a.index-b.index);
 let output='',cursor=0;
 for(const {index,len} of marks){
  if(index<cursor)continue;
  output+=esc(text.slice(cursor,index))+'<mark>'+esc(text.slice(index,index+len))+'</mark>';
  cursor=index+len;
 }
 return output+esc(text.slice(cursor));
}
function faithQuote(q,highlight=true){
 return '<figure class="faith-quote"><blockquote>«'+(highlight?markedQuote(q):esc(formatQuoteText(q.quote)))+'»</blockquote><figcaption><span>'+esc(q.note)+'</span></figcaption></figure>';
}
function faithEvidence(p,g){
 return '<div class="faith-reading g'+g+'"><div class="faith-heading"><span class="role-label">'+esc(G[g])+'</span><h4>'+esc(p.title)+'</h4><p>'+esc(p.interpretation)+'</p></div><div class="faith-quotes">'+p.quotes.map(q=>faithQuote(q,true)).join('')+'<details class="faith-more"><summary>Другие высказывания</summary>'+p.extra.map(q=>faithQuote(q,false)).join('')+'</details></div></div>';
}
function collocationNumber(n){return n.toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2})}
function firstCollocation(a){
 for(let r=0;r<a.rows.length;r++){let g=a.rows[r].cells.findIndex(c=>c!==null);if(g>=0)return [r,g]}
 return [-1,-1];
}
function collocationMatrix(index,row=-1,group=-1,data=window.COLLOCATIONS_V02){
 const a=data[index];
 if(!a?.rows.length)return '';
 if(row<0)[row,group]=firstCollocation(a);
 return '<table class="colloc-table" aria-label="Коллокации: '+esc(a.anchor)+'"><colgroup><col class="colloc-label-col"><col><col><col></colgroup><thead><tr><th scope="col">Коллокат</th>'+G.map((g,i)=>'<th scope="col" class="g'+i+'">'+esc(g)+'</th>').join('')+'</tr></thead><tbody>'+
 a.rows.map((r,j)=>'<tr><th scope="row">'+esc(r.label)+'</th>'+r.cells.map((c,i)=>c?'<td class="g'+i+'"><button class="colloc-cell" type="button" data-row="'+j+'" data-group="'+i+'" aria-pressed="'+(j===row&&i===group)+'" aria-label="'+esc(G[i]+': '+r.label+', logDice '+collocationNumber(c.score)+'. Прочитать контекст')+'"><span class="colloc-fill" style="width:'+Math.min(100,c.score/14*100)+'%"></span><span class="colloc-number">'+collocationNumber(c.score)+'</span></button></td>':'<td><span class="colloc-absent" aria-label="Связь не прошла порог отбора">—</span></td>').join('')+'</tr>').join('')+'</tbody></table>';
}
function collocationContext(index,row=-1,group=-1,data=window.COLLOCATIONS_V02){
 const a=data[index];
 if(!a?.rows.length)return '';
 if(row<0)[row,group]=firstCollocation(a);
 if(row<0)return '';
 const r=a.rows[row],c=r.cells[group];
 if(!c.quote)return '<figure class="colloc-context g'+group+'"><figcaption><span>'+esc(G[group])+' · '+esc(a.anchor)+' / '+esc(r.label)+'</span></figcaption><p>Связь прошла критерии отбора, но контекст не публикуется.</p></figure>';
 return '<figure class="colloc-context g'+group+'"><figcaption><span>'+esc(G[group])+' · '+esc(a.anchor)+' / '+esc(r.label)+'</span></figcaption><blockquote>«'+esc(formatQuoteText(c.quote))+'»</blockquote></figure>';
}
function collocationBlock(){
 const A=window.COLLOCATIONS_V02;
 return '<section class="lang-section" aria-labelledby="language-v02"><h3 id="language-v02">Язык ценности</h3>'+
 '<div class="prose lang-intro"><p>Формула «казак без веры — не казак» встречается во всех трёх группах, как и язык изучения православной культуры. Но контексты различаются: учащиеся говорят о соблюдении заповедей и доступных религиозных практиках, взрослые связывают веру со служением Отечеству, учителя — в том числе с организацией религиозных и образовательных мероприятий.</p></div>'+
 '<figure class="colloc-figure"><div class="colloc-controls"><label for="colloc-anchor">Опорное понятие</label><select id="colloc-anchor" aria-label="Опорное понятие">'+A.map((a,i)=>'<option value="'+i+'">'+esc(a.anchor)+'</option>').join('')+'</select></div>'+
 '<p class="keyness-caption">logDice — сила связи между словами: чем выше значение, тем теснее связь. Нажмите на число, чтобы прочитать фрагмент интервью. Прочерк — связь не отобрана.</p>'+
 '<div id="colloc-matrix">'+collocationMatrix(0)+'</div><div id="colloc-context" aria-live="polite">'+collocationContext(0)+'</div>'+
 '</figure>'+
 '</section>';
}

function orthodoxySection(){
 const perspectives=faithPerspectives();
 return '<section id="V02" class="value-section container ortho editorial-section">'+
 '<div class="story-kicker">Православие</div><h2 class="story-title">Быть казаком —<br>значит верить?</h2>'+
 '<div class="story-intro prose"><p>Православие входит в нормативный образ казака. Однако принадлежность к православной традиции и личное принятие веры — не одно и то же. В интервью это различие позволяет увидеть, как ученики и взрослые осмысляют веру и какого результата стремятся достичь педагоги.</p></div>'+
 '<figure class="faith-map" aria-labelledby="faith-map-title"><h3 id="faith-map-title">Сопоставление смыслов</h3>'+
 '<div class="faith-columns" role="tablist" aria-label="Группа информантов">'+
 perspectives.map((p,i)=>'<button type="button" class="faith-column g'+i+'" id="faith-tab-'+i+'" role="tab" aria-selected="'+(i===0?'true':'false')+'" aria-controls="faith-panel-'+i+'" tabindex="'+(i===0?0:-1)+'"><span class="column-role">'+esc(G[i])+'</span><strong>'+esc(p.title)+'</strong><span class="column-short">'+esc(p.short)+'</span><span class="column-action">'+(i===0?'Выбрано':'Читать высказывания')+'</span></button>').join('')+
 '</div><div class="faith-panels">'+perspectives.map((p,i)=>'<div id="faith-panel-'+i+'" role="tabpanel" aria-labelledby="faith-tab-'+i+'"'+(i!==0?' hidden':'')+'>'+faithEvidence(p,i)+'</div>').join('')+'</div>'+
 '</figure>'+
 collocationBlock()+'</section>';
}
function bindOrthoTabs(){
 document.querySelectorAll('.faith-columns[role="tablist"]').forEach(list=>{
 const tabs=[...list.querySelectorAll('.faith-column[role="tab"]')];
 function activate(tab,focus=false){
  tabs.forEach(t=>{
   const selected=t===tab;
   t.setAttribute('aria-selected',selected?'true':'false');
   t.tabIndex=selected?0:-1;
   t.querySelector('.column-action').textContent=selected?'Выбрано':'Читать высказывания';
   document.getElementById(t.getAttribute('aria-controls')).hidden=!selected;
  });
  if(focus)tab.focus();
 }
 tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>activate(t));
  t.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight'||e.key==='ArrowDown')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();activate(tabs[j],true);});
 });
 });
}

function bindCollocations(prefix='colloc',data=window.COLLOCATIONS_V02){
 const select=document.getElementById(prefix+'-anchor'),matrix=document.getElementById(prefix+'-matrix'),context=document.getElementById(prefix+'-context');
 if(!select||!matrix||!context)return;
 select.addEventListener('change',()=>{const i=Number(select.value);matrix.innerHTML=collocationMatrix(i,-1,-1,data);context.innerHTML=collocationContext(i,-1,-1,data);});
 matrix.addEventListener('click',e=>{
  const button=e.target.closest('button.colloc-cell');if(!button||!matrix.contains(button))return;
  matrix.querySelectorAll('button.colloc-cell').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  context.innerHTML=collocationContext(Number(select.value),Number(button.dataset.row),Number(button.dataset.group),data);
 });
}
