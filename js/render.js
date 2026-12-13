/* Renders data-driven sections for Home, Skills, Experience and Achievements,
   and exposes shared helpers on window.PF (used by projects.js too).
   Content comes from js/data.js. Must load BEFORE main.js so the
   scroll-reveal observer sees the elements created here. */
(function(){
  var d=document,P=window.PORTFOLIO,I=window.ICONS;if(!P||!I)return;
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
  var put=function(id,h){var e=d.getElementById(id);if(e)e.innerHTML=h;return e};
  var line=function(n){return I.line[n]||""};
  var ext=function(u){return /^https?:/i.test(u)?' target="_blank" rel="noopener noreferrer"':""};
  var catLabel=function(id){var c=(P.projectCategories||[]).filter(function(x){return x.id===id})[0];return c?c.label:id};

  /* ----- shared: project card (Home + Projects page) ----- */
  function projectCard(p){
    var media=p.image
      ?'<img src="'+esc(p.image)+'" alt="'+esc(p.imageAlt||p.title+" preview")+'" width="1200" height="750" loading="lazy" decoding="async">'
      :'<div class="proj-ph" aria-hidden="true">'+line("image")+'<span>Preview image</span></div>';
    var badge=p.placeholder?'<span class="badge-ph">Placeholder</span>':(p.featured?'<span class="badge-ft">Featured</span>':"");
    var live=p.live
      ?'<a class="btn primary sm" href="'+esc(p.live)+'"'+ext(p.live)+' aria-label="Live demo of '+esc(p.title)+'">Live Demo '+line("external")+'</a>'
      :'<span class="btn ghost sm is-off" aria-disabled="true">'+(p.placeholder?"Add demo link":"Live demo soon")+'</span>';
    var repo=p.repo
      ?'<a class="btn ghost sm" href="'+esc(p.repo)+'"'+ext(p.repo)+' aria-label="GitHub repository of '+esc(p.title)+'">'+I.social.github+' GitHub</a>'
      :'<span class="btn ghost sm is-off" aria-disabled="true">'+(p.placeholder?"Add repository":"Repository soon")+'</span>';
    return '<article class="glass proj-card rv'+(p.placeholder?' is-ph':'')+'" data-cat="'+esc(p.category)+'">'+
      '<div class="proj-media">'+media+'</div><div class="proj-body">'+
      '<div class="proj-meta"><span class="chip">'+esc(catLabel(p.category))+'</span>'+badge+'</div>'+
      '<h3>'+esc(p.title)+'</h3><p>'+esc(p.desc)+'</p>'+
      '<ul class="tags" aria-label="Technologies used">'+(p.tech||[]).map(function(t){return'<li class="chip">'+esc(t)+'</li>'}).join("")+'</ul>'+
      '<div class="proj-actions">'+live+repo+'</div></div></article>';
  }
  window.PF={esc:esc,put:put,projectCard:projectCard,catLabel:catLabel};

  /* ----- skill lookup (id -> item) ----- */
  var skillById={};(P.skills||[]).forEach(function(c){c.items.forEach(function(it){skillById[it.id]=it})});
  var logo=function(icon){var t=I.tech[icon];return t?t[1]:(I.line[icon]||"")};
  function skillCard(it,learning){
    return '<li class="glass sk-card rv"><div class="sk-top"><span class="sk-logo'+(I.tech[it.icon]?"":" is-line")+'">'+logo(it.icon)+'</span><h3>'+esc(it.name)+'</h3></div><p>'+esc(it.text)+'</p>'+(learning?'<span class="badge-now"><i aria-hidden="true"></i>Learning</span>':'')+'</li>';
  }

  /* ----- HOME ----- */
  var H=P.home||{};
  if(d.getElementById("home-about")){
    put("home-about",(H.aboutPreview||[]).map(function(t){return"<p>"+esc(t)+"</p>"}).join(""));
    put("home-facts",(H.facts||[]).map(function(f){return'<div><dt>'+esc(f.label)+'</dt><dd>'+esc(f.value)+'</dd></div>'}).join(""));
  }
  put("home-skills",(H.featuredSkills||[]).map(function(id){var it=skillById[id];if(!it)return"";
    return '<li class="glass mini rv"><span class="sk-logo'+(I.tech[it.icon]?"":" is-line")+'">'+logo(it.icon)+'</span><span class="mini-n">'+esc(it.name)+'</span></li>'}).join(""));
  var fp=d.getElementById("featured");
  if(fp){var list=(P.projects||[]).slice().sort(function(a,b){return (b.featured?1:0)-(a.featured?1:0)}).slice(0,H.featuredProjectCount||3);
    fp.innerHTML=list.map(projectCard).join("")}
  put("home-focus",(P.about&&P.about.exploring||[]).map(function(x,i){
    return '<article class="glass ex-card rv"><span class="ex-n" aria-hidden="true">0'+(i+1)+'</span><h3>'+esc(x.title)+'</h3><p>'+esc(x.text)+'</p><div class="tags">'+x.tags.map(function(t){return'<span class="chip">'+esc(t)+'</span>'}).join("")+'</div></article>'}).join(""));

  /* ----- SKILLS ----- */
  put("sk-root",(P.skills||[]).map(function(c,i){
    return '<section class="cat" id="cat-'+esc(c.id)+'" aria-labelledby="h-'+esc(c.id)+'"><div class="wrap cat-split">'+
      '<header class="cat-head rv"><span class="cat-n" aria-hidden="true">0'+(i+1)+'</span><h2 id="h-'+esc(c.id)+'">'+esc(c.title)+'</h2><p class="lead">'+esc(c.blurb)+'</p></header>'+
      '<ul class="sk-grid">'+c.items.map(function(it){return skillCard(it,c.learning)}).join("")+'</ul></div></section>'}).join(""));
  var sn=d.getElementById("sk-note");if(sn)sn.textContent=P.skillsNote||"";

  /* ----- EXPERIENCE ----- */
  put("xp-list",(P.experience||[]).map(function(x){
    var link=x.link?'<a class="xp-link" href="'+esc(x.link)+'"'+ext(x.link)+'>'+esc(x.place)+' '+line("external")+'</a>':(x.place?'<span class="xp-place">'+esc(x.place)+'</span>':"");
    return '<li class="xp-item rv"><div class="xp-when"><span>'+esc(x.period)+'</span></div><div class="glass xp-card"><span class="xp-kind">'+esc(x.kind)+'</span><h3>'+esc(x.title)+'</h3>'+link+'<p>'+esc(x.text)+'</p></div></li>'}).join(""));
  var xn=d.getElementById("xp-note");if(xn)xn.textContent=P.experienceNote||"";

  /* ----- ACHIEVEMENTS ----- */
  put("ach-root",(P.achievements||[]).map(function(s,i){
    return '<section class="ach-sec" id="ach-'+esc(s.id)+'" aria-labelledby="ah-'+esc(s.id)+'"><div class="wrap">'+
      '<header class="ach-head rv"><span class="ico">'+line(s.icon)+'</span><div><h2 id="ah-'+esc(s.id)+'">'+esc(s.title)+'</h2><p class="lead">'+esc(s.blurb)+'</p></div></header>'+
      '<div class="ach-grid">'+s.items.map(function(it){
        if(it.placeholder)return '<article class="ach-card is-ph rv"><span class="ph-plus" aria-hidden="true">'+line("plus")+'</span><span class="badge-ph">Placeholder</span><h3>'+esc(it.title)+'</h3><p>'+esc(it.text)+'</p></article>';
        return '<article class="glass ach-card rv">'+(it.meta?'<span class="ach-meta">'+esc(it.meta)+'</span>':"")+'<h3>'+esc(it.title)+'</h3><p>'+esc(it.text)+'</p>'+
          (it.link?'<a class="xp-link" href="'+esc(it.link)+'"'+ext(it.link)+'>'+esc(it.linkLabel||"Open")+' '+line("external")+'</a>':"")+'</article>'}).join("")+
      '</div></div></section>'}).join(""));
})();
