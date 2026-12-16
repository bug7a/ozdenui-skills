---
name: ozdenui
description: Build a web page or a web app with OzdenUI, the ready components of basic.js (the whole UI in plain JavaScript, no HTML markup, no CSS, no build step), in a project that has the OzdenUI kit. Use when the user names OzdenUI or basic.js, or when the project already uses them (a _basic/ folder, basic.js in a script tag).
license: Apache-2.0
metadata:
  author: Bugra Ozden
  homepage: https://bug7a.github.io/js-components/
---

# OzdenUI

OzdenUI is a kit of ready UI components (lists, tables, trees, side panels, dialogs, fields, charts...) on
**basic.js**, a small library that builds the whole interface in plain JavaScript. This skill is the guide to it, in
texts. The code of the kit is in the user's project, in the folder `_basic/`.

| | |
|---|---|
| `references/rules.md` | The rules of a project: where things are, the component and the look for each need, the mistakes that are easy to make |
| `references/components.md` | Every component in one line: choose from it |
| `references/basic-js-core.md`, `references/basic-js-code-rules.md` | The library in short, and how the code reads |
| `PROMPTS.md` | Requests that work, for the user |

**Do not write OzdenUI code from memory.** The params, setters and style names are in the documents of the project
(`_basic/docs/api/<name>.md`), written for the version it has: when they and a text of this skill differ, they are
right.

This skill makes interfaces for a browser. When the user asks for a window of a Python, Go or Ruby program, an app in
a notebook, or a desktop app, say that this skill does not make them, and offer a page in the browser.

## 1. Look for the kit

- **The project has `_basic/`** (in the folder you are in, or in a folder of it): work there. Go on with step 2 when the
  app is still the empty one of the kit, else with step 3.
- **There is no `_basic/`:** the user sets up the kit, it is not in this skill. Say so in two or three sentences, with the
  address of the instructions, <https://github.com/bug7a/js-components#getting-started>, and that you build the app
  when the folder is there. Ask the questions of step 2 in the same message, so the answers are ready. Then stop and
  wait: write no app without the kit, no copy of the library or of a component from memory, and no page that loads them
  from another address.

## 2. Ask first: a new app only

Before the first screen of a new app, ask the user two questions in one round. Not for a change in an app that exists.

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
a phone app leave C out, in the questions and in the report: its controls are small for a finger. The rules say how
each look is used: the look is chosen here, so do not ask for it or choose it again when you read them.

## 3. Read the rules, then build

1. Read the whole `references/rules.md` before the first line of code, and the two texts it names first. When the same
   rules are in your context already (a project of the kit has them as its own instructions), do not read them twice.
2. Pick the piece for each part: **a component for a control, plain objects for the view.** A ready component for what
   has behavior that is hard to get right: a field to type in, a choice from a list, a dialog, a bubble, tabs, a table
   to sort and filter, a list with selection and keys, a date or a color picker, a page that scrolls. Its keys, focus
   and states are done and tested: find it in `references/components.md`, read its document in the project for the
   params (`_basic/docs/api/<name>.md`), and copy the usage of its example in `_basic/examples/`. Plain basic.js objects
   (`Box`, `Label`, `Icon`, the groups) for the rest: the layout, cards, headers, texts and pictures, a view of the
   project's own, things repeated many times.
3. Build what the user asked for, not an example that is close to it.

## 4. Check what you made

- `node _basic/tools/check.js` in the project after every change. It opens the pages of the project in the Chrome or
  Edge of this computer, at 390 px and 1200 px, and lists errors, missing files, cut text and things off the screen. Fix
  every line, then look at the pictures in `.check/` before you say it is done.
- Tell the user how to open it: `node _basic/tools/serve.js` in the project folder (pages that read files do not work
  from `file://`). `node _basic/tools/build.js` makes the site to publish in `dist/`.
- At the end of the first job of a new app, two short lines more: the ready components you used, by name, and two or
  three next requests that fit this app, from `PROMPTS.md` of this skill.
