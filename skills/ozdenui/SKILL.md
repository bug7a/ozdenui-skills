---
name: ozdenui
description: Build a web page or a web app with OzdenUI, the ready components of basic.js (the whole UI in plain JavaScript, no HTML markup, no CSS, no build step). The kit, its documents and its page check are inside this skill, so nothing is downloaded. Use when the user names OzdenUI or basic.js, or when the project already uses them (a _basic/ folder, basic.js in a script tag).
license: Apache-2.0
metadata:
  author: Bugra Ozden
  homepage: https://bug7a.github.io/js-components/
---

# OzdenUI

OzdenUI is a kit of ready UI components (lists, tables, trees, side panels, dialogs, fields, charts...) on
**basic.js**, a small library that builds the whole interface in plain JavaScript. The whole kit is in this skill:

| In `${CLAUDE_SKILL_DIR}` | |
|---|---|
| `kit/` | A new project as it starts: `index.htm`, `app/app.js` and `_basic/` (the library, the components, the examples, the documents, the tools) |
| `scripts/project.js` | Copies the kit into a new project, or brings an older project to this kit |
| `PROMPTS.md` | Requests that work, for the user |

A project gets its own copy of the kit, with its rules in `_basic/RULES.md`. **Do not write OzdenUI code from
memory:** read the rules and the documents of the project. Nothing here needs a package or the internet.

This skill makes interfaces for a browser. When the user asks for a window of a Python, Go or Ruby program, an app in
a notebook, or a desktop app with an installer, say that this skill does not make them, and offer a page in the
browser.

## 1. Ask first: a new project only

Before you start a new project, ask the user two questions in one round. Not for a change in a project that exists.

- Ask only what the request leaves open ("a dark booking app for phones" answers both). Ask nothing when the user's
  instructions or the request say so, or when you know that no one can answer: take the recommended answers and name
  them in your report.
- Use your question tool when you have one, else a numbered list in your message (the user answers "1A 2B"), then
  wait for the answer. A is the recommended option; say so.

| | Question | Options |
|---|---|---|
| 1 | The look | A. Light · B. Dark · C. Minimal, light or dark (the dark one also in four colored themes: Night blue, Warm brown, Forest green, Deep teal) · or a main color of their own (a word or a hex code; it comes with the minimal look) |
| 2 | The screen | A. Phone and desktop · B. Phone first · C. Desktop first |

**Minimal** is the second look of the kit: small controls and thin lines, every component drawn as one family, more
data on a screen. When people work in the app, mostly on a computer (it manages data: customers, orders, stock, a
database; an admin panel, a dashboard, an editor), C is the recommended answer of question 1: say so with that reason
in a few words. "Dark" or "light" in the request does not answer it: still offer C, in that tone. When no one can
answer, take C for such an app (light, or the tone of the request), and say in your report why and that the default
look is bigger and softer. For any other app take A, or the tone of the request. For a landing page, a shop, a game or
a phone app leave C out, in the questions and in the report: its controls are small for a finger. The rules of the
project say how each look is used: the look is chosen here, so do not ask for it or choose it again when you read
them.

## 2. Start the project

It needs Node.js 18 or newer. In the folder where the project goes:

```sh
node "${CLAUDE_SKILL_DIR}/scripts/project.js" new .
```

- The folder must be empty, or hold only folders that start with a dot (`.git`, `.claude`). In a folder with other
  files the script stops and changes nothing: give a new folder named after the app (`new my-app`) and work in it.
- **A project that already has `_basic/`: do not make a new one.** Work in it. Its rules are in `_basic/RULES.md`; a
  project without that file has them in its own `AGENTS.md`.
- Only when the user asks for a newer kit: `node "${CLAUDE_SKILL_DIR}/scripts/project.js" update .` in the project.
  It replaces `_basic/` and no other file. Run the check (step 4) after it.

## 3. Read the rules, then build

1. Read the whole `_basic/RULES.md` of the project before the first line of code. It names the component for each
   need, its default look, and the mistakes that are easy to make.
2. Pick the piece for each part: **a component for a control, plain objects for the view.** A ready component for what
   has behavior that is hard to get right: a field to type in, a choice from a list, a dialog, a bubble, tabs, a table
   to sort and filter, a list with selection and keys, a date or a color picker, a page that scrolls. Its keys, focus
   and states are done and tested: find it in `_basic/docs/component-index.md`, read its document for the params
   (`node _basic/tools/api.js <name>`, more than one name in one command), and copy the usage of its example in
   `_basic/examples/`. Plain basic.js objects (`Box`, `Label`, `Icon`, the groups) for the rest: the layout, cards,
   headers, texts and pictures, a view of the project's own, things repeated many times.
3. Build what the user asked for, not an example that is close to it.

## 4. Check what you made

- `node _basic/tools/check.js` after every change. It opens the pages of the project in the Chrome or Edge of this
  computer, at 390 px and 1200 px, and lists errors, missing files, cut text and things off the screen. Fix every
  line, then look at the pictures in `.check/` before you say it is done.
- Tell the user how to open it: `node _basic/tools/serve.js` in the project folder (pages that read files do not work
  from `file://`). `node _basic/tools/build.js` makes the site to publish in `dist/`.
- At the end of the first job of a new project, two short lines more: the ready components you used, by name, and two
  or three next requests that fit this app, from `PROMPTS.md` of this skill.
