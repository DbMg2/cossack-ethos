'use strict';

function crossCollocationBlock(prefix,code,data,intro){
 return '<section class="lang-section" aria-labelledby="language-'+code+'"><h3 id="language-'+code+'">Язык ценности</h3>'+
 '<div class="prose lang-intro"><p>'+esc(intro)+'</p></div>'+
 '<figure class="colloc-figure"><div class="colloc-controls"><label for="'+prefix+'-anchor">Опорное понятие</label><select id="'+prefix+'-anchor" aria-label="Опорное понятие">'+data.map((a,i)=>'<option value="'+i+'">'+esc(a.anchor)+'</option>').join('')+'</select></div>'+
 '<p class="keyness-caption">logDice — сила связи между словами: чем выше значение, тем теснее связь. Нажмите на число, чтобы прочитать фрагмент интервью. Прочерк — связь не отобрана.</p>'+
 '<div id="'+prefix+'-matrix">'+collocationMatrix(0,-1,-1,data)+'</div><div id="'+prefix+'-context" aria-live="polite">'+collocationContext(0,-1,-1,data)+'</div>'+
 '</figure></section>';
}
function patriotSection(){
 return '<section id="U00" class="value-section container ortho editorial-section">'+
 '<div class="story-kicker">Патриотизм</div><h2 class="story-title">Что значит<br>любить Родину?</h2>'+
 '<div class="story-intro prose"><p>Патриотизм связывает разные элементы этоса — служение, историческую память, православие и привязанность к родному краю. При этом любовь к Родине может приобретать значение и вне строго казачьего образа жизни.</p></div>'+
 finalEthosMap('patriot',window.PATRIOT_PERSPECTIVES)+
 crossCollocationBlock('patriot-colloc','u00',window.COLLOCATIONS_U00,'Учащиеся связывают Родину с образом защитника, учителя — с любовью к малой родине и воспитанием детей. Вера и Отечество сочетаются в речи учеников и взрослых.')+'</section>';
}
function identitySection(){
 return '<section id="U01" class="value-section container ortho editorial-section">'+
 '<div class="story-kicker">Казачья идентичность</div><h2 class="story-title">Кто может считать<br>себя казаком?</h2>'+
 '<div class="story-intro prose"><p>Принадлежность к казачеству может выражаться через происхождение, воспитание, членство в обществе и самоопределение. Эти основания не всегда совпадают: можно знать традиции и разделять отдельные ценности, не называя себя казаком.</p></div>'+
 finalEthosMap('identity',window.IDENTITY_PERSPECTIVES)+
 crossCollocationBlock('identity-colloc','u01',window.COLLOCATIONS_U01,'Во всех трёх группах казачья принадлежность обсуждается через род и самоопределение. В речи учеников заметно сочетание «стать казаком», у взрослых — различение кровного происхождения и формального вступления, язык реестра и правового статуса, у учителей — воспитание детей и роль наставников.')+'</section>';
}
