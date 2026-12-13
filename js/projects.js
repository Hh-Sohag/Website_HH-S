/* Projects page: renders project cards from PORTFOLIO.projects (js/data.js)
   and wires up the category filter. Load after render.js, before main.js. */
(function(){
  var d=document,P=window.PORTFOLIO,PF=window.PF,grid=d.getElementById("proj-grid");
  if(!grid||!P||!PF)return;
  var bar=d.getElementById("proj-filters"),empty=d.getElementById("proj-empty"),status=d.getElementById("proj-status");
  var projects=P.projects||[],cats=P.projectCategories||[];
  grid.innerHTML=projects.map(PF.projectCard).join("");
  var count=function(id){return id==="all"?projects.length:projects.filter(function(p){return p.category===id}).length};
  bar.innerHTML=cats.map(function(c,i){
    return '<button type="button" class="filter" data-filter="'+PF.esc(c.id)+'" aria-pressed="'+(i===0)+'">'+PF.esc(c.label)+' <span class="n">'+count(c.id)+'</span></button>'}).join("");
  function apply(id){
    var shown=0;
    [].forEach.call(grid.children,function(card){
      var ok=id==="all"||card.dataset.cat===id;card.hidden=!ok;if(ok){shown++;card.classList.add("in")}});
    [].forEach.call(bar.children,function(b){b.setAttribute("aria-pressed",b.dataset.filter===id)});
    empty.hidden=shown>0;
    if(status)status.textContent=shown+(shown===1?" project":" projects")+" shown";
  }
  bar.addEventListener("click",function(e){var b=e.target.closest(".filter");if(b)apply(b.dataset.filter)});
  apply("all");
})();
