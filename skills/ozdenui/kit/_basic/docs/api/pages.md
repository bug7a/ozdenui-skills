# Accordion (accordion)

Sections that fold: a title row and the objects under it, one or more open, with a note, an icon and the keyboard. A closed section keeps its objects. Light and dark themes.

- file: `_basic/comp/accordion.js`
- examples: `_basic/examples/accordion.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## Accordion

`_basic/comp/accordion.js` v26.12

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: "auto"`: "auto": it grows with its open sections. A number or "100%": the sections scroll inside it.
- `sections: []`: [SECTION] (See A SECTION above)
- `multiple: 1`: 1: more than one section can be open. 0: a section that opens closes the others.
- `arrowSide: "right"`: "right", "left": where the arrow of a row is
- `enabled: 1`
- `animated: 0`: 1: the arrow turns, the objects of a section fade in. setAnimated()
- `useScrollBar: 1`: basic/scroll-bar.js (when it is loaded), with a height that is not "auto". 0: the scrollbar of the browser.
- `onToggle: function (self, section)`: section.key, section.opened. (Not at create time, not with silent: 1)
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark" or a name added to Accordion.styles
- `style: { box, row, title, note, icon, arrow, line, content, disabled, focus, scrollBar }`: Light style package (default)

Functions: `open(key, silent = 0)`, `close(key, silent = 0)`, `toggle(key, silent = 0)`, `openAll(silent = 0)`, `closeAll(silent = 0)`, `isOpen(key)`, `getOpenKeys()`, `getSection(key)`, `getContent(key)`, `startSection(key)`, `endSection()`, `addSection(section)`, `removeSection(key)`, `setSections(sections)`, `setSectionText(key, text)`, `setSectionDescription(key, text)`, `setSectionEnabled(key, value)`, `setEnabled(value)`, `setAnimated(value)`, `focus(key)`, `setTheme(styleName)`

Style packages: `light`, `dark`, `minimal`, `minimalDark`

## Notes of its source

```text
Accordion - v26.12

UI COMPONENT
- Sections that fold: a row with a title, and under it the objects of the section. (Advanced settings in a small window,
  the groups of a long form, questions and answers.)
- multiple: 1 (default): more than one section can be open. 0: a section that opens closes the others.
- A closed section keeps its objects: they keep their sizes, and can be made or changed while it is closed. It is only out
  of sight and out of the reach of the keyboard. WHY not display: none: objects made in a hidden group are not in its flow.
- height: "auto" (default): it grows with its open sections. A number or "100%": the sections scroll inside it.
- Keyboard: Tab comes to the rows; Enter or Space opens and closes; ArrowUp, ArrowDown, Home and End move between the rows.
- animated: 1: the arrow turns, and the objects of a section fade in when it opens. Nothing moves at the first view, and
  nothing with reduced motion. (_basic/docs/basic-js-animated-rules.md: the height does not move.)
- Style packages: "light" (default), "dark", "minimal", "minimalDark". Select with styleName (Accordion.styles), or later
  with setTheme().

A SECTION: { key, text, description, iconFile, icon, opened, enabled, data }
- A text is also accepted: "General" -> { key: "General", text: "General" }. Without a key: its text is its key.
- text, description: plain text (never read as HTML). description: a soft text at the end of the row (Ex: "3 files").
  style.title and style.note are their look.
- icon: an SVG text (your own code, not a user text): it takes the color of style.icon (use stroke="currentColor" or
  fill="currentColor"). iconFile: an image file.
- opened: 1 -> open at the start. enabled: 0 -> it does not open or close with the mouse and the keyboard.
- data: anything of yours.

USAGE:
const settings = Accordion({
    sections: [{ key: "general", text: "General", opened: 1 }, { key: "advanced", text: "Advanced", description: "2 items" }],
    onToggle: function (self, section) { println(section.key + ": " + section.opened); },
});
settings.startSection("general");
    Label({ text: "The objects of this section, one under the other." });
settings.endSection();
createIn(settings.getContent("advanced"), function () { SmartButton({ labelText: "Reset" }); });
settings.open("advanced");             // onToggle is called
settings.close("advanced", 1);         // silent
settings.toggle("general");
settings.isOpen("general");
settings.getOpenKeys();                // ["general"]
settings.addSection({ key: "more", text: "More" });
settings.setSectionDescription("more", "New");
settings.setTheme("dark");
Accordion({ multiple: 0, sections: ["One", "Two"], styleName: "dark", animated: 1 });
```

