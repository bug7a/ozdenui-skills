# Requests that work

What the user can say, and what each request gives. They write in their own language: the answers and the texts of the
app are in it too.

## A good first request

What it is, then its parts by their place, then the screen and the look:

> Build an image archive with OzdenUI: collections on the left, the images in the middle, the editable properties of
> the selected image on the right. Desktop first, dark.

Name the parts you see, not how to build them: Claude picks the components, and names them when the first job is done.
"No questions" in the request skips the first questions: the recommended answers are taken.

## The look

| Say | You get |
|---|---|
| "dark" | The dark look of every component |
| "minimal" | A small look made of lines, good for an app that manages data |
| "minimal, the night blue theme" | The minimal look on a colored dark ground: Night blue, Warm brown, Forest green, Deep teal |
| "a green main color", "#2A78D6 as the main color" | The small minimal look, its main actions and marks in that color |
| "like this picture: reference.png" | Claude reads the picture and makes the part look like it |

## The parts

Say the need; name the component when you know it ("use DataTable for the orders").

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
| "make it work on a phone" | A layout for 390 px, not a smaller copy |
| "phone first" | A phone layout first, then the wide one |
| "thousands of items", "a fast search" | Made once: a search or a filter hides and shows what is made, it does not make it again |

## Change a component

> Add a total row at the bottom of the table.

When no param or style does it, Claude makes a copy of the component in `app/comp/`, with a new name. The kit in
`_basic/` never changes, so an update can not break the app.

## Check, open, publish, update

| Say | You get |
|---|---|
| "check it" | The pages at 390 px and 1200 px: errors, missing files, cut texts, and pictures in `.check/` |
| "how do I open it" | `node _basic/tools/serve.js` in the project folder |
| "publish it", "make the site" | The ready site in `dist/` (`node _basic/tools/build.js`) |
| "update OzdenUI in this project" | The kit of the installed plugin in `_basic/` |
