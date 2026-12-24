'use strict';

function memoryCollocationBlock(){
 const A=window.COLLOCATIONS_V03;
 return '<section class="lang-section" aria-labelledby="language-v03"><h3 id="language-v03">Язык ценности</h3>'+
 '<div class="prose lang-intro"><p>Все три группы говорят об изучении и передаче истории казачества. Учащиеся связывают её с предками, а традиции — с глаголами «соблюдать» и «чтить». Взрослые рассказывают историю и изучают историю семьи. Учителя акцентируют сохранение традиций, семейную память и практики увековечения памяти.</p></div>'+
 '<figure class="colloc-figure"><div class="colloc-controls"><label for="memory-colloc-anchor">Опорное понятие</label><select id="memory-colloc-anchor" aria-label="Опорное понятие">'+A.map((a,i)=>'<option value="'+i+'">'+esc(a.anchor)+'</option>').join('')+'</select></div>'+
 '<p class="keyness-caption">logDice — сила связи между словами: чем выше значение, тем теснее связь. Нажмите на число, чтобы прочитать фрагмент интервью. Прочерк — связь не отобрана.</p>'+
 '<div id="memory-colloc-matrix">'+collocationMatrix(0,-1,-1,A)+'</div><div id="memory-colloc-context" aria-live="polite">'+collocationContext(0,-1,-1,A)+'</div>'+
 '</figure>'+
 '</section>';
}
function memorySection(){
 const perspectives=window.MEMORY_PERSPECTIVES;
 return '<section id="V03" class="value-section container ortho editorial-section">'+
 '<div class="story-kicker">Историческая память</div><h2 class="story-title">Чьё прошлое<br>мы сохраняем?</h2>'+
 '<div class="story-intro prose"><p>Историческая память связывает настоящее с прошлым. Но чьим прошлым становится история казачества для учащихся: историей своей семьи, казачьего сообщества или родного края?</p></div>'+
 '<figure class="faith-map" aria-labelledby="memory-map-title"><h3 id="memory-map-title">Сопоставление смыслов</h3>'+
 '<div class="faith-columns" role="tablist" aria-label="Группа информантов">'+
 perspectives.map((p,i)=>'<button type="button" class="faith-column g'+i+'" id="memory-tab-'+i+'" role="tab" aria-selected="'+(i===0?'true':'false')+'" aria-controls="memory-panel-'+i+'" tabindex="'+(i===0?0:-1)+'"><span class="column-role">'+esc(G[i])+'</span><strong>'+esc(p.title)+'</strong><span class="column-short">'+esc(p.short)+'</span><span class="column-action">'+(i===0?'Выбрано':'Читать высказывания')+'</span></button>').join('')+
 '</div><div class="faith-panels">'+perspectives.map((p,i)=>'<div id="memory-panel-'+i+'" role="tabpanel" aria-labelledby="memory-tab-'+i+'"'+(i!==0?' hidden':'')+'>'+faithEvidence(p,i)+'</div>').join('')+'</div>'+
 '</figure>'+
 memoryCollocationBlock()+'</section>';
}