# GridGroup (grid-group)

A group whose objects stand in columns and rows: a form of titles and fields, the keys of a calculator, tiles. Equal columns, px, parts of the room, an object over more than one cell.

- file: `_basic/comp/grid-group.js`
- examples: `_basic/examples/grid-group.htm`, `_basic/examples/gallery-styled.htm`

## GridGroup

`_basic/comp/grid-group.js` v26.11

Params:

- `width: "100%"`
- `height: "auto"`: "auto": as high as its rows.
- `columns: 2`: A number, a list ([120, "1fr", "auto"]) or a text (CSS)
- `rows: null`: null: as many as the objects need. A number, a list or a text, as columns.
- `gap: 0`: px, or [column gap, row gap]
- `align: ""`: "": the objects fill their cells. "left center", "center"...: where each one stands in its cell.
- `clipContent: 0`

Functions: `setColumns(columns)`, `setRows(rows)`, `setGap(gap)`, `setAlign(align)`, `place(obj, where = {})`

## Notes of its source

```text
GridGroup - v26.11

UI COMPONENT
- A group whose objects stand in columns and rows: a form of titles and fields, the keys of a calculator, tiles. Start it
  like HGroup and VGroup, and close it with endGroup(). The objects go into the cells in order, left to right.
- columns: 3: three equal columns. [120, "1fr", "auto"]: px, a part of the room, the width of its content. A text is CSS as
  it is: "repeat(auto-fill, minmax(160px, 1fr))": as many columns as fit (a width of a phone too).
- rows: none: as many as the objects need, each as high as its content. 4, or a list or a text, as columns. With a height
  (height: "100%", rows: 4) equal rows fill it.
- gap: 8, or [column gap, row gap].
- align: where each object stands in its cell: "left center", "center". None: it fills the cell. An object with a width of
  its own keeps it: width: "100%" fills the cell.
- place(obj, { column, row, columnSpan, rowSpan, align }): one object in a cell of its own (from 0), over more than one cell.
- It has no look of its own, so no style package: color, round and padding are the ones of every group.
- clipContent: 0 by default: a button that lifts under the mouse is not cut at the edge of the group.

USAGE:
GridGroup({ columns: 3, gap: 8 });
    Label({ text: "Name" });
    Label({ text: "Size" });
    Label({ text: "Date" });
endGroup();

const form = GridGroup({ columns: ["auto", "1fr"], gap: [12, 8], align: "left center" });
    Label({ text: "Name" });
    Input({ width: "100%", height: 36 });
endGroup();

const keys = GridGroup({ columns: 4, gap: 8 });
    const zero = SmartButton({ labelText: "0", width: "100%" });
    keys.place(zero, { columnSpan: 2 });
endGroup();

keys.setColumns(3);
keys.setGap([4, 8]);
```

# ScrollArea (scroll-area)

A box whose content scrolls, in one call: the page of a window, or a list between two bars (in a group it takes the room the other objects leave). The scroll bar of the kit; light, dark and minimal.

- file: `_basic/comp/scroll-area.js`
- examples: `_basic/examples/scroll-area.htm`, `_basic/examples/gallery-styled.htm`

## ScrollArea

`_basic/comp/scroll-area.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`: The place on a box (the page). In a group, the group places it.
- `top: 0`
- `width: "100%"`: "100%" in an HGroup: the width the other objects leave.
- `height: "100%"`: "100%" in a VGroup: the height the other objects leave.
- `align: "left top"`: The content, as in a VGroup: "center top", "center center" (in the middle while it fits)...
- `gap: 0`: px between the objects of the content
- `padding: 0`: Around the content, it scrolls with it: 40, [x, y] or [left, top, right, bottom]
- `scrollY: 1`: 1: it scrolls down.
- `scrollX: 0`: 1: it scrolls to the side too.
- `useScrollBar: 1`: 1: the ScrollBar of the kit, when basic/scroll-bar.js is loaded. (Only at create time)
- `onScroll: function (self)`: The content moved. (self.getScrollTop())
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark" or a name added to ScrollArea.styles
- `style: { scrollBar }`: Light style package (default)

