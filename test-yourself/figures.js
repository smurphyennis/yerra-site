/* The three figures, drawn as thick rounded lines: tapping, jumping and standing on one leg, each with a yellow phone. */
const FIG=(()=>{
const S="#7f2140",K="#e9b48f",L="#2b3a55",B="#fff",H="#3b2219";
const ln=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const phone=(x,y,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-8" y="-13" width="16" height="26" rx="3.5" fill="#1d1418"/><rect x="-5.5" y="-10" width="11" height="20" rx="1.5" fill="#ffc83d"/></g>`;
const head=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="${K}"/><path d="M${x-13} ${y-1}a13 13 0 0 1 26 0q-7-7-13-6t-13 6z" fill="${H}"/>`;
const top=(x,y)=>ln(`M${x} ${y}V${y+38}`,S,25)+head(x,y-25)+ln(`M${x-14} ${y}L${x-19} ${y+20}L${x-5} ${y+18}`,S,8)+ln(`M${x+14} ${y}L${x+19} ${y+20}L${x+5} ${y+18}`,S,8)+phone(x,y+14)+`<circle cx="${x-9}" cy="${y+17}" r="4.5" fill="${K}"/><circle cx="${x+9}" cy="${y+17}" r="4.5" fill="${K}"/>`;
const shoe=(x,y,a=0)=>`<rect x="${x-6}" y="${y-4}" width="19" height="9" rx="4.5" fill="${B}" stroke="#1d1418" stroke-width="1.5" transform="rotate(${a} ${x} ${y})"/>`;
const wrap=(b,s)=>`<svg viewBox="0 0 200 180" aria-hidden="true">${b}<ellipse cx="100" cy="168" rx="${s}" ry="5" fill="#0002"/>`;
return{
react:()=>wrap("",52)+`<rect x="62" y="16" width="76" height="140" rx="13" fill="#1d1418"/><rect x="69" y="25" width="62" height="122" rx="6" fill="#17713b"/><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><circle cx="100" cy="80" r="13"/><path d="M100 56v-9M124 80h7M76 80h-6M117 63l6-6M83 63l-6-6"/></g>`+ln("M150 176L128 126L104 86",K,17)+ln("M172 178L146 150",S,30)+"</svg>",
jump:()=>wrap("",22)+ln("M30 168H170","#0003",2)+`<g class="hop">`+ln("M94 90L90 116L93 138",L,13)+ln("M106 90L110 116L107 138",L,13)+shoe(92,143,38)+shoe(106,143,38)+top(100,50)+`</g><g stroke="#b03a5b" stroke-width="3" stroke-linecap="round" fill="none"><path d="M158 162V84M150 94l8-10 8 10M150 162h16"/></g></svg>`,
bal:()=>wrap("",26)+`<g class="swy">`+ln("M95 98L95 130L95 160",L,13)+shoe(95,163)+ln("M105 98L122 122L108 142",L,13)+shoe(104,147,50)+top(100,58)+`</g>`+ln("M62 40q-10 30 0 60M138 40q10 30 0 60","#b03a5b",3)+"</svg>"};
})();
