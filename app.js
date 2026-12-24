'use strict';
const G=window.ATLAS.groups, V=window.ATLAS.values, main=document.querySelector('#main');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const legend=()=>G.map((g,i)=>'<span class="g'+i+'"><i class="dot"></i>'+esc(g)+'</span>').join('');
function overview(){
 return '<section id="overview" class="intro container editorial-intro"><div class="prose"><h2>Одна традиция — разные точки зрения</h2><p>Современный образ «настоящего казака» во многом опирается на представления о дореволюционном казачестве. Совокупность ценностей и норм, составляющих этот образ, называется <strong>казачьим этосом</strong>. Опираясь на исследования современного казачества и историко-этнографические работы, мы выделяем шесть основных элементов казачьего этоса.</p><p>Но общность идеала не означает одинакового понимания ценностей. На материале интервью мы сопоставляем то, как <span class="inline-role g0">ученики</span> осмысляют традицию, как <span class="inline-role g1">взрослые казаки</span> соотносят её с собственной жизнью и какой образ воспитанника стремятся сформировать <span class="inline-role g2">учителя</span>.</p><nav id="contents" aria-label="Содержание"><div class="intro-contents-group"><h3 class="intro-contents-heading">Элементы этоса</h3><div><a class="read-ortho" href="#V01">Служение и воинский долг</a> · <a class="read-ortho" href="#V02">Православие</a> · <a class="read-ortho" href="#V03">Историческая память</a> · <a class="read-ortho" href="#V04">Патриархальный порядок</a> · <a class="read-ortho" href="#V05">Любовь к труду и земле</a> · <a class="read-ortho" href="#V06">Воля и субординация</a></div></div><div class="intro-contents-group"><h3 class="intro-contents-heading">Сквозные категории</h3><div><a class="read-ortho" href="#U00">Патриотизм</a> · <a class="read-ortho" href="#U01">Казачья идентичность</a></div></div><div class="intro-contents-group"><h3 class="intro-contents-heading">Анализ и методика</h3><div><a class="read-ortho" href="#acceptance">Обстоятельства принятия ценностей</a> · <a class="read-ortho" href="#methods">Методика</a></div></div></nav></div></section>';
}
function quoteTypography(value){
 return String(value??'').replace(/[<\[]\s*(?:\.{3}|…)\s*[>\]]/g,'[…]')
  .replace(/\s+(?:–|-{1,3})\s+/g,' — ');
}
function formatQuoteText(value){
 return quoteTypography(value).trim().replace(/\p{L}/u,c=>c.toLocaleUpperCase('ru-RU')).replace(/(?<!\.)\.$/,'');
}
function valueSection(v){
 if(v.id==='V01')return serviceSection();
 if(v.id==='V02')return orthodoxySection();
 if(v.id==='V03')return memorySection();
 if(v.id==='V04')return genderSection();
 if(v.id==='V05')return landSection();
 if(v.id==='V06')return willSection();
 if(v.id==='U00')return patriotSection();
 if(v.id==='U01')return identitySection();
 throw new Error('Unknown section: '+v.id);
}
function methods(){
 return "<section id=\"methods\" class=\"methods container\"><div class=\"prose\"><h2>Методика</h2>\n<h3>Данные и полевое исследование</h3>\n<p>В основу исследования легли материалы двух студенческих исследовательских проектов НИУ ВШЭ, реализованных в рамках конкурса «Открываем Россию заново»: в мае 2025 года в <a class=\"method-source\" href=\"https://social.hse.ru/mr/news/1068346903.html\" target=\"_blank\" rel=\"noopener noreferrer\">Краснодарском крае</a> и в августе 2026 года в <a class=\"method-source\" href=\"https://social.hse.ru/politics/news/1204730488.html\" target=\"_blank\" rel=\"noopener noreferrer\">Ростовской области</a>.</p>\n<p>Основным методом сбора данных послужило полуструктурированное интервью. Эмпирическая база исследования включает 55 интервью<button id=\"methods-note-button\" class=\"methods-note-button\" type=\"button\" aria-label=\"Примечание к числу интервью\" aria-controls=\"methods-note\" aria-describedby=\"methods-note\" aria-expanded=\"false\">*</button><span id=\"methods-note\" class=\"methods-note\" role=\"tooltip\" hidden>Представленные результаты носят предварительный характер. В дальнейшем эмпирическая база исследования будет расширена.</span>. Анализ строится на сопоставлении трех групп информантов — учеников, взрослых казаков и учителей.</p>\n<h3>Тематический анализ</h3>\n<p>Для анализа использовалось тематическое кодирование в смешанной (дедуктивно-индуктивной) логике (<a class=\"literature-link\" href=\"https://doi.org/10.1177/160940690600500107\" target=\"_blank\" rel=\"noopener noreferrer\">Fereday, Muir-Cochrane, 2006</a>). Направления кодирования задавали шесть элементов казачьего этоса. Содержание и оценка информантами каждого элемента выявлялись индуктивно, на материале интервью. Дополнительно рассматривались две сквозные категории — патриотизм и казачья идентичность.</p>\n<p>Анализ интервью с учащимися позволил выделить шесть обстоятельств, объясняющих различия в усвоении ценностей. В матрице отмечены их сочетания, наиболее существенные для объяснения принятия, переосмысления или непринятия каждого элемента этоса. Следует учитывать, что интервью отражают не саму интернализацию ценностей, а то, как информанты говорят об их личной значимости.</p>\n<h3>Анализ коллокаций</h3>\n<p>Для сопоставления языка трех групп информантов использовался коллокационный анализ полных транскриптов интервью (199 893 словоупотребления после предобработки). Коллокации выявлялись в пределах четырех слов слева и справа от опорного понятия с применением стемминга Snowball. Сила лексической связи оценивалась с помощью logDice (<a class=\"literature-link\" href=\"https://nlp.fi.muni.cz/raslan/2008/papers/13.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Rychlý, 2008</a>) и log-likelihood (G²). Учитывались сочетания, встречающиеся не менее трех раз как минимум в двух независимых интервью и прошедшие проверку устойчивости. Для сопоставления групп отобраны 30 опорных понятий и 130 наиболее содержательных коллокационных связей.</p>\n</div></section>";
}
function bindMethodsNote(){
 const button=document.getElementById('methods-note-button'), note=document.getElementById('methods-note');
 if(!button||!note)return;
 let pinned=false, timer;
 function position(){
  if(note.hidden)return;
  const r=button.getBoundingClientRect(), w=note.offsetWidth, h=note.offsetHeight;
  const left=Math.max(12,Math.min(r.left+r.width/2-w/2,window.innerWidth-w-12));
  const top=r.top-h-8>=12?r.top-h-8:Math.min(r.bottom+8,Math.max(12,window.innerHeight-h-12));
  note.style.left=left+'px';note.style.top=top+'px';
 }
 function show(){clearTimeout(timer);note.hidden=false;button.setAttribute('aria-expanded','true');position();}
 function hide(){clearTimeout(timer);pinned=false;note.hidden=true;button.setAttribute('aria-expanded','false');}
 function later(){clearTimeout(timer);timer=setTimeout(()=>{if(!pinned&&!button.matches(':hover')&&!note.matches(':hover')&&document.activeElement!==button)hide();},180);}
 button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show();});
 button.addEventListener('pointerleave',later);
 note.addEventListener('pointerenter',()=>clearTimeout(timer));
 note.addEventListener('pointerleave',later);
 button.addEventListener('focus',()=>show());
 button.addEventListener('blur',later);
 button.addEventListener('click',()=>{if(pinned)hide();else{pinned=true;show();}});
 document.addEventListener('pointerdown',e=>{if(!note.hidden&&!button.contains(e.target)&&!note.contains(e.target))hide();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!note.hidden)hide();});
 window.addEventListener('resize',position);
 window.addEventListener('scroll',position,{passive:true});
}
function contentsLinks(values){
 return values.map(v=>'<li><a href="#'+v.id+'">'+esc(v.title)+'</a></li>').join('');
}
function contentsGroups(){
 return '<div class="toc-groups"><div class="toc-group toc-ethos"><h3>Элементы этоса</h3><ul>'+contentsLinks(V.slice(0,6))+'</ul></div><div class="toc-group toc-cross"><h3>Сквозные категории</h3><ul>'+contentsLinks(V.slice(6))+'</ul></div><div class="toc-group toc-analysis"><h3>Анализ и методика</h3><ul><li><a href="#acceptance">Обстоятельства принятия</a></li><li><a href="#methods">Методика</a></li></ul></div></div>';
}
function floatingContents(){
 return '<div id="floating-contents" class="floating-contents" hidden><nav id="contents-panel" class="contents-panel" aria-label="Быстрая навигация" hidden><div class="panel-top"><span>Содержание</span><button type="button" class="contents-close" aria-label="Закрыть содержание">×</button></div><a class="contents-overview" href="#overview">Обзор</a>'+contentsGroups()+'</nav><button type="button" id="contents-toggle" class="contents-toggle" aria-controls="contents-panel" aria-expanded="false"><span class="contents-icon" aria-hidden="true"><i></i><i></i><i></i></span>Содержание</button></div>';
}
function bindContents(){
 const toc=document.getElementById('contents'), floating=document.getElementById('floating-contents'), toggle=document.getElementById('contents-toggle'), panel=document.getElementById('contents-panel');
 const links=[...main.querySelectorAll('#contents-panel a')];
 const sections=[...new Set(links.map(a=>a.hash.slice(1)))].map(id=>document.getElementById(id)).filter(Boolean);
 function close(restoreFocus=false){
  if(panel.hidden)return;
  panel.hidden=true;toggle.setAttribute('aria-expanded','false');
  if(restoreFocus&&!floating.hidden)toggle.focus();
 }
 function open(){
  panel.hidden=false;toggle.setAttribute('aria-expanded','true');
  (panel.querySelector('a[aria-current="location"]')||panel.querySelector('a'))?.focus();
 }
 toggle.addEventListener('click',()=>panel.hidden?open():close(true));
 panel.querySelector('.contents-close').addEventListener('click',()=>close(true));
 panel.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(!link)return;
  close();
  const target=document.getElementById(link.hash.slice(1));
  if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();close(true);}});
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!floating.contains(e.target))close();});
 function updateNav(){
  const show=toc.getBoundingClientRect().bottom<=12;
  if(!show){close();if(floating.contains(document.activeElement)){toc.setAttribute('tabindex','-1');toc.focus({preventScroll:true});}}
  floating.hidden=!show;
  let current='overview';
  const threshold=Math.min(190,innerHeight*.28);
  for(const s of sections){if(s&&s.getBoundingClientRect().top<=threshold)current=s.id;else break;}
  for(const a of links){if(a.hash==='#'+current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}
 }
 window.addEventListener('scroll',updateNav,{passive:true});
 window.addEventListener('resize',updateNav,{passive:true});
 window.addEventListener('hashchange',()=>{close();updateNav();});
 updateNav();
}
function render(){
 main.innerHTML='<header class="hero"><div class="container hero-inner"><div><p class="eyebrow">Исследовательский проект</p><h1>Казачий этос:<br>как о нём <span>говорят</span></h1><p class="lead">Как одни и те же ценности казачьей традиции обретают разные смыслы в интервью.</p></div><aside class="hero-side"><div class="hero-legend">'+legend()+'</div><p class="hero-caption">Три перспективы на казачий этос</p></aside></div></header><div class="atlas-layout"><div class="atlas-content">'+overview()+'<section class="container chapter"><h2>Элементы этоса</h2></section>'+V.slice(0,6).map(valueSection).join('')+'<section class="container chapter"><h2>Сквозные категории</h2></section>'+V.slice(6).map(valueSection).join('')+acceptanceMatrix()+methods()+'</div></div>'+floatingContents();
 bindAcceptance();
 bindOrthoTabs();
 bindCollocations();
 bindCollocations('service-colloc',window.COLLOCATIONS_V01);
 bindCollocations('memory-colloc',window.COLLOCATIONS_V03);
 bindCollocations('will-colloc',window.COLLOCATIONS_V06);
 bindCollocations('gender-colloc',window.COLLOCATIONS_V04);
 bindCollocations('land-colloc',window.COLLOCATIONS_V05);
 bindCollocations('patriot-colloc',window.COLLOCATIONS_U00);
 bindCollocations('identity-colloc',window.COLLOCATIONS_U01);
 bindContents();
 bindMethodsNote();

 const old=location.hash.match(/^#value\/(V\d\d|U\d\d)/);
 if(old){history.replaceState(null,'','#'+old[1]);document.getElementById(old[1])?.scrollIntoView()}
 else if(location.hash==='#overview'){history.replaceState(null,'',location.pathname)}
 else if(location.hash){document.getElementById(location.hash.slice(1))?.scrollIntoView()}
}
render();
