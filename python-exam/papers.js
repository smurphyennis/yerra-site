/* Practice Section C papers (our own questions, in the style of the real ones), the list of real papers,
   and the Python questions for Sections A and B. Every piece of text is [English, Irish]. Tests: see lessons.js. */
{const R=String.raw,hd=p=>`# Question 16(${p})\n# Examination number:\n\n`;
globalThis.PAPERS=[
{id:"o1",lv:"O",t:["Paper 1: Cinema tickets","Páipéar 1: Ticéid phictiúrlainne"],
 a:{intro:["This program should work out the cost of cinema tickets. Make the changes below, one at a time, to the same program.","Ba cheart don chlár seo costas ticéad pictiúrlainne a ríomh. Déan na hathruithe thíos, ceann ar cheann, ar an gclár céanna."],
 st:hd("a")+R`print("Program")
adults = 2
price = 9.5
total = 0
`,
 steps:[
 {q:["Change the first line of the output to `Cinema Ticket Calculator`.","Athraigh an chéad líne den aschur go `Cinema Ticket Calculator`."],tests:[{in:["1","0"],has:["Cinema Ticket Calculator"],no:[/^\s*program\s*$/im]}],hint:["Only the text inside `print()` changes.","Ní athraíonn ach an téacs taobh istigh de `print()`."]},
 {q:["Use `adults` and `price` to work out `total`, and display it with a message, such as `Total: 19.0`.","Úsáid `adults` agus `price` chun `total` a ríomh, agus taispeáin é le teachtaireacht, mar shampla `Total: 19.0`."],tests:[{in:["2","0"],has:[/total\D*19(\.0+)?\b/i]}],hint:["`total = adults * price`, then print it.","`total = adults * price`, ansin priontáil é."]},
 {q:["Let the user enter the number of adults instead of using 2.","Lig don úsáideoir líon na ndaoine fásta a chur isteach in áit 2 a úsáid."],tests:[{in:["4","0"],has:[/total\D*38(\.0+)?\b/i]}],hint:["`adults = int(input(\"Number of adults: \"))`","`adults = int(input(\"Number of adults: \"))`"]},
 {q:["Ask for the number of children as well. A child ticket costs €6. Add the children to the total.","Iarr líon na bpáistí freisin. Cosnaíonn ticéad páiste €6. Cuir na páistí leis an iomlán."],tests:[{in:["2","3"],has:[/total\D*37(\.0+)?\b/i]}],hint:["Ask for the adults first, then the children. `total = adults * price + children * 6`","Iarr na daoine fásta ar dtús, ansin na páistí. `total = adults * price + children * 6`"]},
 {q:["If the total is over €50, take €5 off it and display `Discount applied`. Then display the new total.","Má tá an t-iomlán os cionn €50, bain €5 de agus taispeáin `Discount applied`. Ansin taispeáin an t-iomlán nua."],tests:[{in:["4","3"],has:["Discount applied",/total\D*51(\.0+)?\b/i]},{in:["4","2"],has:[/total\D*50(\.0+)?\b/i],no:["Discount"]}],hint:["Put the `if` after the total is worked out and before it is printed. Exactly €50 gets no discount.","Cuir an `if` i ndiaidh an t-iomlán a ríomh agus sula bpriontáiltear é. Ní fhaigheann €50 go díreach aon lascaine."]},
 {q:["If either number entered is below 0, display a message starting with `Error` and don't display a total.","Má tá ceachtar den dá uimhir a cuireadh isteach faoi 0, taispeáin teachtaireacht a thosaíonn le `Error` agus ná taispeáin iomlán."],tests:[{in:["-1","2"],has:["Error"],no:[/total\W*-?\d/i,/-?\d+\.5/]},{in:["2","-3"],has:["Error"],no:[/total\W*-?\d/i]},{in:["1","1"],has:[/total\D*15\.5\b/i],no:["Error"]}],hint:["`if adults < 0 or children < 0:` display the error, `else:` do everything else, indented.","`if adults < 0 or children < 0:` taispeáin an earráid, `else:` déan gach rud eile, agus é eangaithe."]}],
 sol:hd("a")+R`# (i) new title
print("Cinema Ticket Calculator")
# (iii) and (iv) read the two numbers
adults = int(input("Number of adults: "))
children = int(input("Number of children: "))
price = 9.5
# (vi) reject numbers below 0
if adults < 0 or children < 0:
    print("Error: numbers can't be below 0")
else:
    # (ii) and (iv) work out the total
    total = adults * price + children * 6
    # (v) discount over 50 euro
    if total > 50:
        total = total - 5
        print("Discount applied")
    print("Total:", total)
`},
 b:{q:["Write a program called Step Counter from the beginning. It should:","Scríobh clár darb ainm Step Counter ón tús. Ba cheart dó:"],
 li:[["display the heading `Step Counter`","an ceannteideal `Step Counter` a thaispeáint"],["ask for the user's name","ainm an úsáideora a iarraidh"],["ask five times for the number of steps walked in a day","líon na gcoiscéimeanna a siúladh i lá a iarraidh cúig huaire"],["display the name, the total number of steps, and the average per day","an t-ainm, líon iomlán na gcoiscéimeanna, agus an meán in aghaidh an lae a thaispeáint"],["display how many days reached the goal of 10,000 steps or more","cé mhéad lá a baineadh an sprioc de 10,000 coiscéim nó níos mó amach a thaispeáint"],["include comments","nótaí tráchta a bheith ann"]],
 out:R`Step Counter
Enter your name: Aoife
Steps on day 1: 8000
Steps on day 2: 10000
Steps on day 3: 12500
Steps on day 4: 6000
Steps on day 5: 11000
Name: Aoife
Total steps: 47500
Average per day: 9500.0
Days at 10000 or more: 3`,
 st:hd("b"),
 tests:[{in:["Aoife","8000","10000","12500","6000","11000"],has:["Step Counter","Aoife","47500",/\b9500(\.0+)?\b/,/\b3\b/],src:/^[^\n]*#(?! Question| Examination)[^\n]{4,}/m},{in:["Bo","1","2","3","4","6"],has:["Bo",/\b16\b/,/\b3\.2\b/,/\b0\b/]}],
 hint:["Set `total = 0` and `goal_days = 0` before `for day in range(1, 6):`. Ask for the steps inside the loop, and display the results after it.","Socraigh `total = 0` agus `goal_days = 0` roimh `for day in range(1, 6):`. Iarr na coiscéimeanna taobh istigh den lúb, agus taispeáin na torthaí ina diaidh."],
 sol:hd("b")+R`print("Step Counter")
name = input("Enter your name: ")

# start the running total and the counter at 0
total = 0
goal_days = 0

# ask for the steps on each of the five days
for day in range(1, 6):
    steps = int(input("Steps on day " + str(day) + ": "))
    total = total + steps
    if steps >= 10000:
        goal_days = goal_days + 1

# display the results
print("Name:", name)
print("Total steps:", total)
print("Average per day:", total / 5)
print("Days at 10000 or more:", goal_days)
`}},
{id:"o2",lv:"O",t:["Paper 2: Running laps","Páipéar 2: Cuairteanna reatha"],
 a:{intro:["This program shows a runner how far they have gone after each lap of a track. Make the changes below, one at a time.","Taispeánann an clár seo do reathaí cé chomh fada is atá siad imithe tar éis gach cuairte den raon. Déan na hathruithe thíos, ceann ar cheann."],
 st:hd("a")+R`print("Laps")
lap = 100
for i in range(1, 4):
    print(i * lap)
`,
 steps:[
 {q:["Change the title to `Training Table`, with a line of 20 dashes above it and another below it.","Athraigh an teideal go `Training Table`, le líne de 20 dais os a chionn agus ceann eile faoina bhun."],tests:[{in:["300"],has:[/^-{20}\s*\n(.*\n)?\s*Training Table\s*\n-{20}\s*$/m]}],hint:["`print(\"-\" * 20)`","`print(\"-\" * 20)`"]},
 {q:["Ask the user for the length of a lap in metres, and store it in `lap`.","Iarr fad cuairte i méadair ar an úsáideoir, agus stóráil é in `lap`."],tests:[{in:["250"],has:["250","500","750"]}],hint:["`lap = int(input(\"Lap length in metres: \"))`","`lap = int(input(\"Lap length in metres: \"))`"]},
 {q:["Make the table go up to 10 laps.","Déan an tábla go dtí 10 gcuairt."],tests:[{in:["250"],has:["2500"],no:["2750"]}],hint:["`range(1, 11)` ends at 10.","Críochnaíonn `range(1, 11)` ag 10."]},
 {q:["Change each line of the table to the form `3 laps = 750 metres`.","Athraigh gach líne den tábla go dtí an fhoirm `3 laps = 750 metres`."],tests:[{in:["250"],has:["3 laps = 750 metres","10 laps = 2500 metres"]}],hint:["Use commas: `print(i, \"laps =\", …, \"metres\")`","Úsáid camóga: `print(i, \"laps =\", …, \"metres\")`"]},
 {q:["If the length entered is 0 or less, display a message starting with `Error` and don't display the table.","Má tá an fad a cuireadh isteach 0 nó níos lú, taispeáin teachtaireacht a thosaíonn le `Error` agus ná taispeáin an tábla."],tests:[{in:["0"],has:["Error"],no:["laps ="]},{in:["-50"],has:["Error"],no:["laps ="]},{in:["250"],has:["laps ="],no:["Error"]}],hint:["Put the loop in the `else` part and indent it.","Cuir an lúb sa chuid `else` agus eangaigh í."]},
 {q:["After the table, display `Short track` if a lap is under 200 metres, `Standard track` from 200 to 400 inclusive, or `Long track` over 400.","I ndiaidh an tábla, taispeáin `Short track` má tá cuairt faoi 200 méadar, `Standard track` ó 200 go 400, iad araon san áireamh, nó `Long track` os cionn 400."],tests:[{in:["199"],has:["Short track"],no:["Standard"]},{in:["200"],has:["Standard track"],no:["Short"]},{in:["400"],has:["Standard track"],no:["Long"]},{in:["401"],has:["Long track"],no:["Standard"]}],hint:["This goes after the loop but still inside `else`, so it is indented once.","Téann sé seo i ndiaidh na lúibe ach fós taobh istigh de `else`, mar sin tá sé eangaithe uair amháin."]}],
 sol:hd("a")+R`# (i) title with lines
print("-" * 20)
print("Training Table")
print("-" * 20)
# (ii) read the lap length
lap = int(input("Lap length in metres: "))
# (v) check the input
if lap <= 0:
    print("Error: the length must be more than 0")
else:
    # (iii) and (iv) ten laps, one line each
    for i in range(1, 11):
        print(i, "laps =", i * lap, "metres")
    # (vi) type of track
    if lap < 200:
        print("Short track")
    elif lap <= 400:
        print("Standard track")
    else:
        print("Long track")
`},
 b:{q:["Write a program from the beginning that works out the cost of posting parcels. It should:","Scríobh clár ón tús a ríomhann an costas a bhaineann le beartanna a phostáil. Ba cheart dó:"],
 li:[["display a welcome message","teachtaireacht fáilte a thaispeáint"],["ask how many parcels there are","fiafraí cé mhéad beart atá ann"],["ask for the weight of each parcel in kilograms, which may be a decimal","meáchan gach birt i gcileagraim a iarraidh, agus d'fhéadfadh sé a bheith ina dheachúil"],["charge €4 up to and including 2 kg, €8 over 2 kg and up to and including 10 kg, and €15 over 10 kg","€4 a ghearradh suas go dtí 2 kg, 2 kg san áireamh, €8 os cionn 2 kg agus suas go dtí 10 kg, 10 kg san áireamh, agus €15 os cionn 10 kg"],["display the cost of each parcel, and the total at the end","costas gach birt a thaispeáint, agus an t-iomlán ag an deireadh"],["include comments","nótaí tráchta a bheith ann"]],
 out:R`Welcome to the parcel desk
How many parcels? 3
Weight in kg: 1.5
Cost: 4
Weight in kg: 2.4
Cost: 8
Weight in kg: 10.5
Cost: 15
Total cost: 27`,
 st:hd("b"),
 tests:[{in:["3","1.5","2.4","10.5"],has:[/total\D*27(\.0+)?\b/i,/\b8\b/],src:/^[^\n]*#(?! Question| Examination)[^\n]{4,}/m},{in:["2","2","10"],has:[/total\D*12(\.0+)?\b/i]},{in:["1","30"],has:[/total\D*15(\.0+)?\b/i]}],
 hint:["The number of parcels goes in `range()`. Use `float(input(…))` for the weight, and add each cost to `total`.","Téann líon na mbeart i `range()`. Úsáid `float(input(…))` don mheáchan, agus cuir gach costas le `total`."],
 sol:hd("b")+R`print("Welcome to the parcel desk")
parcels = int(input("How many parcels? "))
total = 0

# work out the cost of each parcel
for i in range(parcels):
    weight = float(input("Weight in kg: "))
    if weight <= 2:
        cost = 4
    elif weight <= 10:
        cost = 8
    else:
        cost = 15
    print("Cost:", cost)
    total = total + cost

# display the total after the loop
print("Total cost:", total)
`}},
{id:"h1",lv:"H",t:["Paper 3: Rainfall report","Páipéar 3: Tuairisc báistí"],
 a:{intro:["The list holds the rainfall, in millimetres, for 12 days in a row. The program finds the mean. Make the changes below, one at a time.","Tá an bháisteach, i milliméadair, do 12 lá as a chéile sa liosta. Aimsíonn an clár an meán. Déan na hathruithe thíos, ceann ar cheann."],
 st:hd("a")+R`rain = [4, 0, 0, 7, 12, 3, 0, 0, 0, 5, 9, 3]

def describe(mm):
    # complete this function
    return ""

total = 0
for day in rain:
    total = total + day
mean = total / 12
print("Mean:", mean)
`,
 steps:[
 {q:["Display the mean rounded to two decimal places.","Taispeáin an meán slánaithe go dtí dhá ionad dheachúlacha."],tests:[{has:["3.58"],no:["3.583"]}],hint:["`round(mean, 2)`","`round(mean, 2)`"]},
 {q:["Change the program so that it still works if days are added to the list or taken away.","Athraigh an clár ionas go n-oibreoidh sé fós má chuirtear laethanta leis an liosta nó má bhaintear laethanta de."],tests:[{sub:[/rain\s*=\s*\[[^\]]*\]/,"rain = [1, 2, 4]"],has:[/mean\D*2\.33+\b/i]}],hint:["Divide by `len(rain)`, not 12.","Roinn ar `len(rain)`, ní ar 12."]},
 {q:["Complete `describe(mm)` so that it returns `Dry` for 0, `Light` from 1 to 5, `Moderate` from 6 to 10, and `Heavy` above 10.","Críochnaigh `describe(mm)` ionas go dtugann sí ar ais `Dry` do 0, `Light` ó 1 go 5, `Moderate` ó 6 go 10, agus `Heavy` os cionn 10."],tests:[{add:R`print("T1", describe(0), describe(1), describe(5), describe(6), describe(10), describe(11))`,has:["T1 Dry Light Light Moderate Moderate Heavy"]}],hint:["Use `return` in each branch, not `print`.","Úsáid `return` i ngach brainse, ní `print`."]},
 {q:["Display a table with a heading and one row for each day: the day number (starting at 1), the rainfall, and the word from `describe`.","Taispeáin tábla le ceannteideal agus ró amháin do gach lá: uimhir an lae (ag tosú ag 1), an bháisteach, agus an focal ó `describe`."],tests:[{has:[/^\s*1\D+4\D+Light/im,/^\s*5\D+12\D+Heavy/im,/^\s*12\D+3\D+Light/im]}],hint:["Loop with `for i in range(len(rain)):`. The day number is `i + 1`.","Déan lúb le `for i in range(len(rain)):`. Is é uimhir an lae ná `i + 1`."]},
 {q:["Find the wettest day and display it in the form `Wettest: 12 mm on day 5`.","Aimsigh an lá is fliche agus taispeáin é san fhoirm `Wettest: 12 mm on day 5`."],tests:[{has:[/wettest\D*12\D*5\b/i]},{sub:[/rain\s*=\s*\[[^\]]*\]/,"rain = [1, 2, 4]"],has:[/wettest\D*4\D*3\b/i]}],hint:["`max(rain)` is the amount. `rain.index(…)` gives its position.","Is é `max(rain)` an méid. Tugann `rain.index(…)` a shuíomh."]},
 {q:["Count the days with no rain, and the days with 1 to 5 mm inclusive. Display them as `Dry days: 5` and `Light days: 4`.","Comhair na laethanta gan bháisteach, agus na laethanta le 1 go 5 mm, iad araon san áireamh. Taispeáin iad mar `Dry days: 5` agus `Light days: 4`."],tests:[{has:[/dry days\D*5\b/i,/light days\D*4\b/i]},{sub:[/rain\s*=\s*\[[^\]]*\]/,"rain = [0, 1, 6]"],has:[/dry days\D*1\b/i,/light days\D*1\b/i]}],hint:["Two counters, both starting at 0 before the loop.","Dhá áiritheoir, an dá cheann ag tosú ag 0 roimh an lúb."]},
 {q:["Find the longest run of dry days in a row and display it as `Longest dry run: 3`.","Aimsigh an rith is faide de laethanta tirime as a chéile agus taispeáin é mar `Longest dry run: 3`."],tests:[{has:[/longest dry run\D*3\b/i]},{sub:[/rain\s*=\s*\[[^\]]*\]/,"rain = [0, 2, 0, 0, 0, 0]"],has:[/longest dry run\D*4\b/i]},{sub:[/rain\s*=\s*\[[^\]]*\]/,"rain = [3, 2]"],has:[/longest dry run\D*0\b/i]}],hint:["Keep `run` and `best`. Set `run` back to 0 on a wet day.","Coinnigh `run` agus `best`. Socraigh `run` ar ais go 0 ar lá fliuch."]}],
 sol:hd("a")+R`rain = [4, 0, 0, 7, 12, 3, 0, 0, 0, 5, 9, 3]

# (iii) turn a rainfall amount into a word
def describe(mm):
    if mm == 0:
        return "Dry"
    elif mm <= 5:
        return "Light"
    elif mm <= 10:
        return "Moderate"
    else:
        return "Heavy"

total = 0
for day in rain:
    total = total + day
# (ii) divide by the length of the list
mean = total / len(rain)
# (i) round when displaying
print("Mean:", round(mean, 2))

# (iv) table
print("Day\tRain\tType")
for i in range(len(rain)):
    print(i + 1, rain[i], describe(rain[i]), sep="\t")

# (v) wettest day
wettest = max(rain)
print("Wettest:", wettest, "mm on day", rain.index(wettest) + 1)

# (vi) count dry and light days
dry = 0
light = 0
for mm in rain:
    if mm == 0:
        dry = dry + 1
    elif mm <= 5:
        light = light + 1
print("Dry days:", dry)
print("Light days:", light)

# (vii) longest run of dry days
run = 0
best = 0
for mm in rain:
    if mm == 0:
        run = run + 1
    else:
        run = 0
    if run > best:
        best = run
print("Longest dry run:", best)
`},
 b:{q:["Write a dice game called Dice Duel from the beginning. It should:","Scríobh cluiche díslí darb ainm Dice Duel ón tús. Ba cheart dó:"],
 li:[["in each round, roll a die from 1 to 6 for Player 1 and then one for Player 2, and display both","i ngach babhta, dísle ó 1 go 6 a chaitheamh do Player 1 agus ansin ceann do Player 2, agus an dá cheann a thaispeáint"],["give one point to the higher roll, or no points for a draw","pointe amháin a thabhairt don chaitheamh is airde, nó gan aon phointe a thabhairt ar chomhscór"],["display the score after each round, such as `Score: 2 - 1`","an scór a thaispeáint i ndiaidh gach babhta, mar shampla `Score: 2 - 1`"],["stop when a player has 3 points, then display the winner and the number of rounds, such as `Player 1 wins after 5 rounds`","stopadh nuair atá 3 phointe ag imreoir, agus ansin an buaiteoir agus líon na mbabhtaí a thaispeáint, mar shampla `Player 1 wins after 5 rounds`"],["ask `Play again? (Y/N)`, and start again from 0 if the answer is Y or y","`Play again? (Y/N)` a fhiafraí, agus tosú arís ó 0 más é Y nó y an freagra"],["include comments","nótaí tráchta a bheith ann"]],
 out:R`Player 1: 6  Player 2: 1
Score: 1 - 0
Player 1: 2  Player 2: 5
Score: 1 - 1
…
Player 1 wins after 5 rounds
Play again? (Y/N): N`,
 st:hd("b"),
 tests:[{in:["N"],rnd:[6,1,2,5,3,3,4,2,6,5],has:[/score\D*1\D+0\b/i,/score\D*3\D+1\b/i,/player 1 wins after 5 rounds/i],src:/^[^\n]*#(?! Question| Examination)[^\n]{4,}/m},{in:["y","N"],rnd:[1,2,1,2,1,2,5,4,5,4,5,4],has:[/player 2 wins after 3 rounds/i,/player 1 wins after 3 rounds/i]}],
 hint:["One loop inside another. The outer loop is `while again == \"Y\":`. Set both scores and the round counter to 0 inside it. The inner loop is `while score1 < 3 and score2 < 3:`.","Lúb amháin taobh istigh de cheann eile. Is í an lúb sheachtrach ná `while again == \"Y\":`. Socraigh an dá scór agus áiritheoir na mbabhtaí ag 0 taobh istigh di. Is í an lúb inmheánach ná `while score1 < 3 and score2 < 3:`."],
 sol:hd("b")+R`from random import *

again = "Y"
while again == "Y":
    # a new game starts with no points
    score1 = 0
    score2 = 0
    rounds = 0

    # keep playing rounds until someone has 3 points
    while score1 < 3 and score2 < 3:
        roll1 = randint(1, 6)
        roll2 = randint(1, 6)
        rounds = rounds + 1
        print("Player 1:", roll1, " Player 2:", roll2)
        if roll1 > roll2:
            score1 = score1 + 1
        elif roll2 > roll1:
            score2 = score2 + 1
        print("Score:", score1, "-", score2)

    # the loop has ended, so one player has 3 points
    if score1 == 3:
        winner = "Player 1"
    else:
        winner = "Player 2"
    print(winner, "wins after", rounds, "rounds")
    again = input("Play again? (Y/N): ").upper()
`}},
{id:"h2",lv:"H",t:["Paper 4: Message checker","Páipéar 4: Seiceálaí teachtaireachtaí"],
 a:{intro:["The function `count_words` returns the number of words in a message. Make the changes below, one at a time.","Tugann an fheidhm `count_words` líon na bhfocal i dteachtaireacht ar ais. Déan na hathruithe thíos, ceann ar cheann."],
 st:hd("a")+R`text1 = "Meet me at the bus stop at four. Bring a coat!"

def count_words(text):
    words = text.split()
    return len(words)

print(count_words(text1))
`,
 steps:[
 {q:["Display the number of words with a message: `Words in message 1: 11`.","Taispeáin líon na bhfocal le teachtaireacht: `Words in message 1: 11`."],tests:[{in:["See you there"],has:["Words in message 1: 11"]}],hint:["Add text and a comma inside `print()`.","Cuir téacs agus camóg isteach i `print()`."]},
 {q:["Ask the user for a second message, store it in `text2`, and display its number of words in the same way.","Iarr an dara teachtaireacht ar an úsáideoir, stóráil í in `text2`, agus taispeáin líon a focal ar an gcaoi chéanna."],tests:[{in:["See you there"],has:["Words in message 2: 3"]}],hint:["Call `count_words(text2)`. Don't write the function again.","Glaoigh `count_words(text2)`. Ná scríobh an fheidhm arís."]},
 {q:["Display `Message 1 is longer`, `Message 2 is longer` or `Same length`, going by the number of words.","Taispeáin `Message 1 is longer`, `Message 2 is longer` nó `Same length`, de réir líon na bhfocal."],tests:[{in:["See you there"],has:["Message 1 is longer"]},{in:["a b c d e f g h i j k l"],has:["Message 2 is longer"]},{in:["a b c d e f g h i j k"],has:["Same length"]}],hint:["`if`, `elif`, `else` with the two word counts.","`if`, `elif`, `else` leis an dá líon focal."]},
 {q:["Write a function `count_vowels(text)` that returns the number of vowels, in capital or small letters.","Scríobh feidhm `count_vowels(text)` a thugann líon na ngutaí ar ais, idir cheannlitreacha agus litreacha beaga."],tests:[{in:["x"],add:R`print("T1", count_vowels("AEiou xyz"), count_vowels("Rhythm"))`,has:["T1 5 0"]}],hint:["Loop over `text.lower()` and count each `c in \"aeiou\"`.","Déan lúb thar `text.lower()` agus comhair gach `c in \"aeiou\"`."]},
 {q:["Write a function `longest_word(text)` that returns the longest word, without any `.` `,` `!` or `?` attached to it. If two are equally long, return the first.","Scríobh feidhm `longest_word(text)` a thugann an focal is faide ar ais, gan aon `.` `,` `!` ná `?` ceangailte leis. Má tá dhá cheann ar comhfhad, tabhair an chéad cheann ar ais."],tests:[{in:["x"],add:R`print("T1", longest_word("Hi there, friend!"), longest_word("one two"), longest_word("Go now!!!! please"))`,has:["T1 friend one please"]}],hint:["`word.strip(\".,!?\")` removes the marks from both ends. Then keep the best so far.","Baineann `word.strip(\".,!?\")` na marcanna den dá cheann. Ansin coinnigh an ceann is fearr go dtí seo."]},
 {q:["Write a function `is_palindrome(text)` that returns True if the text reads the same backwards, ignoring spaces and capitals, and False if not.","Scríobh feidhm `is_palindrome(text)` a thugann True ar ais má léitear an téacs mar an gcéanna droim ar ais, gan spásanna ná ceannlitreacha a chur san áireamh, agus False mura léitear."],tests:[{in:["x"],add:R`print("T1", is_palindrome("Never odd or even"), is_palindrome("Hello"), is_palindrome("Level"))`,has:["T1 True False True"]}],hint:["Use `lower()` and `replace(\" \", \"\")` first. `text[::-1]` is the text backwards.","Úsáid `lower()` agus `replace(\" \", \"\")` ar dtús. Is é `text[::-1]` an téacs droim ar ais."]},
 {q:["For message 2, display a bar chart of the letters it contains, in alphabetical order, ignoring capitals. Each row is the letter and one star for each time it appears, such as `e ****`.","Do theachtaireacht 2, taispeáin barrachairt de na litreacha atá inti, in ord aibítre, gan ceannlitreacha a chur san áireamh. Is é atá i ngach ró ná an litir agus réalta amháin do gach uair a bhfuil sí ann, mar shampla `e ****`."],tests:[{in:["See Tree"],has:[/^e\W+\*{4}\s*$/m,/^r\W+\*\s*$/m,/^s\W+\*\s*$/m,/^t\W+\*\s*$/m],no:[/^a\W*\**\s*$/m]}],hint:["Loop over `\"abcdefghijklmnopqrstuvwxyz\"` and use `text2.lower().count(letter)`. Skip the zeros.","Déan lúb thar `\"abcdefghijklmnopqrstuvwxyz\"` agus úsáid `text2.lower().count(letter)`. Fág na nialais ar lár."]}],
 sol:hd("a")+R`text1 = "Meet me at the bus stop at four. Bring a coat!"

def count_words(text):
    words = text.split()
    return len(words)

# (iv) vowels, capital or small
def count_vowels(text):
    count = 0
    for c in text.lower():
        if c in "aeiou":
            count = count + 1
    return count

# (v) longest word without punctuation
def longest_word(text):
    longest = ""
    for word in text.split():
        word = word.strip(".,!?")
        if len(word) > len(longest):
            longest = word
    return longest

# (vi) same forwards and backwards
def is_palindrome(text):
    text = text.lower().replace(" ", "")
    return text == text[::-1]

# (i) and (ii)
text2 = input("Enter a message: ")
words1 = count_words(text1)
words2 = count_words(text2)
print("Words in message 1:", words1)
print("Words in message 2:", words2)

# (iii) compare
if words1 > words2:
    print("Message 1 is longer")
elif words2 > words1:
    print("Message 2 is longer")
else:
    print("Same length")

# (vii) bar chart of the letters in message 2
for letter in "abcdefghijklmnopqrstuvwxyz":
    count = text2.lower().count(letter)
    if count > 0:
        print(letter, "*" * count)
`},
 b:{q:["Write a program from the beginning that turns a message into a secret code. It should:","Scríobh clár ón tús a chuireann teachtaireacht i gcód rúnda. Ba cheart dó:"],
 li:[["ask for a message","teachtaireacht a iarraidh"],["ask for a shift, which must be a whole number from 1 to 25; for anything else, display a message with the word `Error` and ask again","aistriú a iarraidh, a chaithfidh a bheith ina shlánuimhir ó 1 go 25; le haon rud eile, teachtaireacht leis an bhfocal `Error` a thaispeáint agus fiafraí arís"],["move each letter forward in the alphabet by the shift, going back to A after Z","gach litir a bhogadh ar aghaidh san aibítir de réir an aistrithe, ag filleadh ar A i ndiaidh Z"],["keep capitals as capitals, and leave spaces, digits and punctuation as they are","ceannlitreacha a choinneáil mar cheannlitreacha, agus spásanna, digití agus poncaíocht a fhágáil mar atá siad"],["display the coded message","an teachtaireacht chódaithe a thaispeáint"],["ask `Another? (Y/N)` and repeat if the answer is Y or y","`Another? (Y/N)` a fhiafraí agus é a dhéanamh arís más é Y nó y an freagra"],["include comments","nótaí tráchta a bheith ann"]],
 out:R`Enter a message: Xyz, abc!
Shift (1 to 25): 40
Error: enter a whole number from 1 to 25
Shift (1 to 25): 3
Coded: Abc, def!
Another? (Y/N): N`,
 st:hd("b"),
 tests:[{in:["Xyz, abc!","40","three","3","N"],has:["Error",/^.*Abc, def!\s*$/m],src:/^[^\n]*#(?! Question| Examination)[^\n]{4,}/m},{in:["Hi 5","1","y","ZOO","25","N"],has:["Ij 5","YNN"],no:["Error"]}],
 hint:["For a small letter: `(ord(c) - ord(\"a\") + shift) % 26` gives its new place in the alphabet, from 0 to 25. Add `ord(\"a\")` and use `chr()` to turn it back into a letter.","Do litir bheag: tugann `(ord(c) - ord(\"a\") + shift) % 26` a háit nua san aibítir, ó 0 go 25. Suimigh `ord(\"a\")` agus úsáid `chr()` chun litir a dhéanamh de arís."],
 sol:hd("b")+R`# return the message with every letter moved forward by shift
def encode(text, shift):
    result = ""
    for c in text:
        if c in "abcdefghijklmnopqrstuvwxyz":
            place = (ord(c) - ord("a") + shift) % 26
            result = result + chr(place + ord("a"))
        elif c in "ABCDEFGHIJKLMNOPQRSTUVWXYZ":
            place = (ord(c) - ord("A") + shift) % 26
            result = result + chr(place + ord("A"))
        else:
            # spaces, digits and punctuation stay the same
            result = result + c
    return result

again = "Y"
while again == "Y":
    message = input("Enter a message: ")

    # keep asking until the shift is a whole number from 1 to 25
    shift = input("Shift (1 to 25): ")
    while not shift.isdigit() or int(shift) < 1 or int(shift) > 25:
        print("Error: enter a whole number from 1 to 25")
        shift = input("Shift (1 to 25): ")

    print("Coded:", encode(message, int(shift)))
    again = input("Another? (Y/N): ").upper()
`}}];

/* What the real Section C papers asked: year, level, part (a), part (b), lessons to use */
globalThis.PAST=[
[2026,"H",["Work out a readability score for two texts: call a function, compare the scores, count short words and complex words, use a new formula.","Scór inléiteachta do dhá théacs a ríomh: glaoigh ar fheidhm, cuir na scóir i gcomparáid, comhair focail ghearra agus focail chasta, úsáid foirmle nua."],["Word scoring game: only letters allowed, points for each letter, running total, best word, play again.","Cluiche scóir focal: litreacha amháin ceadaithe, pointí do gach litir, iomlán reatha, an focal is fearr, imir arís."],"text def valid again"],
[2026,"O",["GAA scoreboard: work out the total from goals and points, let the user enter them for two teams, display the winner and the margin.","Clár scóir CLG: ríomh an t-iomlán ó chúil agus cúilíní, lig don úsáideoir iad a chur isteach do dhá fhoireann, taispeáin an buaiteoir agus an difríocht."],["Team results: ask five times for W, L or D, and display how many of each.","Torthaí foirne: iarr W, L nó D cúig huaire, agus taispeáin cé mhéad ceann de gach sórt."],"input calc if for"],
[2025,"H",["Test results in a list: round the mean, use the length of the list, finish a grade function, lowest and highest, count in a range, longest run of increases.","Torthaí scrúdaithe i liosta: slánaigh an meán, úsáid fad an liosta, críochnaigh feidhm grádaithe, an ceann is ísle agus is airde, comhair i raon, an rith is faide de mhéaduithe."],["Median of a list, without a built-in median function. Handle odd, even and empty lists.","Airmheán liosta, gan feidhm ionsuite airmheáin. Láimhseáil liostaí corra, cothroma agus folmha."],"lists def best calc"],
[2025,"O",["Cost of tiling: title, ask for the width, cost per square metre, total cost, a message for each price band.","Costas tílithe: teideal, iarr an leithead, costas in aghaidh an mhéadair chearnaigh, costas iomlán, teachtaireacht do gach banda praghais."],["Cost of tiling several rooms, rounded to two decimal places.","Costas roinnt seomraí a thíliú, slánaithe go dtí dhá ionad dheachúlacha."],"input calc if for"],
[2024,"H",["Pick three random fruits, test for matching pairs, then count each fruit in 100 random picks.","Roghnaigh trí thoradh randamacha, tástáil le haghaidh péirí comhoiriúnacha, agus ansin comhair gach toradh in 100 rogha randamach."],["Fruit machine: add a fruit, choose a winning fruit from the list, and spin until all three match.","Meaisín torthaí: cuir toradh leis, roghnaigh toradh buaiteach ón liosta, agus cas go dtí go bhfuil na trí cinn mar a chéile."],"random logic valid while"],
[2024,"O",["Driving licence checker: message, comment, print the age, ask for a name, three age bands.","Seiceálaí ceadúnais tiomána: teachtaireacht, nóta tráchta, priontáil an aois, iarr ainm, trí aoisbhanda."],["Split a bill between friends.","Roinn bille idir cairde."],"print comments if calc"],
[2023,"H",["Guessing game: count the guesses, say too high or too low, limit the guesses, easy or hard, spot a repeated guess.","Cluiche tomhais: comhair na tomhais, abair ró-ard nó ró-íseal, cuir teorainn leis na tomhais, éasca nó deacair, aithin tomhas a rinneadh cheana."],["Guess a number from 1 to 100 and score by how close you are. Play again until the user stops.","Tomhais uimhir ó 1 go 100 agus faigh scór de réir cé chomh gar is atá tú. Imir arís go dtí go stopann an t-úsáideoir."],"while random if again"],
[2023,"O",["Times table: title, stars, ask for the number, reject negative numbers, go from 0 to 12, lay out each line.","Tábla iolraithe: teideal, réaltaí, iarr an uimhir, diúltaigh d'uimhreacha diúltacha, téigh ó 0 go 12, leag amach gach líne."],["Baby room temperature: too cold, just right or too warm.","Teocht sheomra an linbh: rófhuar, díreach ceart nó róthe."],"print for valid if"],
[2022,"H",["100 dice rolls: count each face, comment out a line, make a table, find the most common face, draw a bar chart of stars.","100 caitheamh dísle: comhair gach aghaidh, cuir líne as feidhm le #, déan tábla, aimsigh an aghaidh is coitianta, tarraing barrachairt réaltaí."],null,"lists tables random comments"],
[2022,"O",["A shop: ask for a surname, add two items to the menu, print lines of dashes, name the item bought, show an error for a wrong choice.","Siopa: iarr sloinne, cuir dhá earra leis an roghchlár, priontáil línte daiseanna, ainmnigh an t-earra a ceannaíodh, taispeáin earráid do rogha mhícheart."],null,"input print if valid"],
[2021,"H",["Anagram checker: ask for a word, is or is NOT an anagram, ignore capitals, use the function, then handle a phrase with spaces.","Seiceálaí anagram: iarr focal, is anagram é nó NÍ hea, déan neamhaird de cheannlitreacha, úsáid an fheidhm, agus ansin láimhseáil frása le spásanna."],null,"text def if"],
[2021,"O",["ATM PIN: comment, wrong PIN message, a Boolean variable, repeat until correct, count the failed tries, stop after 3.","UAP ag uathmheaisín: nóta tráchta, teachtaireacht d'UAP mícheart, athróg Boole, déan arís go dtí go bhfuil sé ceart, comhair na hiarrachtaí teipthe, stop tar éis 3."],null,"comments while if"]];

/* Python in Sections A and B: year, level, question, what it asked */
globalThis.PASTAB=[
[2026,"H",[["1","Trace table for a while loop","Tábla rianaithe do lúb while"],["15(b)","Find a problem in code for a greenhouse fan","Aimsigh fadhb i gcód d'fhean tí ghloine"]]],
[2026,"O",[["1","Final values after + - * / and %","Luachanna deiridh tar éis + - * / agus %"],["11","Find two of the errors in a six-line program","Aimsigh dhá cheann de na hearráidí i gclár sé líne"],["13(a)","Linear search: data types, output, why lower() is used","Cuardach líneach: cineálacha sonraí, aschur, cén fáth a n-úsáidtear lower()"]]],
[2025,"H",[["1","State the output","Tabhair an t-aschur"],["9","Find the syntax and logic errors in FizzBuzz","Aimsigh na hearráidí comhréire agus loighce in FizzBuzz"],["14","Highest common factor with a loop and with recursion: def, trace table, base case","An fachtóir coiteann is airde le lúb agus le hathchúrsáil: def, tábla rianaithe, bunchás"]]],
[2025,"O",[["1","Which branch runs for each age?","Cén brainse a ritheann do gach aois?"],["5","Match variables to data types","Meaitseáil athróga le cineálacha sonraí"],["12","Explain and fix a TypeError","Mínigh agus ceartaigh TypeError"],["14(a)","Purpose of an if in a vending machine","Feidhm if i meaisín díola"]]],
[2024,"H",[["2","Output of a while loop","Aschur lúibe while"],["9","Explain the leap year rules from the code","Mínigh rialacha na bliana bisigh ón gcód"],["14","Bubble sort: index, len, slicing, runtime error, list after each pass","Sórtáil bholgáin: innéacs, len, slisniú, earráid ama rite, an liosta i ndiaidh gach pas"]]],
[2024,"O",[["1","Output of +, * and /","Aschur +, * agus /"],["8","Why int() is used, and complete a print line","Cén fáth a n-úsáidtear int(), agus críochnaigh líne print"]]],
[2023,"H",[["7","Trace table for a while loop","Tábla rianaithe do lúb while"],["11","Slicing and joining strings to make a username","Teaghráin a shlisniú agus a cheangal chun ainm úsáideora a dhéanamh"],["15","Binary search with a loop and with recursion","Cuardach dénártha le lúb agus le hathchúrsáil"]]],
[2023,"O",[["1","True or False for six comparisons","True nó False do shé chomparáid"],["11","Output of an if chain, and why int() is used","Aschur slabhra if, agus cén fáth a n-úsáidtear int()"],["13(a)","Trace table for a while loop","Tábla rianaithe do lúb while"]]],
[2022,"H",[["1","Output of a program with a function","Aschur cláir a bhfuil feidhm ann"],["15","ISBN check digit: comments, data types, int, range, trace table, % and //","Digit seiceála ISBN: nótaí tráchta, cineálacha sonraí, int, range, tábla rianaithe, % agus //"]]],
[2022,"O",[["1","Result of five print statements","Toradh cúig ráiteas print"],["5","Linear search: the index returned","Cuardach líneach: an t-innéacs a thugtar ar ais"]]]];

/* Explain-it questions with a model answer */
globalThis.EXPLAIN=[
[["Why is `int()` used in `age = int(input(\"Age: \"))`?","Cén fáth a n-úsáidtear `int()` in `age = int(input(\"Age: \"))`?"],["`input()` always returns a string. `int()` changes it to a whole number, so that the program can calculate with it or compare it with another number.","Tugann `input()` teaghrán ar ais i gcónaí. Athraíonn `int()` go slánuimhir é, ionas gur féidir leis an gclár ríomh a dhéanamh leis nó é a chur i gcomparáid le huimhir eile."]],
[["Give two reasons for putting comments in code.","Tabhair dhá chúis le nótaí tráchta a chur i gcód."],["They explain what the code is for, so that other people (or you, later) can follow it. They also let you switch off a line while testing, without deleting it.","Míníonn siad cén fáth a bhfuil an cód ann, ionas gur féidir le daoine eile (nó leatsa, níos déanaí) é a leanúint. Ligeann siad duit líne a chur as feidhm agus tú ag tástáil freisin, gan í a scriosadh."]],
[["What does the keyword `def` do?","Cad a dhéanann an eochairfhocal `def`?"],["It defines a function: it gives a block of code a name and lists its parameters. The code runs only when the function is called.","Sainmhíníonn sé feidhm: tugann sé ainm do bhloc cóid agus liostaíonn sé a paraiméadair. Ní ritheann an cód ach nuair a ghlaoitear ar an bhfeidhm."]],
[["What does `return` do, and how is it different from `print`?","Cad a dhéanann `return`, agus cén difríocht atá idir é agus `print`?"],["`return` ends the function and sends a value back to the line that called it, so the program can use it. `print` only shows a value on the screen.","Cuireann `return` deireadh leis an bhfeidhm agus seolann sé luach ar ais chuig an líne a ghlaoigh uirthi, ionas gur féidir leis an gclár é a úsáid. Ní dhéanann `print` ach luach a thaispeáint ar an scáileán."]],
[["A list has 5 items. Why does `values[5]` cause a runtime error?","Tá 5 mhír i liosta. Cén fáth a mbíonn earráid ama rite ann le `values[5]`?"],["Indexes start at 0, so the five items are at 0 to 4. There is nothing at index 5, and Python stops with an IndexError.","Tosaíonn innéacsanna ag 0, mar sin tá na cúig mhír ag 0 go 4. Níl aon rud ag innéacs 5, agus stopann Python le IndexError."]],
[["Why might a program use `lower()` on what the user types?","Cén fáth a n-úsáidfeadh clár `lower()` ar an méid a chlóscríobhann an t-úsáideoir?"],["Python treats capital and small letters as different, so \"Apple\" is not equal to \"apple\". Changing everything to lower case means a match is found however the user types it.","Is rudaí éagsúla iad ceannlitreacha agus litreacha beaga do Python, mar sin níl \"Apple\" cothrom le \"apple\". Má athraítear gach rud go cás íochtair, aimsítear meaitseáil is cuma conas a chlóscríobhann an t-úsáideoir é."]],
[["What is the difference between a syntax error and a logic error?","Cad é an difríocht idir earráid chomhréire agus earráid loighce?"],["A syntax error breaks the rules of Python, such as a missing colon, so the program won't start. With a logic error the program runs, but gives the wrong result.","Briseann earráid chomhréire rialacha Python, mar shampla idirstad ar iarraidh, agus ní thosaíonn an clár. Le hearráid loighce ritheann an clár, ach tugann sé toradh mícheart."]],
[["When is a `while` loop a better choice than a `for` loop?","Cathain is fearr lúb `while` a roghnú ná lúb `for`?"],["When you don't know in advance how many times the loop must run, because it depends on something that changes, such as the user's input.","Nuair nach bhfuil a fhios agat roimh ré cé mhéad uair a chaithfidh an lúb rith, mar go mbraitheann sé ar rud éigin a athraíonn, mar shampla ionchur an úsáideora."]],
[["`total = \"6\" + 3` gives an error. Explain why, and fix it.","Tugann `total = \"6\" + 3` earráid. Mínigh cén fáth, agus ceartaigh é."],["`\"6\"` is a string and 3 is an integer. Python can't add the two types, so it gives a TypeError. Fix it with `int(\"6\") + 3`, which is 9.","Is teaghrán é `\"6\"` agus is slánuimhir é 3. Ní féidir le Python an dá chineál a shuimiú, mar sin tugann sé TypeError. Ceartaigh é le `int(\"6\") + 3`, arb é 9 a thoradh."]],
[["What do `%` and `//` do? Use 17 and 5 in your answer.","Cad a dhéanann `%` agus `//`? Úsáid 17 agus 5 i do fhreagra."],["`//` divides and keeps the whole-number part, so `17 // 5` is 3. `%` gives the remainder, so `17 % 5` is 2.","Roinneann `//` agus coinníonn sé an chuid shlán, mar sin is é 3 `17 // 5`. Tugann `%` an fuílleach, mar sin is é 2 `17 % 5`."]],
[["What are the base case and the recursive case in a recursive function?","Cad iad an bunchás agus an cás athchúrsach i bhfeidhm athchúrsach?"],["The base case returns an answer without calling the function again, so it stops the recursion. The recursive case calls the function on a smaller version of the problem, moving towards the base case.","Tugann an bunchás freagra gan glaoch ar an bhfeidhm arís, agus mar sin stopann sé an athchúrsáil. Glaonn an cás athchúrsach ar an bhfeidhm le leagan níos lú den fhadhb, ag bogadh i dtreo an bhuncháis."],1],
[["Give one advantage and one disadvantage of recursion compared with a loop.","Tabhair buntáiste amháin agus míbhuntáiste amháin a bhaineann le hathchúrsáil i gcomparáid le lúb."],["Advantage: the code can be shorter and closer to how the problem is described. Disadvantage: every call waits in memory until the next one finishes, so it uses more memory and can cause a RecursionError.","Buntáiste: is féidir leis an gcód a bheith níos giorra agus níos gaire don chur síos ar an bhfadhb. Míbhuntáiste: fanann gach glao sa chuimhne go dtí go gcríochnaíonn an chéad cheann eile, mar sin úsáideann sí níos mó cuimhne agus d'fhéadfadh RecursionError tarlú."],1]];
}
