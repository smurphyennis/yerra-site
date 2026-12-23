Yerra site: front page, hub pages and subject pages
===================================================
Built from the live claude.ai pages. Subject and tool pages copied 23 December 2026.

Upload everything in this folder to the top level of the yerra.ie web space
(the folder that serves https://yerra.ie/). It is a plain static site: no
database or server code, so any web host or static hosting service will do.

What is here
  index.html (+ bank.js fun.js mine.js pics.js pics.webp search.js sims.js today.js xmas.js)
                           front page ("Yerra: study smarter")
  junior-cycle/            Junior Cycle hub
  leaving-cert/            Leaving Cert hub
  lca/                     Leaving Certificate Applied hub
  transition-year/         Transition Year hub
  aen/                     Additional Educational Needs hub
  jcsp/                    JCSP hub
  an-tsraith-shoisearach/  Junior Cycle as Gaeilge hub
  an-ardteist/             Leaving Cert as Gaeilge hub
  one folder per subject   e.g. leaving-cert-maths/, junior-cycle-science/ (80 subject
  or tool page             and tool pages, each with its own pictures and scripts)
  yerra-links.js           link helper (see below)
  yerra-count.js           counts presses on links that still go to claude.ai

Links
  Links between the front page, the hubs and the subject pages stay on yerra.ie
  and open in the same tab. The private teacher pages (literacy plan, numeracy
  plan, classroom QR posters) are not copied and still open on claude.ai.

  yerra-links.js holds the list of pages that have moved to yerra.ie. Any
  claude.ai link to a page on that list, including links that the search box
  and menus build, is sent to the yerra.ie copy instead. When a page moves
  across, it gets its own folder and one line in that list.

  The claude.ai copies are still up. A change to a page has to be made in both
  places.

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
