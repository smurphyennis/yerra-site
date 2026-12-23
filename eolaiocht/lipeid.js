// Built from /mnt/project-files/jc-science-labels/ (diagrams.js + engine.js) by build.py
// Labelled science diagrams (Gaeilge first). One entry per diagram:
// k: id, t: [title ga, en], tp: topic ids that show it, w/h: drawing size, art: SVG,
// p: parts [x, y, side ("L"/"R"), ga, en, note ga, note en, other Irish names a schoolbook may use]
// Terms: téarma.ie, foclóir.ie and the COGG Irish-medium biology textbook; the older names used elsewhere on the site are kept in the last field.
const LIPEID_D=[
{k:"micreascop",t:["Micreascóp","Microscope"],tp:["saotharlann","an-chill"],w:400,h:440,art:`
<path d="M178 372L148 262h48z" fill="#ffe58a" opacity=".75"/>
<path d="M190 92C300 78 338 150 334 245C332 310 318 350 300 402" fill="none" stroke="#24343a" stroke-width="42" stroke-linecap="round"/><path d="M190 92C300 78 338 150 334 245C332 310 318 350 300 402" fill="none" stroke="#5e8fa3" stroke-width="36" stroke-linecap="round"/>
<rect x="84" y="398" width="256" height="30" rx="10" fill="#3f6b7c" stroke="#24343a" stroke-width="3"/>
<rect x="150" y="52" width="44" height="104" rx="4" fill="#dfe9ec" stroke="#24343a" stroke-width="3"/><rect x="144" y="16" width="56" height="42" rx="6" fill="#2b3b42" stroke="#24343a" stroke-width="3"/><path d="M152 28h40" stroke="#7f98a2" stroke-width="3"/>
<path d="M138 154h68l-10 26h-48z" fill="#8a9aa1" stroke="#24343a" stroke-width="3"/>
<g stroke="#24343a" stroke-width="3"><path d="M192 176l24 28-14 12-24-28z" fill="#c9a24b"/><rect x="160" y="180" width="24" height="42" rx="3" fill="#e4bb55"/></g><rect x="165" y="222" width="14" height="6" fill="#9fd3ea" stroke="#24343a" stroke-width="2"/>
<rect x="86" y="246" width="216" height="15" rx="4" fill="#2b3b42" stroke="#24343a" stroke-width="2"/>
<rect x="112" y="238" width="122" height="8" fill="#a9dcf2" stroke="#24343a" stroke-width="2"/><path d="M250 246c0-18-20-18-34-10" fill="none" stroke="#c62f2f" stroke-width="6" stroke-linecap="round"/>
<rect x="142" y="262" width="60" height="16" rx="3" fill="#8a9aa1" stroke="#24343a" stroke-width="3"/>
<path d="M146 398v-24a26 18 0 0 1 52 0v24z" fill="#ffd43b" stroke="#24343a" stroke-width="3"/>
<circle cx="322" cy="292" r="26" fill="#2b3b42" stroke="#24343a" stroke-width="3"/><circle cx="322" cy="292" r="17" fill="none" stroke="#7f98a2" stroke-width="3" stroke-dasharray="4 4"/><circle cx="312" cy="348" r="16" fill="#2b3b42" stroke="#24343a" stroke-width="3"/><circle cx="312" cy="348" r="9" fill="none" stroke="#7f98a2" stroke-width="3" stroke-dasharray="3 3"/>`,
p:[[160,36,"L","Súilphíosa","Eyepiece","An lionsa a mbreathnaíonn tú tríd.","The lens you look through.",["lionsa súilphíosa"]],
[156,166,"L","Srónphíosa","Nosepiece","Coinníonn sé na réadlionsaí. Casann tú é chun lionsa eile a roghnú.","Holds the objective lenses. You turn it to choose another lens."],
[172,206,"L","Réadlionsa","Objective lens","An lionsa atá gar don sleamhnán. Méadaíonn sé an íomhá.","The lens close to the slide. It magnifies the image.",["lionsa oibiachta"]],
[122,242,"L","Sleamhnán","Slide","Píosa tanaí gloine a gcuirtear an sampla air.","A thin piece of glass that holds the sample.",["sleamhnán micreascóip"]],
[152,272,"L","Seallspiara","Diaphragm","Athraíonn sé an méid solais a théann tríd an sampla.","Changes how much light goes through the sample."],
[172,380,"L","Lampa","Lamp","Tugann sé solas a théann suas tríd an sampla.","Gives light that shines up through the sample.",["foinse solais"]],
[318,160,"R","Lámh","Arm","Beir greim anseo agus an micreascóp á iompar agat.","Hold it here when you carry the microscope.",["géag"]],
[242,234,"R","Fáiscín","Stage clip","Coinníonn sé an sleamhnán ina áit.","Holds the slide in place."],
[288,254,"R","Stáitse","Stage","An t-ardán a leagtar an sleamhnán air.","The platform the slide sits on."],
[330,296,"R","Roth garbhfhócais","Coarse focus wheel","Bogann sé an stáitse go tapa chun an íomhá a aimsiú. Úsáid é ar dtús.","Moves the stage quickly to find the image. Use it first."],
[314,348,"R","Roth mínfhócais","Fine focus wheel","Déanann sé athruithe beaga chun an íomhá a dhéanamh géar.","Makes small changes to get a sharp image."],
[312,414,"R","Bonn","Base","An chuid throm ag an mbun a choinníonn an micreascóp seasmhach.","The heavy part at the bottom that keeps it steady."]]},

{k:"cill-ainmhi",t:["Cill ainmhí","Animal cell"],tp:["an-chill"],w:400,h:320,art:`
<path d="M60 160C52 80 130 34 210 36C300 36 356 92 350 170C346 250 276 290 196 286C116 284 66 236 60 160z" fill="#ffe3d3" stroke="#c9184a" stroke-width="7"/>
<circle cx="205" cy="158" r="50" fill="#a56be0" stroke="#5a189a" stroke-width="4"/><circle cx="218" cy="150" r="14" fill="#5a189a" opacity=".6"/>
${[[120,110,20],[290,110,-30],[288,220,25],[120,220,-20]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="26" ry="13" fill="#f4a261" stroke="#a5521a" stroke-width="3"/><path d="M-18 0l6-6 6 12 6-12 6 12 6-12 5 6" fill="none" stroke="#a5521a" stroke-width="2.5"/></g>`).join("")}`,
p:[[72,120,"L","Cillscannán","Cell membrane","Rialaíonn sé cad a théann isteach sa chill agus amach aisti.","Controls what goes into and out of the cell.",["scannán cille"]],
[122,222,"L","Miteacoindre","Mitochondrion","Scaoileann sé fuinneamh le linn riospráide.","Releases energy during respiration.",["míteacoindrin"]],
[232,138,"R","Núicléas","Nucleus","Rialaíonn sé an chill. Tá DNA istigh ann.","Controls the cell. It contains DNA."],
[250,250,"R","Cíteaplasma","Cytoplasm","Leacht glóthach ina dtarlaíonn imoibrithe.","Jelly-like liquid where reactions happen."]]},

{k:"cill-phlanda",t:["Cill phlanda","Plant cell"],tp:["an-chill","fotaisinteis"],w:400,h:340,art:`
<rect x="32" y="26" width="336" height="288" rx="14" fill="#7fb069" stroke="#3f6420" stroke-width="4"/><rect x="48" y="42" width="304" height="256" rx="9" fill="#dff5e2" stroke="#c9184a" stroke-width="4"/>
<path d="M150 84h140q26 0 26 26v110q0 26-26 26H172q-26 0-26-26v-60" fill="none"/><rect x="146" y="92" width="150" height="150" rx="28" fill="#bde0fe" stroke="#3d7fb8" stroke-width="4"/>
<circle cx="94" cy="166" r="32" fill="#a56be0" stroke="#5a189a" stroke-width="4"/>
${[[92,82],[190,66],[326,110],[92,252],[230,270]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse rx="25" ry="13" fill="#3a9d4f" stroke="#1d5b2c" stroke-width="3"/><path d="M-13-5v10M-4-8v16M5-8v16M14-5v10" stroke="#1d5b2c" stroke-width="2.5"/></g>`).join("")}
<g transform="translate(324 214)"><ellipse rx="19" ry="11" fill="#f4a261" stroke="#a5521a" stroke-width="3"/><path d="M-12 0l5-5 5 10 5-10 5 10 4-5" fill="none" stroke="#a5521a" stroke-width="2"/></g>`,
p:[[40,52,"L","Cillbhalla","Cell wall","Ciseal láidir ceallalóis a thugann cruth don chill. I bplandaí amháin.","A strong cellulose layer that gives the cell its shape. Plants only.",["balla cille"]],
[86,86,"L","Clóraplast","Chloroplast","Déantar bia anseo trí fhótaisintéis. I bplandaí amháin.","Food is made here by photosynthesis. Plants only."],
[84,168,"L","Núicléas","Nucleus","Rialaíonn sé an chill. Tá DNA istigh ann.","Controls the cell. It contains DNA."],
[50,216,"L","Cillscannán","Cell membrane","Rialaíonn sé cad a théann isteach sa chill agus amach aisti.","Controls what goes into and out of the cell.",["scannán cille"]],
[262,150,"R","Folúisín","Vacuole","Mála mór cillsú a choinníonn an chill daingean.","A large sac of cell sap that keeps the cell firm.",["folúntán"]],
[326,214,"R","Miteacoindre","Mitochondrion","Scaoileann sé fuinneamh le linn riospráide.","Releases energy during respiration.",["míteacoindrin"]],
[312,276,"R","Cíteaplasma","Cytoplasm","Leacht glóthach ina dtarlaíonn imoibrithe.","Jelly-like liquid where reactions happen."]]},

{k:"trealamh",t:["Trealamh saotharlainne","Lab equipment"],tp:["saotharlann","tomhas"],w:420,h:420,art:`
<g stroke="#24343a" stroke-width="3.5" fill="#eaf6fb" stroke-linejoin="round">
<path d="M46 34v92a14 14 0 0 0 28 0V34"/><path d="M48 80h24v46a12 12 0 0 1-24 0z" fill="#f59a2f" stroke="none"/><path d="M40 34h40" fill="none"/>
<path d="M126 60v82q0 8 8 8h54q8 0 8-8V60"/><path d="M128 100h66v40q0 8-8 8h-50q-8 0-8-8z" fill="#6fb7e6" stroke="none"/><path d="M118 58h84" fill="none"/>
<path d="M262 34v40l-36 66q-4 10 8 10h80q12 0 8-10l-36-66V34"/><path d="M246 108l-18 34q-3 6 6 6h80q9 0 6-6l-18-34z" fill="#8fd19e" stroke="none"/><path d="M256 34h36" fill="none"/>
<path d="M366 24v120h24V24"/><path d="M368 70h20v72h-20z" fill="#b48ae0" stroke="none"/><path d="M366 50h10M366 70h10M366 90h10M366 110h10" fill="none"/><path d="M352 150h52l-8-10h-36z" fill="#8a9aa1"/>
<path d="M28 212h84l-34 44v44l-14 8v-52z"/>
<path d="M156 210h12v96a11 11 0 1 1-12 0z"/><path d="M162 250v64" stroke="#d7191c" stroke-width="5"/><circle cx="162" cy="316" r="8" fill="#d7191c" stroke="none"/>
<rect x="218" y="266" width="180" height="48" rx="8" fill="#5e8fa3"/><rect x="238" y="250" width="140" height="12" rx="4" fill="#dfe9ec"/><rect x="262" y="276" width="92" height="26" rx="3" fill="#cfe8c9"/>
<path d="M112 356q0-10 12-10h172q12 0 12 10v18q0 26-26 26h-24q-18 0-24-20q-14-10-28 0q-6 20-24 20h-24q-46 0-46-26z" fill="#c8ecf7" opacity=".95"/></g><text x="308" y="296" text-anchor="middle" font-size="19" font-family="monospace" fill="#1c3b22">25,0 g</text>`,
p:[[52,60,"L","Triaileadán","Test tube","Úsáidtear é do mhéideanna beaga ceimiceán.","Used for small amounts of chemicals."],
[140,84,"L","Eascra","Beaker","Coinníonn sé leachtanna. Níl sé an-chruinn le haghaidh tomhais.","Holds liquids. It is not very accurate for measuring."],
[274,72,"R","Fleascán cónúil","Conical flask","Cuireann a chruth cosc ar dhoirteadh agus tú ag meascadh.","Its shape stops spills when you swirl."],
[378,112,"R","Sorcóir tomhais","Graduated cylinder","Tomhaiseann sé toirt leachta go cruinn.","Measures the volume of a liquid accurately."],
[60,232,"L","Tonnadóir","Funnel","Cabhraíonn sé leat leacht a dhoirteadh nó a scagadh.","Helps you to pour or filter a liquid."],
[162,282,"L","Teirmiméadar","Thermometer","Tomhaiseann sé teocht i °C.","Measures temperature in °C."],
[380,290,"R","Meá leictreonach","Electronic balance","Tomhaiseann sé mais i ngraim.","Measures mass in grams."],
[282,372,"R","Gloiní cosanta","Safety glasses","Cosnaíonn siad do shúile.","They protect your eyes."]]},

{k:"dilea",t:["An córas díleá","The digestive system"],tp:["diolea"],w:380,h:520,art:`
<path d="M190 14c46 0 60 34 56 66c-2 22-14 34-20 42v18c40 10 92 14 104 54c8 40 10 200 4 310H46c-6-110-4-270 4-310c12-40 64-44 104-54v-18c-6-8-18-20-20-42c-4-32 10-66 56-66z" fill="#fbe7dc" stroke="#d6a88f" stroke-width="3"/>
<path d="M190 90V214" stroke="#a63d4a" stroke-width="17"/><path d="M190 90V214" stroke="#e58a93" stroke-width="11"/>
<ellipse cx="190" cy="80" rx="27" ry="13" fill="#8d2632" stroke="#5e141e" stroke-width="3"/><path d="M170 76h40" stroke="#fff" stroke-width="5"/>
<ellipse cx="150" cy="98" rx="13" ry="8" fill="#f2c14e" stroke="#9a7416" stroke-width="2.5"/><ellipse cx="230" cy="98" rx="13" ry="8" fill="#f2c14e" stroke="#9a7416" stroke-width="2.5"/>
<path d="M184 206h12c4 14 14 8 30 4c36-6 46 34 30 62c-16 28-44 34-68 26c-10-2-10-16 0-16c24 4 22-20 8-38c-8-10-12-24-12-38z" fill="#ec7f8a" stroke="#8d2632" stroke-width="3"/>
<path d="M78 224c26-22 78-20 102-4c4 20-18 38-44 46c-24 8-58 14-62-4c-4-14-4-30 4-38z" fill="#9c4a2f" stroke="#5f2714" stroke-width="3"/>
<path d="M124 262c14-4 18 12 14 24c-4 10-18 10-20-2c0-8 0-18 6-22z" fill="#4fae57" stroke="#1f6328" stroke-width="3"/>
<path d="M170 304c30 14 58 8 84-10c10-4 12 8 4 14c-28 22-62 24-90 12c-8-6-6-18 2-16z" fill="#f2c14e" stroke="#9a7416" stroke-width="3"/>
<path d="M102 440V356q0-18 18-18h140q18 0 18 18v80q0 26-26 26h-34q-28 0-28 22" fill="none" stroke="#7a3f1d" stroke-width="31" stroke-linejoin="round"/><path d="M102 440V356q0-18 18-18h140q18 0 18 18v80q0 26-26 26h-34q-28 0-28 22" fill="none" stroke="#c98a5b" stroke-width="25" stroke-linejoin="round" />
<path d="M134 372h100q12 0 12 11t-12 11H146q-11 0-11 10t11 10h88q12 0 12 11t-12 10H148" fill="none" stroke="#a63d4a" stroke-width="15"/><path d="M134 372h100q12 0 12 11t-12 11H146q-11 0-11 10t11 10h88q12 0 12 11t-12 10H148" fill="none" stroke="#f3a5ac" stroke-width="10"/>
<path d="M190 472v26" stroke="#7a3f1d" stroke-width="22"/><path d="M190 470v27" stroke="#a8683d" stroke-width="16"/><circle cx="190" cy="506" r="7" fill="#5e141e"/>`,
p:[[182,82,"L","Béal","Mouth","Coganann na fiacla an bia agus tosaíonn an díleá.","The teeth chew the food and digestion begins."],
[232,98,"R","Faireog sheileach","Salivary gland","Déanann sí seile, ina bhfuil an einsím amaláis.","Makes saliva, which contains the enzyme amylase.",["faireog seile"]],
[190,158,"R","Éasafagas","Oesophagus","Brúnn peireastalsas an bia síos go dtí an goile.","Peristalsis pushes the food down to the stomach."],
[104,238,"L","Ae","Liver","Déanann sé domlas, a chabhraíonn le saill a dhíleá.","Makes bile, which helps to digest fat."],
[128,276,"L","Máilín an domlais","Gall bladder","Stórálann sé domlas.","Stores bile."],
[242,248,"R","Goile","Stomach","Measctar an bia le haigéad agus le heinsímí.","Food is mixed with acid and enzymes."],
[236,308,"R","Briseán","Pancreas","Déanann sé einsímí don stéig bheag.","Makes enzymes for the small intestine."],
[102,374,"L","Stéig mhór","Large intestine","Ionsúitear uisce anseo.","Water is absorbed here."],
[222,404,"R","Stéig bheag","Small intestine","Críochnaítear an díleá anseo agus ionsúitear an bia san fhuil.","Digestion finishes here and food is absorbed into the blood."],
[188,478,"L","Reicteam","Rectum","Stóráiltear an dramhaíl anseo.","Waste is stored here."],
[192,508,"R","Anas","Anus","Fágann an dramhaíl an corp anseo.","Waste leaves the body here."]]},

{k:"croi",t:["An croí","The heart"],tp:["imshruthu"],w:400,h:440,art:`
<path d="M96 18V150" stroke="#1c3f73" stroke-width="42"/><path d="M96 14V150" stroke="#5a8fd0" stroke-width="35"/>
<path d="M344 176H280M344 206H280" stroke="#7d1420" stroke-width="26"/><path d="M348 176H280M348 206H280" stroke="#e2606b" stroke-width="20"/>
<path d="M72 150C66 230 86 300 214 422C330 330 344 250 322 150C300 120 230 124 200 150C170 122 96 118 72 150z" fill="#c4545d" stroke="#6d1622" stroke-width="4"/>
<path d="M88 158c24-22 74-18 96 6v54H86c-4-20-4-44 2-60z" fill="#5a8fd0" stroke="#1c3f73" stroke-width="3"/><path d="M92 236h92v126c-50-46-84-80-92-126z" fill="#5a8fd0" stroke="#1c3f73" stroke-width="3"/>
<path d="M216 164c24-22 70-24 92-4c8 18 8 40 4 58h-96z" fill="#e2606b" stroke="#7d1420" stroke-width="3"/><path d="M216 236h88c-10 44-38 80-88 130z" fill="#e2606b" stroke="#7d1420" stroke-width="3"/>
<path d="M112 220l26 24 26-24M236 220l26 24 26-24" fill="none" stroke="#fff6d8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M170 262V130C168 92 140 78 150 74" fill="none"/>
<path d="M228 270C236 190 238 150 226 104C214 58 158 52 150 14" fill="none" stroke="#7d1420" stroke-width="35"/><path d="M228 272C236 190 238 150 226 104C214 58 158 52 150 10" fill="none" stroke="#e2606b" stroke-width="28"/>
<path d="M168 268C160 190 160 140 196 104C230 74 270 80 330 78" fill="none" stroke="#1c3f73" stroke-width="35"/><path d="M168 270C160 190 160 140 196 104C230 74 270 80 334 78" fill="none" stroke="#5a8fd0" stroke-width="28"/>`,
p:[[96,58,"L","Vena cava","Vena cava","Tugann an fhéith seo fuil ón gcorp ar ais go dtí an croí.","This vein brings blood from the body back to the heart."],
[106,182,"L","Aitriam deas","Right atrium","Faigheann sé fuil gan mórán ocsaigine ón gcorp.","Receives blood low in oxygen from the body.",["atriam deas"]],
[138,240,"L","Comhla","Valve","Stopann sí an fhuil ó shreabhadh siar.","Stops the blood flowing backwards."],
[136,296,"L","Méadailín deas","Right ventricle","Brúnn sé fuil go dtí na scamhóga.","Pumps blood to the lungs.",["ventricil dheas"]],
[153,32,"L","Aorta","Aorta","An artaire is mó. Iompraíonn sí fuil lán d'ocsaigin go dtí an corp.","The biggest artery. It carries blood rich in oxygen to the body."],
[298,78,"R","Artaire scamhógach","Pulmonary artery","Iompraíonn sí fuil ón gcroí go dtí na scamhóga.","Carries blood from the heart to the lungs."],
[332,178,"R","Féith scamhógach","Pulmonary vein","Tugann sí fuil lán d'ocsaigin ó na scamhóga go dtí an croí.","Brings blood rich in oxygen from the lungs to the heart."],
[290,204,"R","Aitriam clé","Left atrium","Faigheann sé fuil lán d'ocsaigin ó na scamhóga.","Receives blood rich in oxygen from the lungs.",["atriam clé"]],
[264,282,"R","Méadailín clé","Left ventricle","Brúnn sé fuil timpeall an choirp. Tá balla tiubh matáin air.","Pumps blood around the body. It has a thick muscle wall.",["ventricil chlé"]],
[200,344,"R","Seipteam","Septum","An balla idir an taobh deas agus an taobh clé.","The wall between the right and left sides."]]},

{k:"riospraid",t:["An córas riospráide","The respiratory system"],tp:["riospraid-chorras"],w:400,h:460,art:`
${[118,168,218,268,318].map((y,i)=>`<path d="M200 ${y-26}C120 ${y-46} 40 ${y-10} ${34-i*2} ${y+44}M200 ${y-26}C280 ${y-46} 360 ${y-10} ${366+i*2} ${y+44}" fill="none" stroke="#d8c9ad" stroke-width="13" stroke-linecap="round"/>`).join("")}
<path d="M166 132C110 110 66 190 60 290C56 350 70 372 100 366C140 358 172 340 176 300z" fill="#f2a9b0" stroke="#a4404d" stroke-width="4" opacity=".94"/><path d="M234 132C290 110 334 190 340 290C344 350 330 372 300 366C260 358 234 340 230 300z" fill="#f2a9b0" stroke="#a4404d" stroke-width="4" opacity=".94"/>
<path d="M200 60V166M200 160L140 208M200 160L262 208" stroke="#4d7787" stroke-width="25" stroke-linecap="round"/><path d="M200 60V166M200 160L140 208M200 160L262 208" stroke="#d6ecf3" stroke-width="18" stroke-linecap="round"/>
<path d="M191 88h18M191 102h18M191 116h18M191 130h18M191 144h18" stroke="#4d7787" stroke-width="4"/>
<path d="M172 34h56l-8 44h-40z" fill="#e9dcc0" stroke="#8b7648" stroke-width="4"/><path d="M182 52h36" stroke="#8b7648" stroke-width="3"/>
<path d="M140 208l-34 26M140 208l-6 54M106 234l-14 34M106 234l-22 6M134 262l-22 32M134 262l12 34M262 208l34 20M262 208l4 56M296 228l18 30M266 264l-14 30" stroke="#4d7787" stroke-width="8" stroke-linecap="round" fill="none"/>
<g fill="#ffd9dd" stroke="#a4404d" stroke-width="3"><path d="M284 292v-20" stroke="#4d7787" stroke-width="9"/>${[[284,298],[268,308],[300,308],[262,326],[306,326],[274,340],[295,340],[284,322]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13"/>`).join("")}</g>
<path d="M44 412C70 366 150 356 200 382C250 356 330 366 356 412" fill="none" stroke="#7d1420" stroke-width="17" stroke-linecap="round"/><path d="M44 412C70 366 150 356 200 382C250 356 330 366 356 412" fill="none" stroke="#cf5964" stroke-width="10" stroke-linecap="round"/>`,
p:[[186,56,"L","Laraing","Larynx","An bosca gutha: déantar fuaim anseo.","The voice box: sound is made here."],
[200,112,"R","Traicé","Trachea","An píobán gaoithe. Coinníonn fáinní loingeáin oscailte é.","The windpipe. Rings of cartilage keep it open.",["píobán gaoithe"]],
[158,194,"L","Broncas","Bronchus","Tugann broncas amháin aer do gach scamhóg.","One bronchus brings air to each lung."],
[106,236,"L","Broincín","Bronchiole","Craobh bheag den bhroncas.","A small branch of a bronchus.",["broincilín"]],
[92,316,"L","Scamhóg","Lung","Tá dhá scamhóg agat sa chliabhrach.","You have two lungs in your chest."],
[354,172,"R","Easna","Rib","Cosnaíonn na heasnacha na scamhóga.","The ribs protect the lungs."],
[290,318,"R","Ailbheolais","Alveoli","Málaí beaga aeir. Téann ocsaigin isteach san fhuil anseo agus tagann dé-ocsaíd charbóin amach.","Tiny air sacs. Oxygen enters the blood here and carbon dioxide leaves it.",["albhéil"]],
[300,376,"R","Scairt","Diaphragm","Matán a théann síos agus tú ag análú isteach.","A muscle that moves down when you breathe in."]]},

{k:"teamh",t:["Uisce a théamh le dóire Bunsen","Heating water with a Bunsen burner"],tp:["saotharlann","staideanna-damhna"],w:400,h:460,art:`
<g stroke="#24343a" stroke-width="3.5" stroke-linejoin="round"><path d="M122 208L96 428M278 208L304 428" stroke-width="9"/><rect x="104" y="198" width="192" height="11" rx="3" fill="#5b6b72"/>
<path d="M130 74v104q0 12 12 12h116q12 0 12-12V74" fill="#eef8fc"/><path d="M132 112h136v66q0 10-10 10H142q-10 0-10-10z" fill="#7cc0ea" stroke="none"/><path d="M122 72h156" fill="none"/>
<path d="M112 194h176" stroke="#8a9aa1" stroke-width="7" stroke-dasharray="6 3"/></g>
<g transform="rotate(12 214 100)"><rect x="208" y="6" width="13" height="160" rx="6" fill="#fff" stroke="#24343a" stroke-width="3"/><path d="M214.500 70v90" stroke="#d7191c" stroke-width="5"/><circle cx="214.500" cy="160" r="8" fill="#d7191c"/></g>
<g fill="#ffffffcc"><circle cx="160" cy="166" r="5"/><circle cx="180" cy="146" r="4"/><circle cx="244" cy="170" r="5"/><circle cx="170" cy="126" r="4"/></g>
<path d="M200 212C170 252 178 290 188 304h24C222 290 230 252 200 212z" fill="#4c8df0" opacity=".85"/><path d="M200 254c-12 20-10 38-6 50h12c4-12 6-30-6-50z" fill="#c4e2ff"/>
<rect x="187" y="304" width="26" height="100" fill="#b9c4c9" stroke="#24343a" stroke-width="3.5"/><rect x="182" y="362" width="36" height="24" rx="3" fill="#8a9aa1" stroke="#24343a" stroke-width="3"/><circle cx="194" cy="374" r="6" fill="#111"/>
<path d="M150 428q4-24 40-26h20q36 2 40 26z" fill="#5b6b72" stroke="#24343a" stroke-width="3.5"/><path d="M212 396h40q30 0 40 24t70 18" fill="none" stroke="#b5533c" stroke-width="11" stroke-linecap="round"/><path d="M70 432h296" stroke="#24343a" stroke-width="4"/>`,
p:[[222,64,"R","Teirmiméadar","Thermometer","Tomhaiseann sé teocht an uisce.","Measures the temperature of the water."],
[134,94,"L","Eascra","Beaker","Tá an t-uisce san eascra.","The water is in the beaker."],
[250,140,"R","Uisce","Water","Fiuchann uisce ag 100 °C.","Water boils at 100 °C."],
[122,194,"L","Uige shreinge","Wire gauze","Scaipeann sí an teas go cothrom faoin eascra.","Spreads the heat evenly under the beaker.",["sreang-uige"]],
[292,316,"R","Tríchosach","Tripod","Coinníonn sé an t-eascra os cionn na lasrach.","Holds the beaker above the flame."],
[188,262,"L","Lasair","Flame","Tá lasair ghorm níos teo ná lasair bhuí.","A blue flame is hotter than a yellow one."],
[190,324,"L","Dóire Bunsen","Bunsen burner","Dónn sé gás chun rudaí a théamh.","Burns gas to heat things."],
[192,374,"L","Poll aeir","Air hole","Oscail é le haghaidh lasair ghorm. Dún é le haghaidh lasair bhuí.","Open it for a blue flame. Close it for a yellow flame."],
[300,424,"R","Feadán gáis","Gas tube","Tugann sé gás ón sconna go dtí an dóire.","Brings gas from the tap to the burner."]]},

{k:"scagadh",t:["Scagadh","Filtration"],tp:["duile-comhduile"],w:400,h:420,art:`
<g stroke="#24343a" stroke-width="3.5" stroke-linejoin="round"><path d="M176 236v60l-76 98q-8 16 10 16h180q18 0 10-16l-76-98v-60" fill="#eef8fc"/><path d="M128 360l-26 34q-6 14 8 14h180q14 0 8-14l-26-34z" fill="#8fcdf0" stroke="none"/><path d="M168 236h64" fill="none"/>
<path d="M106 96h188l-80 108v90l-28 12V204z" fill="#eef8fc" opacity=".9"/><path d="M124 104h152l-76 100z" fill="#fffdf3" stroke="#9a8a5a"/><path d="M150 138h100l-50 66z" fill="#8fcdf0" stroke="none"/><path d="M178 174h44l-22 28z" fill="#a5743a" stroke="none"/><circle cx="188" cy="172" r="4" fill="#a5743a" stroke="none"/><circle cx="204" cy="170" r="4" fill="#a5743a" stroke="none"/>
<path d="M300 14l58 34-30 52-60-36q-4-8 2-10z" fill="#eef8fc"/><path d="M322 46l26 14-20 38-54-32z" fill="#bca27a" stroke="none"/></g><path d="M266 62q-26 6-34 68" fill="none" stroke="#a8b48f" stroke-width="9"/>
<g fill="#4d9ed0"><path d="M200 312c-6 10-8 14 0 18c8-4 6-8 0-18zM200 338c-6 10-8 14 0 18c8-4 6-8 0-18z"/></g>`,
p:[[324,66,"R","Meascán","Mixture","Solad dothuaslagtha agus leacht, m.sh. gaineamh agus uisce.","An insoluble solid and a liquid, e.g. sand and water."],
[140,116,"L","Scagpháipéar","Filter paper","Ligeann sé don leacht dul tríd ach stopann sé an solad.","Lets the liquid through but stops the solid.",["páipéar scagtha"]],
[192,186,"L","Iarmhar","Residue","An solad a fhanann sa scagpháipéar.","The solid left in the filter paper.",["fuíoll"]],
[202,256,"R","Tonnadóir","Funnel","Coinníonn sé an scagpháipéar.","Holds the filter paper."],
[134,350,"L","Fleascán cónúil","Conical flask","Bailíonn sé an leacht.","Collects the liquid."],
[262,386,"R","Scagáit","Filtrate","An leacht glan a théann tríd an scagpháipéar.","The clear liquid that passes through the filter paper."]]},

{k:"driogadh",t:["Driogadh","Distillation"],tp:["duile-comhduile"],w:470,h:430,art:`
<g stroke="#24343a" stroke-width="3.5" stroke-linejoin="round"><path d="M92 62v110a62 62 0 1 0 40 0v-58l58 26v-24l-58-26V62z" fill="#eef8fc"/><path d="M54 236h116a60 60 0 0 1-116 0z" fill="#7cc0ea" stroke="none"/><rect x="88" y="52" width="48" height="16" rx="3" fill="#a5743a"/>
<rect x="106" y="10" width="12" height="124" rx="6" fill="#fff"/><path d="M112 60v66" stroke="#d7191c" stroke-width="5"/><circle cx="112" cy="126" r="6" fill="#d7191c" stroke="none"/>
<path d="M190 116l170 100 0 40-10 0 0-30-164-88z" fill="#eef8fc"/><path d="M216 106l118 70-20 40-120-66z" fill="#a8dcf5"/><path d="M190 128l166 94" stroke="#fff" stroke-width="13"/><path d="M190 121l166 94M190 137l160 90" fill="none"/>
<path d="M306 214v34M236 120V84" stroke-width="13"/><path d="M306 214v36M236 120V82" stroke="#a8dcf5" stroke-width="7"/>
<path d="M318 312v82q0 10 10 10h64q10 0 10-10v-82" fill="#eef8fc"/><path d="M320 360h80v34q0 8-8 8h-64q-8 0-8-8z" fill="#8fcdf0" stroke="none"/><path d="M310 312h100" fill="none"/></g>
<g fill="#4d9ed0"><path d="M355 264c-6 10-8 14 0 18c8-4 6-8 0-18zM355 296c-6 10-8 14 0 18c8-4 6-8 0-18z"/></g>
<path d="M306 292v-34m-8 10l8-12 8 12M236 74V44m-8 10l8-12 8 12" fill="none" stroke="#1d6fb5" stroke-width="4"/>
<path d="M112 300c-16 22-12 38-8 46h16c4-8 8-24-8-46z" fill="#4c8df0"/><rect x="102" y="346" width="20" height="50" fill="#b9c4c9" stroke="#24343a" stroke-width="3"/><path d="M78 414q4-18 24-18h20q20 0 24 18z" fill="#5b6b72" stroke="#24343a" stroke-width="3"/><path d="M30 416h410" stroke="#24343a" stroke-width="4"/>`,
p:[[112,34,"L","Teirmiméadar","Thermometer","Taispeánann sé teocht na gaile.","Shows the temperature of the vapour."],
[62,206,"L","Fleascán driogtha","Distillation flask","Téitear an tuaslagán anseo.","The solution is heated here."],
[104,258,"L","Tuaslagán","Solution","M.sh. salann tuaslagtha in uisce.","E.g. salt dissolved in water."],
[110,374,"L","Dóire Bunsen","Bunsen burner","Téann sé an tuaslagán go dtí go bhfiuchann sé.","Heats the solution until it boils."],
[236,70,"R","Uisce amach","Water out","Fágann an t-uisce fuaraithe ag an mbarr.","The cooling water leaves at the top."],
[290,164,"R","Comhdhlúthadán Liebig","Liebig condenser","Fuaraíonn sé an ghal agus déantar leacht di arís.","Cools the vapour and turns it back into a liquid."],
[306,268,"R","Uisce fuar isteach","Cold water in","Téann uisce fuar isteach ag an mbun.","Cold water goes in at the bottom."],
[322,336,"R","Eascra","Beaker","Bailíonn sé an driogáit.","Collects the distillate."],
[376,384,"R","Driogáit","Distillate","An leacht glan a bhailítear, m.sh. uisce íon.","The pure liquid that is collected, e.g. pure water."]]},

{k:"ocsaigin",t:["Ocsaigin a ullmhú","Preparing oxygen"],tp:["rata-imoibrithe"],w:470,h:400,art:`
<g stroke="#24343a" stroke-width="3.5" stroke-linejoin="round"><path d="M106 150v52l-58 124q-6 16 10 16h136q16 0 10-16l-58-124v-52" fill="#eef8fc"/><path d="M68 290l-18 38q-4 12 8 12h136q12 0 8-12l-18-38z" fill="#cfe9f7" stroke="none"/><path d="M60 318h132l6 14q0 8-6 8H58q-8 0-6-8z" fill="#2b2b2b" stroke="none"/><rect x="102" y="142" width="50" height="18" rx="3" fill="#a5743a"/>
<path d="M92 34h52l-18 50v130h-14V84z" fill="#eef8fc"/><path d="M97 50h42l-13 36v14h-14V86z" fill="#bfe3c4" stroke="none"/><path d="M106 104h26" stroke-width="7"/></g>
<path d="M142 176V124H240V320H330V288" fill="none" stroke="#24343a" stroke-width="13" stroke-linejoin="round"/><path d="M142 178V124H240V320H330V286" fill="none" stroke="#eef8fc" stroke-width="7" stroke-linejoin="round"/>
<path d="M262 240v112q0 10 10 10h168q10 0 10-10V240" fill="none" stroke="#24343a" stroke-width="4"/><path d="M264 264h184v86q0 10-10 10H274q-10 0-10-10z" fill="#7cc0ea" opacity=".6"/>
<path d="M300 296V120q0-8 8-8h56q8 0 8 8v176" fill="#ffffffd0" stroke="#24343a" stroke-width="4"/><path d="M302 220h68v76h-68z" fill="#7cc0ea" opacity=".6"/>
<g fill="#fff" stroke="#1d6fb5" stroke-width="2.500"><circle cx="331" cy="272" r="6"/><circle cx="340" cy="250" r="5"/><circle cx="328" cy="234" r="6"/><circle cx="86" cy="304" r="5"/><circle cx="130" cy="300" r="6"/><circle cx="166" cy="306" r="5"/></g>`,
p:[[116,64,"L","Sárocsaíd hidrigine","Hydrogen peroxide","An t-imoibreán. Doirtear isteach go mall é.","The reactant. It is added slowly."],
[82,250,"L","Fleascán cónúil","Conical flask","Tarlaíonn an t-imoibriú anseo.","The reaction happens here."],
[84,330,"L","Dé-ocsaíd mhangainéise","Manganese dioxide","An chatalaíoch: púdar dubh a luasghéaraíonn an t-imoibriú.","The catalyst: a black powder that speeds up the reaction."],
[240,170,"R","Feadán seachadta","Delivery tube","Tugann sé an gás go dtí an gásphróca.","Brings the gas to the gas jar.",["feadán seachadach"]],
[336,160,"R","Ocsaigin","Oxygen","Lasann cipín dearg arís in ocsaigin.","Oxygen relights a glowing splint."],
[368,206,"R","Gásphróca","Gas jar","Bailítear an gás anseo os cionn uisce.","The gas is collected here over water.",["próca gáis"]],
[418,314,"R","Uisce","Water","Brúnn an gás an t-uisce amach as an ngásphróca.","The gas pushes the water out of the gas jar."]]},

{k:"ciorcad",t:["Ciorcad leictreach","Electric circuit"],tp:["leictreachas"],w:420,h:360,art:`
<g fill="none" stroke="#24343a" stroke-width="4"><path d="M70 150V60H150M206 60H350V130M350 190V270H236M156 270H70V174"/><path d="M350 118H400M350 202H400" stroke="none"/><path d="M350 100H290V136M350 220H290V184"/></g>
<path d="M44 150h52" stroke="#24343a" stroke-width="5"/><path d="M56 172h28" stroke="#24343a" stroke-width="10"/><text x="28" y="146" font-size="20" fill="#24343a">+</text><text x="30" y="186" font-size="22" fill="#24343a">−</text>
<path d="M150 60l50-26" stroke="#24343a" stroke-width="5"/><circle cx="150" cy="60" r="6"/><circle cx="206" cy="60" r="6"/>
<g fill="#fff" stroke="#24343a" stroke-width="4"><circle cx="350" cy="160" r="30" fill="#ffe58a"/><circle cx="290" cy="160" r="24"/><circle cx="272" cy="60" r="24"/><rect x="156" y="254" width="80" height="32"/></g><path d="M329 139l42 42M371 139l-42 42" stroke="#24343a" stroke-width="4"/>
<g font-size="24" font-weight="700" text-anchor="middle" fill="#24343a"><text x="290" y="169">V</text><text x="272" y="69">A</text></g>`,
p:[[70,162,"L","Ceallra","Battery","Tugann sé fuinneamh leictreach don chiorcad.","Supplies electrical energy to the circuit."],
[166,48,"L","Lasc","Switch","Osclaíonn agus dúnann sí an ciorcad.","Opens and closes the circuit."],
[272,42,"R","Aimpmhéadar","Ammeter","Tomhaiseann sé sruth in aimpéir (A). Cuirtear i sraith é.","Measures current in amps (A). It is connected in series."],
[362,160,"R","Bolgán solais","Light bulb","Athraíonn sé fuinneamh leictreach ina sholas agus ina theas.","Changes electrical energy into light and heat.",["bolgán"]],
[290,178,"R","Voltmhéadar","Voltmeter","Tomhaiseann sé difríocht poitéinsil i voltanna (V). Cuirtear go comhthreomhar é.","Measures potential difference in volts (V). It is connected in parallel."],
[196,276,"L","Friotóir","Resistor","Laghdaíonn sé an sruth.","Reduces the current."]]},

{k:"adamh",t:["Struchtúr an adaimh","Structure of the atom"],tp:["an-t-adamh"],w:400,h:360,art:`
<circle cx="200" cy="180" r="160" fill="#eef4ff" stroke="#6f8fc4" stroke-width="3"/><circle cx="200" cy="180" r="100" fill="#e2ecff" stroke="#6f8fc4" stroke-width="3"/><circle cx="200" cy="180" r="56" fill="#fff3cf" stroke="#d4a72c" stroke-width="3" stroke-dasharray="6 5"/>
${[[182,160,1],[216,158,0],[164,184,0],[200,184,1],[232,186,1],[184,210,1],[216,210,0],[200,140,0]].map(([x,y,p])=>`<circle cx="${x}" cy="${y}" r="17" fill="${p?"#e63946":"#98a4ab"}" stroke="#fff" stroke-width="2.500"/>${p?`<text x="${x}" y="${y+7}" font-size="20" font-weight="700" fill="#fff" text-anchor="middle">+</text>`:""}`).join("")}
${[[200,80],[200,280],[313,67],[87,293]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#2f6fdd" stroke="#fff" stroke-width="2.500"/><path d="M${x-6} ${y}h12" stroke="#fff" stroke-width="3"/>`).join("")}`,
p:[[182,166,"L","Prótón","Proton","Lucht deimhneach (+). Sa núicléas.","Positive charge (+). In the nucleus."],
[222,210,"R","Neodrón","Neutron","Gan lucht. Sa núicléas.","No charge. In the nucleus."],
[241,142,"R","Núicléas","Nucleus","Lár an adaimh. Tá beagnach an mhais ar fad ann.","The centre of the atom. Nearly all the mass is there."],
[313,67,"R","Leictreon","Electron","Lucht diúltach (−). Gluaiseann sé timpeall an núicléis.","Negative charge (−). It moves around the nucleus."],
[42,160,"L","Blaosc","Shell","An áit a mbíonn na leictreoin. 2 cheann ar a mhéad sa chéad bhlaosc.","Where the electrons are. At most 2 in the first shell.",["sceall"]]]},

{k:"timthriall-uisce",t:["Timthriall an uisce","The water cycle"],tp:["timthriallta"],w:470,h:360,art:`
<rect width="470" height="360" rx="12" fill="#d8effa"/><circle cx="64" cy="58" r="32" fill="#ffc83d"/>${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return `<path d="M${64+40*Math.cos(a)} ${58+40*Math.sin(a)}L${64+52*Math.cos(a)} ${58+52*Math.sin(a)}" stroke="#ffc83d" stroke-width="5"/>`}).join("")}
<path d="M180 260L300 130L360 190L400 150L470 230V360H180z" fill="#7d9f6b"/><path d="M300 130l-30 33 22-6 12 12 16-10 10 2z" fill="#fff"/><path d="M160 360C190 290 260 268 330 262L470 256V360z" fill="#9c7b52"/><path d="M178 262q120-18 292-8v18q-140-10-262 14z" fill="#5f9a4d"/>
<path d="M140 360V300l60-40v100z" fill="#9c7b52"/><path d="M0 262h176q18 30-10 98H0z" fill="#2f86c6"/><path d="M20 282q14-8 28 0t28 0 28 0M34 316q14-8 28 0t28 0" fill="none" stroke="#bfe3f7" stroke-width="4"/>
<path d="M306 176q-4 40-50 54t-86 44" fill="none" stroke="#2f86c6" stroke-width="13"/><path d="M196 338q120-34 274-22v26q-150-10-280 18z" fill="#66b3e0"/>
<g fill="#f4f8fa" stroke="#8aa1ad" stroke-width="3"><path d="M250 74a24 24 0 0 1 28-34a34 34 0 0 1 62-4a28 28 0 0 1 40 38z"/></g><path d="M270 90l-8 22M294 90l-8 22M318 90l-8 22M342 90l-8 22M366 90l-8 22" stroke="#2f86c6" stroke-width="5" stroke-linecap="round"/>
<g fill="none" stroke="#d2542f" stroke-width="5" stroke-linecap="round"><path d="M88 246q-14-24 0-46t0-46m-10 12l10-14 12 12"/><path d="M130 246q-14-24 0-46t0-46m-10 12l10-14 12 12"/><path d="M426 184q-12-16 0-32t0-30m-10 10l10-12 10 12"/></g>
<path d="M420 262v-36h12v36z" fill="#6b4a2b"/><circle cx="426" cy="212" r="24" fill="#2f7d32"/>`,
p:[[62,58,"L","An Ghrian","The Sun","Tugann sí an fuinneamh don timthriall.","Gives the energy for the cycle."],
[108,196,"L","Galú","Evaporation","Téann teas an uisce agus athraíonn sé ina ghal.","The water is heated and turns into vapour."],
[60,302,"L","An fharraige","The sea","Tá an chuid is mó d'uisce an Domhain anseo.","Most of the Earth's water is here."],
[258,229,"L","Abhainn","River","Tugann sí an t-uisce ar ais go dtí an fharraige.","Brings the water back to the sea."],
[330,58,"R","Comhdhlúthú","Condensation","Fuaraíonn an ghal agus déantar braoiníní: scamall.","The vapour cools and makes droplets: a cloud."],
[354,104,"R","Frasaíocht","Precipitation","Báisteach, sneachta, flichshneachta nó cloichshneachta.","Rain, snow, sleet or hail."],
[428,150,"R","Trasghalú","Transpiration","Tagann gal uisce as duilleoga plandaí.","Water vapour comes out of plant leaves."],
[400,328,"R","Screamhuisce","Groundwater","Uisce faoi thalamh, sna carraigeacha agus san ithir.","Water under the ground, in rocks and soil."]]},

{k:"timthriall-carboin",t:["Timthriall an charbóin","The carbon cycle"],tp:["timthriallta"],w:470,h:380,art:`
<rect width="470" height="380" rx="12" fill="#e4f1f6"/><path d="M0 250q120-24 240-6t230-4v140H0z" fill="#8bb36b"/><path d="M0 296q120-14 240-4t230-4v92H0z" fill="#9c7b52"/><path d="M0 344h470v24a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#33302e"/>
<g fill="#fff" stroke="#8aa1ad" stroke-width="3"><path d="M160 66a22 22 0 0 1 26-30a34 34 0 0 1 64-6a30 30 0 0 1 52 10a22 22 0 0 1 4 36H172z"/></g><text x="236" y="64" text-anchor="middle" font-size="28" font-weight="700" fill="#24343a">CO₂</text>
<path d="M80 252v-52h18v52z" fill="#6b4a2b"/><circle cx="88" cy="168" r="40" fill="#2f7d32"/><circle cx="62" cy="190" r="24" fill="#2f7d32"/><circle cx="116" cy="190" r="24" fill="#2f7d32"/>
<g fill="#8a5a3c" stroke="#4e2f1c" stroke-width="3"><path d="M196 212q30-10 62 0l18-18 16 10-10 18-10 8v28h-10v-20h-46v20h-10v-22q-10-6-10-24z"/></g>
<path d="M360 250v-70h30v70M396 250v-96h24v96" fill="#8a9aa1" stroke="#24343a" stroke-width="3"/><path d="M340 250v-34h96v34z" fill="#b5533c" stroke="#24343a" stroke-width="3"/><path d="M408 146q-14-18 2-30t-6-30" fill="none" stroke="#6d7a80" stroke-width="11" stroke-linecap="round" opacity=".7"/>
<g fill="none" stroke-width="5" stroke-linecap="round"><path d="M172 84L118 126m2-16l-4 18 18-2" stroke="#1d6fb5"/><path d="M252 186V92m-10 14l10-14 10 14M398 130L306 76m6 14l-8-15 17 1M176 296V104m-10 14l10-14 10 14" stroke="#d2542f"/></g>
<path d="M150 292q8-14 20-4q14-12 24 2q10 0 10 8h-60q0-6 6-6z" fill="#c98a5b" stroke="#6b4a2b" stroke-width="2.500"/>`,
p:[[144,106,"L","Fótaisintéis","Photosynthesis","Tógann plandaí dé-ocsaíd charbóin as an aer.","Plants take carbon dioxide out of the air."],
[176,268,"L","Dianscaoileadh","Decay","Briseann baictéir agus fungais rudaí marbha síos.","Bacteria and fungi break down dead things."],
[196,38,"L","Dé-ocsaíd charbóin","Carbon dioxide","An gás carbóin atá san aer.","The carbon gas in the air."],
[254,150,"R","Riospráid","Respiration","Scaoileann rudaí beo dé-ocsaíd charbóin amach.","Living things release carbon dioxide."],
[404,190,"R","Dó","Combustion","Scaoileann dó breoslaí dé-ocsaíd charbóin.","Burning fuels releases carbon dioxide."],
[380,360,"R","Breoslaí iontaise","Fossil fuels","Gual, ola agus gás. Tá carbón stóráilte iontu.","Coal, oil and gas. Carbon is stored in them."]]},

{k:"grianchoras",t:["An grianchóras","The solar system"],tp:["grianchoras"],w:440,h:440,art:`
<rect width="440" height="440" rx="14" fill="#0e1b33"/>${[34,54,76,98,140,166,190,212].map(r=>`<circle cx="220" cy="220" r="${r}" fill="none" stroke="#7f93b8" stroke-opacity=".55" stroke-width="1.5"/>`).join("")}
${[...Array(60)].map((_,i)=>{const a=i*.1047,r=118+((i*7)%9)-4;return `<circle cx="${(220+r*Math.cos(a)).toFixed(1)}" cy="${(220+r*Math.sin(a)).toFixed(1)}" r="${1.8+(i%3)*.7}" fill="#b9a68a"/>`}).join("")}
<circle cx="220" cy="220" r="22" fill="#ffc83d"/>
<circle cx="191" cy="202" r="7" fill="#b8b2ab"/><circle cx="253" cy="177" r="10" fill="#e9c46a"/><circle cx="288" cy="254" r="11" fill="#4a9be0"/><path d="M281 250q8-6 9 2t-7 5z" fill="#57a35c"/><circle cx="140" cy="277" r="9" fill="#d8593f"/>
<circle cx="110" cy="134" r="20" fill="#d4a373"/><path d="M92 128h36M91 138h38" stroke="#a36f44" stroke-width="4"/><g transform="translate(330 96)"><circle r="16" fill="#e6cc8f"/><ellipse rx="28" ry="7" fill="none" stroke="#cbb27a" stroke-width="4" transform="rotate(-18)"/></g>
<circle cx="373" cy="333" r="12" fill="#8ecae6"/><circle cx="83" cy="381" r="12" fill="#4d6bf0"/>`,
p:[[226,234,"R","An Ghrian","The Sun","Réalta. Tá sí i lár an ghrianchórais.","A star. It is at the centre of the solar system."],
[180,199,"L","Mearcair","Mercury","An pláinéad is gaire don Ghrian agus an ceann is lú.","The closest planet to the Sun and the smallest."],
[265,173,"R","Véineas","Venus","An pláinéad is teo.","The hottest planet."],
[301,257,"R","An Domhan","Earth","Ár bpláinéad féin.","Our own planet."],
[128,280,"L","Mars","Mars","An pláinéad dearg.","The red planet."],
[221,338,"R","Crios na n-astaróideach","Asteroid belt","Carraigeacha idir Mars agus Iúpatar.","Rocks between Mars and Jupiter."],
[91,127,"L","Iúpatar","Jupiter","An pláinéad is mó.","The biggest planet."],
[352,104,"R","Satarn","Saturn","Tá fáinní oighir timpeall air.","It has rings of ice around it."],
[387,335,"R","Úránas","Uranus","Casann sé ar a thaobh.","It spins on its side."],
[69,383,"L","Neiptiún","Neptune","An pláinéad is faide ón nGrian.","The planet farthest from the Sun."]]},

{k:"uru-greine",t:["Urú na gréine","Solar eclipse"],tp:["grian-gealach"],w:470,h:270,art:`
<rect width="470" height="270" rx="14" fill="#0e1b33"/><path d="M70 60L396 95V175L70 210z" fill="#ffe58a" opacity=".28"/><path d="M266 116L396 98V172L266 154z" fill="#4b5877" opacity=".9"/><path d="M266 116L372 131V139L266 154z" fill="#05080f"/>
<circle cx="70" cy="135" r="75" fill="#ffc83d"/><circle cx="262" cy="135" r="20" fill="#d9d9d9"/><path d="M262 115a20 20 0 0 1 0 40z" fill="#3a3d44"/><circle cx="410" cy="135" r="48" fill="#3a86c8"/><path d="M388 104q20-14 30 4t-10 24-22-8zM410 150q26-6 30 8t-24 16-14-14z" fill="#57a35c"/><path d="M364 131q-4 4 0 8l10-1v-6z" fill="#05080f"/>`,
p:[[70,135,"L","An Ghrian","The Sun","Foinse an tsolais.","The source of the light."],
[250,122,"L","An Ghealach","The Moon","Tagann sí idir an Ghrian agus an Domhan.","It comes between the Sun and the Earth."],
[318,135,"R","Lánscáil","Umbra","An scáth dorcha. Clúdaítear an Ghrian ar fad anseo.","The dark shadow. The Sun is fully covered here."],
[340,110,"R","Leathscáil","Penumbra","An scáth éadrom. Clúdaítear cuid den Ghrian anseo.","The lighter shadow. Part of the Sun is covered here."],
[424,140,"R","An Domhan","Earth","Titeann scáth na Gealaí ar an Domhan.","The Moon's shadow falls on the Earth."]],alt:"éiclips na gréine"},

{k:"uru-gealai",t:["Urú na gealaí","Lunar eclipse"],tp:["grian-gealach"],w:470,h:270,art:`
<rect width="470" height="270" rx="14" fill="#0e1b33"/><path d="M70 60L470 20V250L70 210z" fill="#ffe58a" opacity=".18"/><path d="M258 90L470 30V240L258 180z" fill="#4b5877" opacity=".9"/><path d="M258 90L470 112V158L258 180z" fill="#05080f"/>
<circle cx="70" cy="135" r="75" fill="#ffc83d"/><circle cx="254" cy="135" r="46" fill="#3a86c8"/><path d="M232 106q20-14 30 4t-10 22-22-6zM250 150q26-6 30 8t-24 14-14-12z" fill="#57a35c"/><path d="M254 89a46 46 0 0 1 0 92z" fill="#05080f" opacity=".55"/><circle cx="412" cy="135" r="17" fill="#a4492f"/>`,
p:[[70,135,"L","An Ghrian","The Sun","Foinse an tsolais.","The source of the light."],
[236,140,"L","An Domhan","Earth","Tagann sé idir an Ghrian agus an Ghealach.","It comes between the Sun and the Moon."],
[340,130,"R","Lánscáil","Umbra","Scáth dorcha an Domhain.","The Earth's dark shadow."],
[380,76,"R","Leathscáil","Penumbra","Scáth éadrom an Domhain.","The Earth's lighter shadow."],
[426,144,"R","An Ghealach","The Moon","Bíonn dath dearg uirthi le linn an uraithe.","It looks red during the eclipse."]]},

{k:"planda",t:["Fótaisintéis i bplanda","Photosynthesis in a plant"],tp:["fotaisinteis"],w:420,h:460,art:`
<rect width="420" height="460" rx="12" fill="#e2f2fa"/><rect y="336" width="420" height="124" fill="#9c7b52"/><circle cx="52" cy="48" r="28" fill="#ffc83d"/>
<g fill="none" stroke-width="6" stroke-linecap="round"><path d="M82 74L138 128m-20-4l22 6-4-22" stroke="#e0a400"/><path d="M60 230L122 206m-20-4l22 3-13 18" stroke="#5b6b72"/><path d="M296 156L356 126m-20-3l22 2-12 19" stroke="#1d6fb5"/><path d="M286 440L236 414m21-3l-23 2 13 19" stroke="#2f86c6"/></g>
<path d="M210 336V60" stroke="#2f7d32" stroke-width="15" stroke-linecap="round"/><g fill="#4caf50" stroke="#1f6328" stroke-width="3.5"><path d="M208 160C160 100 116 130 104 170C140 200 184 194 208 160z"/><path d="M212 200C250 130 306 140 324 184C290 220 240 226 212 200z"/><path d="M208 268C170 214 130 226 116 262C146 292 186 292 208 268z"/><path d="M210 62C190 40 194 18 210 8C228 18 230 40 210 62z"/></g><path d="M206 160L122 168M214 200L308 184M206 267L132 260" stroke="#1f6328" stroke-width="3"/>
<path d="M210 334v90M210 350q-30 20-52 60M210 350q30 20 52 50M210 384q-20 16-26 46M210 384q20 16 26 40" fill="none" stroke="#f3e3c3" stroke-width="7" stroke-linecap="round"/>`,
p:[[100,92,"L","Solas na gréine","Sunlight","Tugann sé fuinneamh d'fhótaisintéis.","Gives the energy for photosynthesis."],
[88,219,"L","Dé-ocsaíd charbóin","Carbon dioxide","Téann sé isteach sna duilleoga ón aer.","Goes into the leaves from the air."],
[338,135,"R","Ocsaigin","Oxygen","Scaoiltear amach san aer í.","It is released into the air."],
[290,196,"R","Duilleog","Leaf","Tarlaíonn fótaisintéis anseo. Tá clóraifill inti.","Photosynthesis happens here. It contains chlorophyll."],
[150,262,"L","Glúcós","Glucose","An siúcra a dhéanann an planda. Is bia é.","The sugar that the plant makes. It is food."],
[212,302,"R","Gas","Stem","Iompraíonn sé uisce suas go dtí na duilleoga.","Carries water up to the leaves."],
[170,390,"L","Fréamh","Root","Tógann sí uisce agus mianraí ón ithir.","Takes in water and minerals from the soil."],
[270,432,"R","Uisce","Water","Tagann sé ón ithir tríd na fréamhacha.","Comes from the soil through the roots."]]},

{k:"blath",t:["Codanna an bhlátha","Parts of a flower"],tp:["oidhreacht"],w:420,h:440,art:`
<path d="M210 350V436" stroke="#2f7d32" stroke-width="17"/>
<g fill="#f48fb1" stroke="#a83262" stroke-width="3.5"><path d="M200 340C90 330 30 220 60 110C130 130 190 220 200 340z"/><path d="M220 340C330 330 390 220 360 110C290 130 230 220 220 340z"/></g>
<g fill="#6abf69" stroke="#1f6328" stroke-width="3.5"><path d="M196 350C140 356 96 330 78 296C130 296 180 316 196 350z"/><path d="M224 350C280 356 324 330 342 296C290 296 240 316 224 350z"/></g>
<g fill="none" stroke="#c9a227" stroke-width="7"><path d="M184 336C160 270 150 210 146 160M236 336C260 270 270 210 274 160"/></g><g fill="#ffd43b" stroke="#8a6a00" stroke-width="3"><ellipse cx="144" cy="144" rx="14" ry="24"/><ellipse cx="276" cy="144" rx="14" ry="24"/></g>
<g fill="#a5d6a7" stroke="#1f6328" stroke-width="3.5"><path d="M202 270V110h16v160C262 280 262 350 210 354C158 350 158 280 202 270z"/><path d="M184 110q26-28 52 0q-26 16-52 0z" fill="#7b4fa0" stroke="#4a2a66"/></g><circle cx="196" cy="314" r="13" fill="#fff" stroke="#4a2a66" stroke-width="3"/><circle cx="224" cy="314" r="13" fill="#fff" stroke="#4a2a66" stroke-width="3"/>`,
p:[[74,160,"L","Peiteal","Petal","Meallann a dhath feithidí.","Its colour attracts insects.",["piotal"]],
[144,142,"L","Antar","Anther","Déantar pailin anseo. Cuid den staimín (an chuid fhireann).","Pollen is made here. Part of the stamen (the male part)."],
[158,240,"L","Filiméad","Filament","Coinníonn sé an t-antar suas. Cuid den staimín.","Holds up the anther. Part of the stamen."],
[110,312,"L","Seipeal","Sepal","Cosnaíonn sé an bachlóg sula n-osclaíonn sí.","Protects the bud before it opens."],
[212,106,"R","Stiogma","Stigma","Greamaíonn an phailin anseo.","Pollen sticks here."],
[212,190,"R","Stíl","Style","Ceanglaíonn sí an stiogma leis an ubhagán.","Joins the stigma to the ovary."],
[240,286,"R","Ubhagán","Ovary","Tá na hubhúlaigh istigh ann.","The ovules are inside it."],
[226,318,"R","Ubhúlach","Ovule","Déantar síol de tar éis toirchithe.","Becomes a seed after fertilisation."]]},

{k:"atairgeadh-baineann",t:["Córas atáirgthe na mná","Female reproductive system"],tp:["atairgeadh-daonna"],w:420,h:340,art:`
<path d="M172 96C120 60 70 70 62 130M248 96C300 60 350 70 358 130" fill="none" stroke="#8d3a55" stroke-width="19" stroke-linecap="round"/><path d="M172 96C120 60 70 70 62 130M248 96C300 60 350 70 358 130" fill="none" stroke="#f3a5b8" stroke-width="12" stroke-linecap="round"/>
<path d="M156 88Q210 66 264 88C262 150 240 180 234 216H186C180 180 158 150 156 88z" fill="#e58aa0" stroke="#8d3a55" stroke-width="4"/><path d="M180 104Q210 94 240 104C236 146 222 170 214 212H206C198 170 184 146 180 104z" fill="#fbdbe3" stroke="#8d3a55" stroke-width="2.500"/>
<path d="M184 214h52v28h-52z" fill="#c4627c" stroke="#8d3a55" stroke-width="4"/><path d="M190 242h40v82h-40z" fill="#f3b9c7" stroke="#8d3a55" stroke-width="4"/>
<g fill="#f7e2a8" stroke="#9a7416" stroke-width="4"><ellipse cx="86" cy="164" rx="27" ry="19"/><ellipse cx="334" cy="164" rx="27" ry="19"/></g><g fill="#d9a441"><circle cx="80" cy="162" r="5"/><circle cx="96" cy="168" r="5"/><circle cx="328" cy="168" r="5"/><circle cx="344" cy="162" r="5"/></g>`,
p:[[108,74,"L","Feadán fallópach","Fallopian tube","Tarlaíonn toirchiú anseo de ghnáth.","Fertilisation usually happens here."],
[84,166,"L","Ubhagán","Ovary","Scaoiltear ubh anseo gach mí.","An egg is released here each month."],
[236,130,"R","Útaras","Uterus","Fásann an leanbh anseo.","The baby grows here.",["broinn"]],
[226,228,"R","Ceirbheacs","Cervix","Bun an útarais.","The neck of the uterus."],
[212,284,"R","Faighin","Vagina","Téann an leanbh amach tríd an bhfaighin ag am breithe.","The baby passes out through it at birth."]]},

{k:"proifil-fuinnimh",t:["Próifíl fuinnimh (eisiteirmeach)","Energy profile (exothermic)"],tp:["fuinneamh-imoibrithe"],w:440,h:360,art:`
<path d="M50 24V320H420" fill="none" stroke="#24343a" stroke-width="4"/><path d="M42 36l8-16 8 16M408 312l16 8-16 8" fill="none" stroke="#24343a" stroke-width="4"/>
<path d="M60 170H130C180 170 176 56 222 56C272 56 266 270 320 270H410" fill="none" stroke="#c2412d" stroke-width="7"/><path d="M130 170H400" stroke="#6d7a80" stroke-width="2.500" stroke-dasharray="7 6"/>
<path d="M222 164V68m-9 13l9-14 9 14M222 158" fill="none" stroke="#1d6fb5" stroke-width="5"/><path d="M370 176v84m-9-13l9 14 9-14" fill="none" stroke="#2f7d32" stroke-width="5"/>`,
p:[[52,70,"L","Fuinneamh","Energy","An ais ingearach.","The vertical axis."],
[92,170,"L","Imoibreáin","Reactants","Na substaintí ag tús an imoibrithe.","The substances at the start of the reaction.",["imoibrithe"]],
[222,112,"R","Fuinneamh gníomhachtúcháin","Activation energy","An fuinneamh a theastaíonn chun an t-imoibriú a thosú.","The energy needed to start the reaction."],
[370,212,"R","Fuinneamh a scaoiltear","Energy released","Éiríonn an timpeallacht níos teo.","The surroundings get warmer."],
[404,270,"R","Táirgí","Products","Na substaintí a dhéantar. Tá níos lú fuinnimh acu anseo.","The substances made. They have less energy here."]]}
];
// Labelled diagrams: look, put the labels on, find the part, spell it.
// Loaded before the site's main script, which asks window.LIPEID for a topic's diagrams.
window.LIPEID=(()=>{
const D=LIPEID_D;
const ST={
ga:{tab:"Lipéid",h:"Léaráidí le lipéid",lead:"Foghlaim ainm gach coda. Tosaigh le Féach, ansin triail na gníomhaíochtaí.",tile:"Micreascóp, cill, croí agus eile. Cuir na lipéid air tú féin.",
look:"Féach",drag:"Cuir na lipéid air",find:"Aimsigh é",type:"Litrigh é",both:"Taispeáin an Béarla",
lookI:"Brúigh ar lipéad chun a fháil amach cad a dhéanann an chuid sin.",dragI:"Tarraing gach focal go dtí an áit cheart. Nó brúigh focal, ansin brúigh an áit.",findI:"Brúigh ar an áit cheart sa léaráid.",typeI:"Scríobh ainm na coda atá lasta.",
where:"Cá bhfuil",yes:"Ceart!",thatis:"Sin",notit:"Triail arís.",part:"Cuid",check:"Seiceáil",hint:"Leid",skip:"Taispeáin an freagra",next:"Ar aghaidh",again:"Arís",score:"Ceart ar an gcéad iarracht",best:"An scór is fearr",well:"Maith thú!",fada:"Beagnach! Féach ar na fadaí:",ans:"An freagra",also:"Ainm eile a d'fheicfeá",all:"Gach léaráid",topic:"Topaic",see:"Oscail an léaráid",yourans:"Do fhreagra",back:"Ar ais"},
en:{tab:"Labels",h:"Labelled diagrams",lead:"Learn the name of every part. Start with Look, then try the activities.",tile:"Microscope, cell, heart and more. Put the labels on yourself.",
look:"Look",drag:"Put the labels on",find:"Find it",type:"Spell it",both:"Show the Irish",
lookI:"Tap a label to find out what that part does.",dragI:"Drag each word to the right place. Or tap a word, then tap the place.",findI:"Tap the right place in the diagram.",typeI:"Write the name of the part that is lit up.",
where:"Where is",yes:"Correct!",thatis:"That is",notit:"Try again.",part:"Part",check:"Check",hint:"Hint",skip:"Show the answer",next:"Next",again:"Again",score:"Right first time",best:"Best score",well:"Well done!",fada:"Nearly! Look at the fadas:",ans:"The answer",also:"Another Irish name you may see",all:"All diagrams",topic:"Topic",see:"Open the diagram",yourans:"Your answer",back:"Back"}};
const lg=()=>(document.documentElement.lang||"").slice(0,2)==="ga"?"ga":"en";
const s=k=>ST[lg()][k];
const e=x=>String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const N=p=>p[lg()==="ga"?3:4],O=p=>p[lg()==="ga"?4:3],W=p=>p[lg()==="ga"?5:6],other=()=>lg()==="ga"?"en":"ga";
const T=d=>d.t[lg()==="ga"?0:1];
const KEY="jcs-lipeid";let R={};try{R=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(x){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(R))}catch(x){}};
let both=!!R.both,mode="look";
const css=document.createElement("style");css.textContent=`
.lp-top{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.lp h2{margin:0 0 6px}.lp-ins{margin:0 0 12px}
.lp-pick{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px}
.lp-stage{position:relative;margin:0 auto}
.lp-art{position:absolute;background:#f7fbfc;border:1px solid var(--line);border-radius:14px;overflow:hidden}.lp-art svg{display:block;width:100%;height:100%}
.lp-lines{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.lp-lines .o{stroke:#fff;stroke-width:5.5;stroke-opacity:.8}.lp-lines .i{stroke:#24343a;stroke-width:2}.lp-lines .x{stroke:var(--ink);stroke-width:2}.lp-lines .on.i,.lp-lines .on.x{stroke:#c2412d;stroke-width:3.5}
.lp-l{position:absolute;box-sizing:border-box;min-height:44px;padding:7px 12px;border-radius:10px;border:2px solid var(--green);background:var(--bg);color:var(--ink);font:600 17px/1.25 Lexend,system-ui,sans-serif;text-align:left;hyphens:none}
.lp-l small,.lp-li small{display:block;font-size:14px;font-weight:400;color:var(--soft)}
.lp-l.on,.lp-li.on{background:var(--gold);border-color:var(--gold);color:#14201b}.lp-l.on small,.lp-li.on small{color:#14201b}
.lp-l.slot{border:2px dashed var(--soft);color:var(--soft)}.lp-l.ok{border:2px solid var(--ok);background:color-mix(in srgb,var(--ok) 14%,var(--bg))}
.lp-d{position:absolute;transform:translate(-50%,-50%);border-radius:50%;border:2px solid #fff;background:#10343d;color:#fff;font:700 14px/1 Lexend,system-ui,sans-serif;padding:0;display:grid;place-items:center;box-shadow:0 1px 3px #0007}
.lp-d.s{width:14px;height:14px}.lp-d.b{width:27px;height:27px}.lp-d::after{content:"";position:absolute;inset:-8px;border-radius:50%}
.lp-d.on{background:#ffc83d;color:#14201b;border-color:#14201b;z-index:2}.lp-d.b.on{width:34px;height:34px;font-size:16px}.lp-d.ok{background:#1a8f4c}.lp-d.hot,.lp-l.hot{outline:4px solid #ffc83d}
.lp-l:focus-visible,.lp-d:focus-visible,.lp-li:focus-visible,.lp-w:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.lp-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}.lp-li{display:flex;gap:9px;align-items:center;text-align:left;min-height:48px;padding:7px 9px;border:2px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:600 16px/1.25 Lexend,system-ui,sans-serif;overflow-wrap:break-word}
.lp-li i{flex:none;width:26px;height:26px;border-radius:50%;background:#10343d;color:#fff;display:grid;place-items:center;font:700 14px/1 Lexend,system-ui,sans-serif}.lp-li.ok{border-color:var(--ok)}
.lp-info{margin-top:14px;min-height:112px}.lp-info h3{font-size:22px;margin-bottom:4px}.lp-info p{margin:4px 0}
.lp-pool{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}.lp-w{touch-action:none;user-select:none;-webkit-user-select:none;min-height:46px;padding:9px 14px;border-radius:12px;border:2px solid var(--green);background:var(--bg);color:var(--ink);font:600 17px/1.25 Lexend,system-ui,sans-serif;text-align:left}
.lp-w.on{background:var(--gold);border-color:var(--gold);color:#14201b}.lp-gh{position:fixed;z-index:99;pointer-events:none;opacity:.95;margin:0;box-shadow:0 8px 20px #0004}
.lp-ask{font-size:21px;font-weight:600;margin:0 0 10px}.lp-fb{min-height:1.6em;margin:10px 0 0;font-weight:600}.lp-fb.g{color:var(--ok)}.lp-fb.r{color:var(--bad)}
.lp-f{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}.lp-f input{flex:1 1 220px;font:600 18px/1.3 Lexend,system-ui,sans-serif;min-height:48px;padding:8px 12px;border:2px solid var(--green);border-radius:12px;background:var(--bg);color:var(--ink)}
.lp-f .fa{min-width:44px;min-height:44px;border:2px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font:600 19px/1 Lexend,system-ui,sans-serif}
.lp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(220px,100%),1fr));gap:14px;margin-top:18px}.lp-c{display:block;text-decoration:none;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--card);font-weight:600}.lp-c:hover{border-color:var(--green)}.lp-c div{background:#f7fbfc;padding:8px}.lp-c svg{display:block;width:100%;height:170px}.lp-c span{display:block;padding:12px 14px}.lp-c small{display:block;font-weight:400;color:var(--soft);font-size:14px}
.lp-call{display:flex;flex-wrap:wrap;gap:12px 18px;align-items:center;margin:0 0 22px;padding:14px 18px;border-radius:14px;background:var(--card);border:2px solid var(--green)}.lp-call b{flex:1 1 220px;font-size:18px}
@media(prefers-reduced-motion:no-preference){.lp-d.ask{animation:lpp 1.1s ease-in-out infinite alternate}@keyframes lpp{to{box-shadow:0 0 0 9px #ffc83d88}}}`;
document.head.append(css);

const svg=d=>`<svg viewBox="0 0 ${d.w} ${d.h}" aria-hidden="true">${d.art}</svg>`;
let ro=null;
function mount(el,ds,first){
  let d=ds.find(x=>x.k===first)||ds[0],run=null,sel=null;
  // run: state of the current activity {order,i,miss,done,right}
  const start=()=>{sel=null;run=mode==="look"?null:{order:mix(d.p.map((_,i)=>i)),i:0,miss:new Set(),done:new Set(),fb:"",cls:"",wait:false}};
  const finish=()=>run&&run.done.size===d.p.length;
  const right=i=>{run.done.add(i);if(finish()){const sc=d.p.length-run.miss.size,k=d.k+":"+mode;if(!(R[k]>=sc)){R[k]=sc;save()}}};
  const lblHtml=(p,i)=>`<span>${e(N(p))}</span>`;
  const shown=i=>!run||run.done.has(i);
  let W=0;
  function draw(){
    if(!run&&mode!=="look")start();
    const asked=run&&!finish()&&mode!=="drag"?run.order[run.i]:-1;
    el.innerHTML=`<div class="lp">${ds.length>1?`<div class="lp-pick">${ds.map(x=>`<button type="button" class="btn${x===d?"":" ghost"}" data-g="${x.k}">${e(T(x))}</button>`).join("")}</div>`:""}
    <h2>${e(T(d))}</h2>${lg()==="ga"&&d.alt?`<p class="note lp-ins">${e(s("also"))}: ${e(d.alt)}</p>`:""}
    <div class="lp-top" role="group">${["look","drag","find","type"].map(m=>`<button type="button" class="btn${m===mode?"":" ghost"}" aria-pressed="${m===mode}" data-m="${m}">${e(s(m))}</button>`).join("")}</div>
    <p class="lp-ins">${e(s(mode+"I"))}</p>
    ${mode==="find"&&asked>=0?`<p class="lp-ask" aria-live="polite">${e(s("where"))}: <b>${e(N(d.p[asked]))}</b>?</p>`:""}
    ${mode==="look"?`<p class="lp-ins"><button type="button" class="btn ghost" data-both aria-pressed="${both}">${both?"✓ ":""}${e(s("both"))}</button></p>`:""}
    <div class="lp-stage"></div><div class="lp-under"></div></div>`;
    stage(asked);under(asked)}
  function stage(asked){
    const st=el.querySelector(".lp-stage");W=el.clientWidth;const narrow=W<640,P=d.p;
    const dot=(i,x,y,big)=>{const on=run?i===asked&&mode==="type":sel===i;return `<button type="button" class="lp-d ${big?"b":"s"}${on?" on":""}${on&&run?" ask":""}${run&&run.done.has(i)?" ok":""}" data-i="${i}" style="left:${x}px;top:${y}px" aria-label="${e(shown(i)?N(P[i]):s("part")+" "+(i+1))}">${big?i+1:""}</button>`};
    const text=i=>`${e(N(P[i]))}${both&&!run?`<small lang="${other()}">${e(O(P[i]))}</small>`:""}`;
    if(narrow){
      const h=W*d.h/d.w;st.style.cssText=`width:${W}px;height:${h}px`;
      st.innerHTML=`<div class="lp-art" style="inset:0">${svg(d)}</div>`+P.map((p,i)=>dot(i,p[0]*W/d.w,p[1]*W/d.w,true)).join("");
      return}
    const total=Math.min(W,1040),col=Math.min(250,Math.max(158,total*.25)),gap=34,aw=Math.min(500,total-2*(col+gap)),k=aw/d.w,ah=d.h*k,ax=(total-aw)/2;
    st.style.width=total+"px";
    st.innerHTML=`<div class="lp-art" style="left:${ax}px;width:${aw}px;height:${ah}px">${svg(d)}</div><svg class="lp-lines"></svg>`+
      P.map((p,i)=>`<button type="button" class="lp-l${shown(i)?run?" ok":"":" slot"}${sel===i&&!run?" on":""}" data-i="${i}" lang="${lg()}" style="${p[2]==="L"?`right:${total-col}px`:`left:${total-col}px`};${shown(i)?`max-width:${col}px`:`width:${Math.min(col,150)}px`}">${shown(i)?text(i):i+1}</button>`).join("");
    const L=[...st.querySelectorAll(".lp-l")];let H=ah;const pos={};
    for(const side of["L","R"]){
      const a=P.map((p,i)=>i).filter(i=>P[i][2]===side).sort((x,y)=>P[x][1]-P[y][1]),hh=a.map(i=>L[i].offsetHeight),g=9,ys=[];
      a.forEach((i,n)=>{ys[n]=Math.max(P[i][1]*k-hh[n]/2,n?ys[n-1]+hh[n-1]+g:0)});
      const need=hh.reduce((x,y)=>x+y+g,-g),lim=Math.max(ah,need);H=Math.max(H,lim);
      for(let n=a.length-1,m=lim;n>=0;n--){ys[n]=Math.min(ys[n],m-hh[n]);m=ys[n]-g}
      a.forEach((i,n)=>{pos[i]=[ys[n],hh[n]]})}
    const off=(H-ah)/2;st.style.height=H+"px";st.querySelector(".lp-art").style.top=off+"px";
    // The part of a line over the drawing is dark on a white halo; the part outside follows the page colour.
    let ln="";P.forEach((p,i)=>{L[i].style.top=pos[i][0]+"px";const x2=ax+p[0]*k,y2=off+p[1]*k,y1=pos[i][0]+pos[i][1]/2,lft=p[2]==="L",x1=lft?total-(total-col):total-col,ex=lft?ax:ax+aw,c=sel===i&&!run?" on":"";
      ln+=`<path class="x${c}" d="M${x1} ${y1}L${ex} ${y1}"/><path class="o" d="M${ex} ${y1}L${x2} ${y2}"/><path class="i${c}" d="M${ex} ${y1}L${x2} ${y2}"/>`});
    st.querySelector(".lp-lines").innerHTML=ln;
    st.insertAdjacentHTML("beforeend",P.map((p,i)=>dot(i,ax+p[0]*k,off+p[1]*k,!!run)).join(""))}
  function under(asked){
    const u=el.querySelector(".lp-under"),P=d.p,narrow=W<640;let h="";
    const info=i=>`<div class="panel lp-info" aria-live="polite">${i==null?`<p class="note">${e(s("lookI"))}</p>`:`<h3 lang="${lg()}">${e(N(P[i]))}</h3><p lang="${other()}">${e(O(P[i]))}</p><p>${e(W2(P[i]))}</p>${P[i][7]?`<p class="note">${e(s("also"))}: <span lang="ga">${e(P[i][7].join(", "))}</span></p>`:""}`}</div>`;
    if(!run){if(narrow)h+=info(sel)+`<div class="lp-list">${P.map((p,i)=>`<button type="button" class="lp-li${sel===i?" on":""}" data-i="${i}"><i>${i+1}</i><span>${e(N(p))}${both?`<small lang="${other()}">${e(O(p))}</small>`:""}</span></button>`).join("")}</div>`;else h+=info(sel)}
    else{
      const fb=`<p class="lp-fb ${run.cls}" role="status">${run.fb}</p>`;
      if(finish()){const sc=P.length-run.miss.size;h+=`<div class="panel" style="margin-top:14px"><p class="big" style="font-size:32px">${sc>=P.length*.7?e(s("well")):`${sc} / ${P.length}`}</p><p>${e(s("score"))}: <b>${sc} / ${P.length}</b> · ${e(s("best"))}: <b>${R[d.k+":"+mode]} / ${P.length}</b></p><button type="button" class="btn" data-again>${e(s("again"))}</button></div>`}
      else if(mode==="drag")h+=`<div class="lp-pool">${run.order.filter(i=>!run.done.has(i)).map(i=>`<button type="button" class="lp-w${sel===i?" on":""}" data-w="${i}" lang="${lg()}">${e(N(P[i]))}</button>`).join("")}</div>`+fb;
      else if(mode==="find")h+=fb;
      else h+=`<p class="lp-ask" style="margin-top:14px">${e(s("part"))} ${asked+1}</p><p class="note">${e(P[asked][5+(lg()==="ga"?0:1)])}</p>${run.wait?fb+`<button type="button" class="btn" data-next>${e(s("next"))} →</button>`:`<form class="lp-f"><input id="lp-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="${lg()}" aria-label="${e(s("yourans"))}"><button class="btn">${e(s("check"))}</button></form>${lg()==="ga"?`<div class="lp-f">${[..."áéíóú"].map(c=>`<button type="button" class="fa" data-c="${c}">${c}</button>`).join("")}</div>`:""}<div class="lp-f"><button type="button" class="btn ghost" data-hint>${e(s("hint"))}</button><button type="button" class="btn ghost" data-skip>${e(s("skip"))}</button></div>${fb}`}`;
      if(narrow&&run.done.size)h+=`<div class="lp-list">${P.map((p,i)=>run.done.has(i)?`<div class="lp-li ok"><i>${i+1}</i><span>${e(N(p))}</span></div>`:"").join("")}</div>`}
    u.innerHTML=h}
  const W2=p=>p[lg()==="ga"?5:6];
  const say=(t,c)=>{run.fb=t;run.cls=c};
  const place=(w,i)=>{if(w===i){right(i);sel=null;say(`✓ ${e(s("yes"))} ${e(N(d.p[i]))}`,"g")}else{run.miss.add(w);say(`✗ ${e(s("notit"))}`,"r")}draw()};
  const guess=i=>{const a=run.order[run.i];if(run.done.has(i))return;if(i===a){right(a);run.i++;say(`✓ ${e(s("yes"))} ${e(N(d.p[a]))}`,"g")}else{run.miss.add(a);say(`✗ ${e(s("thatis"))}: ${e(N(d.p[i]))}. ${e(s("notit"))}`,"r")}draw()};
  const norm=x=>x.trim().toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g," "),bare=x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  const strip=x=>x.replace(/^(an t-|an |na |the )/,"");
  const typed=v=>{const a=run.order[run.i],p=d.p[a],n=N(p),oks=[n,...(lg()==="ga"?p[7]||[]:[])].map(norm),g=norm(v);if(!g)return;
    const hit=oks.find(o=>o===g||strip(o)===strip(g)),near=oks.find(o=>strip(bare(o))===strip(bare(g)));
    if(hit||near){right(a);if(hit)say(`✓ ${e(s("yes"))} ${e(n)}`,"g");else say(`${e(s("fada"))} <b>${e(near===oks[0]?n:near)}</b>`,"g");step()}
    else{run.miss.add(a);say(`✗ ${e(s("notit"))}`,"r");const keep=v;draw();const x=el.querySelector("#lp-in");x.value=keep;x.focus({preventScroll:true})}};
  const step=()=>{if(!finish())run.wait=true;draw();const b=el.querySelector("[data-next]");if(b)b.focus({preventScroll:true})};
  el.onsubmit=ev=>{ev.preventDefault();typed(el.querySelector("#lp-in").value)};
  let dr=null,skipClick=false;
  el.onclick=ev=>{
    if(skipClick){skipClick=false;return}
    const q=x=>ev.target.closest(x);let b;
    if(b=q("[data-g]")){d=ds.find(x=>x.k===b.dataset.g);run=null;start();draw();return}
    if(b=q("[data-m]")){mode=b.dataset.m;start();draw();return}
    if(q("[data-both]")){both=!both;R.both=both;save();draw();return}
    if(q("[data-again]")){start();draw();return}
    if(q("[data-next]")){run.i++;run.wait=false;run.fb="";draw();const x=el.querySelector("#lp-in");if(x)x.focus({preventScroll:true});return}
    if(b=q("[data-c]")){const x=el.querySelector("#lp-in"),a=x.selectionStart,z=x.selectionEnd;x.setRangeText(b.dataset.c,a,z,"end");x.focus({preventScroll:true});return}
    if(q("[data-hint]")){const v=el.querySelector("#lp-in").value,a=run.order[run.i];run.miss.add(a);say(`${e(s("hint"))}: <span style="letter-spacing:.12em">${e(N(d.p[a]).split(" ").map(w=>w[0]+"_".repeat(w.length-1)).join("   "))}</span>`,"");draw();const x=el.querySelector("#lp-in");x.value=v;x.focus({preventScroll:true});return}
    if(q("[data-skip]")){const a=run.order[run.i];run.miss.add(a);right(a);say(`${e(s("ans"))}: ${e(N(d.p[a]))}`,"");step();return}
    if(b=q("[data-w]")){const w=+b.dataset.w;sel=sel===w?null:w;draw();const f=el.querySelector(`[data-w="${w}"]`);if(f)f.focus({preventScroll:true});return}
    if(b=q("[data-i]")){const i=+b.dataset.i;if(!run){sel=sel===i?null:i;const t=b.className.split(" ")[0];draw();const f=el.querySelector(`.${t}[data-i="${i}"]`);if(f)f.focus({preventScroll:true});return}
      if(mode==="find"&&!finish())guess(i);else if(mode==="drag"&&sel!=null&&!run.done.has(i))place(sel,i)}};
  el.onpointerdown=ev=>{skipClick=false;const w=ev.target.closest("[data-w]");if(w)dr={w,x:ev.clientX,y:ev.clientY,g:null}};
  const target=ev=>{const t=document.elementFromPoint(ev.clientX,ev.clientY),a=t&&t.closest(".lp-l.slot,.lp-d:not(.ok)");if(a&&el.contains(a))return a;
    let m=null,md=34;el.querySelectorAll(".lp-d:not(.ok)").forEach(x=>{const r=x.getBoundingClientRect(),q=Math.hypot(r.left+r.width/2-ev.clientX,r.top+r.height/2-ev.clientY);if(q<md){md=q;m=x}});return m};
  el.onpointermove=ev=>{if(!dr)return;if(!dr.g){if(Math.hypot(ev.clientX-dr.x,ev.clientY-dr.y)<8)return;const r=dr.w.getBoundingClientRect();dr.g=dr.w.cloneNode(true);dr.g.classList.add("lp-gh");dr.g.style.width=r.width+"px";dr.dx=dr.x-r.left;dr.dy=dr.y-r.top;document.body.append(dr.g);try{dr.w.setPointerCapture(ev.pointerId)}catch(x){}}
    // on touch, lift the word above the finger so the place under it stays visible
    dr.g.style.left=ev.clientX-dr.dx+"px";dr.g.style.top=ev.clientY-dr.dy-(ev.pointerType==="touch"?44:0)+"px";el.querySelectorAll(".hot").forEach(x=>x.classList.remove("hot"));const t=target(ev);if(t)t.classList.add("hot");
    if(ev.clientY<70)scrollBy(0,-14);else if(ev.clientY>innerHeight-40)scrollBy(0,14)};
  el.onpointerup=ev=>{const c=dr;dr=null;if(!c||!c.g)return;c.g.remove();skipClick=true;setTimeout(()=>{skipClick=false},50);const t=target(ev);if(t)place(+c.w.dataset.w,+t.dataset.i);else el.querySelectorAll(".hot").forEach(x=>x.classList.remove("hot"))};
  el.onpointercancel=()=>{if(dr&&dr.g)dr.g.remove();dr=null};
  start();draw();
  if(ro)ro.disconnect();ro=new ResizeObserver(()=>{if(!el.isConnected){ro.disconnect();return}if(Math.abs(el.clientWidth-W)>2){const x=el.querySelector("#lp-in"),v=x&&x.value,f=x===document.activeElement;draw();const y=el.querySelector("#lp-in");if(y&&v){y.value=v;if(f)y.focus({preventScroll:true})}}});ro.observe(el);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(el.isConnected&&!run)draw()});
}
const forTopic=id=>D.filter(d=>d.tp.includes(id));
// the button on a topic's Learn tab
const call=id=>{const ds=forTopic(id);return ds.length?`<div class="lp-call"><b>${e(s("h"))}: ${ds.map(d=>e(T(d))).join(", ")}</b><button type="button" class="btn" data-golabels>${e(s("see"))}</button></div>`:""};
const tile=()=>`<a class="tool" href="#lipeid"><b>${e(s("h"))}</b>${e(s("tile"))}</a>`;
function page(app,h,foot,name){
  const k=h.slice(7),d=D.find(x=>x.k===k);
  if(d){app.innerHTML=`<main class="wrap"><a class="back" href="#lipeid">← ${e(s("all"))}</a><div id="lpp"></div><p style="margin-top:22px">${e(s("topic"))}: ${d.tp.map(t=>`<a href="#${t}">${e(name(t))}</a>`).join(", ")}</p></main>`+foot;mount(document.getElementById("lpp"),[d])}
  else app.innerHTML=`<main class="wrap"><a class="back" href="#">← ${e(s("back"))}</a><h1>${e(s("h"))}</h1><p style="max-width:62ch">${e(s("lead"))}</p><div class="lp-grid">${D.map(d=>`<a class="lp-c" href="#lipeid-${d.k}"><div>${svg(d)}</div><span>${e(T(d))}<small>${e(name(d.tp[0]))}</small></span></a>`).join("")}</div></main>`+foot}
return{has:id=>forTopic(id).length>0,mount:(el,id)=>mount(el,forTopic(id)),call,tile,page,reset:()=>{mode="look"}}
})();