Functions: `setAlign(value)`, `setGap(value)`, `setPadding(value)`, `setScrollY(value)`, `setScrollX(value)`, `getScrollTop()`, `setScrollTop(value)`, `scrollToTop()`, `scrollToEnd()`, `scrollToObject(obj)`

Style packages: `light`, `dark`, `minimal`, `minimalDark`

## Notes of its source

```text
ScrollArea - v26.11

UI COMPONENT
- A box whose content scrolls: the page of a window, a list between a bar at the top and a bar at the bottom. Start it
  like VGroup and close it with endGroup(): the objects go into its content (a VGroup: align, gap, padding), one under
  the other, and they scroll when they are taller than the area.
- On a box (the page): it fills it (0, 0, 100%, 100%). In a group: it takes the room the other objects leave (the height
  left in a VGroup, the width left in an HGroup), so a column of a MenuBar, a ScrollArea and a StatusBar needs no css.
  A size of its own (height: 300) wins. (A group with height: "auto" leaves no room: give the area a height there.)
- scrollY: 1 (default) scrolls down. scrollX: 1 scrolls to the side too: what can wrap (a text, a group with wrap: 1)
  wraps at the width of the area, what can not (a wide table, a row of tiles) scrolls.
- The scroll bar of the kit (basic/scroll-bar.js), when it is loaded. Without it the area scrolls with the wheel and the
  finger, with no bar (basic.css hides the bar of the browser).
- Objects added later: createIn(area.content, function () { ... }). The place: scrollToTop(), scrollToEnd(),
  scrollToObject(obj), getScrollTop() / setScrollTop(), onScroll.
- The look of the area is the one of a Box (color, border, round): give it in the params. Its padding is the one of the
  content: it scrolls with it.
- Style packages (the scroll bar): "light" (default), "dark" (a light bar), "minimal", "minimalDark" (a thin bar
  without the dots). Select with styleName. (ScrollArea.styles)

USAGE:
ScrollArea({ align: "center top", gap: 20, padding: 40 }); // the whole window
    Label({ text: "A long page" });
endGroup();

VGroup({ gap: 0 });
    MenuBar({ menus: [{ text: "File", items: ["Open", "Save"] }] });
    ScrollArea({ gap: 8, padding: 16 }); // the height between the two bars
        Label({ text: "A row" });
    endGroup();
    StatusBar({ messageText: "Ready" });
endGroup();

const list = ScrollArea({ height: 300, styleName: "dark", onScroll: function (self) { println(self.getScrollTop()); } });
endGroup();
createIn(list.content, function () { Label({ text: "Added later" }); });
list.scrollToEnd();

ScrollArea({ height: 120, scrollX: 1, scrollY: 0 }); // only to the side
    HGroup({ hug: 1, gap: 8 });
        Label({ text: "A wide row" });
    endGroup();
endGroup();
```

# Splitter (splitter)

Two areas with a line between them: a drag changes their sizes, side by side or one under the other. Keyboard, limits, sizes that follow the window. Light and dark themes.

- file: `_basic/comp/splitter.js`
- examples: `_basic/examples/splitter.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## Splitter

`_basic/comp/splitter.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: "100%"`
- `direction: "horizontal"`: "horizontal": side by side, "vertical": one under the other
- `firstSize: "30%"`: px or a part of the box
- `secondSize: null`: px or a part of the box: the second area keeps its size (firstSize is not used)
- `minFirst: 60`: px
- `minSecond: 60`: px
- `keyStep: 16`: px: an arrow key moves the line this much
- `ariaLabel: "Change the sizes of the areas"`
- `onChange: function (self)`: The line moves. (Not at create time, not with silent: 1)
- `onChangeEnd: function (self)`: The line is let go.
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark" or a name added to Splitter.styles
- `style: { line, grip, lineHover, lineFocus, focus }`: Light style package (default)

Functions: `setFirstSize(size, silent = 0)`, `getFirstSize()`, `setAreaVisible(areaName, value)`, `setTheme(styleName)`

Style packages: `light`, `dark`, `minimal`, `minimalDark`

## Notes of its source

```text
Splitter - v26.11

