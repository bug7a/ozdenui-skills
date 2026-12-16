# OzdenUI

Claude builds web pages and web apps with [OzdenUI](https://bug7a.github.io/js-components/), a kit of 90 ready
components on [basic.js](https://bug7a.github.io/basic.js/): tables, lists, trees, forms, dialogs, tabs, side panels,
charts, pickers. The whole interface is plain JavaScript, with no HTML markup, no CSS and no build step. The kit is
inside this plugin: Claude copies it into your project, reads its rules, writes your app and checks the page. Nothing
is downloaded and no package is installed.

![A customer list made with OzdenUI: a table with a search box on the left, the fields of the selected customer on the right](images/customers.png)

Claude Code made this page with the plugin, in an empty folder, from the first request below.

## Ask for it

Open an empty folder in Claude Code and say what you want:

> Build a customer list with OzdenUI: a table I can search and sort, and a panel on the right to edit the selected
> customer. Minimal look, dark.

> Build an image archive with OzdenUI: collections on the left, the images in the middle, the editable properties of
> the selected image on the right.

> Build a habit tracker with OzdenUI, phone first: my habits in rows, the last 14 days as small squares I can tick, and
> a way to add a habit.

Then go on in the same project: "make it work on a phone", "add a total row to the table", "make the site to publish".
A new project starts with two questions in one round (the look and the screen); "no questions" in your request skips
them. The skill is used when you name OzdenUI or basic.js, or when the project already has the kit.

## What it does on your computer

| What | When |
|---|---|
| `scripts/project.js` copies the kit into the project folder. It stops when the folder has other files | A new project |
| `scripts/project.js` replaces the `_basic/` folder of the project with a newer kit, and no other file | Only when you ask for an update |
| `_basic/tools/check.js` opens the pages of your project in your own Chrome or Edge, in the background, with an empty temporary profile, and writes pictures of them to `.check/` in the project | After Claude changes the app |
| `_basic/tools/api.js` prints the document of a component of the kit | While Claude writes the app |
| `_basic/tools/serve.js` serves the project folder at `127.0.0.1`, so only your computer can open it | When you want to open the app |
| `_basic/tools/build.js` writes the site to publish into `dist/` in the project | When you want to publish |

It needs [Node.js](https://nodejs.org/) 18 or newer, and Chrome or Edge for the check.

The plugin collects no data, sends nothing and connects to no service. Its tools read and write only the project folder
(the check also uses a temporary browser profile and deletes it). An app that you ask for may connect to the addresses
you give it.

## When something does not work

- **"Nothing was changed: ... has files."** A new project needs an empty folder: ask for it in a new folder.
- **"Chrome or Edge was not found."** The app is made, but Claude can not look at it. Set `CHROME_PATH` to the file of
  your browser.
- **A page opened by a double click is empty or has no pictures.** Run `node _basic/tools/serve.js` in the project and
  open the address it shows.
- **Something else:** [open an issue](https://github.com/bug7a/ozdenui-skills/issues).

Every component, live: [the catalog](https://bug7a.github.io/js-components/). How basic.js works:
[the handbook](https://bug7a.github.io/basic.js-handbook/). Both are in the project too, in `_basic/examples/` and
`_basic/docs/`.

## License

[Apache 2.0](LICENSE). Made by Buğra Özden. Developed with the help of Claude Code (Anthropic).
