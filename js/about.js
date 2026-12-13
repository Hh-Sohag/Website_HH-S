/* About page: renders list content from PORTFOLIO.about (js/data.js).
   Icons come from js/icons.js. Must load before main.js so the scroll-reveal
   observer sees the new elements. */
(function(){
  var d=document,P=window.PORTFOLIO,I=window.ICONS,A=P&&P.about;if(!A||!I)return;
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var put=function(id,h){var e=d.getElementById(id);if(e)e.innerHTML=h};
  var tl=function(list){return list.map(function(j,i){return'<li class="tl rv"><div class="glass tl-card"><span class="tl-n">0'+(i+1)+'</span><h3>'+esc(j.title)+'</h3><p>'+esc(j.text)+'</p></div></li>'}).join("")};

  put("ab-intro",A.intro.map(function(p){return"<p>"+esc(p)+"</p>"}).join(""));
  put("ab-loc",esc(P.person.location));
  if(A.background){
    put("ab-bg-text",A.background.text.map(function(p){return"<p>"+esc(p)+"</p>"}).join(""));
    put("ab-bg-facts",A.background.facts.map(function(f){return'<div><dt>'+esc(f.label)+'</dt><dd>'+esc(f.value)+'</dd></div>'}).join(""));
  }
  put("ab-edu",tl(A.educationJourney||[]));
  put("ab-techj",tl(A.technologyJourney||[]));
  put("ab-do",A.do.map(function(x){return'<article class="glass do-card rv"><span class="ico">'+(I.line[x.icon]||"")+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p></article>'}).join(""));
  put("ab-focus",(A.focusAreas||[]).map(function(x){return'<article class="glass focus-card rv"><span class="ico">'+(I.line[x.icon]||"")+'</span><h3>'+esc(x.title)+'</h3><p class="focus-lead">'+esc(x.text)+'</p><ul>'+x.points.map(function(p){return'<li>'+esc(p)+'</li>'}).join("")+'</ul></article>'}).join(""));
  put("ab-tech",A.tech.map(function(id){var t=I.tech[id]||[id,""];return'<li class="glass tech rv">'+t[1]+'<span>'+esc(t[0])+'</span></li>'}).join(""));
  put("ab-interests",(A.interests||[]).map(function(t){return'<li class="chip">'+esc(t)+'</li>'}).join(""));
  put("ab-explore",A.exploring.map(function(x,i){return'<article class="glass ex-card rv"><span class="ex-n" aria-hidden="true">0'+(i+1)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p><div class="tags">'+x.tags.map(function(t){return'<span class="chip">'+esc(t)+'</span>'}).join("")+'</div></article>'}).join(""));
  put("ab-quote",esc(A.quote.text).replace(/\*(.+?)\*/g,"<em>$1</em>"));
  put("ab-quote-by",esc(A.quote.by));
  put("ab-vision",esc(A.vision.text));
  var cta=d.getElementById("ab-cta");if(cta&&A.vision.cta)cta.textContent=A.vision.cta;
})();
