/* Lessons for the Python exam tutorial. Every piece of text is [English, Irish].
   tests: in = what the user types, has / no = what the output must / must not contain (string, whole number as text, or RegExp),
   rnd = fixed "random" values, add = extra Python run after the student's code, sub = [RegExp, text] swapped in the student's code first,
   src = RegExp the code itself must match. */
const R=String.raw;
globalThis.LESSONS=[
{id:"print",t:["Change what it prints","Athraigh an méid a phriontáiltear"],
 why:["Usually the first step of part (a).","An chéad chéim de chuid (a) de ghnáth."],
 p:[["`print()` shows text or values. Text goes inside quotation marks. A comma puts a space between values.","Taispeánann `print()` téacs nó luachanna. Téann téacs idir comharthaí athfhriotail. Cuireann camóg spás idir luachanna."],
 ["`\"-\" * 20` makes a line of 20 dashes. `print()` on its own prints a blank line, and `\\n` inside text starts a new line.","Déanann `\"-\" * 20` líne de 20 dais. Priontálann `print()` leis féin líne bhán, agus tosaíonn `\\n` laistigh de théacs líne nua."],
 ["Copy the wording in the question exactly, including capitals and punctuation.","Cóipeáil focail na ceiste go díreach, ceannlitreacha agus poncaíocht san áireamh."]],
 ex:R`print("Bus Timetable")
print("-" * 20)
buses = 6
print("Buses today:", buses)`,
 task:["Change the title to `Fruit Shop`, and print a line of 15 stars above it and below it.","Athraigh an teideal go `Fruit Shop`, agus priontáil líne de 15 réalta os a chionn agus faoina bhun."],
 st:R`print("Program")
print("Apples: 40")`,
 sol:R`print("*" * 15)
print("Fruit Shop")
print("*" * 15)
print("Apples: 40")`,
 tests:[{has:[/^\*{15}\s*\n\s*Fruit Shop\s*\n\*{15}\s*$/m,"Apples: 40"],no:["Program"]}],
 hint:["`print(\"*\" * 15)` prints 15 stars. You need it twice.","Priontálann `print(\"*\" * 15)` 15 réalta. Teastaíonn sé faoi dhó."]},
{id:"comments",t:["Comments","Nótaí tráchta"],
 why:["Most papers ask for a comment, and part (b) says to use comments throughout.","Iarrtar nóta tráchta i bhformhór na bpáipéar, agus deirtear i gcuid (b) iad a úsáid tríd síos."],
 p:[["Python ignores everything after `#` on a line. Say what the code is for, not what each symbol means.","Déanann Python neamhaird de gach rud i ndiaidh `#` ar líne. Abair cén fáth a bhfuil an cód ann, ní cad is brí le gach siombail."],
 ["To comment out a line, put `#` in front of it. It stays in the file but doesn't run.","Chun líne a chur as feidhm, cuir `#` roimpi. Fanann sí sa chomhad ach ní ritheann sí."],
 ["If something won't work in the exam, comment it out and leave it there. The paper says the examiner will still look at it.","Mura n-oibríonn rud éigin sa scrúdú, cuir `#` roimhe agus fág ann é. Deir an páipéar go bhféachfaidh an scrúdaitheoir air fós."]],
 ex:R`# Work out the area of a room in square metres
length = 5
width = 4
area = length * width
# print("checking:", length, width)
print("Area:", area)`,
 task:["Add a comment above line 1 to say what the program reads in. Then comment out the line that prints `testing`.","Cuir nóta tráchta os cionn líne 1 a deir cad a léann an clár isteach. Ansin cuir `#` roimh an líne a phriontálann `testing`."],
 st:R`age = int(input("Enter your age: "))
print("testing", age)
print("Next year you will be", age + 1)`,
 sol:R`# Ask the user for their age and store it as a whole number
age = int(input("Enter your age: "))
# print("testing", age)
print("Next year you will be", age + 1)`,
 tests:[{in:["16"],has:["17"],no:["testing"],src:/^\s*#[^\n]{6,}\n(\s*\n)*\s*age\s*=/m}],
 hint:["A comment starts with `#`. Put one on a new line above `age = …`, and put another `#` at the start of the testing line.","Tosaíonn nóta tráchta le `#`. Cuir ceann ar líne nua os cionn `age = …`, agus cuir `#` eile ag tús líne testing."]},
{id:"input",t:["Ask the user for a value","Iarr luach ar an úsáideoir"],
 why:["Papers often start with a fixed value, then ask you to let the user type it.","Is minic a thosaíonn páipéar le luach seasta, agus ansin iarrtar ort ligean don úsáideoir é a chlóscríobh."],
 p:[["`input()` always gives back text (a string), even if the user types a number.","Tugann `input()` téacs (teaghrán) ar ais i gcónaí, fiú má chlóscríobhann an t-úsáideoir uimhir."],
 ["Use `int(input(…))` for a whole number and `float(input(…))` for a decimal. Leave names and other words as they are.","Úsáid `int(input(…))` do shlánuimhir agus `float(input(…))` do dheachúil. Fág ainmneacha agus focail eile mar atá siad."],
 ["Leave a space at the end of the message so the answer doesn't touch it.","Fág spás ag deireadh na teachtaireachta ionas nach mbeidh an freagra buailte léi."]],
 ex:R`name = input("Enter your name: ")
goals = int(input("Goals scored: "))
print(name, "scored", goals * 3, "points from goals")`, exi:1,
 task:["Replace the fixed values so that the user enters the name first, then the number of tickets.","Cuir ionchur in áit na luachanna seasta ionas go gcuireann an t-úsáideoir an t-ainm isteach ar dtús, agus ansin líon na dticéad."],
 st:R`name = "Sam"
tickets = 2
print(name, "owes", tickets * 8, "euro")`,
 sol:R`name = input("Enter your name: ")
tickets = int(input("How many tickets? "))
print(name, "owes", tickets * 8, "euro")`,
 tests:[{in:["Niamh","5"],has:["Niamh owes 40 euro"]},{in:["Tom","1"],has:["Tom owes 8 euro"]}],
 hint:["If you see 55555555 instead of 40, you forgot `int()`.","Má fheiceann tú 55555555 in áit 40, rinne tú dearmad ar `int()`."]},
{id:"calc",t:["Calculate and round","Ríomh agus slánaigh"],
 why:["Totals, averages and costs come up nearly every year.","Bíonn iomláin, meáin agus costais ann beagnach gach bliain."],
 p:[["`+ - * /` do what you expect. `//` divides and keeps the whole part, `%` gives the remainder, and `**` is a power.","Déanann `+ - * /` a mbeifeá ag súil leis. Roinneann `//` agus coinníonn sé an chuid shlán, tugann `%` an fuílleach, agus is cumhacht é `**`."],
 ["`round(x, 2)` rounds to two decimal places. Do the calculation first and round at the end.","Slánaíonn `round(x, 2)` go dtí dhá ionad dheachúlacha. Déan an ríomh ar dtús agus slánaigh ag an deireadh."],
 ["Use brackets when you need adding done before multiplying or dividing: `(a + b) / 2`.","Úsáid lúibíní nuair is gá suimiú roimh iolrú nó roinnt: `(a + b) / 2`."]],
 ex:R`bill = 47.5
people = 3
each = bill / people
print("Each person pays", round(each, 2))
print(17 // 5, 17 % 5, 2 ** 3)`,
 task:["The user enters three test marks, one at a time. Display the mean, rounded to one decimal place.","Cuireann an t-úsáideoir trí mharc isteach, ceann ar cheann. Taispeáin an meán, slánaithe go dtí ionad deachúlach amháin."],
 st:R`a = int(input("Mark 1: "))
b = int(input("Mark 2: "))
c = int(input("Mark 3: "))
mean = a + b + c / 3
print("Mean:", mean)`,
 sol:R`a = int(input("Mark 1: "))
b = int(input("Mark 2: "))
c = int(input("Mark 3: "))
mean = (a + b + c) / 3
print("Mean:", round(mean, 1))`,
 tests:[{in:["50","60","75"],has:["61.7"]},{in:["80","80","80"],has:["80"]}],
 hint:["There are two things to fix: brackets round the sum, and `round(mean, 1)`.","Tá dhá rud le ceartú: lúibíní timpeall ar an suim, agus `round(mean, 1)`."]},
{id:"if",t:["Bands with if, elif and else","Bandaí le if, elif agus else"],
 why:["Grades, age bands, prices and temperatures: this is in almost every paper.","Gráid, aoisbhandaí, praghsanna agus teochtaí: tá sé seo beagnach i ngach páipéar."],
 p:[["Python checks each condition from the top and runs only the first one that is true.","Seiceálann Python gach coinníoll ón mbarr agus ní ritheann sé ach an chéad cheann atá fíor."],
 ["So start at the highest band and work down with `>=`. Then you don't need to write both ends of each band.","Mar sin tosaigh leis an mbanda is airde agus oibrigh síos le `>=`. Ansin ní gá dhá cheann gach banda a scríobh."],
 ["Test the edges. If a band starts at 40, try 39 and 40. `=` stores a value and `==` compares two values.","Tástáil na teorainneacha. Má thosaíonn banda ag 40, bain triail as 39 agus 40. Stórálann `=` luach agus cuireann `==` dhá luach i gcomparáid."]],
 ex:R`mark = 72
if mark >= 85:
    print("Distinction")
elif mark >= 70:
    print("Merit")
elif mark >= 40:
    print("Pass")
else:
    print("Not passed")`,
 task:["A pool charges by age. Under 4: display `Free`. From 4 to 17: `Child ticket`. From 18 to 65: `Adult ticket`. Over 65: `Senior ticket`.","Gearrann linn snámha de réir aoise. Faoi 4: taispeáin `Free`. Ó 4 go 17: `Child ticket`. Ó 18 go 65: `Adult ticket`. Os cionn 65: `Senior ticket`."],
 st:R`age = int(input("Enter your age: "))
if age > 18:
    print("Adult ticket")`,
 sol:R`age = int(input("Enter your age: "))
if age < 4:
    print("Free")
elif age <= 17:
    print("Child ticket")
elif age <= 65:
    print("Adult ticket")
else:
    print("Senior ticket")`,
 tests:[{in:["3"],has:["Free"],no:["ticket"]},{in:["4"],has:["Child ticket"],no:["Free"]},{in:["17"],has:["Child ticket"],no:["Adult"]},{in:["18"],has:["Adult ticket"],no:["Child"]},{in:["65"],has:["Adult ticket"],no:["Senior"]},{in:["66"],has:["Senior ticket"],no:["Adult"]}],
 hint:["Going up from the youngest works too: `< 4`, then `<= 17`, then `<= 65`, then `else`.","Oibríonn sé ón aois is óige aníos freisin: `< 4`, ansin `<= 17`, ansin `<= 65`, ansin `else`."]},
{id:"logic",t:["and, or, not, in","and, or, not, in"],
 why:["Used to compare several values, as in the 2024 Higher Level fruit question.","Úsáidtear iad chun roinnt luachanna a chur i gcomparáid, mar atá i gceist na dtorthaí, Ardleibhéal 2024."],
 p:[["`and` needs both sides true. `or` needs at least one. `not` swaps True and False.","Teastaíonn dhá thaobh fhíora ó `and`. Teastaíonn ceann amháin ar a laghad ó `or`. Malartaíonn `not` True agus False."],
 ["Write each comparison in full. `a == \"red\" or \"blue\"` is always true. Write `a == \"red\" or a == \"blue\"`.","Scríobh gach comparáid ina hiomláine. Bíonn `a == \"red\" or \"blue\"` fíor i gcónaí. Scríobh `a == \"red\" or a == \"blue\"`."],
 ["`x in my_list` is True if x is in the list. It works for text as well.","Bíonn `x in my_list` True má tá x sa liosta. Oibríonn sé le téacs freisin."]],
 ex:R`colours = ["red", "blue", "green"]
first = "blue"
second = "blue"
if first == second and first in colours:
    print("Matching pair of", first)
if not (first == "red" or second == "red"):
    print("No red")`,
 task:["The user enters three colours. Display `Match` if any two of them are the same, or `No match` if they are all different.","Cuireann an t-úsáideoir trí dhath isteach. Taispeáin `Match` má tá aon dá cheann acu mar an gcéanna, nó `No match` má tá siad go léir éagsúil."],
 st:R`a = input("Colour 1: ")
b = input("Colour 2: ")
c = input("Colour 3: ")
if a == b:
    print("Match")`,
 sol:R`a = input("Colour 1: ")
b = input("Colour 2: ")
c = input("Colour 3: ")
if a == b or a == c or b == c:
    print("Match")
else:
    print("No match")`,
 tests:[{in:["red","red","blue"],has:[/^\s*match/im]},{in:["red","blue","red"],has:[/^\s*match/im]},{in:["blue","red","red"],has:[/^\s*match/im]},{in:["red","blue","green"],has:["No match"]}],
 hint:["There are three pairs to compare: a and b, a and c, b and c.","Tá trí phéire le cur i gcomparáid: a agus b, a agus c, b agus c."]},
{id:"for",t:["for loops and range","Lúba for agus range"],
 why:["Use one whenever you know how many times to repeat.","Úsáid ceann nuair atá a fhios agat cé mhéad uair atá le déanamh."],
 p:[["`range(5)` gives 0, 1, 2, 3, 4. `range(1, 6)` gives 1 to 5: it stops before the second number.","Tugann `range(5)` 0, 1, 2, 3, 4. Tugann `range(1, 6)` 1 go 5: stopann sé roimh an dara huimhir."],
 ["For 0 to 12 inclusive, write `range(0, 13)` or `range(13)`. Being out by one is the most common slip.","Do 0 go 12, 12 san áireamh, scríobh `range(0, 13)` nó `range(13)`. Is é a bheith amach ó cheann amháin an botún is coitianta."],
 ["For a running total, set it to 0 before the loop, add to it inside the loop, and print it after the loop.","Le haghaidh iomlán reatha, socraigh ag 0 é roimh an lúb, suimigh leis taobh istigh den lúb, agus priontáil é i ndiaidh na lúibe."]],
 ex:R`total = 0
for i in range(1, 5):
    print(i, "x 3 =", i * 3)
    total = total + i * 3
print("Total:", total)`,
 task:["Ask the user for a number. Display its times table from 0 to 12 inclusive, with lines like `2 x 7 = 14`, where 7 is the number entered.","Iarr uimhir ar an úsáideoir. Taispeáin a tábla iolraithe ó 0 go 12, 12 san áireamh, le línte cosúil le `2 x 7 = 14`, áit arb é 7 an uimhir a cuireadh isteach."],
 st:R`number = 7
for i in range(1, 5):
    print(i * number)`,
 sol:R`number = int(input("Enter a number: "))
for i in range(0, 13):
    print(i, "x", number, "=", i * number)`,
 tests:[{in:["7"],has:["0 x 7 = 0","2 x 7 = 14","12 x 7 = 84"],no:["13 x 7"]},{in:["4"],has:["12 x 4 = 48"]}],
 hint:["The last value `range` gives is one less than its second number.","Is é an luach deireanach a thugann `range` ná a haon níos lú ná a dara huimhir."]},
{id:"while",t:["while loops and limits","Lúba while agus teorainneacha"],
 why:["PIN checks and guessing games: keep asking until it is right, or until the tries run out.","Seiceáil UAP agus cluichí tomhais: lean ort ag fiafraí go dtí go bhfuil sé ceart, nó go dtí go bhfuil na hiarrachtaí caite."],
 p:[["`while condition:` repeats as long as the condition is true. Something inside must change it, or it never stops.","Déanann `while condition:` arís agus arís fad is atá an coinníoll fíor. Caithfidh rud éigin taobh istigh é a athrú, nó ní stopfaidh sé choíche."],
 ["To count tries, start a counter at 0 and add 1 each time.","Chun iarrachtaí a chomhaireamh, tosaigh áiritheoir ag 0 agus cuir 1 leis gach uair."],
 ["To stop for either of two reasons, join them with `and`: carry on while it is wrong **and** there are tries left.","Chun stopadh ar cheann de dhá chúis, ceangail iad le `and`: lean ort fad is atá sé mícheart **agus** iarrachtaí fágtha."]],
 ex:R`secret = 4
guess = 0
tries = 0
while guess != secret and tries < 3:
    guess = int(input("Guess: "))
    tries = tries + 1
if guess == secret:
    print("Correct in", tries)
else:
    print("Out of tries")`, exi:1,
 task:["The locker code is `2468`. Keep asking until it is right, but allow only 3 tries. Display `Open` if it is right, or `Locked` after 3 wrong codes.","Is é `2468` cód an taisceadáin. Lean ort ag fiafraí go dtí go bhfuil sé ceart, ach ná ceadaigh ach 3 iarracht. Taispeáin `Open` má tá sé ceart, nó `Locked` tar éis 3 chód mhícheart."],
 st:R`code = "2468"
entered = input("Enter the code: ")
if entered == code:
    print("Open")`,
 sol:R`code = "2468"
entered = ""
tries = 0
while entered != code and tries < 3:
    entered = input("Enter the code: ")
    tries = tries + 1
if entered == code:
    print("Open")
else:
    print("Locked")`,
 tests:[{in:["2468"],has:["Open"],no:["Locked"]},{in:["1","2","2468"],has:["Open"],no:["Locked"]},{in:["1","2","3"],has:["Locked"],no:["Open"]}],
 hint:["Set `entered = \"\"` and `tries = 0` before the loop, so that the condition is true the first time.","Socraigh `entered = \"\"` agus `tries = 0` roimh an lúb, ionas go mbeidh an coinníoll fíor an chéad uair."]},
{id:"valid",t:["Check the input","Seiceáil an t-ionchur"],
 why:["Asked for in 2022, 2023, 2024 and 2026: show an error, then stop or ask again.","Iarradh é in 2022, 2023, 2024 agus 2026: taispeáin earráid, agus ansin stop nó fiafraigh arís."],
 p:[["Ask once before the loop. While the answer is not allowed, show the error and ask again.","Fiafraigh uair amháin roimh an lúb. Fad is nach bhfuil an freagra ceadaithe, taispeáin an earráid agus fiafraigh arís."],
 ["`x not in my_list` checks against a list. `s.isdigit()` is True if s has only digits. `s.isalpha()` is True if s has only letters.","Seiceálann `x not in my_list` in aghaidh liosta. Bíonn `s.isdigit()` True mura bhfuil ach digití in s. Bíonn `s.isalpha()` True mura bhfuil ach litreacha in s."],
 ["Check with `isdigit()` before you use `int()`. `int(\"abc\")` stops the program.","Seiceáil le `isdigit()` sula n-úsáideann tú `int()`. Stopann `int(\"abc\")` an clár."]],
 ex:R`sizes = ["S", "M", "L"]
size = input("Size (S, M or L): ")
while size not in sizes:
    print("Error: choose S, M or L")
    size = input("Size (S, M or L): ")
print("You chose", size)`, exi:1,
 task:["Ask for a rating from 1 to 5. Anything else, including letters, displays a message with the word `Error` and asks again. Then display `Thank you for 4`, with the rating entered.","Iarr rátáil ó 1 go 5. Le haon rud eile, litreacha san áireamh, taispeáin teachtaireacht leis an bhfocal `Error` agus fiafraigh arís. Ansin taispeáin `Thank you for 4`, leis an rátáil a cuireadh isteach."],
 st:R`rating = int(input("Rating (1 to 5): "))
print("Thank you for", rating)`,
 sol:R`rating = input("Rating (1 to 5): ")
while rating not in ["1", "2", "3", "4", "5"]:
    print("Error: enter a number from 1 to 5")
    rating = input("Rating (1 to 5): ")
print("Thank you for", rating)`,
 tests:[{in:["4"],has:["Thank you for 4"],no:["error"]},{in:["0","6","5"],has:["error","Thank you for 5"],no:["for 0","for 6"]},{in:["good","1"],has:["error","Thank you for 1"]}],
 hint:["The simplest way is to leave the rating as text and check that it is in the list `[\"1\", \"2\", \"3\", \"4\", \"5\"]`.","Is é an bealach is simplí ná an rátáil a fhágáil mar théacs agus a sheiceáil go bhfuil sí sa liosta `[\"1\", \"2\", \"3\", \"4\", \"5\"]`."]},
{id:"lists",t:["Lists","Liostaí"],
 why:["Marks, fruit and dice rolls: Higher Level papers usually store their data in a list.","Marcanna, torthaí agus caitheamh díslí: is i liosta a stóráiltear na sonraí de ghnáth i bpáipéir Ardleibhéil."],
 p:[["The first item is at index 0, so the last is at `len(a) - 1`, or `-1` for short.","Tá an chéad mhír ag innéacs 0, mar sin tá an ceann deireanach ag `len(a) - 1`, nó `-1` go gairid."],
 ["`a.append(x)` adds to the end. `min(a)`, `max(a)`, `sum(a)` and `len(a)` do most of the work. `a.index(x)` finds a position.","Cuireann `a.append(x)` leis an deireadh. Déanann `min(a)`, `max(a)`, `sum(a)` agus `len(a)` formhór na hoibre. Aimsíonn `a.index(x)` suíomh."],
 ["Use `sum(a) / len(a)` for the mean. Don't type the number of items: the list may change.","Úsáid `sum(a) / len(a)` don mheán. Ná clóscríobh líon na míreanna: d'fhéadfadh an liosta athrú."],
 ["`a.sort()` changes the list itself. `sorted(a)` gives a new list and leaves `a` alone.","Athraíonn `a.sort()` an liosta féin. Tugann `sorted(a)` liosta nua agus fágann sé `a` mar atá."]],
 ex:R`temps = [12, 15, 9, 18]
temps.append(14)
print("Highest:", max(temps), "at index", temps.index(max(temps)))
print("Mean:", sum(temps) / len(temps))
warm = 0
for t in temps:
    if t >= 14:
        warm = warm + 1
print("Warm days:", warm)`,
 task:["Display the lowest score, the highest score, and how many scores are from 50 to 79 inclusive. It must work for any list.","Taispeáin an scór is ísle, an scór is airde, agus cé mhéad scór atá idir 50 agus 79, iad araon san áireamh. Caithfidh sé oibriú le haon liosta."],
 st:R`scores = [45, 50, 91, 79, 62, 80, 38]
print("Lowest:")
print("Highest:")
print("From 50 to 79:")`,
 sol:R`scores = [45, 50, 91, 79, 62, 80, 38]
count = 0
for s in scores:
    if s >= 50 and s <= 79:
        count = count + 1
print("Lowest:", min(scores))
print("Highest:", max(scores))
print("From 50 to 79:", count)`,
 tests:[{has:[/lowest\D*38\b/i,/highest\D*91\b/i,/79\D+3\b/]},{sub:[/scores\s*=\s*\[[^\]]*\]/,"scores = [70, 55, 20]"],has:[/lowest\D*20\b/i,/highest\D*70\b/i,/79\D+2\b/]}],
 hint:["Use a counter that starts at 0, and a `for` loop with `if s >= 50 and s <= 79:`.","Úsáid áiritheoir a thosaíonn ag 0, agus lúb `for` le `if s >= 50 and s <= 79:`."]},
{id:"text",t:["Work with text","Oibrigh le téacs"],
 why:["Passwords, anagrams, readability and word scores: 2020, 2021 and 2026.","Pasfhocail, anagraim, inléiteacht agus scóir focal: 2020, 2021 agus 2026."],
 p:[["`for c in word:` takes one character at a time. `word[0]` is the first character and `word[-1]` is the last.","Tógann `for c in word:` carachtar amháin ag an am. Is é `word[0]` an chéad charachtar agus is é `word[-1]` an ceann deireanach."],
 ["`lower()`, `upper()` and `replace(\" \", \"\")` give back new text. Store it, or nothing changes: `word = word.lower()`.","Tugann `lower()`, `upper()` agus `replace(\" \", \"\")` téacs nua ar ais. Stóráil é, nó ní athraíonn aon rud: `word = word.lower()`."],
 ["To ignore capitals, change everything to lower case first. `text.split()` gives a list of the words.","Chun neamhaird a dhéanamh de cheannlitreacha, athraigh gach rud go cás íochtair ar dtús. Tugann `text.split()` liosta de na focail."]],
 ex:R`word = "Banana"
word = word.lower()
vowels = 0
for c in word:
    if c in "aeiou":
        vowels = vowels + 1
print(word, "has", vowels, "vowels")
print("Starts with", word[0], "and ends with", word[-1])
print("one two three".split())`,
 task:["Ask for a word and score it: 2 points for each vowel and 1 point for each other letter. Capital and small letters score the same. Display `Score: ` and the score.","Iarr focal agus tabhair scór dó: 2 phointe do gach guta agus 1 phointe do gach litir eile. Is ionann scór do cheannlitreacha agus do litreacha beaga. Taispeáin `Score: ` agus an scór."],
 st:R`word = input("Enter a word: ")
score = 0
print("Score:", score)`,
 sol:R`word = input("Enter a word: ")
score = 0
for c in word.lower():
    if c in "aeiou":
        score = score + 2
    else:
        score = score + 1
print("Score:", score)`,
 tests:[{in:["cat"],has:[/score\D*4\b/i]},{in:["Apple"],has:[/score\D*7\b/i]},{in:["AEIOU"],has:[/score\D*10\b/i]}],
 hint:["Loop over `word.lower()` and test `if c in \"aeiou\":`.","Déan lúb thar `word.lower()` agus tástáil `if c in \"aeiou\":`."]},
{id:"def",t:["Write and call functions","Scríobh agus glaoigh feidhmeanna"],h:1,
 why:["In most Higher Level papers: finish a function, then call it with a value.","I bhformhór na bpáipéar Ardleibhéil: críochnaigh feidhm, agus ansin glaoigh uirthi le luach."],
 p:[["`def` creates a function. Nothing in it runs until you call it by name with brackets.","Cruthaíonn `def` feidhm. Ní ritheann aon chuid di go dtí go nglaonn tú uirthi de réir ainm, le lúibíní."],
 ["`return` hands a value back to the line that called it. `print` only shows it. If the question says **return**, don't print.","Tugann `return` luach ar ais don líne a ghlaoigh uirthi. Ní dhéanann `print` ach é a thaispeáint. Má deir an cheist **return**, ná priontáil."],
 ["Store or print what comes back: `grade = get_grade(mean)`.","Stóráil nó priontáil an méid a thagann ar ais: `grade = get_grade(mean)`."]],
 ex:R`def ticket_price(age):
    if age < 18:
        return 5
    else:
        return 9

price = ticket_price(16)
print("Price:", price)
print("Two adults:", ticket_price(30) * 2)`,
 task:["Complete `is_strong(password)`. It returns True if the password has more than 7 characters and at least one digit, and False if not. Then call it for the password the user enters and display the result.","Críochnaigh `is_strong(password)`. Tugann sí True ar ais má tá níos mó ná 7 gcarachtar agus digit amháin ar a laghad sa phasfhocal, agus False mura bhfuil. Ansin glaoigh uirthi don phasfhocal a chuireann an t-úsáideoir isteach agus taispeáin an toradh."],
 st:R`def is_strong(password):
    # complete this function
    return False

password = input("Password: ")`,
 sol:R`def is_strong(password):
    has_digit = False
    for c in password:
        if c.isdigit():
            has_digit = True
    return len(password) > 7 and has_digit

password = input("Password: ")
print("Strong:", is_strong(password))`,
 tests:[{in:["seaside99"],has:["True"],no:["False"]},{in:["seaside"],has:["False"],no:["True"]},{in:["x"],add:R`print("T1", is_strong("abcdefg1"), is_strong("abcdef1"), is_strong("abcdefgh"))`,has:["T1 True False False"]}],
 hint:["Loop over the characters with a flag that starts as False. After the loop, return `len(password) > 7 and has_digit`.","Déan lúb thar na carachtair le bratach a thosaíonn mar False. I ndiaidh na lúibe, tabhair `len(password) > 7 and has_digit` ar ais."]},
{id:"random",t:["Random numbers and choices","Uimhreacha agus roghanna randamacha"],h:1,
 why:["2022 dice, 2023 guessing game, 2024 fruit machine.","Díslí 2022, cluiche tomhais 2023, meaisín torthaí 2024."],
 p:[["Put `from random import *` at the top. `randint(1, 6)` gives a whole number from 1 to 6, and 6 is included.","Cuir `from random import *` ag an mbarr. Tugann `randint(1, 6)` slánuimhir ó 1 go 6, agus tá 6 san áireamh."],
 ["`choice(my_list)` picks one item from a list.","Roghnaíonn `choice(my_list)` mír amháin as liosta."],
 ["The reference guide shows how to import a module, but not `randint` or `choice`. Learn those two.","Taispeánann an treoir tagartha conas modúl a iompórtáil, ach ní thaispeánann sí `randint` ná `choice`. Foghlaim an dá cheann sin."],
 ["Store the random value once and use the variable. Each new call gives a new value.","Stóráil an luach randamach uair amháin agus úsáid an athróg. Tugann gach glao nua luach nua."]],
 ex:R`from random import *
fruits = ["apple", "cherry", "orange"]
pick = choice(fruits)
die = randint(1, 6)
print("You got", pick, "and rolled", die)
if die == 6:
    print("Roll again!")`,
 task:["Roll two dice until they show the same number. Display each roll, then display how many rolls it took, such as `Double after 4 rolls`.","Caith dhá dhísle go dtí go dtaispeánann siad an uimhir chéanna. Taispeáin gach caitheamh, agus ansin taispeáin cé mhéad caitheamh a thóg sé, mar shampla `Double after 4 rolls`."],
 st:R`from random import *
a = randint(1, 6)
b = randint(1, 6)
print(a, b)`,
 sol:R`from random import *
a = randint(1, 6)
b = randint(1, 6)
rolls = 1
print(a, b)
while a != b:
    a = randint(1, 6)
    b = randint(1, 6)
    rolls = rolls + 1
    print(a, b)
print("Double after", rolls, "rolls")`,
 tests:[{rnd:[1,2,5,3,6,4,2,2],has:["Double after 4 rolls"]},{rnd:[3,3],has:[/double after 1 roll/i]}],
 hint:["The first roll happens before the loop, so start the counter at 1.","Tarlaíonn an chéad chaitheamh roimh an lúb, mar sin tosaigh an t-áiritheoir ag 1."]},
{id:"tables",t:["Tables and bar charts","Táblaí agus barrachairteacha"],h:1,
 why:["2020 asked for a results table. 2022 asked for a table and a bar chart made of stars.","Iarradh tábla torthaí in 2020. Iarradh tábla agus barrachairt réaltaí in 2022."],
 p:[["`\\t` is a tab. It lines up short columns: `print(\"Day\\tRain\")`.","Is táb é `\\t`. Cuireann sé colúin ghearra in ord: `print(\"Day\\tRain\")`."],
 ["`\"*\" * n` makes a bar of n stars.","Déanann `\"*\" * n` barra de n réalta."],
 ["Loop over positions, `for i in range(len(a)):`, when you need both the position and the value.","Déan lúb thar na suíomhanna, `for i in range(len(a)):`, nuair a theastaíonn an suíomh agus an luach araon."],
 ["`print(x, end=\"\")` stays on the same line. `end` is not in the reference guide.","Fanann `print(x, end=\"\")` ar an líne chéanna. Níl `end` sa treoir tagartha."]],
 ex:R`names = ["Mon", "Tue", "Wed"]
sales = [4, 7, 2]
print("Day\tSales")
for i in range(len(names)):
    print(names[i] + "\t" + str(sales[i]))
print()
for i in range(len(names)):
    print(names[i], "*" * sales[i])`,
 task:["`counts` holds how often each face of a die came up, from 1 to 6. Display a row for each face, such as `3: *****`, and then the face that came up most often, such as `Most common: 3`.","Tá sé i `counts` cé chomh minic a tháinig gach aghaidh de dhísle aníos, ó 1 go 6. Taispeáin ró do gach aghaidh, mar shampla `3: *****`, agus ansin an aghaidh is minice a tháinig aníos, mar shampla `Most common: 3`."],
 st:R`counts = [2, 4, 5, 1, 3, 0]
print("Die rolls")`,
 sol:R`counts = [2, 4, 5, 1, 3, 0]
print("Die rolls")
for i in range(len(counts)):
    print(str(i + 1) + ":", "*" * counts[i])
print("Most common:", counts.index(max(counts)) + 1)`,
 tests:[{has:[/^1\s*:\s*\*{2}\s*$/m,/^3\s*:\s*\*{5}\s*$/m,/^5\s*:\s*\*{3}\s*$/m,/most common\D*3\b/i]},{sub:[/counts\s*=\s*\[[^\]]*\]/,"counts = [1, 1, 2, 3, 0, 6]"],has:[/^6\s*:\s*\*{6}\s*$/m,/most common\D*6\b/i]}],
 hint:["The face is always one more than the index, because the list starts at 0.","Bíonn an aghaidh a haon níos mó ná an t-innéacs i gcónaí, mar tosaíonn an liosta ag 0."]},
{id:"best",t:["Best so far and longest run","An ceann is fearr go dtí seo agus an rith is faide"],h:1,
 why:["The last step of part (a) is often the hardest. The 2025 one asked for the longest run of increases.","Is minic gurb í an chéim dheireanach de chuid (a) an ceann is deacra. In 2025 iarradh an rith is faide de mhéaduithe."],
 p:[["Keep two variables: the run you are in now, and the best run so far.","Coinnigh dhá athróg: an rith ina bhfuil tú anois, agus an rith is fearr go dtí seo."],
 ["If the item continues the run, add 1. If not, start the run again. After each item, check if this run beats the best.","Má leanann an mhír an rith, cuir 1 leis. Mura leanann, tosaigh an rith arís. I ndiaidh gach míre, seiceáil an sáraíonn an rith seo an ceann is fearr."],
 ["To compare neighbours, loop from index 1 and look at `a[i]` and `a[i - 1]`.","Chun comharsana a chur i gcomparáid, déan lúb ó innéacs 1 agus féach ar `a[i]` agus `a[i - 1]`."]],
 ex:R`results = ["W", "W", "L", "W", "W", "W", "D"]
run = 0
best = 0
for r in results:
    if r == "W":
        run = run + 1
    else:
        run = 0
    if run > best:
        best = run
print("Longest winning run:", best)`,
 task:["Find the longest number of times in a row that the temperature went up from one day to the next. For this list it is 3. Display `Longest rise: 3`.","Aimsigh an líon is mó uaireanta as a chéile a d'ardaigh an teocht ó lá go lá. Don liosta seo is é 3 an freagra. Taispeáin `Longest rise: 3`."],
 st:R`temps = [9, 11, 10, 12, 13, 15, 15, 16]
run = 0
best = 0`,
 sol:R`temps = [9, 11, 10, 12, 13, 15, 15, 16]
run = 0
best = 0
for i in range(1, len(temps)):
    if temps[i] > temps[i - 1]:
        run = run + 1
    else:
        run = 0
    if run > best:
        best = run
print("Longest rise:", best)`,
 tests:[{has:[/rise\D*3\b/i]},{sub:[/temps\s*=\s*\[[^\]]*\]/,"temps = [1, 2, 3, 4, 5]"],has:[/rise\D*4\b/i]},{sub:[/temps\s*=\s*\[[^\]]*\]/,"temps = [5, 4, 3]"],has:[/rise\D*0\b/i]}],
 hint:["Start the loop at 1, so that there is always a day before: `for i in range(1, len(temps)):`.","Tosaigh an lúb ag 1, ionas go mbeidh lá roimhe ann i gcónaí: `for i in range(1, len(temps)):`."]},
{id:"again",t:["Play again and keep score","Imir arís agus coinnigh an scór"],
 why:["Part (b) in 2023 and 2026: repeat the whole program until the user stops, then show the totals.","Cuid (b) in 2023 agus 2026: déan an clár ar fad arís go dtí go stopann an t-úsáideoir, agus ansin taispeáin na hiomláin."],
 p:[["Set `again = \"Y\"` before the loop, put the whole game inside `while again == \"Y\":`, and ask the question as its last line.","Socraigh `again = \"Y\"` roimh an lúb, cuir an cluiche ar fad taobh istigh de `while again == \"Y\":`, agus cuir an cheist mar an líne dheireanach inti."],
 ["Anything that must survive from round to round, such as the total, is set **before** the loop. Anything that starts fresh is set **inside** it.","Socraítear **roimh** an lúb aon rud a chaithfidh maireachtáil ó bhabhta go babhta, mar shampla an t-iomlán. Socraítear **taobh istigh** di aon rud a thosaíonn as an nua."],
 ["`input(…).upper()` accepts both y and Y.","Glacann `input(…).upper()` le y agus Y araon."]],
 ex:R`total = 0
again = "Y"
while again == "Y":
    points = int(input("Points this round: "))
    total = total + points
    print("Total so far:", total)
    again = input("Play again? (Y/N): ").upper()
print("Final total:", total)`, exi:1,
 task:["Ask for a word, then ask `Another? (Y/N)`, and repeat while the answer is Y or y. At the end, display how many words were entered and the longest one, such as `Words: 3` and `Longest: banana`.","Iarr focal, ansin fiafraigh `Another? (Y/N)`, agus déan arís é fad is gurb é Y nó y an freagra. Ag an deireadh, taispeáin cé mhéad focal a cuireadh isteach agus an ceann is faide, mar shampla `Words: 3` agus `Longest: banana`."],
 st:R`word = input("Enter a word: ")
print(word)`,
 sol:R`count = 0
longest = ""
again = "Y"
while again == "Y":
    word = input("Enter a word: ")
    count = count + 1
    if len(word) > len(longest):
        longest = word
    again = input("Another? (Y/N): ").upper()
print("Words:", count)
print("Longest:", longest)`,
 tests:[{in:["pear","Y","banana","y","fig","N"],has:[/words\D*3\b/i,/longest\W*banana/i]},{in:["kiwi","N"],has:[/words\D*1\b/i,/longest\W*kiwi/i]}],
 hint:["Before the loop: `count = 0`, `longest = \"\"` and `again = \"Y\"`.","Roimh an lúb: `count = 0`, `longest = \"\"` agus `again = \"Y\"`."]}
];
