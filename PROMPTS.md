# Requests that work

What to say to your AI coding tool, with the OzdenUI skill installed, and what each request gives you. Write in your
own language: the AI answers in it, and the texts of the app are in it too.

## A good first request

Say what it is, then its parts by their place, then the screen and the look:

> Build an image archive with OzdenUI: collections on the left, the images in the middle, the editable properties of
> the selected image on the right. Desktop first, dark.

[See what that request made](https://bug7a.github.io/ozdenui-skills/archive/). Name the parts you see, not how to build
them: the AI picks the components, and names them when the first job is done.

## Where it runs

| Say | You get |
|---|---|
| "a web page", "a site", "a web app" | A project for the browser, made with `npm create basicjs` |
| "a mobile app", "a shop app", "a booking app", "a coffee shop app" | A mobile web app, from a ready template when one fits |
| "an admin panel" | The panel template: a menu on the left, pages, tables |
| "a web form" | The forms template |
| "a desktop window in Python" (Go, Ruby) | A window of that program, from its kit (`ozdenui` on PyPI, the Go module, the gem) |
| "under a Jupyter cell", "in my notebook" | An app under the cell, `ozdenui-jupyter` |
| "a desktop app with an installer" | A Tauri app |

Where the interface runs decides, not the language of the rest: "a browser panel for my Python API" is a web project.
A request that names no place is a web project too; the first questions say so, and you can change it in your answer.

## The first questions

A new project starts with up to three questions in one round: a template, the look and the screen. The request
skips the ones it answers ("a dark booking app").

| Say | You get |
|---|---|
| "no questions", "decide yourself" | No questions this time: the recommended answers, named in the report |
| "OzdenUI: no first questions" in the rules of your tool (`CLAUDE.md`, `AGENTS.md`) | No questions at any new project |

A run with no one to answer (`claude -p`, `codex exec`, a script) looks like a chat to the AI: put "no questions" into
its request, or it stops at the questions.

## The look

| Say | You get |
|---|---|
| "dark" | The dark look of every component |
| "a green main color", "#2A78D6 as the main color" | The main actions and marks in that color; on the web with the small minimal look |
| "like this picture: reference.png" | It reads the picture and makes the part look like it |
| "minimal" | A small look made of lines, good for an app that manages data |
| "minimal, the night blue theme" (web) | The minimal look on a colored dark ground: Night blue, Warm brown, Forest green, Deep teal |
| "follows the system" (Python, Go, Ruby, Jupyter) | Light or dark, as the computer is |

## The parts

Say the need; name the component when you know it ("use DataTable for the orders"). All of them, live:
[the catalog](https://bug7a.github.io/js-components/).

| Say | Component |
|---|---|
| "a table that sorts and filters" | `DataTable`; with millions of rows: `SmartTable` |
| "a list", "a grid of cards", "a list with selection" | `ItemList` |
| "a search box" | `SearchInput` |
| "a dropdown", "a date picker", "a color picker" | `SelectBox`, `DatePicker`, `ColorPicker` |
| "a form" (name, email, phone, password, price) | `TextField`, `EmailField`, `PhoneField`, `PasswordField`, `CurrencyField` |
| "ask before it deletes", "a dialog" | `Dialog` (`Dialog.confirm`) |
| "a panel that slides in", "a menu on the left" | `SidePanel`, `LeftMenu` |
| "tabs", "pages that slide" | `Tabs`, `PageControl` |
| "a tree", "a file explorer" | `TreeView` |
| "a chart", "a small chart in a card" | `GraphBox`, `SparkLineBox` |
| "a chat", "Markdown", "a code editor" | `ChatView`, `MarkdownView`, `CodeEditor` |

The layout, the cards, the headers and a view of your own are drawn with plain basic.js objects: lighter, and in any
look. Ask for a ready component when you want one ("the cards as an ItemList").

## Phone and speed

| Say | You get |
|---|---|
| "make it work on a phone" | A layout for 390 px, not a smaller copy ([see one](https://bug7a.github.io/ozdenui-skills/archive-2/)) |
| "phone first" | A phone layout first, then the wide one |
| "thousands of items", "a fast search" | Made once: a search or a filter hides and shows what is made, it does not make it again |

## Change a component

> Add a total row at the bottom of the table.

When no param or style does it, the AI makes its own copy of the component in `app/comp/`, with a new name. The kit in
`_basic/` never changes, so an update can not break your app.

## Check, open, publish, update

| Say | You get |
|---|---|
| "check it" | The pages at 390 px and 1200 px: errors, missing files, cut texts, and pictures in `.check/` |
| "how do I open it" | `node _basic/tools/serve.js` in the project folder |
| "publish it", "make the site" | The ready site in `dist/` (`node _basic/tools/build.js`) |
| "update OzdenUI" | A newer kit in `_basic/` and its new rules in `AGENTS.md` (`npx create-basicjs@latest update`) |
| "show me the window" (Python, Go, Ruby, Jupyter) | A picture of the window, made by the kit |
