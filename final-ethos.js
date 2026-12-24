'use strict';

function finalEthosMap(prefix,perspectives){
 return '<figure class="faith-map" aria-labelledby="'+prefix+'-map-title"><h3 id="'+prefix+'-map-title">Сопоставление смыслов</h3>'+
 '<div class="faith-columns" role="tablist" aria-label="Группа информантов">'+
 perspectives.map((p,i)=>'<button type="button" class="faith-column g'+i+'" id="'+prefix+'-tab-'+i+'" role="tab" aria-selected="'+(i===0?'true':'false')+'" aria-controls="'+prefix+'-panel-'+i+'" tabindex="'+(i===0?0:-1)+'"><span class="column-role">'+esc(G[i])+'</span><strong>'+esc(p.title)+'</strong><span class="column-short">'+esc(p.short)+'</span><span class="column-action">'+(i===0?'Выбрано':'Читать высказывания')+'</span></button>').join('')+
 '</div><div class="faith-panels">'+perspectives.map((p,i)=>'<div id="'+prefix+'-panel-'+i+'" role="tabpanel" aria-labelledby="'+prefix+'-tab-'+i+'"'+(i!==0?' hidden':'')+'>'+faithEvidence(p,i)+'</div>').join('')+'</div>'+
 '</figure>';
}
function genderSection(){
 return '<section id="V04" class="value-section container ortho editorial-section">'+
 '<div class="story-kicker">Патриархальный порядок</div><h2 class="story-title">Кто может стать<br>атаманом?</h2>'+
 '<div class="story-intro prose"><p>Казачья традиция предполагает разделение мужских и женских ролей. В школьной среде это различие получает неоднозначное практическое воплощение.</p></div>'+
 finalEthosMap('gender',window.GENDER_PERSPECTIVES)+crossCollocationBlock('gender-colloc','v04',window.COLLOCATIONS_V04,'Ученики и педагоги описывают совместное участие девочек и мальчиков в школьных практиках. При этом у педагогов образ казачки связан с материнством, а в речи взрослых представления о казачьей семье могут включать мужское главенство. Материнство также становится аргументом для переосмысления воинского идеала.')+
 '</section>';
}
function landCollocationBlock(){
 const A=window.COLLOCATIONS_V05;
 return '<section class="lang-section" aria-labelledby="language-v05"><h3 id="language-v05">Язык ценности</h3>'+
 '<div class="prose lang-intro"><p>У учащихся слово «труженик» входит в нормативную формулу «православный народ». В речи взрослых земля связана с хозяйством, а работа — с семейным трудом и общественной деятельностью. Педагоги говорят о земле как части истории казачества и об организации внеклассной работы. Речь идёт о контекстах труда, а не о степени принятия этой ценности.</p></div>'+
 '<figure class="colloc-figure"><div class="colloc-controls"><label for="land-colloc-anchor">Опорное понятие</label><select id="land-colloc-anchor" aria-label="Опорное понятие">'+A.map((a,i)=>'<option value="'+i+'">'+esc(a.anchor)+'</option>').join('')+'</select></div>'+
 '<p class="keyness-caption">logDice — сила связи между словами: чем выше значение, тем теснее связь. Нажмите на число, чтобы прочитать фрагмент интервью. Прочерк — связь не отобрана.</p>'+
 '<div id="land-colloc-matrix">'+collocationMatrix(0,-1,-1,A)+'</div><div id="land-colloc-context" aria-live="polite">'+collocationContext(0,-1,-1,A)+'</div>'+
 '</figure>'+
 '</section>';
}
function landSection(){
 return '<section id="V05" class="value-section container ortho editorial-section">'+
 '<div class="story-kicker">Любовь к труду и земле</div><h2 class="story-title">Что значит<br>быть тружеником?</h2>'+
 '<div class="story-intro prose"><p>В традиционном образе казак — не только воин, но и земледелец. Современный образ жизни меняет содержание ценности труда и связи с землёй.</p></div>'+
 finalEthosMap('land',window.LAND_PERSPECTIVES)+landCollocationBlock()+'</section>';
}