UI COMPONENT
- Two areas with a line between them: a drag of the line changes their sizes (a list of files and the content).
- direction: "horizontal" (side by side, default), "vertical" (one under the other).
- firstSize: the size of the first area: px (240), or a part of the box ("30%"). A part stays a part when the box
  changes, px stay px. secondSize (px or a part) instead: the second area keeps its size (an output under the content).
- minFirst, minSecond: the areas do not get smaller than this (px), also when the box gets smaller.
- box.first and box.second are groups, one object under the other: objects go into them with createIn().
- Keyboard: Tab comes to the line; the arrows move it, Home and End go to its limits; Enter, or a double click, puts it
  back where it was at the start.
- setAreaVisible("first", 0) hides an area and the line; the other one takes the whole box.
- Style packages: "light" (default), "dark", "minimal", "minimalDark". Select with styleName (Splitter.styles), or later
  with setTheme().

USAGE:
const split = Splitter({ firstSize: 240, onChangeEnd: function (self) { println(self.getFirstSize()); } });
createIn(split.first, function () { TreeView({ width: "100%", height: "100%" }); });
createIn(split.second, function () { LogView({ width: "100%", height: "100%" }); });
split.setFirstSize(300);
split.setFirstSize("40%");
split.getFirstSize();                       // px
split.setAreaVisible("first", 0);
split.setTheme("dark");
Splitter({ direction: "vertical", secondSize: 160, minFirst: 100, minSecond: 60, styleName: "dark" });
```

# ImageView (image-view)

A place to look at a picture or a plot: zoom with the wheel or two fingers, move with a drag, a small toolbar. A plot that is drawn again does not blink. Light and dark themes.

- file: `_basic/comp/image-view.js`
- examples: `_basic/examples/image-view.htm`, `_basic/examples/gallery-styled.htm`

## ImageView

`_basic/comp/image-view.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `width: "100%"`
- `height: 360`
- `imageFile: ""`: A file, an address or a data: address. "": empty
- `altText: ""`: What the picture shows, for a screen reader
- `minZoom: 0.1`: 1 is 100%. (A big picture can always go down to its fitted size.)
- `maxZoom: 8`
- `zoomStep: 1.25`: A button or a key: multiplies the zoom
- `enlargeToFit: 0`: 1: a picture smaller than the box also grows to fit (a vector drawing). 0: it stays at 100%
- `wheelZoom: 1`: 0: the wheel is left to the page around it (a viewer in a long page)
- `pixelatedZoom: 3`: From this zoom the pixels stay sharp. 0: never
- `showToolbar: 1`
- `emptyText: "No image"`
- `errorText: "This image can not be opened."`
- `ariaLabel: "Image viewer"`
- `buttonTexts: { zoomOut, actualSize, zoomIn, fit }`: For a screen reader
- `onLoad: function (self)`: self.naturalWidth, self.naturalHeight
- `onError: function (self)`
- `onZoomChange: function (self)`: self.zoomLevel
- `styleName: "light"`: "light", "dark" or a name added to ImageView.styles
- `style: { box, image, toolbar, toolButton, zoomText, empty, error, focus }`: Light style package (default)

Functions: `setImage(file, altText = box.altText)`, `clearImage()`, `zoomIn()`, `zoomOut()`, `zoomToFit()`, `zoomToActualSize()`, `setZoomLevel(zoom)`, `setShowToolbar(value)`, `setTheme(styleName)`

Style packages: `light`, `dark`

## Notes of its source

