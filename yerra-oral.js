/* Links the French, German, Irish and Russian pages to oral-practice/: a card on each home screen, and a line under the
   topics listed below. Each entry is page topic: oral-practice topic. */
(()=>{"use strict";
if(window.__yerraOral)return;window.__yerraOral=1;
const app=document.getElementById("app");if(!app)return;
const src=(document.currentScript||{}).src||location.origin+"/",path=location.pathname,jc=/junior-cycle/.test(path),l=/french/.test(path)?"fr":/german/.test(path)?"de":/russian/.test(path)?"ru":"ga";
const LC={fr:{famille:"famille",ville:"ville",lycee:"lycee",loisirs:"loisirs",avenir:"avenir",environnement:"monde",societe:"monde",technologie:"monde"},
de:{familie:"familie",wohnort:"wohnort",schule:"schule",freizeit:"freizeit",zukunft:"zukunft",rollenspiel:"jacke",umwelt:"welt",gesellschaft:"welt",technik:"welt"},
ga:{failtiu:"failtiu",mefein:"mefein",ceantar:"ceantar",scoil:"scoil",caitheamh:"caitheamh",todhchai:"todhchai",gaeilge:"gaeilge",timpeallacht:"saol",fadhbanna:"saol",teicneolaiocht:"saol"},
ru:{semya:"semya",dom:"dom",shkola:"shkola",otdykh:"otdykh",byt:"kultura",iskusstvo:"kultura",temy:"mir"}};
const JC={fr:{oral:"",parler:"",famille:"moi",personnes:"moi",ecole:"ecole",college:"ecole",loisirs:"loisirs",passe:"loisirs",maison:"ville",ville:"ville",meteo:"ville",vacances:"vacances"},
de:{oral:"",familie:"ich",tiere:"ich",aussehen:"ich",schule:"schule",freizeit:"freizeit",haus:"stadt",stadt:"stadt",wetter:"stadt",ferien:"ferien"},
ga:{oral:"",labhairt:"",comhra:"",mefein:"mefein","me-fein":"mefein",scoil:"scoil",caitheamh:"caitheamh","caitheamh-aimsire":"caitheamh",ceantar:"ceantar",saoire:"saoire"}};
const WHERE=(jc?JC:LC)[l],isGa=()=>/^ga/i.test(document.documentElement.lang||""),P=(e,g)=>isGa()?g:e;
const to=h=>new URL("oral-practice/?l="+l+(jc?"&y=jc":"")+(isGa()?"&ga":"")+(h?"#"+h:""),src).href;
const css=document.createElement("style");css.textContent=`.yo-home,.yo-home:hover{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;margin:18px 0;padding:18px 22px;border-radius:16px;background:#0e2a4a;color:#fff;text-decoration:none}.yo-home>span{flex:1 1 240px}.yo-home b{display:block;font-size:24px;line-height:1.2;margin-bottom:6px}.yo-home i{display:inline-flex;align-items:center;min-height:46px;margin-top:14px;padding:4px 18px;border-radius:12px;background:#ffc83d;color:#1b1503;font-weight:700;font-style:normal}.yo-home svg{flex:none;width:200px;max-width:100%;height:auto;margin:0 auto}
.yo-line{margin:26px 0 4px}.yo-line a{display:inline-flex;align-items:center;min-height:48px;padding:8px 18px;border-radius:12px;background:#0e2a4a;color:#fff;font-weight:600;line-height:1.3;text-decoration:none}.yo-line a:hover{background:#1d4e89}.yo-home:focus-visible,.yo-line a:focus-visible{outline:3px solid #ffc83d;outline-offset:3px}
@media print{.yo-home,.yo-line{display:none!important}}`;document.head.append(css);
const ART='<svg viewBox="0 0 200 130" aria-hidden="true"><path d="M22 8h84a16 16 0 0 1 16 16v32a16 16 0 0 1-16 16H52L30 92V72h-8A16 16 0 0 1 6 56V24A16 16 0 0 1 22 8z" fill="#8fc1ff"/><path d="M53 33c0-15 23-14 23 0 0 9-11 9-11 18" fill="none" stroke="#0e2a4a" stroke-width="7" stroke-linecap="round"/><circle cx="65" cy="62" r="4.500" fill="#0e2a4a"/><rect x="142" y="34" width="28" height="52" rx="14" fill="#ff8a80"/><path d="M132 68a24 24 0 0 0 48 0M156 93v20M140 115h32" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>';
function add(){const id=decodeURIComponent(location.hash.slice(1)).split("/")[0],old=app.querySelector(".yo-home"),g=isGa()?"ga":"en";
 if(old&&old.dataset.g!==g)old.remove();
 if(!id||id==="cba"||id==="aac"){if(app.querySelector(".yo-home"))return;const s=app.querySelector(".start"),m=app.querySelector("main.wrap:not(.tpc)");if(!s&&!(m&&m.querySelector(".glance")))return;
  const a=document.createElement("a");a.className="yo-home";a.dataset.g=g;a.href=to();a.innerHTML=ART+`<span><b>${P("Oral practice","Cleachtadh don scrúdú cainte")}</b>${P("Hear a question, answer against the clock, then play yourself back and compare with a sample answer.","Éist le ceist, freagair in aghaidh an chloig, ansin éist leat féin agus déan comparáid le freagra samplach.")}<br><i>${P("Start talking","Tosaigh ag caint")}</i></span>`;
  if(s)s.after(a);else{const c=m.querySelector(".ycba");c?c.before(a):m.querySelector(".glance").before(a)}return}
 const pn=app.querySelector("nav.pn");if(!pn||app.querySelector(".yo-line")||!Object.hasOwn(WHERE,id))return;
 const d=document.createElement("div");d.className="yo-line";d.innerHTML=`<a href="${to(WHERE[id])}">${P("Practise this aloud: oral questions","Cleacht é seo os ard: ceisteanna cainte")}</a>`;pn.before(d)}
new MutationObserver(add).observe(app,{childList:true,subtree:true});addEventListener("hashchange",()=>setTimeout(add));add()})();
