/* A quiet Christmas look for the front page: slow snow behind the content and a holly sprig by the title.
   Shows from 1 December to 6 January (Irish time), then switches itself off. */
{
const d=new Date(new Date().toLocaleString("en-US",{timeZone:"Europe/Dublin"})),mo=d.getMonth(),dy=d.getDate();
const on=mo===11||(mo===0&&dy<=6)||/[?&]xmas/.test(location.search);
if(on){
const doc=document;
const st=doc.createElement("style");st.textContent=`
.snow{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden}
main{position:relative;z-index:1}
.snow i{position:absolute;top:-12px;border-radius:50%;background:#fff;opacity:var(--o);width:var(--s);height:var(--s);left:var(--x);animation:fall var(--t) linear var(--d) infinite}
@keyframes fall{to{transform:translate(var(--w),105vh)}}
@media(prefers-reduced-motion:reduce){.snow i{animation:none;top:var(--y)}}
.holly{display:inline-block;width:.62em;height:.62em;margin-left:.18em;vertical-align:.08em}
body{background-image:radial-gradient(ellipse 70% 40% at 50% 0,#ffc83d14,#0000 70%);background-repeat:no-repeat}
`;doc.head.append(st);
const s=doc.createElement("div");s.className="snow";s.setAttribute("aria-hidden","true");
const n=innerWidth<640?18:34;let h="";
for(let i=0;i<n;i++){const r=Math.random;h+=`<i style="--x:${(r()*100).toFixed(1)}%;--y:${(r()*100).toFixed(1)}%;--s:${(2+r()*3.5).toFixed(1)}px;--o:${(.18+r()*.32).toFixed(2)};--t:${(14+r()*16).toFixed(1)}s;--d:-${(r()*30).toFixed(1)}s;--w:${(r()*60-30).toFixed(0)}px"></i>`}
s.innerHTML=h;doc.body.prepend(s);
const t=doc.querySelector("h1");
if(t)t.insertAdjacentHTML("beforeend",`<svg class="holly" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 22C14 10 6 12 2 8c3 6-1 9 3 13 3-3 7 2 15 1z" fill="#2f8a4c"/><path d="M20 22c6-12 14-10 18-14-3 6 1 9-3 13-3-3-7 2-15 1z" fill="#3aa05a"/><circle cx="16" cy="26" r="4.2" fill="#d9363e"/><circle cx="24" cy="26" r="4.2" fill="#e5484d"/><circle cx="20" cy="31" r="4.2" fill="#c62f37"/><circle cx="15" cy="24.6" r="1.2" fill="#fff" opacity=".6"/></svg>`);
}
}
