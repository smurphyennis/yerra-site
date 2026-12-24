// Labelled diagrams, built from /mnt/project-files/lc-labels/ (diagrams.js, glue.js) and the jc-science-labels engine
window.LIPEID_TILE={"ga": "Balla, urlár, díon agus staighre. Cuir na lipéid air tú féin.", "en": "Wall, floor, roof and stairs. Put the labels on yourself."};window.LIPEID_NAMES={"guide5":["An cúrsa nua: Teicneolaíocht Foirgníochta","The new course: Construction Technology"],"design":["Dearadh foirgneamh agus lonnaíocht","Design of buildings and settlement"],"heritage":["Oidhreacht agus caomhnú","Heritage and conservation"],"planning":["Láithreán a roghnú agus cead pleanála","Choosing a site and planning permission"],"safety":["Sláinte agus sábháilteacht","Health and safety"],"universal":["Dearadh uilíoch","Universal design"],"properties":["Ábhair agus a n-airíonna","Materials and their properties"],"timber":["Adhmad","Timber"],"concrete":["Coincréit","Concrete"],"circular":["Ábhair inbhuanaithe agus an geilleagar ciorclach","Sustainable materials and the circular economy"],"drawing":["Próiseas dearaidh, líníocht agus BIM","Design process, drawing and BIM"],"craft":["Scileanna ceardaíochta: uirlisí agus ailt","Craft skills: tools and joints"],"wmark":["Adhmadóireacht: tomhas agus marcáil amach","Woodwork: measuring and marking out"],"wtools":["Adhmadóireacht: uirlisí láimhe agus géarú","Woodwork: hand tools and sharpening"],"wframe":["Adhmadóireacht: ailt fráma","Woodwork: frame joints"],"wcarcase":["Adhmadóireacht: boscaí, tarraiceáin agus seilfeanna","Woodwork: boxes, drawers and shelves"],"wmachine":["Adhmadóireacht: meaisíní agus uirlisí cumhachta","Woodwork: machines and power tools"],"wfix":["Adhmadóireacht: gliúnna, scriúnna agus feistis","Woodwork: glues, screws and fittings"],"wfinish":["Adhmadóireacht: greanáil agus bailchríochnú","Woodwork: sanding and finishing"],"wproject":["Adhmadóireacht: an tionscadal agus an fholió","Woodwork: the project and folio"],"wtest":["Adhmadóireacht: an tástáil phraiticiúil","Woodwork: the practical test"],"fabric":["Conas a oibríonn an chreatlach: prionsabail","How the fabric works: principles"],"foundations":["Bunrudaí","Foundations"],"floors":["Bunurláir","Ground floors"],"walls":["Ballaí seachtracha","External walls"],"upperfloor":["Urláir uachtaracha","Upper floors"],"roofs":["Díonta","Roofs"],"stairs":["Staighrí","Stairs"],"windows":["Fuinneoga agus doirse","Windows and doors"],"fire":["Sábháilteacht ar dhóiteán agus fuaim","Fire safety and sound"],"passive":["Dearadh éighníomhach agus fuinneamh gar do nialas","Passive design and nearly zero energy"],"retrofit":["Tithe níos sine a aisfheistiú","Retrofitting older homes"],"resilience":["Athléimneacht aeráide agus foirgnimh shláintiúla","Climate resilience and healthy buildings"],"regulations":["Rialacháin foirgníochta","Building regulations"],"comfort":["Compord agus aistriú teasa","Comfort and heat transfer"],"uvalue":["U-luachanna","U-values"],"heatloss":["Cailleadh teasa agus costas","Heat loss and cost"],"airtight":["Aerdhíonacht","Airtightness"],"ventilation":["Aeráil agus caighdeán aeir","Ventilation and air quality"],"heating":["Córais téimh agus foinsí fuinnimh","Heating systems and energy sources"],"water":["Uisce te agus fuar","Hot and cold water"],"electricity":["Leictreachas sa bhaile","Electricity in the home"],"drainage":["Draenáil","Drainage"],"wastewater":["Cóireáil fuíolluisce ar an láithreán","Wastewater treatment on site"],"smart":["Fuinneamh in-athnuaite agus tithe cliste","Renewables and smart homes"],"guide6":["Cúrsa 2027: Staidéar Foirgníochta","The 2027 course: Construction Studies"],"flues":["Teallaigh, múcháin agus soirn","Fireplaces, flues and stoves"]};
// Labelled diagrams for the Leaving Cert technical subjects (Construction, Engineering, DCG).
// Same format as jc-science-labels: k, t [ga,en], tp topic ids, w/h, art (SVG), p parts [x,y,side,ga,en,note ga,note en,other names]
// Irish terms follow the site's own Irish pages (foirgniocht, innealtoireacht, grafaic-dhearaidh) and téarma.ie.
const LIPEID_D=[
{k:"balla-urlar",s:"con",t:["Cuasbhalla, urlár agus bunsraith","Cavity wall, floor and foundation"],tp:["walls","floors","foundations","fabric"],w:440,h:520,art:`
<rect x="0" y="380" width="94" height="140" fill="#b98a5a"/><rect x="94" y="430" width="346" height="90" fill="#b98a5a"/>
<g fill="#8a5d34" opacity=".5"><circle cx="30" cy="470" r="3"/><circle cx="160" cy="500" r="3"/><circle cx="330" cy="480" r="3"/><circle cx="400" cy="505" r="3"/></g>
<rect x="60" y="440" width="240" height="60" fill="#b7bcc0" stroke="#24343a" stroke-width="3"/>
<g fill="#8d9599"><circle cx="90" cy="470" r="3"/><circle cx="150" cy="458" r="3"/><circle cx="210" cy="480" r="3"/><circle cx="270" cy="465" r="3"/></g>
<rect x="246" y="330" width="194" height="100" fill="#cfc5b4" stroke="#24343a" stroke-width="2"/>
<g fill="#8f8574"><circle cx="270" cy="360" r="5"/><circle cx="310" cy="395" r="6"/><circle cx="350" cy="350" r="4"/><circle cx="390" cy="410" r="6"/><circle cx="420" cy="365" r="5"/><circle cx="290" cy="415" r="4"/></g>
<rect x="246" y="322" width="194" height="8" fill="#f2df9b" stroke="#24343a" stroke-width="1.5"/>
<path d="M190 318H440" stroke="#1d2a30" stroke-width="5"/>
<rect x="246" y="286" width="194" height="30" fill="#ffd84a" stroke="#24343a" stroke-width="2"/>
<rect x="236" y="250" width="10" height="68" fill="#ffd84a" stroke="#24343a" stroke-width="1.5"/>
<rect x="246" y="250" width="194" height="36" fill="#a9b0b4" stroke="#24343a" stroke-width="2.5"/>
<rect x="100" y="90" width="40" height="350" fill="#cfd4d6" stroke="#24343a" stroke-width="3"/><rect x="190" y="90" width="40" height="350" fill="#cfd4d6" stroke="#24343a" stroke-width="3"/>
<g stroke="#9aa2a6" stroke-width="1.5"><path d="M100 130h40M100 170h40M100 210h40M100 250h40M100 290h40M100 330h40M100 370h40M100 410h40M190 130h40M190 170h40M190 210h40M190 290h40M190 330h40M190 370h40M190 410h40"/></g>
<rect x="140" y="90" width="50" height="300" fill="#ffd84a" stroke="#24343a" stroke-width="2"/>
<g fill="#e7b92c"><circle cx="152" cy="120" r="4"/><circle cx="172" cy="150" r="4"/><circle cx="158" cy="190" r="4"/><circle cx="178" cy="230" r="4"/><circle cx="150" cy="270" r="4"/><circle cx="175" cy="310" r="4"/></g>
<rect x="140" y="390" width="50" height="50" fill="#a9b0b4" stroke="#24343a" stroke-width="2"/>
<path d="M120 160h90M120 240h90" stroke="#5b6b72" stroke-width="4"/><path d="M160 154l8 12M168 154l8 12" stroke="#5b6b72" stroke-width="2"/>
<rect x="93" y="90" width="7" height="292" fill="#efe6d2" stroke="#24343a" stroke-width="1.5"/>
<rect x="230" y="90" width="6" height="160" fill="#f6f1e6" stroke="#24343a" stroke-width="1.5"/>
<path d="M98 352h44M188 250h48" stroke="#1d2a30" stroke-width="5"/>
<path d="M0 380h94" stroke="#3d7a32" stroke-width="5"/>`,
p:[[96,200,"L","Rindreáil","Render","Brat tanaí ar aghaidh an bhalla a choinníonn an aimsir amach.","A thin coat on the outside face that keeps the weather out."],
[120,300,"L","Duille seachtrach","Outer leaf","Balla bloic 100 mm ar an taobh amuigh.","The outside 100 mm block wall."],
[165,200,"R","Insliú cuais","Cavity insulation","Coinníonn sé an teas istigh. Lánlíonta nó páirtlíonta.","Keeps the heat in. Full or partial fill."],
[165,240,"L","Ceangal balla","Wall tie","Ceangal cruach dhosmálta a choinníonn na duillí le chéile.","A stainless steel tie that holds the leaves together."],
[210,170,"R","Duille inmheánach","Inner leaf","Balla bloic 100 mm ar an taobh istigh.","The inside 100 mm block wall."],
[233,120,"R","Plástar","Plaster","Bailchríoch mhín ar an taobh istigh. Cabhraíonn sé le haerdhíonacht.","A smooth inside finish. Helps airtightness."],
[120,352,"L","Cúrsa taisdíonach (DPC)","Damp proof course (DPC)","150 mm os cionn talún, stopann sé taise ag éirí.","150 mm above ground, it stops rising damp."],
[40,380,"L","Leibhéal na talún","Ground level","Barr na talún lasmuigh.","The top of the ground outside."],
[165,415,"L","Líonadh cuais","Cavity fill","Coincréit sa chuas faoi leibhéal na talún.","Concrete in the cavity below ground."],
[180,470,"L","Bonn stiallach","Strip foundation","Scaipeann sé ualach an bhalla ar an talamh.","Spreads the wall's load over the ground."],
[380,500,"R","Fo-ithir","Subsoil","An talamh daingean faoin mbunsraith.","The firm ground under the foundation."],
[340,380,"R","Truncáil","Hardcore","Cloch bhriste dlúthaithe faoin urlár.","Compacted broken stone under the floor."],
[400,326,"R","Dalladh gainimh","Sand blinding","Sraith gainimh a chosnaíonn an scannán.","A sand layer that protects the membrane.",["dalladh"]],
[320,318,"R","Bacainn radóin","Radon barrier","Scannán trasna an urláir ar fad a stopann radón agus taise.","A membrane across the whole floor that stops radon and damp.",["scannán taisdíonach (DPM)"]],
[400,301,"R","Insliú urláir","Floor insulation","Insliú faoin leac, 150 go 250 mm.","Insulation under the slab, 150 to 250 mm."],
[241,280,"L","Insliú imlíneach","Perimeter insulation","Stopann sé droichead teirmeach ag ciumhais na leice.","Stops a thermal bridge at the edge of the slab."],
[360,268,"R","Leac choincréite","Concrete slab","Leac 150 mm, an t-urlár struchtúrach.","A 150 mm slab, the structural floor."]]},

{k:"sceimheal",s:"con",t:["Díon claonta: sonra na sceimhle","Pitched roof: eaves detail"],tp:["roofs"],w:460,h:320,art:`<g transform="translate(0,-100)">
<rect x="250" y="250" width="40" height="170" fill="#cfd4d6" stroke="#24343a" stroke-width="3"/><rect x="290" y="250" width="40" height="170" fill="#ffd84a" stroke="#24343a" stroke-width="2"/><rect x="330" y="250" width="40" height="170" fill="#cfd4d6" stroke="#24343a" stroke-width="3"/><rect x="370" y="242" width="5" height="178" fill="#f6f1e6" stroke="#24343a" stroke-width="1.5"/>
<rect x="330" y="236" width="40" height="14" fill="#c58a45" stroke="#24343a" stroke-width="2.5"/>
<rect x="330" y="214" width="130" height="22" fill="#d9a35c" stroke="#24343a" stroke-width="2.5"/>
<rect x="330" y="236" width="130" height="6" fill="#f6f1e6" stroke="#24343a" stroke-width="1.5"/>
<path d="M390 214H460V178L390 201Z" fill="#ffd84a" stroke="#24343a" stroke-width="2"/><g fill="#e7b92c"><circle cx="420" cy="205" r="3.5"/><circle cx="445" cy="196" r="3.5"/></g>
<path d="M150 313L460 142.5L460 170L150 340Z" fill="#e0a95e" stroke="#24343a" stroke-width="3"/>
<path d="M146 311L460 138.5" stroke="#3a7ca5" stroke-width="3"/>
<g fill="#b07a3a" stroke="#24343a" stroke-width="1.5"><rect x="194" y="271.5" width="12" height="9" transform="rotate(-28.8 200 276.5)"/><rect x="254" y="238.5" width="12" height="9" transform="rotate(-28.8 260 243.5)"/><rect x="314" y="205.5" width="12" height="9" transform="rotate(-28.8 320 210.5)"/><rect x="374" y="172.5" width="12" height="9" transform="rotate(-28.8 380 177.5)"/><rect x="434" y="139.5" width="12" height="9" transform="rotate(-28.8 440 144.5)"/></g>
<path d="M135 305.3L460 126.5L460 118.5L135 297.3Z" fill="#4b5560" stroke="#24343a" stroke-width="2"/>
<rect x="146" y="300" width="10" height="50" fill="#f2efe8" stroke="#24343a" stroke-width="2.5"/>
<rect x="156" y="344" width="94" height="6" fill="#f2efe8" stroke="#24343a" stroke-width="2"/>
<path d="M120 316a13 13 0 0 0 26 0z" fill="#6c7a82" stroke="#24343a" stroke-width="2.5"/></g>`,
p:[[250,138,"L","Slinnte","Slates","Ar lataí, forluí dúbailte, coinnithe le tairní copair.","On battens, double lap, held with copper nails."],
[320,109,"R","Lata","Batten","Stráice adhmaid a gcrochtar na slinnte air.","A timber strip the slates hang on."],
[200,181,"L","Scannán inanálaithe","Breather membrane","Coinníonn sé uisce amach ach ligeann sé gal amach.","Keeps water out but lets vapour out."],
[260,166,"R","Rachta","Rafter","Adhmad claonta dín.","A sloping roof timber."],
[430,125,"R","Giarsa síleála","Ceiling joist","Stopann sé na rachtaí ag leathadh na mballaí.","Stops the rafters spreading the walls."],
[350,143,"R","Pláta balla","Wall plate","Adhmad ar an duille inmheánach a iompraíonn na rachtaí.","Timber on the inner leaf that carries the rafters."],
[151,230,"L","Éadanchlár","Fascia board","Clár ag foirceann na rachtaí a iompraíonn an gáitéar.","A board on the rafter ends that carries the gutter.",["éadan"]],
[200,247,"L","Tarrchlár","Soffit board","Dúnann sé faoi na sceimhleacha.","Closes the underside of the eaves.",["tarr"]],
[133,223,"L","Gáitéar","Gutter","Bailíonn sé an bháisteach ón díon.","Collects rain from the roof.",["gáitéar sceimhleacha"]],
[440,100,"R","Insliú áiléir","Attic insulation","300 go 400 mm ar an tsíleáil, le bearna aeir ag na sceimhleacha.","300 to 400 mm on the ceiling, with an air gap at the eaves."],
[420,139,"R","Plástarchlár","Plasterboard","An tsíleáil faoi na giarsaí.","The ceiling under the joists."],
[310,250,"L","Cuasbhalla","Cavity wall","Duillí bloic le hinsliú eatarthu.","Block leaves with insulation between."]]},

{k:"staighre",s:"con",t:["Staighre","Stairs"],tp:["stairs"],w:440,h:410,art:`
<path d="M80 360L380 140V180L80 400Z" fill="#b07a3a" stroke="#24343a" stroke-width="3"/>
<g fill="#f3dcb2" stroke="#24343a" stroke-width="2"><rect x="80" y="316" width="6" height="44"/><rect x="140" y="272" width="6" height="44"/><rect x="200" y="228" width="6" height="44"/><rect x="260" y="184" width="6" height="44"/><rect x="320" y="140" width="6" height="44"/></g>
<g fill="#d9a35c" stroke="#24343a" stroke-width="2.5"><rect x="74" y="308" width="66" height="8" rx="2"/><rect x="134" y="264" width="66" height="8" rx="2"/><rect x="194" y="220" width="66" height="8" rx="2"/><rect x="254" y="176" width="66" height="8" rx="2"/><rect x="314" y="132" width="66" height="8" rx="2"/></g>
<rect x="380" y="132" width="60" height="8" fill="#d9a35c" stroke="#24343a" stroke-width="2.5"/>
<g stroke="#8a5a28" stroke-width="6"><path d="M110 308V210"/><path d="M170 264V166"/><path d="M230 220V122"/><path d="M290 176V78"/><path d="M350 132V34"/></g>
<rect x="40" y="223" width="24" height="177" fill="#b07a3a" stroke="#24343a" stroke-width="3"/><rect x="36" y="213" width="32" height="14" rx="4" fill="#8a5a28" stroke="#24343a" stroke-width="3"/>
<path d="M64 243L420 -18" stroke="#8a5a28" stroke-width="12" stroke-linecap="round"/>
<g stroke="#c62f2f" stroke-width="2.5" fill="none"><path d="M272 228v-44M266 228h12M266 184h12"/><path d="M260 162h60M260 156v12M320 156v12"/></g>`,
p:[[234,224,"R","Bonn","Tread","An chuid chothrománach a seasann tú air.","The level part you stand on."],
[143,294,"L","Éiritheoir","Riser","An clár ingearach idir dhá bhonn.","The upright board between two treads."],
[136,268,"L","Corr céime","Nosing","Ciumhais tosaigh an bhoinn.","The front edge of a tread."],
[250,262,"R","Stiall staighre","String","Clár taoibh a choinníonn na céimeanna.","Side board that holds the steps."],
[52,330,"L","Cuaille staighre","Newel post","Post ag cinn ráille láimhe.","Post at the ends of a handrail.",["nuall"]],
[300,70,"R","Ráille láimhe","Handrail","900 go 1000 mm os cionn líne an chlaonta.","900 to 1000 mm above the pitch line."],
[170,215,"L","Balastar","Baluster","Colún ingearach idir ráille láimhe agus stiall.","Upright between handrail and string."],
[272,206,"R","Éirí","Rise","Airde ó bhonn amháin go dtí an chéad cheann eile: 220 mm ar a mhéad.","Height from one tread to the next: 220 mm at most.",["ardú"]],
[290,162,"R","Dul","Going","Doimhneacht bhoinn ó chorr go corr: 220 mm ar a laghad.","Depth of a tread, nosing to nosing: 220 mm at least."]]},

{k:"deil",s:"eng",t:["An deil lárnach","The centre lathe"],tp:["lathe"],w:480,h:290,art:`
<rect x="30" y="200" width="430" height="30" fill="#6f8f8a" stroke="#24343a" stroke-width="3"/><path d="M44 230v56M446 230v56" stroke="#24343a" stroke-width="14"/>
<path d="M30 246H460" stroke="#24343a" stroke-width="6"/><path d="M30 246H460" stroke="#c9d0d3" stroke-width="2" stroke-dasharray="5 4"/>
<rect x="30" y="56" width="104" height="144" rx="6" fill="#7fa89f" stroke="#24343a" stroke-width="3"/><circle cx="62" cy="92" r="11" fill="#2b3b42"/><circle cx="98" cy="128" r="8" fill="#2b3b42"/><circle cx="66" cy="160" r="8" fill="#2b3b42"/>
<rect x="134" y="84" width="34" height="72" rx="5" fill="#aab4b8" stroke="#24343a" stroke-width="3"/><path d="M146 90v16M146 134v16" stroke="#24343a" stroke-width="5"/>
<rect x="168" y="111" width="176" height="18" fill="#d8dde0" stroke="#24343a" stroke-width="2.5"/>
<rect x="372" y="88" width="72" height="112" rx="6" fill="#7fa89f" stroke="#24343a" stroke-width="3"/><rect x="344" y="110" width="30" height="20" fill="#aab4b8" stroke="#24343a" stroke-width="2.5"/><path d="M444 120h18" stroke="#24343a" stroke-width="6"/><circle cx="466" cy="120" r="8" fill="#2b3b42"/>
<rect x="196" y="180" width="128" height="20" fill="#4f6f6a" stroke="#24343a" stroke-width="3"/>
<rect x="212" y="161" width="96" height="19" fill="#8fb3aa" stroke="#24343a" stroke-width="2.5"/>
<rect x="228" y="145" width="64" height="16" fill="#b5cfc8" stroke="#24343a" stroke-width="2.5"/>
<rect x="246" y="131" width="28" height="14" fill="#2b3b42" stroke="#24343a" stroke-width="2"/><path d="M260 131v-2" stroke="#e4bb55" stroke-width="6"/>
<rect x="204" y="230" width="112" height="44" rx="4" fill="#4f6f6a" stroke="#24343a" stroke-width="3"/><circle cx="234" cy="252" r="10" fill="#c9d0d3" stroke="#24343a" stroke-width="2"/>`,
p:[[80,70,"L","Ceannstoc","Headstock","Coinníonn sé an mótar agus na giaranna a chasann an obair.","Holds the motor and gears that turn the work."],
[151,120,"L","Crágán","Chuck","Greimíonn sé an saotharphíosa: trí ghiall nó ceithre ghiall.","Grips the work: three-jaw or four-jaw."],
[205,120,"L","Saotharphíosa","Workpiece","An miotal atá á dheileáil.","The metal being turned."],
[266,138,"R","Post uirlise","Tool post","Coinníonn sé an uirlis ghearrtha.","Holds the cutting tool."],
[280,153,"R","Barrshleamhnán","Top slide","Casann sé chun barrchaol a dheileáil.","Swivels to turn a taper.",["sleamhnán cumaisc"]],
[225,170,"L","Trasleamhnán","Cross slide","Bogann sé an uirlis isteach agus amach.","Moves the tool in and out."],
[300,190,"R","Diallait","Saddle","Bogann sé feadh na leapa.","Moves along the bed."],
[408,100,"R","Cúlstoc","Tailstock","Tacaíonn sé le saotharphíosaí fada; coinníonn sé druileanna.","Supports long work; holds drills."],
[400,215,"R","Leaba","Bed","An bonn láidir a bhfuil na páirteanna eile air.","The strong base the other parts sit on."],
[400,246,"R","Luaidhscriú","Lead screw","Tiomáineann sé an diallait le haghaidh snáithithe.","Drives the saddle for thread cutting."]]},

{k:"vernier",s:"eng",t:["Caliper vernier","Vernier caliper"],tp:["measure"],w:480,h:300,art:`
<rect x="60" y="100" width="400" height="44" rx="4" fill="#d8dde0" stroke="#24343a" stroke-width="3"/>
<g stroke="#24343a" stroke-width="1.5"><path d="M110 100v16M130 100v10M150 100v16M170 100v10M190 100v16M210 100v10M230 100v16M250 100v10M270 100v16M290 100v10M310 100v16M330 100v10M350 100v16M370 100v10M390 100v16M410 100v10M430 100v16"/></g>
<path d="M60 100V30h34v70" fill="#d8dde0" stroke="#24343a" stroke-width="3"/><path d="M60 144v100l20 0 14-100" fill="#d8dde0" stroke="#24343a" stroke-width="3"/>
<rect x="180" y="96" width="120" height="58" rx="6" fill="#aab4b8" stroke="#24343a" stroke-width="3"/>
<g stroke="#24343a" stroke-width="1.5"><path d="M190 144v-12M200 144v-8M210 144v-8M220 144v-12M230 144v-8M240 144v-8M250 144v-12M260 144v-8M270 144v-8M280 144v-12"/></g>
<path d="M180 96V30h-30v66" fill="#aab4b8" stroke="#24343a" stroke-width="3"/><path d="M180 154l0 90h-16l-10-90" fill="#aab4b8" stroke="#24343a" stroke-width="3"/>
<rect x="228" y="80" width="18" height="16" rx="3" fill="#5d7d78" stroke="#24343a" stroke-width="2.5"/>
<circle cx="210" cy="166" r="10" fill="#5d7d78" stroke="#24343a" stroke-width="2.5"/>
<rect x="460" y="116" width="10" height="12" fill="#8a949a" stroke="#24343a" stroke-width="2"/><path d="M300 122h160" stroke="#24343a" stroke-width="0"/><rect x="470" y="119" width="8" height="6" fill="#8a949a"/>`,
p:[[370,108,"R","Príomhscála","Main scale","Léigh na milliméadair anseo.","Read the millimetres here."],
[240,138,"R","Scála vernier","Vernier scale","An líne a thagann le líne ar an bpríomhscála: × 0.02 mm.","The line that matches a main scale line: × 0.02 mm."],
[70,220,"L","Gialla seachtracha","Outside jaws","Tomhaiseann siad leithead seachtrach.","Measure outside sizes."],
[77,50,"L","Gialla inmheánacha","Inside jaws","Tomhaiseann siad poill agus sclóid.","Measure holes and slots."],
[237,88,"L","Scriú glasála","Locking screw","Coinníonn sé an léamh.","Holds the reading."],
[210,166,"L","Roth ordóige","Thumb wheel","Chun an scála a bhogadh go mín.","For moving the scale finely."],
[470,122,"R","Slat doimhneachta","Depth rod","Tomhaiseann sé doimhneacht poill.","Measures the depth of a hole."]]},

{k:"micrimeadar",s:"eng",t:["Micriméadar","Micrometer"],tp:["measure"],w:470,h:250,art:`
<path d="M80 96V150A80 74 0 0 0 240 150V96H210V150A50 44 0 0 1 110 150V96Z" fill="#c8a24c" stroke="#24343a" stroke-width="3"/>
<rect x="110" y="110" width="28" height="20" fill="#aab4b8" stroke="#24343a" stroke-width="2.5"/>
<rect x="160" y="111" width="50" height="18" fill="#d8dde0" stroke="#24343a" stroke-width="2.5"/>
<rect x="240" y="106" width="100" height="28" fill="#e6eaec" stroke="#24343a" stroke-width="3"/><path d="M240 120h90" stroke="#24343a" stroke-width="2"/><g stroke="#24343a" stroke-width="1.5"><path d="M250 120v-9M262 120v-6M274 120v-9M286 120v-6M298 120v-9M310 120v-6M322 120v-9M256 120v6M280 120v6M304 120v6"/></g>
<path d="M330 100h70v40h-70z" fill="#aab4b8" stroke="#24343a" stroke-width="3"/><g stroke="#24343a" stroke-width="1.5"><path d="M334 100v9M342 100v5M350 100v9M358 100v5M366 100v9"/></g>
<rect x="400" y="108" width="44" height="24" rx="6" fill="#7f8b90" stroke="#24343a" stroke-width="3"/>
<rect x="216" y="82" width="18" height="14" rx="3" fill="#5d7d78" stroke="#24343a" stroke-width="2.5"/>`,
p:[[124,120,"L","Inneoin","Anvil","An dromchla seasta a gcuirtear an obair ina choinne.","The fixed face the work goes against."],
[185,120,"L","Fearsaid","Spindle","Bogann sé isteach chun an obair a theannadh.","Moves in to close on the work."],
[290,114,"R","Muinchille","Sleeve","Milliméadair agus leathmhilliméadair.","Millimetres and half millimetres."],
[365,130,"R","Méaracán","Thimble","50 roinn, gach ceann 0.01 mm.","50 divisions, each 0.01 mm."],
[422,120,"R","Raicín","Ratchet","Tugann sé an brú céanna gach uair.","Gives the same pressure every time."],
[160,210,"L","Fráma","Frame","An fráma C a choinníonn gach rud ina áit.","The C frame that holds it all together."],
[225,89,"L","Glas fearsaide","Spindle lock","Coinníonn sé an léamh.","Holds the reading."]]},

{k:"eilips",s:"dcg",t:["Éilips","Ellipse"],tp:["ellipse","conics2"],w:460,h:340,art:`
<ellipse cx="220" cy="170" rx="170" ry="105" fill="#e8f3f6" stroke="#0e6a78" stroke-width="3.5"/>
<path d="M40 170H400" stroke="#24343a" stroke-width="2"/><path d="M220 55V285" stroke="#24343a" stroke-width="2"/>
<circle cx="86" cy="170" r="6" fill="#c62f2f"/><circle cx="354" cy="170" r="6" fill="#c62f2f"/><circle cx="220" cy="170" r="4" fill="#24343a"/>
<path d="M436 20V320" stroke="#7a4fb0" stroke-width="2.5" stroke-dasharray="8 5"/>
<circle cx="329" cy="250" r="5" fill="#24343a"/><path d="M86 170L329 250L354 170" fill="none" stroke="#999" stroke-width="1.5"/>
<path d="M220 306L440 193" stroke="#e08a00" stroke-width="2.5"/><path d="M329 250L300 194" stroke="#2f8f4c" stroke-width="2.5"/>`,
p:[[290,170,"R","Mórais","Major axis","An ais is faide: 2a.","The longest axis: 2a."],
[220,90,"L","Mionais","Minor axis","An ais is giorra: 2b.","The shortest axis: 2b."],
[86,170,"L","Fócas","Focus","Suim na bhfad go dtí an dá fhócas = 2a.","Sum of distances to the two foci = 2a."],
[220,170,"R","Lárphointe","Centre","Áit a dtrasnaíonn an dá ais.","Where the two axes cross."],
[436,60,"R","Treoirlíne","Directrix","e = fad go dtí an fócas ÷ fad go dtí an treoirlíne.","e = distance to focus ÷ distance to directrix."],
[400,213,"R","Tadhlaí","Tangent","Déroinneann sé an uillinn sheachtrach ag P.","Bisects the outside angle at P."],
[312,217,"R","Normal","Normal","Déroinneann sé an uillinn inmheánach ag P.","Bisects the inside angle at P."]]},

{k:"peirspictiocht",s:"dcg",t:["Peirspictíocht dhá phointe","Two-point perspective"],tp:["perspective"],w:480,h:400,art:`
<path d="M10 120H470" stroke="#0e6a78" stroke-width="2.5"/><path d="M10 300H470" stroke="#24343a" stroke-width="2.5"/>
<circle cx="30" cy="120" r="6" fill="#c62f2f"/><circle cx="450" cy="120" r="6" fill="#c62f2f"/>
<g stroke="#999" stroke-width="1.2" stroke-dasharray="4 4"><path d="M200 210L30 120M200 300L30 120M200 210L450 120M200 300L450 120M140 236L30 120M300 220L450 120"/></g>
<path d="M200 210L140 182L140 262L200 300Z" fill="#cfe3ea" stroke="#24343a" stroke-width="3"/><path d="M200 210L300 172L300 262L200 300Z" fill="#a9cbd6" stroke="#24343a" stroke-width="3"/><path d="M200 210L140 182L242 148L300 172Z" fill="#e8f3f6" stroke="#24343a" stroke-width="3"/>
<path d="M200 330V380" stroke="#24343a" stroke-width="0"/>
<path d="M200 150V300" stroke="#e08a00" stroke-width="2.5" stroke-dasharray="6 4"/>
<circle cx="240" cy="372" r="7" fill="#24343a"/><path d="M60 350H420" stroke="#7a4fb0" stroke-width="2.5"/>`,
p:[[150,120,"L","Líne na spéire","Horizon line","Ag airde na súl.","At eye height."],
[30,120,"L","Pointe téaltaithe","Vanishing point","Tagann línte comhthreomhara le chéile anseo.","Parallel lines meet here."],
[100,300,"L","Líne talún","Ground line","Áit a seasann an rud.","Where the object stands."],
[200,170,"R","Líne airde","Height line","Is fíor na hairdí anseo amháin.","Heights are true only here."],
[380,350,"R","Plána an phictiúir","Picture plane","An ghloine a bhfuil an pictiúr uirthi, i mbonnchló.","The glass the picture is drawn on, seen in plan."],
[240,372,"R","Pointe an bhreathnóra","Spectator point","Súil an bhreathnóra.","The viewer's eye.",["pointe stáisiúin"]]]},

{k:"teilgean",s:"dcg",t:["Teilgean ortagrafach: an chéad uillinn","Orthographic projection: first angle"],tp:["projection"],w:460,h:420,art:`
<path d="M20 200H440" stroke="#24343a" stroke-width="2.5"/><text x="24" y="194" font-size="16" font-family="Lexend,sans-serif" fill="#24343a">x</text><text x="424" y="194" font-size="16" font-family="Lexend,sans-serif" fill="#24343a">y</text>
<path d="M60 170V80h60l40 40v50z" fill="#cfe3ea" stroke="#24343a" stroke-width="3"/>
<path d="M60 230h100v120H60z" fill="#e8f3f6" stroke="#24343a" stroke-width="3"/><path d="M120 230v120" stroke="#24343a" stroke-width="2.5"/>
<path d="M300 170V80h50v90z" fill="#cfe3ea" stroke="#24343a" stroke-width="3"/><path d="M300 120h50" stroke="#24343a" stroke-width="2.5"/>
<g stroke="#999" stroke-width="1.2" stroke-dasharray="5 4"><path d="M60 170v60M120 80v270M160 120v230M160 80H300M160 120H300M160 170H300"/></g>
<g transform="translate(330,330)"><path d="M0 -14L36 -22L36 22L0 14Z" fill="none" stroke="#24343a" stroke-width="2"/><circle cx="70" cy="0" r="20" fill="none" stroke="#24343a" stroke-width="2"/><circle cx="70" cy="0" r="12" fill="none" stroke="#24343a" stroke-width="2"/></g>`,
p:[[100,125,"L","Ingearchló","Elevation","An t-amharc ón tosach.","The view from the front."],
[90,300,"L","Bonnchló","Plan","An t-amharc ón mbarr: faoi bhun an ingearchló sa chéad uillinn.","The view from above: below the elevation in first angle."],
[325,125,"R","Taobhchló","End view","An t-amharc ón taobh clé, línithe ar dheis.","The view from the left, drawn on the right."],
[300,200,"R","Líne xy","xy line","Áit a dtagann an plána ingearach agus an plána cothrománach le chéile.","Where the vertical and horizontal planes meet."],
[160,215,"L","Teilgeoir","Projector","Coinníonn sé na pointí ar aon líne idir na hamhairc.","Keeps points lined up between views."],
[370,330,"R","Siombail chéad uillinne","First angle symbol","Cón gearrtha in dhá amharc.","A cut cone in two views."]]}
];
// Labelled diagrams: look, put the labels on, find the part, spell it.
// Loaded before the site's main script, which asks window.LIPEID for a topic's diagrams.
window.LIPEID=(()=>{
const D=LIPEID_D.filter(x=>x.s==="con");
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
const KEY="lcl-con";let R={};try{R=JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(x){}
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
// Leaving Cert glue: shows the labelled diagrams under a topic's Notes, adds a tile next to Mixed practice, and serves #lipeid pages.
(function(){
const L=window.LIPEID,app=document.getElementById("app");if(!L||!app)return;
const NM=window.LIPEID_NAMES||{};
const lg=()=>(document.documentElement.lang||"").slice(0,2)==="ga"?"ga":"en";
const name=id=>(NM[id]||[id,id])[lg()==="ga"?0:1];
const st=document.createElement("style");st.textContent=`
.lpw{--green:var(--c,#0e6a78);--ok:light-dark(#1a8f4c,#5fd38d);--bad:light-dark(#c0392b,#ff7b6b);margin:26px 0}
.lpw button{width:auto;text-align:center}.lpw .lp-d{min-height:0}
.lpw .btn{background:var(--green);color:#fff;border:0;border-radius:12px;padding:10px 18px;min-height:44px;font-weight:600}
.lpw .btn.ghost{background:none;color:var(--green);border:2px solid var(--green)}
.lpw .back{display:inline-flex;align-items:center;gap:6px;text-decoration:none;font-weight:600;color:var(--green);min-height:44px}
.lpw h2{margin:0 0 6px}
.start .lp-tile{background:var(--gold,#ffc83d);color:#221a1f}`;document.head.appendChild(st);
const tile=()=>`<a class="big lp-tile" href="#lipeid"><b>🏷️ ${lg()==="ga"?"Léaráidí le lipéid":"Labelled diagrams"}</b><span>${window.LIPEID_TILE[lg()]}</span></a>`;
let busy=false,last="";
function scan(){if(busy)return;busy=true;try{
  const h=decodeURIComponent(location.hash.slice(1));
  if(/^lipeid(-|$)/.test(h)){const k=h+"|"+lg();if(app.dataset.lpk===k&&app.querySelector(".lpw-page"))return;app.dataset.lpk=k;
    L.page(app,h,"",name);const m=app.querySelector("main");if(m)m.classList.add("lpw","lpw-page");scrollTo(0,0);return}
  app.dataset.lpk="";
  const s=app.querySelector(".start");if(s&&!s.querySelector(".lp-tile"))s.insertAdjacentHTML("beforeend",tile());
  if(h!==last){last=h;L.reset()}
  const body=document.getElementById("body");if(!body||!L.has(h))return;
  const b=app.querySelector('.tabs.tt button[aria-pressed="true"][data-t]'),tab=b?b.dataset.t:"notes",key=h+"|"+tab+"|"+lg();
  const old=body.parentNode.querySelector(":scope > .lpw");
  if(old&&old.dataset.key===key)return;if(old)old.remove();
  if(tab!=="notes")return;
  const sec=document.createElement("section");sec.className="lpw";sec.dataset.key=key;
  sec.innerHTML=`<h2>🏷️ ${lg()==="ga"?"Léaráidí le lipéid":"Labelled diagrams"}</h2><div></div>`;body.after(sec);L.mount(sec.lastElementChild,h);
}finally{busy=false}}
let q=false;new MutationObserver(()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;scan()})}).observe(app,{childList:true,subtree:true});
addEventListener("hashchange",()=>setTimeout(scan,30));scan();
})();
