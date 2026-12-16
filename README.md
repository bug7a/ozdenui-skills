# OzdenUI

Claude builds web pages and web apps with [OzdenUI](https://bug7a.github.io/js-components/), a kit of 90 ready
components on [basic.js](https://bug7a.github.io/basic.js/): tables, lists, trees, forms, dialogs, tabs, side panels,
charts, pickers. The whole interface is plain JavaScript, with no HTML markup, no CSS and no build step.

This plugin is the guide to the kit, and it holds only texts: how a project is written, which component fits which need,
how the looks are used, and how the result is checked. The kit itself is a folder of your project.

![A customer list made with OzdenUI: a table with a search box on the left, the fields of the selected customer on the right](images/customers.png)

Claude Code made this page with the plugin, in a new project of the kit, from the first request below. Only its
sample data was changed after it.

## Start

1. Set up a new project of the kit: [the instructions](https://github.com/bug7a/js-components#getting-started). You do
   this once for a project.
2. Open the folder of the project in Claude Code and say what you want:

> Build a customer list with OzdenUI: a table I can search and sort, and a panel on the right to edit the selected
> customer. Minimal look, dark.

> Build an image archive with OzdenUI: collections on the left, the images in the middle, the editable properties of
> the selected image on the right.

> Build a habit tracker with OzdenUI, phone first: my habits in rows, the last 14 days as small squares I can tick, and
> a way to add a habit.

Then go on in the same project: "make it work on a phone", "add a total row to the table", "make the site to publish".
A new app starts with two questions in one round (the look and the screen); "no questions" in your request skips them.
The skill is used when you name OzdenUI or basic.js, or when the project already has the kit. In a folder without the
kit, Claude gives you the address of the instructions and waits.

## What it does on your computer

The plugin has no program, no hook and no server: nothing runs by itself. It collects no data, sends nothing and
connects to no service.

While Claude works, it runs the tools of the kit in your project:

| Tool of your project | What it does | When |
|---|---|---|
| `_basic/tools/check.js` | Opens the pages of the project in your own Chrome or Edge, in the background, with an empty temporary profile, and writes pictures of them to `.check/` | After Claude changes the app |
| `_basic/tools/serve.js` | Serves the project folder at `127.0.0.1`, so only your computer can open it | When you want to open the app |
| `_basic/tools/build.js` | Writes the site to publish into `dist/` | When you want to publish |

They need [Node.js](https://nodejs.org/) 18 or newer, and Chrome or Edge for the check. An app that you ask for may
connect to the addresses you give it.

## When something does not work

- **Claude says that the kit is missing.** Open the folder that has `_basic/` in it, or set up the kit there first.
- **"Chrome or Edge was not found."** The app is made, but Claude can not look at it. Install one of them, then ask
  Claude to check the app again.
- **A page opened by a double click is empty or has no pictures.** Run `node _basic/tools/serve.js` in the project and
  open the address it shows.
- **Something else:** [open an issue](https://github.com/bug7a/ozdenui-skills/issues).

Every component, live: [the catalog](https://bug7a.github.io/js-components/). How basic.js works:
[the handbook](https://bug7a.github.io/basic.js-handbook/). Both are in the project too, in `_basic/examples/` and
`_basic/docs/`.

## License

[Apache 2.0](LICENSE). Made by Buğra Özden. Developed with the help of Claude Code (Anthropic).
