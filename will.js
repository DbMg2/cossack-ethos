'use strict';

function willCollocationBlock(){
 const A=window.COLLOCATIONS_V06;
 return '<section class="lang-section" aria-labelledby="language-v06"><h3 id="language-v06">Язык ценности</h3>'+
 '<div class="prose lang-intro"><p>Ученики связывают дисциплину с ответственностью. В контекстах «атамана класса» у учащихся заметна обязанность поддерживать дисциплину, у педагогов — роль примера для подражания. У взрослых акцент смещается к выборности атамана и традиционному образу вольного человека. Уважение к старшим — общий для трёх групп элемент.</p></div>'+
 '<figure class="colloc-figure"><div class="colloc-controls"><label for="will-colloc-anchor">Опорное понятие</label><select id="will-colloc-anchor" aria-label="Опорное понятие">'+A.map((a,i)=>'<option value="'+i+'">'+esc(a.anchor)+'</option>').join('')+'</select></div>'+
 '<p class="keyness-caption">logDice — сила связи между словами: чем выше значение, тем теснее связь. Нажмите на число, чтобы прочитать фрагмент интервью. Прочерк — связь не отобрана.</p>'+
 '<div id="will-colloc-matrix">'+collocationMatrix(0,-1,-1,A)+'</div><div id="will-colloc-context" aria-live="polite">'+collocationContext(0,-1,-1,A)+'</div>'+
 '</figure>'+
 '</section>';
}
function willSection(){
 const perspectives=window.WILL_PERSPECTIVES;
 return '<section id="V06" class="value-section container ortho editorial-section">'+
 '<div class="story-kicker">Воля и субординация</div><h2 class="story-title">Воля или<br>дисциплина?</h2>'+
 '<div class="story-intro prose"><p>В казачьем этосе вольность соседствует с иерархией и требованием подчинения. Как эти два полюса соотносятся в школьной повседневности, личном опыте и представлениях о казачьем сообществе?</p></div>'+
 '<figure class="faith-map" aria-labelledby="will-map-title"><h3 id="will-map-title">Сопоставление смыслов</h3>'+
 '<div class="faith-columns" role="tablist" aria-label="Группа информантов">'+
 perspectives.map((p,i)=>'<button type="button" class="faith-column g'+i+'" id="will-tab-'+i+'" role="tab" aria-selected="'+(i===0?'true':'false')+'" aria-controls="will-panel-'+i+'" tabindex="'+(i===0?0:-1)+'"><span class="column-role">'+esc(G[i])+'</span><strong>'+esc(p.title)+'</strong><span class="column-short">'+esc(p.short)+'</span><span class="column-action">'+(i===0?'Выбрано':'Читать высказывания')+'</span></button>').join('')+
 '</div><div class="faith-panels">'+perspectives.map((p,i)=>'<div id="will-panel-'+i+'" role="tabpanel" aria-labelledby="will-tab-'+i+'"'+(i!==0?' hidden':'')+'>'+faithEvidence(p,i)+'</div>').join('')+'</div>'+
 '</figure>'+
 willCollocationBlock()+'</section>';
}
