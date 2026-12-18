# AI Prompt Basics

A beginner-friendly manual for writing better AI prompts — no experience required.

Turn vague, useless AI answers into clear, useful results with step-by-step prompt formulas, real before/after examples, and printable practice exercises.

Written by **Dylan Asdale**, registered nurse turned AI author, and published by **Asdale Dynamics, LLC** (Indiana).

---

## What this is

A local-first beginner manual plus a static HTML site. It teaches the four-part prompt formula — **Role, Task, Context, Format** — in plain English, step by step, never condescending. No coding, no API keys, no secrets, no personal data.

## Contents

- `docs/` — Markdown manual (prompt formulas, before/after examples, printable practice exercises)
- `site/` — Static HTML site (four pages, no build step required)
- `test/` — Automated tests (run offline with `npm test`)
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC

---

## Usage

Open the static HTML site in any browser — no install, no build step:

```bash
# Option 1: open the homepage directly
open site/index.html

# Option 2: from Linux
xdg-open site/index.html

# Option 3: serve locally with Python (optional)
python3 -m http.server --directory site 8080
# then visit http://localhost:8080
```

Read the Markdown manual:

```bash
# View the docs folder
ls docs/

# Read a doc
cat docs/prompt-formulas.md
```

Run the automated tests:

```bash
npm install
npm test
```

Run a single check with Node:

```bash
node --test test/
```

---

## Credit

Written by Dylan Asdale (registered nurse turned AI author, founder of Asdale Dynamics, LLC). His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending.

Published by **Asdale Dynamics, LLC** (Indiana, formed October 2026).

---

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC.
