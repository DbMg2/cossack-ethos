'use strict';

function servicePerspectives(){return window.SERVICE_PERSPECTIVES;}
function serviceCollocationBlock(){
 const A=window.COLLOCATIONS_V01;
 return '<section class="lang-section" aria-labelledby="language-v01"><h3 id="language-v01">Язык ценности</h3>'+
 '<div class="prose lang-intro"><p>Образ защитника Родины объединяет речь трёх групп. У учащихся военная лексика связана с выбором образования и профессии, у взрослых — с государственной службой и долгом перед Отечеством, у педагогов — с военной подготовкой будущих выпускников. В контекстах помощи также заметны разные позиции: получение поддержки у учеников и помощь ближним у взрослых.</p></div>'+
 '<figure class="colloc-figure"><div class="colloc-controls"><label for="service-colloc-anchor">Опорное понятие</label><select id="service-colloc-anchor" aria-label="Опорное понятие">'+A.map((a,i)=>'<option value="'+i+'">'+esc(a.anchor)+'</option>').join('')+'</select></div>'+
 '<p class="keyness-caption">logDice — сила связи между словами, а не частота упоминаний темы. Нажмите на число, чтобы прочитать фрагмент интервью. Прочерк — связь не отобрана.</p>'+
 '<div id="service-colloc-matrix">'+collocationMatrix(0,-1,-1,A)+'</div><div id="service-colloc-context" aria-live="polite">'+collocationContext(0,-1,-1,A)+'</div>'+
 '</figure>'+
 '</section>';
}

function serviceSection(){
 const perspectives=servicePerspectives();
 return '<section id="V01" class="value-section container ortho editorial-section">'+
 '<div class="story-kicker">Служение и воинский долг</div><h2 class="story-title">Что значит<br>служить?</h2>'+
 '<div class="story-intro prose"><p>Образ казака как защитника Родины — общий ориентир в интервью. Но признание долга, выбор военной профессии и готовность помогать другим не всегда совпадают. Сопоставление трёх групп показывает, как образ защитника соотносится с жизненными планами, личной ответственностью и целями воспитания.</p></div>'+
 '<figure class="faith-map" aria-labelledby="service-map-title"><h3 id="service-map-title">Сопоставление смыслов</h3>'+
 '<div class="faith-columns" role="tablist" aria-label="Группа информантов: служение">'+
 perspectives.map((p,i)=>'<button type="button" class="faith-column g'+i+'" id="service-tab-'+i+'" role="tab" aria-selected="'+(i===0?'true':'false')+'" aria-controls="service-panel-'+i+'" tabindex="'+(i===0?0:-1)+'"><span class="column-role">'+esc(G[i])+'</span><strong>'+esc(p.title)+'</strong><span class="column-short">'+esc(p.short)+'</span><span class="column-action">'+(i===0?'Выбрано':'Читать высказывания')+'</span></button>').join('')+
 '</div><div class="faith-panels">'+perspectives.map((p,i)=>'<div id="service-panel-'+i+'" role="tabpanel" aria-labelledby="service-tab-'+i+'"'+(i!==0?' hidden':'')+'>'+faithEvidence(p,i)+'</div>').join('')+'</div>'+
 '</figure>'+
 serviceCollocationBlock()+'</section>';
}