```text
ImageView - v26.11

UI COMPONENT
- A place to look at a picture: a photo, or a plot drawn by a program. It opens fitted to the box.
- Zoom: the mouse wheel and a trackpad pinch (around the mouse), two fingers on a touch screen (around the fingers),
  the buttons of its toolbar. A double click goes to 100% at the mouse, and back to the fitted size.
- Move: drag it. A picture bigger than the box can not leave a gap at its edges; a smaller one stays in the middle.
- Keyboard (when it has the focus): + - zoom, 0 fits, 1 is 100%, the arrows move.
- The fitted size follows the size of the box. (After a zoom the picture keeps its zoom.)
- A file, an address or a data: address (a picture in the memory, Ex: a plot of Python or a canvas).
- A plot that is drawn again does not blink: setImage() keeps the old picture until the new one is ready, and a new
  picture of the same size keeps the zoom and the place. (A picture of another size opens fitted.)
- The pixels stay sharp from 300% up (pixelatedZoom), to look at a picture pixel by pixel.
- Style packages: "light" (default), "dark". Select with styleName (ImageView.styles), or later with setTheme().

USAGE:
const view = ImageView({ width: 600, height: 400, imageFile: "photo.jpg", altText: "A cat" });
view.setImage("data:image/png;base64,...");
view.clearImage();
view.zoomIn();
view.zoomOut();
view.zoomToFit();
view.zoomToActualSize();         // 100%
view.setZoomLevel(2);            // 200%
println(view.zoomLevel);         // read it
view.setShowToolbar(0);
view.setTheme("dark");           // the picture and its zoom stay
ImageView({ styleName: "dark", enlargeToFit: 1, onZoomChange: function (self) { println(self.zoomLevel); } });
ImageView({ style: { image: { color: "white" } } }); // A ground behind a transparent picture
```

# WebView (web-view)

An iframe box with a loading spinner, errors, messages, scaled previews and a toolbar. The previews on this site use it.

- file: `_basic/comp/web-view.js`
- examples: `_basic/examples/web-view.htm`, `_basic/examples/gallery-styled.htm`

## WebView

`_basic/comp/web-view.js` v26.12

Params:

- `key: "0"`
- `width: 400`
- `height: 300`
- `url: ""`: "": Nothing is loaded (placeholder is shown)
- `htmlText: ""`: HTML text instead of a URL (srcdoc). NOTE: Not "html": that is the innerHTML setter of a basic.js Box.
- `ariaLabel: "Web view"`: the name a screen reader says (the title of the iframe)
- `sandbox: null`: null: No sandbox. Ex: "allow-scripts allow-same-origin allow-forms allow-popups"
- `allow: ""`: Ex: "fullscreen; clipboard-write"
- `referrerPolicy: ""`: Ex: "no-referrer"
- `lazy: 0`: 1: The browser loads the page when the box is near the screen. (loading="lazy")
- `scale: 1`: 0.5: The page is shown at half size (scaled preview). NOTE: Not "zoom": basic.js uses it for the page.
- `interactive: 1`: 0: The page can not be clicked or scrolled. (Preview)
- `autoHeight: 0`: 1: The box height follows the page height. (Same origin pages only)
- `toolbar: 0`: 1: A bar with the URL, reload and "open in a new tab" buttons (Only at create time)
- `showLoading: 1`: 1: Spinner until the page is loaded
- `emptyText: "No page"`: Shown when nothing is loaded
- `loadTimeout: 0`: Seconds. 0: No timeout. Ex: 15 -> onTimeout is called when the page is not loaded in 15 seconds.
- `onLoad: function (self)`
- `onError: function (self)`: Same origin URL of load() that could not be loaded (the browser shows its error page)
- `onTimeout: function (self)`
- `onMessage: function (self, data, event)`: Messages from the page (window.parent.postMessage)
- `onClick: function (self)`: interactive: 0 -> click on the cover
- `style: { box, loading, placeholder, error, toolbar }`

Functions: `load(url)`, `loadHtml(html)`, `reload()`, `clear()`, `getWindow()`, `getDocument()`, `postMessage(data, targetOrigin = "*")`, `getIframe()`, `setScale(scale)`, `setInteractive(interactive)`, `setAutoHeight(autoHeight)`, `showError(text)`, `hideError()`, `isLoadingPage()`

## Notes of its source

