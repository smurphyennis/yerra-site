Yerra site: front page, hub pages and subject pages
===================================================
© Sean Murphy. Free to use in class, not for republishing (see COPYRIGHT.txt).
yerra-count.js puts the same line at the foot of every page except the calculator.

This repo is the only place to edit the site. It was first copied from claude.ai
pages, which since 23 December 2026 only show a "This page has moved" note.

Upload everything in this folder to the top level of the yerra.ie web space
(the folder that serves https://yerra.ie/). It is a plain static site: no
database or server code, so any web host or static hosting service will do.

What is here
  index.html (+ bank.js fun.js mine.js pics.js pics.webp search.js sims.js today.js)
                           front page ("Yerra: study smarter")
  junior-cycle/            Junior Cycle hub
  leaving-cert/            Leaving Cert hub
  lca/                     Leaving Certificate Applied hub
  transition-year/         Transition Year hub
  aen/                     Additional Educational Needs hub
  jcsp/                    JCSP hub
  an-tsraith-shoisearach/  Junior Cycle as Gaeilge hub
  an-ardteist/             Leaving Cert as Gaeilge hub
  privacy/                 the privacy page, linked from the front page (mine.js), For parents and For teachers. Update it
                           whenever the site starts to collect, send or load anything new
  for-parents/             the For parents page, linked from the front page (mine.js). Each year, update its
                           key dates (each one hides itself once it has passed), exam fee and book scheme link
  fonts/                   the fonts, stored here so that no page loads anything from Google. A new page links
                           one of the .css files here, never fonts.googleapis.com. LICENCES.txt has the licences
  one folder per subject   e.g. leaving-cert-maths/, junior-cycle-science/ (81 subject
  or tool page             and tool pages, each with its own pictures and scripts)
  yerra-links.js           link helper (see below)
  yerra-toolkit.js         the pop-out Toolkit on the practical subjects: a workshop one (scale,
                           cutting list, picture look-up) and a kitchen one for Home Economics.
                           toolkit/ holds the look-up's words, drawings, photos and credits
  yerra-graph.js           the pop-out graph plotter on the maths, science and technical pages.
                           graph-plotter/ is the same tool as a full page (?ga for Irish).
  yerra-stats.js           the statistics lab: a tab in the statistics topics on the maths pages.
                           statistics-lab/ is the same lab as a full page (?ga for Irish)
  yerra-probability.js     the Probability lab tab on the maths probability topics (listed at the top
                           of the file). probability-lab/ is the same lab as a full page (?ga for Irish).
  yerra-chemlab.js         the Virtual lab tab on the Chemistry and Science topics (listed at the top of the file), and the
                           lab door on those subjects' home screens. chemistry-lab/ is the full page (?ga for Irish):
                           data.js holds the experiments and their words in both languages, lab.js draws and runs them
  yerra-physlab.js         the Physics lab tab on the Science and Physics topics (listed at the top of the file), and the link
                           on those subjects' home screens. physics-lab/ is the full page (?ga for Irish, #hooke opens one
                           experiment): data.js holds the experiments, their physics and words in both languages, lab.js
                           draws the apparatus and runs the notebook and graphs
  yerra-biolab.js          the Biology lab tab on the Science and Biology topics (listed at the top of the file), and the link
                           on those subjects' home screens. biology-lab/ is the full page (?ga for Irish, #osmosis opens one
                           experiment): data.js holds the experiments and their words in both languages, protein.js the DNA
                           to protein animation, lab.js draws the rest and runs the notebook and graphs
  yerra-aglab.js           the Ag science lab tab on the Leaving Cert Agricultural Science topics (listed at the top of the file),
                           and the link on the subject's home screens. agscience-lab/ is the full page (?ga for Irish, #silage
                           opens one activity): data.js holds the activities and their words in both languages, lab.js draws
                           them and runs the notebook, the graphs and the farm safety walk
  yerra-storm.js           the link to the Storm room on the Geography home screens, and the button on the topics listed at the
                           top of the file. storm-room/ is the page (?ga for Irish, #wind, #rain or #tide opens one storm):
                           data.js holds all the wording in both languages, engine.js the sums, map.js the map (copied from
                           tools/map.js) and storm.js the screens
  yerra-spacelab.js        the Space lab tab on the Earth and space topics of Junior Cycle Science (listed at the top of the file),
                           and the link on the subject's home screens. space-lab/ is the full page (?ga for Irish, #eclipse
                           opens one activity): data.js holds the activities, their science and words in both languages,
                           lab.js draws them and runs the notebook, tasks and graphs. Ticked tasks are kept only on the
                           student's own device
  yerra-shapeland.js       the Shape the land tab on the map, river, ice and coast topics of Junior Cycle and Leaving Cert Geography
                           (listed at the top of the file), and the card on those subjects' home screens. shape-the-land/ is the
                           full page (?ga for Irish, #shape, #rain, #ice or #sea opens one part): data.js holds the words in both
                           languages, engine.js works out the rivers, floods, ice and sea, view.js draws the land in 3D and app.js
                           draws the map and cross-section and runs the controls and tasks. Ticked tasks are kept only on the
                           student's own device
  yerra-dissect.js         the Virtual dissection tab on the heart topics (listed at the top of the file) and the card on the home
                           screens of Science and Biology. dissection/ is the full page (?ga for Irish, #heart or #eye):
                           draw.js holds the drawings, data.js the steps and words in both languages, lab.js the page
  yerra-drawpad.js         the links from the three Art pages to the drawing pad (its topics are listed at the top of the file).
                           drawing-pad/ is the pad (?ga for Irish, #ball opens one exercise): data.js holds the exercises
                           and their words in both languages, pad.js the brushes and the drawing screen. Drawings are
                           kept only on the student's own device
  yerra-youdecide.js       the links from the four History pages to You decide (its topics are listed at the top of the file).
                           you-decide/ is the page (?ga for Irish, #treaty opens one story): data.js holds the stories
                           in both languages, decide.js the screens, pics.js the picture credits
  yerra-where.js           the links from the six Geography pages to Where in Ireland? (its topics are listed at the top of the file).
                           where-in-ireland/ is the game (?ga for Irish, #coast opens one round, #places lists every place):
                           data.js holds the places, features and words in both languages, with photo credits; map.js the
                           county outlines; where.js the screens. A new place needs a line in data.js, with its latitude and
                           longitude, and a 1200 by 800 photo in photos/. Best scores are kept only on the student's own device
  yerra-dig.js             the links from the Junior Cycle History pages to Dig it up (its topics are listed at the top of the
                           file). dig-it-up/ is the page (?ga for Irish, #town opens one dig): data.js holds the digs and all
                           the words in both languages, finds.js the drawings of the finds, trench.js the trench and its
                           tools, dig.js the other screens
  yerra-detective.js       the links from the four History pages to History detective (its topics are listed at the top of the file).
                           history-detective/ is the page (?ga for Irish, #cork opens one case): data.js holds the cases
                           in both languages, art.js the maps and drawn objects, detective.js the screens, pics.js the
                           picture credits. Progress is kept only on the student's own device
  yerra-walktime.js        the links from the four History pages to Walk through time (its topics are listed at the top of the file).
                           walk-through-time/ is the 3D Dublin (?ga for Irish, #1275 opens one year, ?test lets a test script
                           drive it): data.js holds the words in both languages, with the sources; city.js the land, streets,
                           buildings and people of each year; kit.js the drawing tools; app.js the screen, camera and search.
                           three.min.js is the parts of three.js 0.170 (MIT) that app.js uses, bundled with esbuild, so a new
                           three.js feature needs a new bundle. card.webp is the banner picture
  yerra-bridge.js          the links from the Engineering, Construction and Physics pages to the bridge builder (its topics are
                           listed at the top of the file). bridge-builder/ is the builder (?ga for Irish, #river opens one level):
                           data.js holds the levels and their words in both languages, engine.js works out the forces,
                           bridge.js is the screen. Bridges are kept only on the student's own device
  yerra-engine.js          the links from the Engineering pages to the Engine workshop (its topics are listed at the top of the
                           file). engine-workshop/ is the workshop (?ga for Irish, #run opens the four strokes, #fix the repair
                           jobs): data.js holds the words in both languages, the order parts come off and the faults, model.js
                           draws the small engine, sound.js makes the sounds, app.js is the screen. car/ is the four-cylinder
                           car engine (#run, #sys): car.js draws it and data-car.js holds its words; kit.js is the 3D code that
                           both engines share
  yerra-wind.js            the links from the Leaving Cert Physics pages to the Wind turbine lab (its topics are listed at the top of
                           the file). wind-turbine/ is the lab (?ga for Irish, #inside, #graph, #shift and #quiz open one part):
                           physics.js is how the turbine behaves (no drawing, so it runs in Node), data.js the words in both
                           languages, questions.js the exam-style questions, scene.js the 3D picture, sound.js the sounds and
                           app.js the screens. It uses engine-workshop/three.min.js. Best shift scores stay on the student's device
  yerra-testme.js          the links from the four PE pages to Test yourself (its topics are listed at the top of the file).
                           test-yourself/ is the activity (?ga for Irish, #react, #jump, #balance, #results, #plan and #trust open
                           one part): motion.js turns the phone's sensor readings into jump height and sway (no drawing, so it
                           runs in Node), data.js holds the words in both languages, figures.js the drawings and app.js the
                           screens. Results stay on the student's own device
  yerra-kitchen.js         the links from the Home Economics pages to the virtual kitchen (its topics are listed at the top of the
                           file). virtual-kitchen/ is the kitchen (?ga for Irish, #scones opens one dish): model.js is how heat
                           and germs behave, dishes.js the four dishes with their words in both languages, scene.js draws the
                           room, zoom.js the microscope and app.js the page. Best scores stay on the student's own device
  yerra-amlabs.js          the five labs on the Applied Maths pages: the Labs cards on the home screen, and the links under each
                           topic. The labs and their topics are listed at the top of the file. Every lab opens in Irish with ?ga, and
                           #name opens one part of it. In each, data.js holds the words in both languages, engine.js the sums and
                           lab.js the screen. Stars are kept only on the student's own device
                           pulley-lab/ (#slope), projectiles-lab/ (#castle, or #air for air resistance), collisions-lab/ (#oblique,
                           #golf), circular-lab/ (horizontal and vertical circles: #cone, #loop) and critical-path-lab/ (networks,
                           dummies, floats and Gantt charts: #dummy, #musical, #musical-gantt)
  yerra-music.js           the four music tool cards on the Music pages, and the links under the topics listed at
                           the top of the file. music-studio/ writes tunes: tune.js holds the music rules and ready-made
                           openings, studio.js the page, notation.js draws sheet music, sound.js plays samples/ (recorded
                           instruments). ear-trainer/, trad-session/ and sing-it-back/ use the same sound and notation.
                           trad.js holds the traditional tunes and what each player does with them. sing.js listens to the
                           microphone on the device only: nothing is recorded or sent. ?ga for Irish on all four
                           set-works/ is the listening guide to the Leaving Cert set works (Leaving Cert pages only, ?ga for
                           Irish, #mozart1 opens one piece). data.js holds the pieces, sections, themes and all words in both
                           languages, times.js what plays and when each section starts, guide.js the page.
                           Mozart I and II are played by a computer from a CC0 score (audio/). The rest play from YouTube inside
                           the page, once Play is pressed. The Beatles times only fit the 2009 remasters. audio/ also has a file
                           for each theme: if a theme in data.js changes, its file must be made again
                           Group B is examined up to 2028, so the works need changing for the 2029 exam
  yerra-quiz.js            the class quiz battle tile on every subject's home screen, and the button under each topic's Quiz tab.
                           class-quiz/ is the battle itself (?ga for Irish, ?s=folder picks a subject, &t=topic a topic):
                           subjects.js lists the subjects, quiz.js reads the questions from each subject's own page, so
                           correct a question there. A new subject page needs a line in subjects.js and the script tag
  yerra-company.js         the links to the Run a company game on the Business, Accounting, Enterprise and Transition Year
                           pages (topics are listed at the top of the file). run-a-company/ is the game (?ga for Irish,
                           ?jc or ?lc sets the level, ?code=1234 sets the game code): engine.js holds the rules and
                           numbers, data.js the words in both languages, game.js the screen
  yerra-year.js            the links from the two Junior Cycle Business pages to Survive the year (topics are listed at the top of
                           the file). survive-the-year/ is the game (?ga for Irish, ?code=1234 sets the game code): engine.js
                           holds the rules and numbers, data.js the words in both languages, room.js the drawing of the room,
                           year.js the screens. The wages, tax, USC and PRSI are the 2027 rates: change TAX in engine.js each
                           January, and the figures in data.js that mention them (prsiup, foot, rentcredit)
  yerra-team.js            the links from the four PE pages to Manage the team (its topics are listed at the top of the file).
                           manage-the-team/ is the game (?ga for Irish, ?code=1234 sets the game code): engine.js holds the rules
                           and numbers (no screen code, so it runs in Node), data.js the words in both languages and the county
                           colours, match.js the jerseys and the pitch, team.js the screens. The season is kept only on the
                           student's own device
  yerra-move.js            the links from the four PE pages to the Movement lab (its topics are listed at the top of the file).
                           movement-lab/ is the lab (?ga for Irish, #kick or #kick/fix opens a movement and a tab): moves.js holds
                           the four movements and their faults as key positions, rig.js turns them into a moving body (no drawing,
                           so it runs in Node), figure.js the two players, inside.js the bones and muscles, scene.js the 3D
                           picture, data.js the words in both languages, questions.js the questions and app.js the screens.
                           athlete.bin and athlete.json are the bodies, made from MakeHuman (CC0). It has its own three.min.js.
                           Best Fix it scores stay on the student's own device
  yerra-games.js           the eight games in the Explore section of every subject page.
                           Each pics.js loads it; if it's missing, the word web shows instead
  yerra-explore.js         the Explore (Taiscéal) tab on the five Junior Cycle subjects in Irish: stair, matamaitic,
                           eolaiocht, tireolaiocht, staidear-gno. The activities are in yerra-explore-ga.js and
                           yerra-explore-en.js. Every other subject has its own copy of them in its pics.js
  yerra-calc.js            the pop-out calculator and Maths tables button on the maths, science
                           and technical pages. calculator/ shows it in its own window
  yerra-tools.js           the one Tools button that folds away a page's pop-ups, and nine pop-ups of its own:
                           periodic table, electromagnetic spectrum, PE charts, map of Ireland, keyboard,
                           accounts, history timeline, English terms and planner, and téarma.ie search.
                           PAGES at the top says which page has which; each one's code is in tools/.
                           Its script tag goes after the other pop-up tools' tags
  yerra-cba.js             the "Your CBAs" panel on each Junior Cycle subject page
                           (add #cba to the address to open it)
  yerra-aac.js             the "Your AAC" panel on the home screen of Leaving Cert subjects
                           with an Additional Assessment Component, English and Irish
  yerra-hub.js             the CBA hub (cba-hub/) and AAC hub (aac-hub/), ?ga for Irish. They read
                           their wording from yerra-cba.js and yerra-aac.js, so edit it there
  yerra-oral.js            the Oral practice card on the French, German, Irish and Russian pages, and the links under the topics
                           listed at the top of the file. oral-practice/ has the page: fr.js, de.js, ga.js and ru.js hold the
                           questions and sample answers, oral.js the page. ?l=fr picks the language, &y=jc Junior Cycle, &ga
                           Irish wording. Recordings stay in the browser and are never uploaded
  manifest.webmanifest     makes the site installable as an app, with the pictures in icons/. Every page's
                           <head> links to it, so copy that line into any new page. There is no service
                           worker on purpose, so the app always shows the live site
  yerra-app.js             the "Get the app" button and guide on the front page (yerra.ie/#app opens it)
  yerra-count.js           counts presses on links that still go to claude.ai

Links
  Links between the front page, the hubs and the subject pages stay on yerra.ie
  and open in the same tab. No page links to claude.ai.
  classroom-posters/ is made by build/posters.py in the project files.

  yerra-links.js holds the list of pages that have moved to yerra.ie. Any
  claude.ai link to a page on that list, including links that the search box
  and menus build, is sent to the yerra.ie copy instead. When a page moves
  across, it gets its own folder and one line in that list.

  The old claude.ai pages now only show a note with a button to the matching
  page here. Change pages here only, and don't rebuild from claude.ai. The last
  versions of the old pages are saved in the project files, in
  claude-ai-backup-2026-12-23.

Previewing on a computer
  Opening index.html by double-clicking works, but the cleanest check is a
  small local web server, e.g. in this folder:  python3 -m http.server
  then visit http://localhost:8000/

GitHub Pages
  CNAME (contains yerra.ie) and .nojekyll are included for GitHub Pages.
  Put the files at the top of the repo's publishing branch, then in the repo's
  Settings > Pages set the custom domain to yerra.ie. At your domain registrar,
  point yerra.ie at GitHub Pages (A records 185.199.108.153, .109.153,
  .110.153, .111.153, and a CNAME for www to <username>.github.io).

python-exam/ (English) and scrudu-python/ (Irish) are the Python exam tutorial. Both use the files in python-exam/: lessons.js, papers.js and ab.js hold the content as [English, Irish] pairs, check.js marks output, app.js is the page. Python runs in the browser with Skulpt (python-exam/skulpt/, MIT licence).
yerra-pyguide.js adds the pop-up Python reference guide to the tutorial and both Leaving Cert Computer Science pages.
