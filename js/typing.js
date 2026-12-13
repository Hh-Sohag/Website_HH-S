/* Typewriter hero heading. Text comes from PORTFOLIO.person.typing in js/data.js.
   Every character exists in the layout from the start (just transparent), so the
   heading never changes size or wraps differently while typing. */
(function(){
  var T=((window.PORTFOLIO||{}).person||{}).typing,el=document.getElementById("typing");
  if(!el||!T)return;
  var vis=el.querySelector(".tt"),chars=[],n=0,dir=1,timer=0,active=false;
  var caret=document.createElement("span");caret.className="caret";caret.setAttribute("aria-hidden","true");
  el.setAttribute("aria-label",T.before+T.name+T.after);vis.textContent="";
  function add(text,host,color){for(var i=0;i<text.length;i++){var s=document.createElement("span");s.className="c";s.textContent=text.charAt(i);if(color)s.style.color=color(i,text.length);host.appendChild(s);chars.push(s)}}
  var nm=document.createElement("span");nm.className="nm";
  add(T.before,vis);vis.appendChild(nm);add(T.name,nm);add(T.after,vis);
  var total=chars.length;
  function place(){if(n===0)vis.insertBefore(caret,vis.firstChild);else chars[n-1].after(caret)}
  function step(){
    if(!active)return;
    if(dir===1){
      if(n<total){chars[n].classList.add("on");n++;place();el.classList.add("busy");
        var ch=chars[n-1].textContent;timer=setTimeout(step,ch===","?320:ch===" "?105:64+Math.random()*40)}
      else{el.classList.remove("busy");dir=-1;timer=setTimeout(step,2400)}
    }else{
      if(n>0){n--;chars[n].classList.remove("on");place();el.classList.add("busy");timer=setTimeout(step,26)}
      else{el.classList.remove("busy");dir=1;timer=setTimeout(step,650)}
    }
  }
  function play(){if(active)return;active=true;timer=setTimeout(step,n?120:700)}
  function stop(){active=false;clearTimeout(timer)}
  function showAll(){stop();chars.forEach(function(c){c.classList.add("on")});n=total;el.classList.add("static","busy");place()}
  var mq=matchMedia("(prefers-reduced-motion: reduce)");
  if(mq.matches){showAll();return}
  place();
  mq.addEventListener&&mq.addEventListener("change",function(e){if(e.matches)showAll()});
  new IntersectionObserver(function(e){e[0].isIntersecting&&!document.hidden?play():stop()}).observe(el);
  document.addEventListener("visibilitychange",function(){document.hidden?stop():play()});
})();