```text
WebView - v26.12

UI COMPONENT TEMPLATE
- A box that shows a web page or an HTML text in an iframe.
- load(url), loadHtml(html) (srcdoc), reload(), clear(). The iframe always fills the box (also with width: "100%").
- Loading overlay (spinner) until the page is ready, a placeholder text when nothing is loaded, and showError(text)
  for your own error messages. A same origin URL that fails (404, missing file) calls onError. Other origins can not be
  checked by the browser; loadTimeout -> onTimeout helps for pages that never load. Only the page opened by load() is
  checked: a link in the page that opens another site in the iframe (Ex: a payment page) calls onLoad, not onError.
- Messages: postMessage(data) sends to the page, onMessage(self, data, event) gets the messages of the page.
  Only the messages of this iframe are delivered. (Ex: modules in ozden-panel)
- Same origin pages: getWindow(), getDocument(), autoHeight: 1 (the box grows with the page).
- scale: 0.5 -> A scaled preview of the page (Ex: a desktop page in a small card).
- interactive: 0 -> A transparent cover over the page: the visitor can not click it, the box gets the clicks. (Previews)
- toolbar: 1 -> A small bar with the URL, reload and "open in a new tab" buttons.
- sandbox / allow / referrerPolicy / loading attributes of the iframe can be set with params.
- remove() removes the message listener and unloads the page.

USAGE:
const view = WebView({ width: "100%", height: 400, url: "module1/index.htm", onLoad: (self) => println("ready") });
view.load("https://example.com");
view.loadHtml("<h1>Hello</h1>");
view.postMessage({ type: "theme", value: "dark" });
WebView({ url: "page.htm", onMessage: (self, data) => println(data.type) });
WebView({ url: "page.htm", scale: 0.5, interactive: 0, onClick: (self) => basic.go("page.htm") });
```

# SettingsRow (settings-row)

A row of a settings page: a title, a small text that fades in and out, and a control (a switch, a stepper) or an arrow at the right; bands between the groups. For a mobile app with a 600 px design (page.fit(600, 800)): on a normal page its sizes are too big.

- file: `_basic/comp/settings-row.js`
- examples: `_basic/examples/settings-row.htm`

## SettingsRow

`_basic/comp/settings-row.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `width: "100%"`
- `height: 100`
- `color: "white"`: The background of the row
- `titleText: ""`
- `descriptionText: ""`: The small text under the title. "": the title stands in the middle (setDescriptionText)
- `titleColor: Black(0.8)`: Ex: "orangered" for a row that deletes something (setTitleColor)
- `control: null`: function (row): the objects made in it stand at the right (Ex: a Toggle). Its result: row.controlObject
- `arrow: 0`: 1: a chevron at the right (a row that opens a page: give it onClick)
- `onClick: null`: function (self, event): the row can be clicked (role "button", Enter / Space)
- `style: { layout, title, desc, arrow, line, focus, motionTime }`

Functions: `setTitleText(text)`, `setDescriptionText(text)`, `setTitleColor(color)`

Of the component: `SettingsRow.createSection(titleText, params = {})`

## Notes of its source

```text
SettingsRow - v26.11

A ROW OF A SETTINGS PAGE of a mobile app.
- The sizes are px of a 600 px design: the page is fitted with page.fit(600, 800), like the mobile template
  (04-templates/mobile-app-template/classic).
- A white row, 100 px high, a thin line at the bottom. A title (20 px) at the left; with a small text (descriptionText,
  one line, "..." at its end) the title stands 14 px over the middle and the small text 14 px under it.
- setDescriptionText(text): the small text fades in or out and the title slides to its place (0.3 s; no motion at the
  first view, none with prefers-reduced-motion). The old text stays while it fades out.
- A control at the right: control: function (row) { Toggle({...}); } -> the objects made in it stand in a row at
  the right side, 20 px from the right, in the middle of the row (they need no left / top / right).
- arrow: 1 -> a chevron at the right (drawn in SVG), for a row that opens a page. Give that row an onClick: a row
  with onClick can be clicked (role "button"), Tab reaches it, Enter / Space press it (a focus ring only for the
  keyboard). A click on a control in the row is the control's own (it does not call onClick).
- titleColor: Ex: "orangered" for a row that deletes something.
- SettingsRow.createSection(titleText, params): the band between the groups of rows (Ex: "APPEARANCE").
- The rows go one under the other in a VGroup, or in a ScrollArea when they are taller than the window.

