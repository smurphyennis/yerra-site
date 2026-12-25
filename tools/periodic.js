/* Pop-up periodic table for the Chemistry, Physics and Science pages (opened by yerra-tools.js).
   Values: IUPAC standard atomic weights, rounded, from the mendeleev data set (MIT licence). Irish names checked against two published lists.
   One element a line: symbol | English | Irish | mass | type | group | period | electrons in each shell | sublevels | electronegativity (Pauling) | mass number of the commonest isotope */
(function(){
var EL=`H|Hydrogen|Hidrigin|1.008|n|1|1|1|1s1|2.2|1
He|Helium|Héiliam|4.00|g|18|1|2|1s2||4
Li|Lithium|Litiam|6.94|a|1|2|2,1|1s2 2s1|0.98|7
Be|Beryllium|Beirilliam|9.01|e|2|2|2,2|1s2 2s2|1.57|9
B|Boron|Bórón|10.81|m|13|2|2,3|1s2 2s2 2p1|2.04|11
C|Carbon|Carbón|12.01|n|14|2|2,4|1s2 2s2 2p2|2.55|12
N|Nitrogen|Nítrigin|14.01|n|15|2|2,5|1s2 2s2 2p3|3.04|14
O|Oxygen|Ocsaigin|16.00|n|16|2|2,6|1s2 2s2 2p4|3.44|16
F|Fluorine|Fluairín|19.00|h|17|2|2,7|1s2 2s2 2p5|3.98|19
Ne|Neon|Neon|20.18|g|18|2|2,8|1s2 2s2 2p6||20
Na|Sodium|Sóidiam|22.99|a|1|3|2,8,1|1s2 2s2 2p6 3s1|0.93|23
Mg|Magnesium|Maignéisiam|24.31|e|2|3|2,8,2|1s2 2s2 2p6 3s2|1.31|24
Al|Aluminium|Alúmanam|26.98|p|13|3|2,8,3|1s2 2s2 2p6 3s2 3p1|1.61|27
Si|Silicon|Sileacan|28.09|m|14|3|2,8,4|1s2 2s2 2p6 3s2 3p2|1.9|28
P|Phosphorus|Fosfar|30.97|n|15|3|2,8,5|1s2 2s2 2p6 3s2 3p3|2.19|31
S|Sulfur|Sulfar|32.06|n|16|3|2,8,6|1s2 2s2 2p6 3s2 3p4|2.58|32
Cl|Chlorine|Clóirín|35.45|h|17|3|2,8,7|1s2 2s2 2p6 3s2 3p5|3.16|35
Ar|Argon|Argón|39.95|g|18|3|2,8,8|1s2 2s2 2p6 3s2 3p6||40
K|Potassium|Potaisiam|39.10|a|1|4|2,8,8,1|1s2 2s2 2p6 3s2 3p6 4s1|0.82|39
Ca|Calcium|Cailciam|40.08|e|2|4|2,8,8,2|1s2 2s2 2p6 3s2 3p6 4s2|1.0|40
Sc|Scandium|Scaindiam|44.96|t|3|4|2,8,9,2|1s2 2s2 2p6 3s2 3p6 4s2 3d1|1.36|45
Ti|Titanium|Tíotáiniam|47.87|t|4|4|2,8,10,2|1s2 2s2 2p6 3s2 3p6 4s2 3d2|1.54|48
V|Vanadium|Vanaidiam|50.94|t|5|4|2,8,11,2|1s2 2s2 2p6 3s2 3p6 4s2 3d3|1.63|51
Cr|Chromium|Cróimiam|52.00|t|6|4|2,8,13,1|1s2 2s2 2p6 3s2 3p6 4s1 3d5|1.66|52
Mn|Manganese|Mangainéis|54.94|t|7|4|2,8,13,2|1s2 2s2 2p6 3s2 3p6 4s2 3d5|1.55|55
Fe|Iron|Iarann|55.85|t|8|4|2,8,14,2|1s2 2s2 2p6 3s2 3p6 4s2 3d6|1.83|56
Co|Cobalt|Cóbalt|58.93|t|9|4|2,8,15,2|1s2 2s2 2p6 3s2 3p6 4s2 3d7|1.88|59
Ni|Nickel|Nicil|58.69|t|10|4|2,8,16,2|1s2 2s2 2p6 3s2 3p6 4s2 3d8|1.91|58
Cu|Copper|Copar|63.55|t|11|4|2,8,18,1|1s2 2s2 2p6 3s2 3p6 4s1 3d10|1.9|63
Zn|Zinc|Sinc|65.38|t|12|4|2,8,18,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10|1.65|64
Ga|Gallium|Gailliam|69.72|p|13|4|2,8,18,3|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p1|1.81|69
Ge|Germanium|Gearmáiniam|72.63|m|14|4|2,8,18,4|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p2|2.01|74
As|Arsenic|Arsanaic|74.92|m|15|4|2,8,18,5|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p3|2.18|75
Se|Selenium|Seiléiniam|78.97|n|16|4|2,8,18,6|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p4|2.55|80
Br|Bromine|Bróimín|79.90|h|17|4|2,8,18,7|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p5|2.96|79
Kr|Krypton|Crioptón|83.80|g|18|4|2,8,18,8|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6||84
Rb|Rubidium|Rúbaidiam|85.47|a|1|5|2,8,18,8,1|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1|0.82|85
Sr|Strontium|Strointiam|87.62|e|2|5|2,8,18,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2|0.95|88
Y|Yttrium|Itriam|88.91|t|3|5|2,8,18,9,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d1|1.22|89
Zr|Zirconium|Siorcóiniam|91.22|t|4|5|2,8,18,10,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d2|1.33|90
Nb|Niobium|Niaibiam|92.91|t|5|5|2,8,18,12,1|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1 4d4|1.6|93
Mo|Molybdenum|Molaibdéineam|95.95|t|6|5|2,8,18,13,1|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1 4d5|2.16|98
Tc|Technetium|Teicnéitiam|[98]|t|7|5|2,8,18,13,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d5|2.1|
Ru|Ruthenium|Ruitéiniam|101.1|t|8|5|2,8,18,15,1|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1 4d7|2.2|102
Rh|Rhodium|Róidiam|102.9|t|9|5|2,8,18,16,1|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1 4d8|2.28|103
Pd|Palladium|Pallaidiam|106.4|t|10|5|2,8,18,18|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 4d10|2.2|106
Ag|Silver|Airgead|107.9|t|11|5|2,8,18,18,1|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s1 4d10|1.93|107
Cd|Cadmium|Caidmiam|112.4|t|12|5|2,8,18,18,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10|1.69|114
In|Indium|Indiam|114.8|p|13|5|2,8,18,18,3|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p1|1.78|115
Sn|Tin|Stán|118.7|p|14|5|2,8,18,18,4|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p2|1.96|120
Sb|Antimony|Antamón|121.8|m|15|5|2,8,18,18,5|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p3|2.05|121
Te|Tellurium|Teallúiriam|127.6|m|16|5|2,8,18,18,6|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p4|2.1|130
I|Iodine|Iaidín|126.9|h|17|5|2,8,18,18,7|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p5|2.66|127
Xe|Xenon|Xeanón|131.3|g|18|5|2,8,18,18,8|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6|2.6|132
Cs|Caesium|Caeisiam|132.9|a|1|6|2,8,18,18,8,1|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s1||133
Ba|Barium|Bairiam|137.3|e|2|6|2,8,18,18,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2||138
La|Lanthanum|Lantanam|138.9|l|0|6|2,8,18,18,9,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 5d1||139
Ce|Cerium|Ceiriam|140.1|l|0|6|2,8,18,19,9,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f1 5d1||140
Pr|Praseodymium|Praiséidimiam|140.9|l|0|6|2,8,18,21,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f3||141
Nd|Neodymium|Neoidimiam|144.2|l|0|6|2,8,18,22,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f4||142
Pm|Promethium|Próiméitiam|[145]|l|0|6|2,8,18,23,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f5||
Sm|Samarium|Samairiam|150.4|l|0|6|2,8,18,24,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f6||152
Eu|Europium|Eoraipiam|152.0|l|0|6|2,8,18,25,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f7||153
Gd|Gadolinium|Gadailiniam|157.3|l|0|6|2,8,18,25,9,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f7 5d1||158
Tb|Terbium|Teirbiam|158.9|l|0|6|2,8,18,27,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f9||159
Dy|Dysprosium|Diospróisiam|162.5|l|0|6|2,8,18,28,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f10||164
Ho|Holmium|Hoilmiam|164.9|l|0|6|2,8,18,29,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f11||165
Er|Erbium|Eirbiam|167.3|l|0|6|2,8,18,30,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f12||166
Tm|Thulium|Túiliam|168.9|l|0|6|2,8,18,31,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f13||169
Yb|Ytterbium|Itéirbiam|173.0|l|0|6|2,8,18,32,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14||174
Lu|Lutetium|Lúitéitiam|175.0|l|0|6|2,8,18,32,9,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d1||175
Hf|Hafnium|Haifniam|178.5|t|4|6|2,8,18,32,10,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d2||180
Ta|Tantalum|Tantalam|180.9|t|5|6|2,8,18,32,11,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d3||181
W|Tungsten|Tungstan|183.8|t|6|6|2,8,18,32,12,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d4||184
Re|Rhenium|Réiniam|186.2|t|7|6|2,8,18,32,13,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d5||187
Os|Osmium|Oismiam|190.2|t|8|6|2,8,18,32,14,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d6||192
Ir|Iridium|Iridiam|192.2|t|9|6|2,8,18,32,15,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d7||193
Pt|Platinum|Platanam|195.1|t|10|6|2,8,18,32,17,1|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s1 4f14 5d9||195
Au|Gold|Ór|197.0|t|11|6|2,8,18,32,18,1|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s1 4f14 5d10||197
Hg|Mercury|Mearcair|200.6|t|12|6|2,8,18,32,18,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10||202
Tl|Thallium|Tailliam|204.4|p|13|6|2,8,18,32,18,3|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p1||205
Pb|Lead|Luaidhe|207.2|p|14|6|2,8,18,32,18,4|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p2||208
Bi|Bismuth|Biosmat|209.0|p|15|6|2,8,18,32,18,5|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p3||209
Po|Polonium|Polóiniam|[209]|m|16|6|2,8,18,32,18,6|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p4||
At|Astatine|Astaitín|[210]|h|17|6|2,8,18,32,18,7|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p5||
Rn|Radon|Radón|[222]|g|18|6|2,8,18,32,18,8|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6||
Fr|Francium|Frainciam|[223]|a|1|7|2,8,18,32,18,8,1|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s1||
Ra|Radium|Raidiam|[226]|e|2|7|2,8,18,32,18,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2||
Ac|Actinium|Achtainiam|[227]|c|0|7|2,8,18,32,18,9,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 6d1||
Th|Thorium|Tóiriam|232.0|c|0|7|2,8,18,32,18,10,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 6d2||232
Pa|Protactinium|Prótachtainiam|231.0|c|0|7|2,8,18,32,20,9,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f2 6d1||231
U|Uranium|Úráiniam|238.0|c|0|7|2,8,18,32,21,9,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f3 6d1||238
Np|Neptunium|Neiptiúiniam|[237]|c|0|7|2,8,18,32,22,9,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f4 6d1||
Pu|Plutonium|Plútóiniam|[244]|c|0|7|2,8,18,32,24,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f6||
Am|Americium|Aimeiriciam|[243]|c|0|7|2,8,18,32,25,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f7||
Cm|Curium|Ciúiriam|[247]|c|0|7|2,8,18,32,25,9,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f7 6d1||
Bk|Berkelium|Beircéiliam|[247]|c|0|7|2,8,18,32,27,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f9||
Cf|Californium|Calafoirniam|[251]|c|0|7|2,8,18,32,28,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f10||
Es|Einsteinium|Éinstéiniam|[252]|c|0|7|2,8,18,32,29,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f11||
Fm|Fermium|Feirmiam|[257]|c|0|7|2,8,18,32,30,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f12||
Md|Mendelevium|Meindiléiviam|[258]|c|0|7|2,8,18,32,31,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f13||
No|Nobelium|Nóbailiam|[259]|c|0|7|2,8,18,32,32,8,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14||
Lr|Lawrencium|Láirinciam|[262]|c|0|7|2,8,18,32,32,8,3|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 7p1||
Rf|Rutherfordium|Rutarfoirdiam|[267]|t|4|7|2,8,18,32,32,10,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d2||
Db|Dubnium|Dúibniam|[268]|t|5|7|2,8,18,32,32,11,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d3||
Sg|Seaborgium|Seaboirgiam|[271]|t|6|7|2,8,18,32,32,12,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d4||
Bh|Bohrium|Bóiriam|[274]|t|7|7|2,8,18,32,32,13,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d5||
Hs|Hassium|Haisiam|[269]|t|8|7|2,8,18,32,32,14,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d6||
Mt|Meitnerium|Meitniriam|[276]|u|9|7|2,8,18,32,32,15,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d7||
Ds|Darmstadtium|Darmstaidtiam|[281]|u|10|7|2,8,18,32,32,17,1|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s1 5f14 6d9||
Rg|Roentgenium|Rointginiam|[281]|u|11|7|2,8,18,32,32,18,1|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s1 5f14 6d10||
Cn|Copernicium|Coipeirniciam|[285]|u|12|7|2,8,18,32,32,18,2|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10||
Nh|Nihonium|Niohóiniam|[286]|u|13|7|2,8,18,32,32,18,3|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10 7p1||
Fl|Flerovium|Fléaróiviam|[289]|u|14|7|2,8,18,32,32,18,4|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10 7p2||
Mc|Moscovium|Moscóiviam|[288]|u|15|7|2,8,18,32,32,18,5|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10 7p3||
Lv|Livermorium|Livearmóiriam|[293]|u|16|7|2,8,18,32,32,18,6|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10 7p4||
Ts|Tennessine|Teinisín|[294]|u|17|7|2,8,18,32,32,18,7|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10 7p5||
Og|Oganesson|Óganasan|[294]|u|18|7|2,8,18,32,32,18,8|1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p6 5s2 4d10 5p6 6s2 4f14 5d10 6p6 7s2 5f14 6d10 7p6||`.split("\n").map(function(l,i){var a=l.split("|");return{z:i+1,s:a[0],en:a[1],ga:a[2],m:a[3],k:a[4],g:+a[5],p:+a[6],sh:a[7].split(","),sp:a[8],e:a[9],a:+a[10]}});
/* type: English, Irish, light background, dark background */
var KIND={n:["Other non-metals","Neamh-mhiotail eile","#cdeccb","#1f5a2c"],h:["Halogens","Halaiginí","#d3f0a2","#435c10"],g:["Noble gases","Triathgháis","#cfe0ff","#2a4380"],a:["Alkali metals","Miotail alcaileacha","#ffcdc7","#7c2a22"],e:["Alkaline earth metals","Miotail chré-alcaileacha","#ffdfb0","#6e4308"],t:["d-block metals (including the transition metals)","Miotail an d-bhloic (miotail trasdultacha san áireamh)","#fff0a8","#5c4c05"],p:["Other metals","Miotail eile","#d5e3e8","#3a4e56"],m:["Metalloids","Miotalóidigh","#c4eee6","#125449"],l:["Lanthanides","Lantainídí","#f3d2f0","#642f60"],c:["Actinides","Achtainídí","#e2d4fb","#4b337c"],u:["Not fully known yet","Gan a bheith ar eolas go hiomlán","#e8e4e4","#4a4346"]};
var pick=26,q="",f="H2SO4",kind="",more=false,off;
var LIQ=[35,80],GAS=[1,2,7,8,9,10,17,18,36,54,86];
var find=function(s){s=s.trim().toLowerCase();if(!s)return[];var pl=function(x){return x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")},t=pl(s);
 var ex=EL.filter(function(e){return String(e.z)===s||e.s.toLowerCase()===s||pl(e.en)===t||pl(e.ga)===t});
 return ex.concat(EL.filter(function(e){return ex.indexOf(e)<0&&t.length>1&&(pl(e.en).indexOf(t)===0||pl(e.ga).indexOf(t)===0)}))};
/* reads formulas such as Ca(OH)2 and CuSO4.5H2O */
function parse(s){s=s.replace(/\s/g,"").replace(/[₀-₉]/g,function(c){return c.charCodeAt(0)-8320}).replace(/[·•*]/g,".");if(!s)return null;var tot={};
 var ok=s.split(".").every(function(part){var m=part.match(/^\d+/),k=m?+m[0]:1,i=m?m[0].length:0;if(i>=part.length)return false;var st=[{}],n=function(){var d="";while(/\d/.test(part[i]||""))d+=part[i++];return d?+d:1};
  while(i<part.length){var c=part[i];if(c==="("||c==="["){st.push({});i++}else if(c===")"||c==="]"){if(st.length<2)return false;i++;var g=st.pop(),r=n();for(var x in g)st[st.length-1][x]=(st[st.length-1][x]||0)+g[x]*r}
   else{var two=part.substr(i,2),y=EL.find(function(e){return e.s===two})?two:EL.find(function(e){return e.s===c})?c:null;if(!y)return false;i+=y.length;st[st.length-1][y]=(st[st.length-1][y]||0)+n()}}
  if(st.length!==1)return false;for(var z in st[0])tot[z]=(tot[z]||0)+st[0][z]*k;return true});
 return ok&&Object.keys(tot).length?tot:null}
YerraPop.add("periodic",{wide:true,css:
'.find{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;margin-bottom:12px}.hits{display:flex;flex-wrap:wrap;gap:6px}.hits:empty{display:none}'+
'.info{display:grid;align-items:center}.sym{width:104px;border-radius:12px;padding:8px 6px;text-align:center;color:var(--ink)}.sym b{display:block;font:800 46px/1.05 Fraunces,Georgia,serif}.sym span{display:block;font-weight:600;font-size:16px;line-height:1.3}.info h3{font:800 24px/1.15 Fraunces,Georgia,serif;margin:0}.info h3 small{font:600 16px Lexend,system-ui,sans-serif;color:var(--soft);margin-left:8px}.facts span{color:var(--soft)}.at{width:140px;height:140px}'+
'@media(min-width:701px){.info{grid-column:3/13;grid-row:2/5;grid-template-columns:auto minmax(0,1fr) auto;gap:0 14px;padding:0 12px 6px;min-height:184px}.facts{display:grid;grid-template-columns:auto auto;justify-content:start;gap:0 18px;white-space:nowrap;margin-top:3px;font-size:14.5px;line-height:1.5}.facts .w{grid-column:1/-1}.dup,[data-more]{display:none}}'+
'.sc{overflow-x:auto;margin:0 -16px;padding:4px 16px 10px}.pt{display:grid;grid-template-columns:repeat(18,minmax(50px,1fr));grid-template-rows:auto repeat(7,minmax(56px,auto));gap:3px;min-width:960px}.gh{text-align:center;font-size:14px;font-weight:600;color:var(--soft)}'+
'.el{min-height:52px;padding:2px 1px;border:2px solid #0000;border-radius:8px;text-align:center;color:var(--ink);line-height:1.1}.el i{display:block;font:600 13px/1.2 Lexend,system-ui,sans-serif}.el b{font-size:20px}.el:hover{border-color:var(--ink)}.el[aria-pressed=true]{border-color:var(--ink);box-shadow:0 0 0 2px #ffc83d;color:var(--ink)}.el.dim{opacity:.22}'+
'.gap{grid-column:1/-1;height:8px}.fl{grid-column:1/4;align-self:center;font-size:14px;font-weight:600;color:var(--soft);text-align:right;padding-right:8px}.ref{display:grid;place-content:center;text-align:center;font-size:14px;font-weight:600;border-radius:8px}'+
'.key{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 12px}.key button{font-size:14px;padding:6px 12px;color:var(--ink)}.key button[aria-pressed=true]{border-color:var(--ink);box-shadow:0 0 0 2px #ffc83d}.hint{display:none}'+
'.mt td,.mt th{padding:8px 6px;border-bottom:1px solid var(--line);text-align:right;font-variant-numeric:tabular-nums}.mt th{font-size:14px;color:var(--soft)}.mt td:first-child,.mt th:first-child{text-align:left}'+
'@media(max-width:700px){.info{grid-template-columns:auto minmax(0,1fr);gap:6px 14px;border:2px solid var(--line);border-radius:14px;padding:10px 12px;margin-bottom:12px}.sym{width:92px}.sym b{font-size:40px}.info .txt{display:grid;gap:4px}.info h3 small{display:block;margin:2px 0 0}.facts{line-height:1.45}.info [data-more]{grid-column:1/-1}.at{grid-column:1/-1;justify-self:center}.info.less .facts>:not(.top),.info.less .at{display:none}.hint{display:block}}',
start:function(b0,A){var T=A.T,E=A.E,IR=T(0,1),JC=/^(junior-cycle-science|eolaiocht)$/.test(A.folder);
 var nm=function(e){return IR?e.ga:e.en},bg=function(k){return"background:light-dark("+KIND[k][2]+","+KIND[k][3]+")"};
 /* [Kr] and so on for the long ones */
 var short=function(e){if(e.z<37)return e.sp;var c=EL[e.z>86?85:e.z>54?53:35];return"["+c.s+"] "+e.sp.split(" ").filter(function(t){return c.sp.split(" ").indexOf(t)<0}).join(" ")};
 var sup=function(s){return s.split(" ").map(function(t){return t[0]==="["?t:t.slice(0,2)+"<sup>"+t.slice(2)+"</sup>"}).join(" ")};
 function atom(e){var n=e.sh.length,c=75,R=function(i){return 17+(i+1)*(55/Math.max(n,3))},o='<svg class="at" viewBox="0 0 150 150" role="img" aria-label="'+T("Electron shells: ","Sceallaí leictreon: ")+e.sh.join(", ")+'">';
  e.sh.forEach(function(k,i){o+='<circle cx="75" cy="75" r="'+R(i)+'" fill="none" stroke="var(--soft)" stroke-width="1.3"/>'});
  e.sh.forEach(function(k,i){k=+k;for(var j=0;j<k;j++){var a=i===0||k>8?j/k*Math.PI*2-Math.PI/2:(j%4)*Math.PI/2-Math.PI/2+(j>3?.17:k>4&&j<k-4?-.17:0);o+='<circle cx="'+(c+R(i)*Math.cos(a)).toFixed(1)+'" cy="'+(c+R(i)*Math.sin(a)).toFixed(1)+'" r="4.2" fill="var(--k)"/>'}});
  return o+'<circle cx="75" cy="75" r="15" fill="#c0392b"/><text x="75" y="80" text-anchor="middle" font-family="Lexend,sans-serif" font-weight="700" font-size="14" fill="#fff">'+e.z+"+</text></svg>"}
 function info(){var e=EL[pick-1],row=function(k,v,w,x){return'<div class="'+(w?"w ":"")+(x||"")+'"'+"><span>"+k+":</span> <b>"+v+"</b></div>"},old=e.g===18?0:e.g>12?e.g-10:e.g<3?e.g:0;
  var state=e.z>103?T("not known for certain","gan a bheith cinnte"):GAS.indexOf(e.z)>=0?T("gas","gás"):LIQ.indexOf(e.z)>=0?T("liquid","leacht"):T("solid","solad");
  return'<div class="sym" style="'+bg(e.k)+'"><span>'+e.z+"</span><b>"+e.s+"</b><span>"+e.m+'</span></div><div class="txt"><h3>'+E(nm(e))+(IR&&e.ga!==e.en?"<small>"+E(e.en)+"</small>":"")+'</h3><div class="facts">'+
  row(T("Atomic number","Uimhir adamhach"),e.z,0,"dup")+row(T("Relative atomic mass","Mais adamhach choibhneasta"),e.m,0,"dup")+
  row(T("Group","Grúpa"),e.g?e.g+(old?" ("+T("or ","nó ")+old+")":e.z===2||e.g===18?" ("+T("or 0","nó 0")+")":""):T("none","ceann ar bith"),0,"top")+row(T("Period","Peiriad"),e.p,0,"top")+
  row(T("Type","Cineál"),KIND[e.k][IR?1:0],1)+row(T("At room temperature","Ag teocht an tseomra"),state,1)+
  row(T("Electron arrangement","Eagrú leictreon"),e.sh.join(", "),1,"top")+(JC?"":row(T("Sublevels","Fo-leibhéil"),sup(short(e)),1)+(e.e?row(T("Electronegativity","Leictridhiúltacht"),e.e,1):""))+
  (e.a?row(T("Commonest isotope","An t-iseatóp is coitianta"),"<sup>"+e.a+"</sup>"+e.s+" ("+(e.a-e.z)+" "+T(e.a-e.z===1?"neutron":"neutrons","neodrón")+")",1):"")+
  "</div></div>"+(e.z<=20?atom(e):"")+'<button type="button" data-more aria-expanded="'+more+'">'+(more?T("Show less","Taispeáin níos lú"):T("Show more","Taispeáin tuilleadh"))+"</button>"}
 function table(b){b.innerHTML='<div class="find"><label>'+T("Find an element by name, symbol or number","Aimsigh dúil de réir ainm, siombail nó uimhir")+'<input data-q autocomplete="off" autocapitalize="off" spellcheck="false" value="'+E(q)+'" placeholder="'+T("Such as iron, Fe or 26","Mar shampla iarann, Fe nó 26")+'"></label><div class="hits"></div></div><div class="slot"></div><p class="s hint">'+T("Swipe the table sideways to see all of it.","Svaidhpeáil an tábla ar leataobh chun é go léir a fheiceáil.")+'</p><div class="sc" tabindex="0" role="group" aria-label="'+T("Periodic table","Tábla peiriadach")+'"><div class="pt"></div></div><p class="s" style="margin:0 0 6px">'+T("Tap a type to pick it out in the table.","Tapáil cineál chun é a phiocadh amach sa tábla.")+'</p><div class="key"></div><p class="s">'+T("Masses are rounded. A mass in [ ] is for a long-lived isotope of an element with no stable one. In an exam, use the values in the Formulae and Tables booklet.","Tá na maiseanna slánaithe. Baineann mais idir [ ] le hiseatóp fadsaolach de dhúil nach bhfuil aon iseatóp cobhsaí aici. I scrúdú, úsáid na luachanna sa leabhrán Foirmlí agus Táblaí.")+"</p>";
  var pt=b.querySelector(".pt"),h="";for(var g=1;g<19;g++)h+='<div class="gh" style="grid-column:'+g+';grid-row:1">'+g+"</div>";
  EL.forEach(function(e){var col=e.g,r=e.p+1;if(e.k==="l"){col=e.z-57+4;r=10}if(e.k==="c"){col=e.z-89+4;r=11}h+='<button type="button" class="el" data-z="'+e.z+'" data-k="'+e.k+'" aria-label="'+E(nm(e))+", "+e.s+", "+e.z+'" title="'+E(nm(e))+'" style="grid-column:'+col+";grid-row:"+r+";"+bg(e.k)+'"><i>'+e.z+"</i><b>"+e.s+"</b></button>"});
  h+='<div class="ref" style="grid-column:3;grid-row:7;'+bg("l")+'">57–71</div><div class="ref" style="grid-column:3;grid-row:8;'+bg("c")+'">89–103</div><div class="gap" style="grid-row:9"></div><div class="fl" style="grid-row:10">'+KIND.l[IR?1:0]+'</div><div class="fl" style="grid-row:11">'+KIND.c[IR?1:0]+"</div>";pt.innerHTML=h;var inf=document.createElement("div");inf.className="info";inf.setAttribute("aria-live","polite");var place=function(){(matchMedia("(max-width:700px)").matches?b.querySelector(".slot"):pt).append(inf)};place();if(off)removeEventListener("resize",off);off=function(){if(inf.isConnected)place()};addEventListener("resize",off);
  b.querySelector(".key").innerHTML=Object.keys(KIND).map(function(k){return'<button type="button" data-kind="'+k+'" aria-pressed="'+(k===kind)+'" style="'+bg(k)+'">'+KIND[k][IR?1:0]+"</button>"}).join("");
  var draw=function(scroll){inf.innerHTML=info();inf.classList.toggle("less",!more);pt.querySelectorAll(".el").forEach(function(x){var on=+x.dataset.z===pick;x.setAttribute("aria-pressed",on);x.classList.toggle("dim",!!kind&&x.dataset.k!==kind);if(on&&scroll){var s=b.querySelector(".sc");s.scrollLeft=x.offsetLeft-s.offsetLeft-s.clientWidth/2+25}})};
  var hits=function(){var l=find(q).slice(0,6);b.querySelector(".hits").innerHTML=q.trim()&&!l.length?"<span>"+T("No element matches that.","Níl aon dúil mar sin ann.")+"</span>":l.length>1?l.map(function(e){return'<button type="button" data-z="'+e.z+'">'+e.s+" "+E(nm(e))+"</button>"}).join(""):"";if(l.length&&l[0].z!==pick){pick=l[0].z;draw(true)}};
  b.querySelector("[data-q]").oninput=function(e){q=e.target.value;hits()};
  b.onclick=function(e){if(e.target.closest("[data-more]")){more=!more;draw();b.querySelector("[data-more]").focus({preventScroll:true});return}var x=e.target.closest("[data-z]");if(x){pick=+x.dataset.z;draw(!x.classList.contains("el"));if(x.classList.contains("el")){var i=inf;if(b.querySelector(".slot").contains(i)&&i.getBoundingClientRect().top<b.getBoundingClientRect().top)b.scrollTop=i.offsetTop-b.offsetTop-8}return}var k=e.target.closest("[data-kind]");if(k){kind=kind===k.dataset.kind?"":k.dataset.kind;b.querySelectorAll("[data-kind]").forEach(function(o){o.setAttribute("aria-pressed",o.dataset.kind===kind)});draw()}};
  draw(!!q)}
 function mass(b){b.onclick=null;b.innerHTML="<h3>"+T("Relative formula mass","Mais fhoirmleach choibhneasta")+"</h3><p>"+T("Type a formula with capital letters where they belong. Brackets work too.","Clóscríobh foirmle le ceannlitreacha san áit cheart. Oibríonn lúibíní freisin.")+'</p><div class="r"><label>'+T("Formula","Foirmle")+'<input data-f autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="'+E(f)+'"></label></div><div class="seg">'+["H2O","CO2","Ca(OH)2","C6H12O6","CuSO4.5H2O"].map(function(x){return'<button type="button" data-x="'+x+'">'+x.replace(/\.5/,"·5").replace(/([A-Za-z)])(\d+)/g,"$1<sub>$2</sub>")+"</button>"}).join("")+'</div><div class="res" aria-live="polite"></div>';
  var go=function(){var t=parse(f),r=b.querySelector(".res");if(!t){r.innerHTML="<p><b>"+(f.trim()?T("That isn't a formula I can read. Check the capitals: Co is cobalt, but CO is carbon and oxygen.","Ní foirmle í sin is féidir liom a léamh. Seiceáil na ceannlitreacha: is cóbalt é Co, ach is carbón agus ocsaigin iad CO."):T("Type a formula above.","Clóscríobh foirmle thuas."))+"</b></p>";return}
   var sum=0,un=false,rows=Object.keys(t).map(function(s){var e=EL.find(function(x){return x.s===s}),m=parseFloat(e.m.replace("[","")),v=m*t[s];if(e.m[0]==="[")un=true;sum+=v;return[e,t[s],m,v]});
   r.innerHTML='<div class="out"><b class="n">M<sub>r</sub> = '+sum.toFixed(2)+"</b><p>"+T("So 1 mole has a mass of ","Mar sin tá mais 1 mhóil cothrom le ")+sum.toFixed(2)+"&nbsp;g.</p></div><table class='mt'><tr><th>"+T("Element","Dúil")+"</th><th>"+T("Atoms","Adaimh")+"</th><th>"+T("Mass of one","Mais ceann amháin")+"</th><th>"+T("Total","Iomlán")+"</th></tr>"+rows.map(function(x){return"<tr><td><b>"+x[0].s+"</b> "+E(nm(x[0]))+"</td><td>"+x[1]+"</td><td>"+x[0].m+"</td><td>"+x[3].toFixed(2)+"</td></tr>"}).join("")+"</table>"+(un?"<p class='s'>"+T("One of these elements has no stable isotope, so the answer depends on which isotope you have.","Níl iseatóp cobhsaí ag ceann de na dúile seo, mar sin braitheann an freagra ar an iseatóp atá agat.")+"</p>":"")};
  var i=b.querySelector("[data-f]");i.oninput=function(){f=i.value;go()};b.querySelectorAll("[data-x]").forEach(function(x){x.onclick=function(){f=i.value=x.dataset.x;go()}});go()}
 A.tabs([["table",T("Table","Tábla"),table],["mass",T("Formula mass","Mais fhoirmleach"),mass]],"table")}});
})();
