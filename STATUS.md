STATUS — AI Prompt Basics (Asdale Dynamics, LLC)
================================================

What was built
--------------
A beginner-friendly manual and static HTML site for people who want to write
better AI prompts but don't know how. It teaches the four-part prompt formula
(Role, Task, Context, Format) in plain English, step by step, with real
before/after examples and printable practice exercises.

Files created:
- idea.md              STEP 0 idea validation (VERDICT: BUILD)
- README.md            Project overview with Usage section and copy-paste commands
- LICENSE              MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- package.json         npm project with offline test script
- test/prompt-guide.test.js  Automated tests (node --test), 10 tests, all pass
- docs/prompt-formulas.md         Step-by-step prompt formulas
- docs/before-after-examples.md   Real before/after prompt makeovers
- docs/practice-exercises.md      Printable practice exercises
- site/index.html               Static HTML site homepage
- site/prompt-formulas.html     Static HTML page
- site/before-after-examples.html Static HTML page
- site/practice-exercises.html  Static HTML page

Credits Asdale Dynamics, LLC throughout (README, HTML footer, docs footer).
Written for Dylan Asdale's audience: plain English, warm, never condescending.

How to run it
-------------
No install, no build step, no API keys, no secrets.

Open the static site in any browser:
  open site/index.html          (macOS)
  xdg-open site/index.html      (Linux)

Or serve locally with Python:
  python3 -m http.server --directory site 8080
  # then visit http://localhost:8080

Read the Markdown manual:
  ls docs/
  cat docs/prompt-formulas.md

Run the automated tests:
  npm install
  npm test

Verification results
--------------------
npm test (node --test test/prompt-guide.test.js): 10 tests, 10 pass, 0 fail.

Checks performed:
- README.md exists with a Usage section containing copy-paste bash commands
- LICENSE contains the exact line "Copyright (c) 2026 Asdale Dynamics, LLC"
- README credits Asdale Dynamics, LLC
- docs/ has 3+ markdown files with 3000+ words total
- site/ has index.html plus 3 additional HTML pages, all valid HTML
- all site links are local and resolve to existing files
- no stubs, TODOs, or placeholder content in docs
- no .github/workflows directory

Known gaps
----------
- Docs are Markdown only; no compiled PDF version yet (HTML pages are printable).
- No full-text search across the site (static site, no build step).
- Examples are generic across roles; no EHR-specific or niche templates beyond the four included.
- Not yet integrated with Dylan Asdale's hub site (dylanasdale.github.io).

Git
---
Initialized with `git init`; one commit with plain message. Not pushed; no
remote repository created.