USAGE:
VGroup({ width: "100%", height: "auto", align: "left top", gap: 0 });
    SettingsRow.createSection("APPEARANCE");
    SettingsRow({ titleText: "Dark Mode", descriptionText: "Use interface colors inverted.", control: function (row) {
        Toggle({ width: 60, height: 40, onChange: function (self) { saveDarkMode(self.value); } });
    } });
    const videoRow = SettingsRow({ titleText: "Video Quality", descriptionText: "Remaining disk space: 2.3GB" });
    SettingsRow({ titleText: "Security", arrow: 1, onClick: function (self) { App.open("security"); } });
    SettingsRow({ titleText: "Delete All Downloads", titleColor: "orangered", arrow: 1, onClick: deleteDownloads });
endGroup();
videoRow.setDescriptionText("");          // the small text fades out, the title slides to the middle
videoRow.setTitleColor("orangered");
```

# LoginPage (login-page)

A ready login and sign up page with e-mail, password and social buttons.

- file: `_basic/comp/login-page.js`
- needs: `_basic/comp/ui-effects.js`, `_basic/comp/tooltip.js`, `_basic/comp/text-field.js`, `_basic/comp/email-field.js`, `_basic/comp/password-field.js`, `_basic/comp/tabs.js`, `_basic/comp/smart-button.js`, `_basic/comp/loading-screen.js`
- examples: `_basic/examples/login-page.htm`, `_basic/examples/login-page-dark.htm`

## LoginPage

`_basic/comp/login-page.js` v26.10

Params:

- `panelWidth: 420`
- `primaryColor: "#2C5A38"`: autoFit: 1, // add page.fit() function onResize
- `tab_backgroundColorBottom: "#242424"`: "#242424", "whitesmoke"
- `tab_backgroundColorTop: "#242424"`
- `tab_borderColor: White(0.1)`: White(0.1), Black(0),
- `tab_border: 1`: 1, 0
- `tab_textColor: White(0.75)`: White(0.75), "#373836",
- `tab_selectedColor: "#000000"`: "#000000", "white",
- `tabWidth: "auto"`: the LOGIN / SIGN UP bar: "auto" (as wide as its tabs) or a width the tabs share (Ex: the panelWidth)
- `tabStyle: {}`: more keys of the style of its Tabs (pillBar, tab, pillActive, pillIndicator...), over the tab_ look
- `inputStyleName: ""`: "": the fields take the input_ colors below. A TextField package ("ozden", "ozdenDark"...): the fields take its look.
- `buttonStyleName: ""`: "": LOGIN / SIGN UP are flat buttons in primaryColor. A SmartButton template ("ozden3"...): SmartButtons
- `buttonTone: ""`: The tone of those SmartButtons (Ex: "blue"; "": the gray of the template)
- `input_backgroundColor: "#141414"`
- `input_lineColor: "transparent"`
- `input_selectedBackgroundColor: "#202020"`
- `input_textColor: White(0.85)`: Black(0.85), White(0.85)
- `input_border: 1`: 1, 0
- `input_borderColor: White(0.1)`: White(0.1), Black(0.1)
- `orTextColor: White(0.75)`: White(0.75), Black(0.75)
- `orLineColor: White(0.1)`: White(0.1), Black(0.1)
- `panelName: "MY PANEL v25.08.11"`
- `allowHtml: 0`: 1: panelName, the alerts and the texts of the buttons are HTML (only for your own texts)
- `onLoginClick: function ()`
- `onSignupClick: function ()`
- `showPasswordIconInvert: 1`
- `showPasswordIconFile: ""`: "": the eye of PasswordField
- `hidePasswordIconFile: ""`: "": the crossed eye of PasswordField
- `waitingCoverColor: "rgba(0, 0, 0, 0.6)"`: The cover of box.waiting (LoadingScreen)
- `waitingClock: "ozden"`: The clock of box.waiting: "ozden" (a white face) or "ozdenDark" (LoadingScreen.clocks)
- `signupPasswordParams: { minLength, minLengthWarningText, mustUseNumber,… }`
- `style: { customLoginButton }`

Functions: `showAlert(text = "Error", color = "indianred")`, `setActiveTab(index)`, `createButtonWithIcon(text, iconFile, onClick)`

Of the component: `LoginPage.getAppleLogo(color)`

## Notes of its source

```text
LoginPage - v26.10

