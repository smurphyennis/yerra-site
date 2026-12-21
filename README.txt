Yerra site: front page and hub pages
====================================
Built 21 December 2026 from the live claude.ai pages.

Upload everything in this folder to the top level of the yerra.ie web space
(the folder that serves https://yerra.ie/). It is a plain static site: no
database or server code, so any web host or static hosting service will do.

What is here
  index.html (+ bank.js fun.js mine.js pics.js pics.webp search.js sims.js today.js xmas.js)
                           front page ("ECS Subject Resources")
  junior-cycle/            Junior Cycle hub
  leaving-cert/            Leaving Cert hub
  lca/                     Leaving Certificate Applied hub
  transition-year/         Transition Year hub
  aen/                     Additional Educational Needs hub
  jcsp/                    JCSP hub
  an-tsraith-shoisearach/  Junior Cycle as Gaeilge hub
  an-ardteist/             Leaving Cert as Gaeilge hub
  yerra-links.js           link helper (see below)

Links
  Links between the front page and the hubs now stay on yerra.ie and open in
  the same tab. Every subject link still goes to its claude.ai page in a new
  tab, as before.

  yerra-links.js holds the list of pages that have moved to yerra.ie. Any
  claude.ai link to a page on that list, including links that the search box
  and menus build, is sent to the yerra.ie copy instead. When a subject moves
  across, it gets its own folder and one line in that list.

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
