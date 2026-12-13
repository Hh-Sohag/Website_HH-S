/* Contact page: contact methods + accessible form validation.
   IMPORTANT: the form only sends anything if PORTFOLIO.contact.formEndpoint is set
   in js/data.js (or a public email is set, which enables a mailto: fallback).
   Without either, it validates and then tells the visitor plainly that nothing was sent. */
(function(){
  var d=document,P=window.PORTFOLIO,I=window.ICONS,PF=window.PF;
  var form=d.getElementById("contact-form");if(!form||!P||!I)return;
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
  var S=P.social||{},C=P.contact||{};

  /* ----- contact methods (real link when set, placeholder otherwise) ----- */
  var methods=[
    {id:"email",label:"Email",value:S.email,href:S.email&&"mailto:"+S.email,ph:"Email address coming soon"},
    {id:"github",label:"GitHub",value:S.github&&S.github.replace(/^https?:\/\/(www\.)?/,""),href:S.github,ph:"GitHub profile"},
    {id:"linkedin",label:"LinkedIn",value:S.linkedin&&"View profile",href:S.linkedin,ph:"LinkedIn link coming soon"},
    {id:"facebook",label:"Facebook",value:S.facebook&&"View profile",href:S.facebook,ph:"Facebook link coming soon"},
    {id:"instagram",label:"Instagram",value:S.instagram&&"View profile",href:S.instagram,ph:"Instagram link coming soon"},
    {id:"x",label:"X (Twitter)",value:S.x&&"View profile",href:S.x,ph:"X link coming soon"}
  ];
  var box=d.getElementById("ct-methods");
  if(box)box.innerHTML=methods.map(function(m){
    var inner='<span class="ct-ico">'+I.social[m.id]+'</span><span class="ct-txt"><b>'+esc(m.label)+'</b><span>'+esc(m.href?m.value:m.ph)+'</span></span>';
    return m.href
      ?'<li><a class="glass ct-card" href="'+esc(m.href)+'"'+(m.id==="email"?"":' target="_blank" rel="noopener noreferrer"')+'>'+inner+'</a></li>'
      :'<li><div class="ct-card is-ph" data-placeholder="'+m.id+'">'+inner+'</div></li>'}).join("");

  /* ----- setup note (visible until the form is configured) ----- */
  var note=d.getElementById("form-note");
  if(note&&(C.formEndpoint||(P.site&&P.site.showSetupNotes===false)))note.hidden=true;

  /* ----- validation ----- */
  var rules={
    name:function(v){return v.length<2?"Please enter your full name.":""},
    email:function(v){return !v?"Please enter your email address.":(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?"That doesn’t look like a valid email address.":"")},
    subject:function(v){return v.length<3?"Please add a short subject.":""},
    message:function(v){return v.length<10?"Your message is a little short. Please write at least 10 characters.":(v.length>2000?"Please keep your message under 2000 characters.":"")}
  };
  var status=d.getElementById("form-status"),btn=form.querySelector("button[type=submit]");
  function check(f){
    var el=form.elements[f],msg=rules[f](el.value.trim()),err=d.getElementById("err-"+f);
    err.textContent=msg;el.setAttribute("aria-invalid",msg?"true":"false");el.closest(".fld").classList.toggle("bad",!!msg);return !msg;
  }
  Object.keys(rules).forEach(function(f){
    var el=form.elements[f];
    el.addEventListener("blur",function(){if(el.value||el.dataset.touched)check(f);el.dataset.touched="1"});
    el.addEventListener("input",function(){if(el.getAttribute("aria-invalid")==="true")check(f)});
  });
  var cnt=d.getElementById("msg-count"),ta=form.elements.message;
  ta.addEventListener("input",function(){cnt.textContent=ta.value.length+" / 2000"});

  function say(type,html){status.className="form-status is-"+type;status.innerHTML=html;status.hidden=false}
  form.addEventListener("submit",function(e){
    e.preventDefault();status.hidden=true;
    var bad=Object.keys(rules).filter(function(f){return !check(f)});
    if(bad.length){form.elements[bad[0]].focus();say("err","Please fix the highlighted fields and try again.");return}
    if(form.elements._gotcha.value)return;            /* honeypot: bots only */
    var data={name:form.elements.name.value.trim(),email:form.elements.email.value.trim(),subject:form.elements.subject.value.trim(),message:form.elements.message.value.trim()};

    if(C.formEndpoint){
      btn.disabled=true;btn.setAttribute("aria-busy","true");
      fetch(C.formEndpoint,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data)})
        .then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);form.reset();cnt.textContent="0 / 2000";
          Object.keys(rules).forEach(function(f){form.elements[f].removeAttribute("aria-invalid")});
          say("ok","Thank you, "+esc(data.name.split(" ")[0])+". Your message has been sent.")})
        .catch(function(){say("err","Sorry, the message could not be sent. Please try again in a moment"+(S.email?" or email me directly at "+esc(S.email)+".":"."))})
        .then(function(){btn.disabled=false;btn.removeAttribute("aria-busy")});
    }else if(S.email){
      var body=data.message+"\n\n— "+data.name+" ("+data.email+")";
      location.href="mailto:"+S.email+"?subject="+encodeURIComponent(data.subject)+"&body="+encodeURIComponent(body);
      say("info","Opening your email app with your message filled in. Nothing is sent until you press send there.");
    }else{
      say("info","Your details look good, but <strong>this form isn’t connected to a sending service yet, so nothing was sent.</strong> Please reach out through GitHub for now.");
    }
  });
})();