UI COMPONENT
- A full page with two views: LOGIN and SIGN UP (a tab bar switches them). The page does the service work in
  onLoginClick / onSignupClick and calls box.waiting.show() / hide() and box.showAlert() around it.
- The tab bar is Tabs (the pill variant, colored by the tab_ params), the waiting cover is
  LoadingScreen with the moving clock (box.waiting.show() / hide(); waitingCoverColor, waitingClock).
  tabWidth: "auto" (default) is as wide as its tabs; a width (Ex: the panelWidth) makes the
  tabs share it. tabStyle: more keys of the style of that Tabs (pillBar, tab, pillActive, pillIndicator...), over the
  look made from the tab_ params.
- LoginPageLightStyle: the params of a light page (...LoginPageLightStyle, or mergeIntoIfMissing). Its tab bar
: one light gray (#EFEFEF), the edge of the Google / Apple buttons (Black(0.2)), a white
  selected tab with a soft shadow (its tabStyle). A page that gives its own tabStyle after it replaces that shadow.
- The LOGIN / SIGN UP buttons: buttonStyleName "" (default) keeps the flat buttons in
  primaryColor; a SmartButton template (Ex: "ozden3") makes them SmartButtons of the kit, in buttonTone (Ex:
  "blue"), with the text color of the tone. A passive one has the passive look of SmartButton.
- The logos of createButtonWithIcon, drawn in the page (no links to other sites):
  LoginPage.GOOGLE_LOGO (the colored G) and LoginPage.getAppleLogo(color) (the apple in one color on a transparent
  ground: give it the text color of its button, loginPage.style.customLoginButton.textColor).

LOAD FIRST (in this order):
    basic.js, _basic/comp/ui-effects.js, _basic/comp/tooltip.js, _basic/comp/text-field.js, _basic/comp/email-field.js,
    _basic/comp/password-field.js, _basic/comp/tabs.js, _basic/comp/smart-button.js, _basic/comp/loading-screen.js
    (LoadingScreen needs smart-button.js: the clock drawing)

- Every call to a service is outside the component: a page finishes the login with its own service (onLoginClick, onSignupClick).
- The dark and the light page are set with the params.
- The login button is passive while both fields are empty.
- The sign up button is active only when the form has no error.
```

# Form (form)

A page-wide form that checks its fields: the send button waits until every required field is valid; a message over the form after sending.

- file: `_basic/comp/form.js`
- needs: `_basic/comp/tooltip.js`, `_basic/comp/text-field.js`
- examples: `_basic/examples/form.htm`

## Form

`_basic/comp/form.js` v25.07

Params:

- `minWidth: 500`
- `maxWidth: 700`
- `buttonColor: "#65A293"`
- `buttonText: "SEND"`
- `allowHtml: 0`: 1: buttonText and the texts of showMessage() are HTML (only for your own texts)
- `showDetailWarning: 1`
- `missingEntryText: "{{count}} missing entry"`
- `missingEntriesText: "{{count}} missing entries"`
- `warningText: "<b>{{name}}</b> can't be empty"`: HTML of the page; {{name}}: the title of the field, as it is written
- `errorText: "<b>{{name}}</b> is not valid"`: HTML of the page, as warningText
- `minimalButton: 0`
- `doubleInputAlwaysHorizontal: 0`
- `showPassiveButtonHint: 1`: 1: A hint is shown when the mouse is over the passive send button.
- `passiveButtonHintText: "Please fill in the missing fields to send the…`
- `hintRound: 4`: px: the round corners of the hints of the form: the list of the missing entries and the hint of the passive send button (one value, so they have the same corners)
- `onChange: function (self, input)`: the user changed an input of the form
- `onSendClick: function (self, json)`

Functions: `showMessage(messageData)`, `setPassiveButtonHintText(text)`, `addInput(input)`, `addTitle(obj)`, `addDoubleInput(input, input2)`, `refresh()`

## Notes of its source

```text
Component Template - v25.07

UI COMPONENT TEMPLATE
- You can customize, this template code as you need:
```
