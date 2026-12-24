/* Pop-up search for the National Terminology Database, téarma.ie, on the subject pages taught through Irish (opened by yerra-tools.js).
   The answer opens on téarma.ie itself, in a small window beside the page (a new tab on a phone), so nothing is copied here. */
(function(){
var dir="en",word="",KEY="yerra-tearma",mem;try{mem=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){mem=[]}
YerraPop.add("tearma",{css:'form{margin:0}.rec{display:flex;flex-wrap:wrap;gap:8px}.more{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}.more a{display:grid;place-content:center;text-align:center;min-height:52px;padding:8px;border:2px solid var(--line);border-radius:11px;font-weight:600;line-height:1.3}.big{width:100%;min-height:52px;font-size:18px}',
start:function(b,A){var T=A.T,E=A.E;
 var sel=String(getSelection()).trim();if(sel&&sel.length<60&&!/\n/.test(sel)){word=sel;dir="ga"}
 b.innerHTML="<p>"+T("Look up the official Irish term for a word in your subject.","Aimsigh an téarma oifigiúil d'fhocal i d'ábhar.")+'</p><form><div class="seg"><button type="button" data-d="en">'+T("English to Irish","Béarla go Gaeilge")+'</button><button type="button" data-d="ga">'+T("Irish to English","Gaeilge go Béarla")+'</button></div><div class="r"><label>'+T("Word or phrase","Focal nó frása")+'<input data-w type="search" autocomplete="off" autocapitalize="off" value="'+E(word)+'"></label></div><button class="go big">'+T("Search téarma.ie","Cuardaigh ar téarma.ie")+'</button></form><p class="s err" role="status" style="margin:8px 0 12px"></p><div class="old"></div><h3>'+T("Not a subject term?","Ní téarma ábhair é?")+"</h3><p>"+T("Try the same word in a dictionary.","Bain triail as an bhfocal céanna i bhfoclóir.")+'</p><div class="more"><a data-f target="_blank" rel="noopener">foclóir.ie</a><a data-t target="_blank" rel="noopener">teanglann.ie</a></div><p class="s">'+T("Téarma.ie, foclóir.ie and teanglann.ie are made by Foras na Gaeilge and its partners. They open in their own window.","Is é Foras na Gaeilge agus a chomhpháirtithe a dhéanann téarma.ie, foclóir.ie agus teanglann.ie. Osclaíonn siad ina bhfuinneog féin.")+"</p>";
 var i=b.querySelector("[data-w]"),q=function(){return encodeURIComponent(i.value.trim().replace(/[\/\\?#%]+/g," ").replace(/\s+/g," ").trim())};
 var url=function(){return"https://www.tearma.ie/q/"+q()+"/"+dir+"/"};
 var draw=function(){b.querySelectorAll("[data-d]").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.d===dir)});
  b.querySelector("[data-f]").href=q()&&dir==="en"?"https://www.focloir.ie/"+T("en","ga")+"/dictionary/ei/"+q():"https://www.focloir.ie/"+T("en","ga")+"/";
  b.querySelector("[data-t]").href=q()?"https://www.teanglann.ie/"+T("en","ga")+"/"+(dir==="en"?"eid":"fgb")+"/"+q():"https://www.teanglann.ie/"+T("en","ga")+"/";
  b.querySelector(".old").innerHTML=mem.length?"<h3>"+T("Your last searches","Na cuardaigh dheireanacha")+'</h3><div class="rec" style="margin-bottom:16px">'+mem.map(function(m,k){return'<button type="button" data-m="'+k+'">'+E(m[0])+"</button>"}).join("")+"</div>":""};
 var out=function(){if(matchMedia("(max-width:700px)").matches){window.open(url(),"_blank","noopener");return}
  var h=Math.min(860,screen.availHeight-80),w=window.open(url(),"yerra-tearma","popup,width=620,height="+h+",left="+Math.max(0,screen.availWidth-660)+",top=30");if(w)w.focus();else b.querySelector(".err").innerHTML=T("Your browser blocked the window. ","Chuir do bhrabhsálaí bac ar an bhfuinneog. ")+'<a target="_blank" rel="noopener" href="'+E(url())+'">'+T("Open the answer in a new tab","Oscail an freagra i gcluaisín nua")+"</a>"};
 b.querySelector("form").onsubmit=function(e){e.preventDefault();var t=i.value.trim();word=t;b.querySelector(".err").textContent=q()?"":T("Type a word first.","Clóscríobh focal ar dtús.");if(!q()){i.focus();return}
  mem=[[t,dir]].concat(mem.filter(function(m){return m[0].toLowerCase()!==t.toLowerCase()})).slice(0,6);try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(x){}draw();out()};
 i.oninput=function(){word=i.value;draw()};
 b.onclick=function(e){var d=e.target.closest("[data-d]"),m=e.target.closest("[data-m]");if(d){dir=d.dataset.d;draw()}if(m){i.value=word=mem[m.dataset.m][0];dir=mem[m.dataset.m][1];draw();out()}};
 draw();if(!matchMedia("(pointer:coarse)").matches)i.focus({preventScroll:true})}});
})();
