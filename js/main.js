(function(){
  var d=document,r=d.documentElement,P=window.PORTFOLIO,p=P.person;
  /* theme */
  var tb=d.getElementById("theme"),set=function(t){r.dataset.theme=t;try{localStorage.setItem("theme",t)}catch(e){}tb.textContent=t==="dark"?"☾":"☀";tb.setAttribute("aria-label","Switch to "+(t==="dark"?"light":"dark")+" theme")};
  set(r.dataset.theme||"dark");tb.onclick=function(){set(r.dataset.theme==="dark"?"light":"dark")};
  /* menu */
  var mb=d.getElementById("menu"),ln=d.getElementById("links");
  mb.onclick=function(){var o=ln.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
  ln.addEventListener("click",function(e){if(e.target.closest("a")){ln.classList.remove("open");mb.setAttribute("aria-expanded",false)}});
  d.addEventListener("keydown",function(e){if(e.key==="Escape"){ln.classList.remove("open");mb.setAttribute("aria-expanded",false)}});
  /* content from data.js (simple text bindings; lists are rendered by render.js / about.js / projects.js) */
  d.querySelectorAll("[data-b]").forEach(function(el){var v=p[el.dataset.b];if(v)el.textContent=v;else if(el.dataset.hideEmpty!==undefined)el.hidden=true});
  /* profile photo: if the image is missing, fall back to the editable placeholder avatar */
  d.querySelectorAll("#avatar").forEach(function(av){
    av.addEventListener("error",function(){var pic=av.closest("picture");if(pic)pic.querySelectorAll("source").forEach(function(s){s.remove()});av.src="assets/images/avatar.svg"},{once:true});
    if(p.avatar&&av.getAttribute("src")!==p.avatar)av.src=p.avatar});
  /* CV button: only shown when a CV file is configured */
  var cv=d.getElementById("cv");if(cv){if(p.cv)cv.href=p.cv;else cv.hidden=true}
  /* hide setup notes when switched off */
  if(P.site&&P.site.showSetupNotes===false)d.querySelectorAll(".setup-note").forEach(function(n){n.hidden=true});
  /* reveal */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15});
  d.querySelectorAll(".rv").forEach(function(el,i){el.style.setProperty("--d",(i%3)*.08+"s");io.observe(el)});
  /* progress */
  var bar=d.querySelector(".progress"),tk=false;
  addEventListener("scroll",function(){if(tk)return;tk=true;requestAnimationFrame(function(){var h=r.scrollHeight-innerHeight;bar.style.transform="scaleX("+(h>0?scrollY/h:0)+")";tk=false})},{passive:true});
  /* load sequence + pause offscreen */
  requestAnimationFrame(function(){r.classList.add("load")});
  var hero=d.querySelector(".hero");if(hero){new IntersectionObserver(function(e){hero.classList.toggle("pause",!e[0].isIntersecting)}).observe(hero);
  d.addEventListener("visibilitychange",function(){hero.classList.toggle("pause",d.hidden)})}
  d.addEventListener("click",function(e){if(!e.target.closest(".nav")){ln.classList.remove("open");mb.setAttribute("aria-expanded",false)}});
})();
