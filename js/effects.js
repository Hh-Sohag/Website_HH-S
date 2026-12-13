(function(){
  var fine=matchMedia("(hover:hover) and (pointer:fine)").matches,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  if(!fine||calm)return;
  if(document.querySelector(".stage"))(function(){
  /* hero parallax: each layer moves by its own depth */
  var st=document.querySelector(".stage"),sc=st.querySelector(".scene"),ls=[].slice.call(sc.querySelectorAll(".l")),mc=st.querySelector(".main-card");
  var tx=0,ty=0,cx=0,cy=0,run=false;
  addEventListener("mousemove",function(e){var b=st.getBoundingClientRect();tx=(e.clientX-(b.left+b.width/2))/innerWidth*2;ty=(e.clientY-(b.top+b.height/2))/innerHeight*2;
    var m=mc.getBoundingClientRect();mc.style.setProperty("--mx",(e.clientX-m.left)+"px");mc.style.setProperty("--my",(e.clientY-m.top)+"px");if(!run){run=true;requestAnimationFrame(tick)}},{passive:true});
  function tick(){cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;
    sc.style.setProperty("--rx",(-cy*6).toFixed(2)+"deg");sc.style.setProperty("--ry",(cx*8).toFixed(2)+"deg");
    ls.forEach(function(l){var z=parseFloat(getComputedStyle(l).getPropertyValue("--z"))||0;l.style.setProperty("--px",(cx*z*.12).toFixed(1)+"px");l.style.setProperty("--py",(cy*z*.12).toFixed(1)+"px")});
    if(Math.abs(tx-cx)>.001||Math.abs(ty-cy)>.001)requestAnimationFrame(tick);else run=false}
})();
  /* card tilt */
  document.addEventListener("pointermove",function(e){var c=e.target.closest&&e.target.closest("[data-tilt]");if(!c)return;var b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
    c.style.transform="rotateX("+((.5-y)*14)+"deg) rotateY("+((x-.5)*14)+"deg)";c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%")});
  document.addEventListener("pointerout",function(e){var c=e.target.closest&&e.target.closest("[data-tilt]");if(c&&!c.contains(e.relatedTarget))c.style.transform=""});
  /* magnetic buttons */
  document.querySelectorAll(".btn").forEach(function(b){b.addEventListener("pointermove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.18)+"px,"+((e.clientY-r.top-r.height/2)*.25)+"px)"});b.addEventListener("pointerleave",function(){b.style.transform=""})});
})();
