/* Shared layout: progress bar, aurora, navigation, footer, back-to-top.
   Edit links here once and every page updates. */
(function(){
  var d=document,P=window.PORTFOLIO,p=P.person,s=P.social;
  var pages=[["index.html","Home"],["about.html","About"],["skills.html","Skills"],["projects.html","Projects"],["experience.html","Experience"],["achievements.html","Achievements"],["contact.html","Contact"]];
  var cur=location.pathname.split("/").pop()||"index.html";
  var links=pages.map(function(x){return '<li><a href="'+x[0]+'"'+(x[0]===cur?' aria-current="page"':"")+'>'+x[1]+'</a></li>'}).join("");
  var br=(p.brand||"HH’S"),bm=br.match(/^(.*?)([’']S)$/i),brand='<span class="brand-hh" aria-hidden="true"><i>'+(bm?bm[1]:br)+'</i>'+(bm?'<b>'+bm[2]+'</b>':'')+'</span>';

  var sprite='<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><linearGradient id="hhg" gradientUnits="userSpaceOnUse" x1="18" y1="15" x2="82" y2="85"><stop offset="0" stop-color="#A78BFA"/><stop offset=".62" stop-color="#A78BFA"/><stop offset="1" stop-color="#C8F169"/></linearGradient><symbol id="hh" viewBox="0 0 100 100"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24 20V80M50 20V80M76 20V80M24 38H50M50 62H76" stroke="url(#hhg)" stroke-width="10"/><path d="M24 20V80M50 20V80M76 20V80M24 38H50M50 62H76" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" transform="translate(-1.6 -1.6)"/></g></symbol></defs></svg>';
  var sg=(p.signature||"HH’Sohag"),sm=sg.match(/^(.*?)([’'])(.*)$/),sig='<span class="sig">'+(sm?'<i>'+sm[1]+'</i><b>'+sm[2]+'</b><em>'+sm[3]+'</em>':'<em>'+sg+'</em>')+'</span>';
  var mark='<svg class="logo-mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><use href="#hh"/></svg>';
  var top=sprite+'<div class="progress" aria-hidden="true"></div><div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>'+
  '<header class="nav"><nav class="wrap glass" aria-label="Main"><a class="logo" href="index.html" aria-label="'+p.name+', home">'+brand+'</a>'+
  '<ul class="links" id="links">'+links+'</ul><div class="nav-tools"><button class="icon-btn" id="theme" type="button" aria-label="Switch theme">☾</button>'+
  '<button class="icon-btn menu-btn" id="menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="links">☰</button></div></nav></header>';
  var soc=[["github","GitHub",s.github],["linkedin","LinkedIn",s.linkedin],["facebook","Facebook",s.facebook],["instagram","Instagram",s.instagram],["x","X",s.x],["email","Email",s.email&&"mailto:"+s.email]].filter(function(x){return x[2]})
    .map(function(x){return '<a href="'+x[2]+'" target="_blank" rel="noopener noreferrer">'+x[1]+'</a>'}).join("");
  var foot='<footer><div class="wrap foot"><div><a class="logo" href="index.html" aria-label="'+p.name+', home">'+brand+'</a><p>'+p.name+'<br>'+p.role+' · '+p.location+'</p></div>'+
  '<nav aria-label="Footer"><ul>'+pages.map(function(x){return '<li><a href="'+x[0]+'">'+x[1]+'</a></li>'}).join("")+'</ul></nav>'+
  '<div class="foot-r">'+(soc?'<div class="soc">'+soc+'</div>':'')+'</div></div><div class="wrap foot-bottom"><p class="copy">© '+new Date().getFullYear()+' Designed &amp; Developed by '+sig+'.</p></div></footer>'+
  '<button class="totop glass" id="totop" type="button" aria-label="Back to top">↑</button>';
  var sk=d.querySelector(".skip");(sk?sk.insertAdjacentHTML.bind(sk,"afterend"):d.body.insertAdjacentHTML.bind(d.body,"afterbegin"))(top);
  d.getElementById("main").insertAdjacentHTML("afterend",foot);
  var tt=d.getElementById("totop");
  tt.onclick=function(){scrollTo({top:0,behavior:"smooth"});d.getElementById("main").focus({preventScroll:true})};
  addEventListener("scroll",function(){tt.classList.toggle("show",scrollY>600)},{passive:true});
})();
