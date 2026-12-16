# ActionButton (action-button)

Round floating action button in the corner of the screen; it opens a menu of actions. The new version of UIActionButton.

- file: `_basic/comp/action-button.js`
- examples: `_basic/examples/action-button.htm`

## ActionButton

`_basic/comp/action-button.js` v26.12

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: "100%"`
- `items: []`: [{ key, text }] or ["text"]
- `iconFile: "data:image/svg+xml;utf8," + encodeURIComponent…`: a plus (a page can give its own picture)
- `openIconFile: ""`: "": iconFile. The icon while the menu is open.
- `iconSize: 30`
- `iconRotate: 0`: deg
- `openIconRotate: 45`: deg: the + turns into ×
- `rightSpace: 40`: The button from the right side of the container
- `bottomSpace: 40`: The button from the bottom of the container
- `menuWidth: 280`
- `menuGap: 20`: Between the menu and the button
- `animated: 0`: 1: small hover / press / open motions (_basic/docs/basic-js-animated-rules.md). (box.setAnimated(0/1))
- `onAction: function (self, key)`: An action was chosen (no items: key is "", one item: its key)
- `onMenuToggle: function (self)`: The menu opened / closed: self.menuOpened
- `styleName: "classic"`: "classic", "ozden" or a name added to ActionButton.styles
- `style: { button, menu, item, cover }`: Classic style package (default)

Functions: `openMenu()`, `closeMenu()`, `toggleMenu()`, `press()`, `setItems(items)`, `setAnimated(value)`, `setButtonColor(color)`

Style packages: `classic`, `ozden`

## Notes of its source

```text
ActionButton - v26.12

UI COMPONENT
- A floating action button at the bottom right of its container (the page): a round button with a + icon.
  A click opens the menu of actions at its left side; a click on an action, on the button again, outside the
  menu or Escape closes it. With fewer than 2 actions the button runs onAction at once (no menu).
- The component covers its container (100% x 100%) but lets the mouse through: only the button, the open menu
  and its cover (to close it) catch clicks.
- Style packages: "classic" (default), "ozden" (an ink button with a white icon, a
  white menu with a shadow, animated: 1). Select with styleName. (ActionButton.styles)
- animated: 1 (_basic/docs/basic-js-animated-rules.md): the button grows a little with a soft shadow under the mouse
  and gets smaller when pressed, the menu grows out of the button and closes faster, its actions come in one
  after the other and get a soft tint under the mouse. Only transform, opacity and box-shadow change; nothing at
  the first view; off when the system asks for reduced motion. (box.setAnimated(0 / 1)) The turn of the icon ends
  with a small spring (the rules: a toggle icon).

USAGE:
const fab = ActionButton({
    items: [
        { key: "photo", text: "Take a Photo" },
        { key: "gallery", text: "Add from Gallery" },
        "Add from URL", // a text: its key is the text
    ],
    onAction: function (self, key) { println("Action: " + key); },
});
fab.setItems([...]);
fab.openMenu(); fab.closeMenu(); fab.toggleMenu();
fab.setButtonColor("#8BC34A");
fab.setAnimated(1);
ActionButton({ animated: 1, items: [...] }); // small, smooth motions
ActionButton({ onAction: function () { addNewNote(); } }); // no items: a direct button
ActionButton({ style: { button: { color: "#8BC34A" } } }); // Change only some keys of the style.
```

# ContextMenu (context-menu)

A simple menu that opens at the mouse point, with text or icon items (SVG icons take the text color) and submenus.

- file: `_basic/comp/context-menu.js`
- examples: `_basic/examples/context-menu.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## ContextMenu

`_basic/comp/context-menu.js` v26.12

Params:

- `key: "0"`
- `items: []`: [{ text, key, iconFile, enabled, data, onClick }, "-", "Text"]
- `target: null`: An object (or a list of objects). The menu opens on it with the trigger. One object: the menu is removed with it.
- `trigger: "contextmenu"`: "contextmenu": Right click, "click": Left click
- `minWidth: 180`
- `maxWidth: 320`: Long texts are cut with "...". 0: No limit.
- `enabled: 1`
- `ariaLabel: "Menu"`
- `onClick: function (self, item, index)`: self.source: The object that opened the menu.
- `onOpen: function (self)`
- `onClose: function (self)`
- `onSideKey: function (self, direction)`: ArrowRight (1) / ArrowLeft (-1) that no submenu takes (MenuBar: the next menu)
- `parentMenu: null`: (inside) The menu of a submenu: it handles the keys and the clicks outside for it.
- `styleName: "light"`: "light" ("classic": its old name), "dark", "minimal", "minimalDark" or a name added to ContextMenu.styles
- `style: { menu, item, itemHover, disabled, icon, submenu, shortcut, separator }`: Light style package (default)

Functions: `setItems(items)`, `getItems()`, `getItemByKey(key)`, `setItemEnabled(key, enabled)`, `setItemChecked(key, checked)`, `openAt(x, y, source = null)`, `openWithEvent(event, source = null)`, `openBelow(obj)`, `close()`, `isOpen()`, `clickItem(index)`, `attachTo(obj, trigger)`, `detach(obj)`, `setEnabled(enabled)`, `closeSubmenu()`, `openBeside(rect)`, `hasActive()`, `activateFirst()`

Style packages: `light`, `dark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
ContextMenu - v26.12

UI COMPONENT TEMPLATE
- A simple menu that opens at the mouse point. (Like the right click menu of Windows, but simpler.)
- Items can be only text, or icon + text.
- If at least one item has an icon, all texts start at the same place. (Items without icon get an empty icon space.)
- If no item has an icon, texts start near the left side.
- "-" in the item list adds a separator line.
- Closes on: item click, click outside, Escape, mouse wheel outside, page resize, window blur.
- Keyboard: ArrowUp/ArrowDown to move, Enter or Space to click, Escape to close.
- The menu is made on the page (over everything), not in the group where ContextMenu() is called. A menu with one
  target is removed with it; a menu of a list, of attachTo() or of openAt() is removed by the page (or obj.own(menu)).
- Submenus: an item with items: [...] has a › at its end. Its menu opens at its side on
  hover, a click, Enter or ArrowRight (at the left when there is no room). ArrowLeft or Escape closes only the
  submenu. A click on an item of a submenu closes every menu and calls onClick(self, item, index) of the menu
  (self: the menu of the click, item: the item of the submenu). Submenus can have submenus.
- For a menu of a program (MenuBar uses them): an item with shortcut has a soft text at its end (only
  a text: the page runs it, or MenuBar), an item with checked (0 / 1) has a check mark in the icon place
  (setItemChecked), and openBelow(obj) opens the menu under an object (over it when there is no room).
- Style packages: "light" (default; the old name "classic" works too), "dark", "minimal", "minimalDark". Select with styleName. (ContextMenu.styles)

ITEM: { text, key, iconFile, icon, items, shortcut, checked, enabled, data, onClick }
- A string is also accepted: "Copy" -> { text: "Copy" }
- "-" or { type: "separator" }: Separator line
- icon: an SVG text ("<svg ...>", your own code, not a user text). Drawn with the color of the text of the item
  (use stroke="currentColor" or fill="currentColor"), so one icon works in every style (dark too). Its size: style.icon.
- iconFile: an image file (its colors are its own).
- items: the items of its submenu (the item itself is not clicked).
- shortcut: a soft text at the end of the row ("Ctrl+S").
- checked: 0 or 1: the item is a choice that can be on: a check mark when 1 (its place stays empty when 0). Over an icon.
- enabled: 0 -> Shown, but can not be clicked.
- onClick: function (self, item, index) {} -> Optional, only for this item.

USAGE:
const menu = ContextMenu({ items: ["Open", "-", { text: "Delete", key: "delete", iconFile: "delete.png" }] });
const menu2 = ContextMenu({ items: [{ text: "Copy to", icon: "<svg ...>", items: [{ text: "My colors", key: "mine" }] }] });
menu.attachTo(myBox);                 // Right click on myBox opens the menu.
menu.attachTo(myButton, "click");     // Left click on myButton opens the menu.
menu.openAt(event.clientX, event.clientY);
menu.openBelow(myButton);             // Under the object, at its left edge.
menu.setItemChecked("wrap", 1);
```

# MenuBar (menu-bar)

The row of menus at the top of a window: File, Edit, View. Shortcuts, check marks, submenus and the arrow keys. Light and dark themes.

- file: `_basic/comp/menu-bar.js`
- needs: `_basic/comp/context-menu.js`
- examples: `_basic/examples/menu-bar.htm`, `_basic/examples/menu-bar-2.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## MenuBar

`_basic/comp/menu-bar.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: 34`
- `menus: []`: [{ text, key, enabled, items, onClick }]
- `enabled: 1`
- `ariaLabel: "Menu bar"`
- `onClick: function (self, item, menu)`: An item (with a click, the keyboard or its shortcut)
- `onMenuOpen: function (self, menu)`
- `onMenuClose: function (self, menu)`
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark" or a name added to MenuBar.styles
- `style: { box, layout, title, titleHover, titleOpen, disabled, focus, menuStyleName, menu, menuMinWidth }`: Light style package (default)

Functions: `setMenus(menus)`, `closeMenu()`, `setItemEnabled(key, value)`, `setItemChecked(key, value)`, `setEnabled(value)`, `setTheme(styleName)`

Style packages: `light`, `dark`, `minimal`, `minimalDark`

## Notes of its source

```text
MenuBar - v26.11

UI COMPONENT
- The row of menus at the top of a window of a program: File, Edit, View, Help.
- Its menus are ContextMenus (_basic/comp/context-menu.js: load it first), so an item can have an icon, a check mark, a
  submenu, a shortcut, and can be disabled.
- A click opens a menu, a second click closes it. While a menu is open, the mouse on another title opens that one.
- Keyboard: Tab comes to the bar; ArrowLeft / ArrowRight go between the titles (also while a menu is open);
  ArrowDown, Enter or Space open a menu; ArrowUp / ArrowDown go between its items; ArrowRight opens a submenu;
  Escape closes.
- A shortcut is shown in its item and it runs the item: "Ctrl+S", "Ctrl+Shift+N", "F5". Ctrl is also Cmd on a Mac, and
  the Mac shows it as ⌘S. It does not run under a dialog, nor for a disabled item, and a held key runs it once. In a
  text field only the shortcuts with Ctrl run, and Ctrl+C, V, X, A, Z, Y stay with the field. With a selected text
  on the page Ctrl+C copies it.
- An item can remove the bar in its onClick (a page that draws its window again).
- Too many titles for a narrow window: the row scrolls sideways.
- Style packages: "light" (default), "dark", "minimal", "minimalDark" (a package of params: its height too; setTheme()
  changes only the colors and the shapes). Select with styleName (MenuBar.styles), or later with setTheme().

MENU: { text, key, enabled, items, onClick }
- items: its items (below). A menu without items is a title that only runs its onClick.
ITEM: { text, key, icon, iconFile, shortcut, checked, enabled, items, data, onClick }
- A string is also accepted: "Copy" -> { text: "Copy" }. "-": a separator line. (As in ContextMenu)
- onClick: function (self, item, menu) {}: self is the MenuBar. The onClick of the MenuBar is called too.

USAGE:
const bar = MenuBar({
    menus: [
        { text: "File", key: "file", items: [
            { text: "Open", key: "open", shortcut: "Ctrl+O" },
            { text: "Save", key: "save", shortcut: "Ctrl+S" },
            { text: "Open recent", items: ["a.txt", "b.txt"] },
            "-",
            { text: "Quit", key: "quit", enabled: 0 },
        ] },
        { text: "View", key: "view", items: [
            { text: "Word wrap", key: "wrap", checked: 1 },
        ] },
    ],
    onClick: function (self, item, menu) { println(menu.text + " > " + item.text); },
});
bar.setItemEnabled("quit", 1);
bar.setItemChecked("wrap", 0);
bar.setMenus([...]);
bar.closeMenu();
bar.setTheme("dark");            // the check marks and the disabled items stay
MenuBar({ styleName: "dark" });
```

# ToolBar (tool-bar)

The row of small buttons of a window, under its menus: icons with a hint, lines between the groups, buttons that stay pressed, a button that opens a menu. What does not fit goes into a "..." menu. Shortcuts and the arrow keys. Light and dark themes.

- file: `_basic/comp/tool-bar.js`
- needs: `_basic/comp/tooltip.js`, `_basic/comp/context-menu.js`, `_basic/comp/menu-bar.js`
- examples: `_basic/examples/tool-bar.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## ToolBar

`_basic/comp/tool-bar.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: 42`
- `shrink: 0`: WHY: In a full group its row must not get thinner: its height is its buttons.
- `items: []`: [ITEM] (See AN ITEM above)
- `enabled: 1`
- `ariaLabel: "Tool bar"`
- `moreText: "More"`: The name of the "..." button
- `onClick: function (self, item)`: An item (with a click, the keyboard, its shortcut or clickItem())
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark" or a name added to ToolBar.styles
- `style: { box, layout, button, buttonHover, buttonOn, separator, bubble, disabled, focus, menuStyleName, menu, menuMinWidth }`: Light style package (default)

Functions: `setItems(items)`, `setItemEnabled(key, value)`, `setItemChecked(key, value)`, `setItemText(key, text)`, `setItemHint(key, text)`, `isItemChecked(key)`, `getCheckedKeys()`, `clickItem(key)`, `closeMenu()`, `setEnabled(value)`, `setTheme(styleName)`

Style packages: `light`, `dark`, `minimal`, `minimalDark`

## Notes of its source

```text
ToolBar - v26.11

UI COMPONENT
- The row of small buttons of a window, under its menus: icons with a hint, lines between the groups of buttons, buttons
  that stay pressed (bold, a view), a button that opens a menu.
- NEEDS _basic/comp/context-menu.js (its menus) and _basic/comp/menu-bar.js (its shortcuts), loaded first. _basic/comp/tooltip.js, when it is
  loaded, draws the hints (else: the title of the browser).
- Too many buttons for the window: the last ones go into a "..." menu at the end, and come back when there is room.
- A shortcut runs its item and is written in its hint: "Ctrl+S" (Ctrl is also Cmd on a Mac; the rules are the ones of MenuBar).
  The same shortcut in a ToolBar and a MenuBar runs only one of them.
- Keyboard: Tab comes to the bar (one stop); ArrowLeft, ArrowRight, Home and End go between the buttons; Enter or Space press
  a button; ArrowDown opens its menu.
- Style packages: "light" (default), "dark", "minimal", "minimalDark" (a package of params: its height too; setTheme()
  changes only the colors and the shapes). Select with styleName (ToolBar.styles), or later with setTheme().

AN ITEM: { key, text, icon, iconFile, hint, shortcut, toggle, group, checked, enabled, items, data, onClick }
- "-" or { type: "separator" }: a line between the buttons. " " or { type: "space" }: the next items stand at the right end.
- A text is also accepted: "Save" -> { text: "Save" }.
- text: plain text next to its icon (never read as HTML). No text: an icon button.
- icon: a name of ToolBar.ICONS ("save", "undo", "bold"...), or an SVG text (your own code, not a user text) that uses
  stroke="currentColor". iconFile: an image file.
- hint: its bubble, and its name for a screen reader. A button with a text needs none.
- toggle: 1: it stays pressed and a click changes it: read item.checked. group: "align": one button of the group stays pressed.
  checked alone: it is pressed only when the page says so (setItemChecked()).
- items: it opens a menu: the items of a ContextMenu, each with its own onClick.
- onClick: function (self, item) {}. The onClick of the ToolBar is called too.

USAGE:
const bar = ToolBar({
    items: [
        { key: "new", icon: "new", hint: "New", onClick: function (self, item) { println("New"); } },
        { key: "save", icon: "save", hint: "Save", shortcut: "Ctrl+S" },
        "-",
        { key: "bold", icon: "bold", hint: "Bold", toggle: 1 },
        { key: "left", icon: "alignLeft", hint: "Left", group: "align", checked: 1 },
        { key: "right", icon: "alignRight", hint: "Right", group: "align" },
        "-",
        { key: "insert", text: "Insert", items: ["A picture", "A table"] },
        " ",
        { key: "run", icon: "play", text: "Run", shortcut: "F9" },
    ],
    onClick: function (self, item) { println(item.key); },
});
bar.setItemEnabled("save", 0);
bar.setItemChecked("bold", 1);       // onClick is not called
bar.isItemChecked("bold");           // true
bar.getCheckedKeys();                // ["bold", "left"]
bar.clickItem("run");                // as a click
bar.setItems([...]);
bar.setTheme("dark");
```

# SmartButton (smart-button)

The default button: an icon and a text (or one of them; an empty text makes an icon button). The look in three steps: styleName (the template: ozden ... ozden4, pill, outlined, ozdenDark-4Dark, minimal, minimalDark), tone (white, cyan, orange, yellow, green, blue, and blueDark... for a dark page) and style (your own colors: the color and the color under the mouse; pressed, it gets darker by itself). A waiting clock or dots while a job runs, and a two-click ask with a bubble.

- file: `_basic/comp/smart-button.js`
- uses when loaded: `_basic/comp/tooltip.js` (ask: the question in a bubble (without it only the orange button))
- examples: `_basic/examples/smart-button.htm`, `_basic/examples/smart-button-3-ozden.htm`, `_basic/examples/smart-button-alternatif.htm`, `_basic/examples/smart-button-4-dark.htm`, `_basic/examples/smart-button-5-features.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## SmartButton

`_basic/comp/smart-button.js` v26.12

Params:

- `key: "0"`
- `styleName: "ozden"`: the template (SmartButton.styles): "ozden" (the default) ... "ozden4", "pill", "outlined", "ozdenDark" ... "ozden4Dark", "minimal", "minimalDark", "minimalDanger", "minimalDangerDark"
- `tone: ""`: a color of the kit (SmartButton.tones): "white", "cyan", "orange", "yellow", "green", "blue", "cyanDark"..., "ink" / "inkDark" (minimal). "": the gray of the template. setTone()
- `width: "auto"`: an icon button (labelText: "") is a square
- `height: 44`: "auto": as high as its padding and content (an icon on top of a text is "auto")
- `labelText: "Button"`: "": an icon button
- `allowHtml: 0`: 1: labelText is HTML (only for your own texts)
- `iconFile: ""`: "": no icon (Ex: "_basic/comp/smart-button/alert-black.png")
- `iconPosition: "left"`: "left", "top"
- `enabled: 1`: 0: gray, can not be pressed (set later with setEnabled)
- `ariaLabel: ""`: "": labelText is read. An icon button needs it (Ex: "Delete")
- `waiting: 0`: 1: it waits (set later with setWaiting)
- `waitingType: "clock"`: "clock" (the default wait) or "dots"
- `animated: 1`: 1: pressed it gets smaller and darker (style.press). setAnimated()
- `ripple: 0`: 1: a wave from the pressed point (it works with animated: 0 too). setRipple()
- `ask: ""`: "Click again to delete.": two clicks (the first one asks with an orange button and this text in a bubble). setAsk()
- `onBeforeClick: null`: function (self): false stops the press, with no ask either
- `onClick: function (self)`: Not called while waiting
- `onWaitingEnd: function (self)`: The wait ended (setWaiting(0))
- `style: { layout, icon, label, box, hover, ask, focus, disabled, press, ripple, waiting }`: ozden (the default template)

Functions: `setLabelText(text)`, `setIcon(file)`, `setAnimated(value)`, `setRipple(value)`, `setEnabled(value)`, `cancelAsk()`, `setAsk(text)`, `press()`, `setStyle(style)`, `setTone(toneName)`, `setWaiting(value, delay = 0)`

Style packages: `ozden`, `ozden2`, `ozden3`, `ozden4`, `pill`, `outlined`, `ozdenDark`, `ozden2Dark`, `ozden3Dark`, `ozden4Dark`, `minimal`, `minimalDark`, `minimalDanger`, `minimalDangerDark`

Of the component: `SmartButton.createClockSvg(clockStyle)`

## Notes of its source

```text
Smart Button - v26.12

THE DEFAULT BUTTON of new pages and projects. The same button many times (in every card or row of a long list):
_basic/comp/light-button.js (LightButton: its looks and tones, without the parts that cost).

THE MODEL PAGE: _basic/examples/smart-button.htm: new pages and projects take their buttons from it.
The other samples: smart-button-alternatif.htm (pill and outlined with the colors of the page), smart-button-3-ozden.htm
(the templates), smart-button-4-dark.htm (the dark templates and tones), smart-button-5-features.htm.

- A button with an icon and a text (or only one of them); the icon on the left or on top (iconPosition).
- THE LOOK IN THREE STEPS. The order: style > tone > the template.
  1. styleName: the template (the shape), gray. "ozden" (THE DEFAULT: #E3E3E3, a thin dark edge and a darker
     line at the bottom), "ozden2" (no bottom line), "ozden3" (a faint edge), "ozden4" (a ghost: no
     surface, no edge, only its hover is gray), "pill" (round, no edge, a bold text), "outlined" (round, a thicker
     edge with a line at its bottom). For a dark page (the draft _designs/smart-button-dark.htm):
     "ozdenDark" ... "ozden4Dark" (#2E2E2C, a white text and icon, the dark waiting clock).
     "minimal" / "minimalDark" (the minimal theme, _designs/minimal-theme.htm): 28 px high, a 13 px text, only a line
     that gets darker under the mouse; the main action takes the tone "ink" / "inkDark"; a delete "minimalDanger" /
     "minimalDangerDark" (the line and the text in the danger color).
     A template is only a style (SmartButton.styles); the minimal ones also give the height.
  2. tone: a color of the kit (SmartButton.tones), three colors: the button, the button under the mouse, its text.
     "white", "cyan" (the main action), "orange" (a delete, a reject), "yellow" (go on, but look first), "green"
     (after a good result), "blue" (nothing changes). For a dark page: "cyanDark", "orangeDark", "yellowDark",
     "greenDark", "blueDark" (deeper, a light text and a white icon). "": the gray of the template. setTone().
     "ink" / "inkDark" (the main action of the minimal templates) color the edge too (a tone with edge / hoverEdge).
     A tone looks the same on every template: its text (and its icon) come with it.
  3. style: your own look, only the keys you change. A color is two colors: the button and the button under the mouse.
     style: { box: { color: "#9DC7B5" }, hover: { color: "#91BCA9" } }
  Pressed, a button gets a little smaller and darker (animated: 1, style.press): a press has no color of its own.
- AN ICON BUTTON: labelText: "" -> the icon in the middle, no room at the sides; with no width it is a square
  (44 x 44). The same template and tone as a text button. Give it an ariaLabel. setLabelText("") makes a text button
  an icon button, and a text makes it a text button again (Ex: the names of a bar that go in a narrow window).
  An "auto" height keeps the room of style.layout.padding (Ex: padding [10, 10] -> 44 x 44).
- HEIGHT: 44 by default (40 looked narrow); every template, pill and outlined too. An icon on
  top of a text makes it "auto" (as high as its padding and content).
- KEYBOARD AND ACCESSIBILITY: role "button", Tab reaches it, Enter / Space press it (Space when it goes up), a focus
  ring only for the keyboard; a click of the mouse does not take the focus (as the buttons of macOS: Enter and Space
  stay with the page or the field that had them); ariaLabel for a button with only an icon (else labelText is read).
- setEnabled(0): no click, no hover, out of the Tab order (aria-disabled): a flat light gray button, a faint edge, no
  bottom line, the text and the icon faint gray (the same for every color; chosen on
  experimental/smart-button-bench.htm).
- ASK (two clicks): ask: "Click again to delete." -> the first click turns the button orange (style.ask.button) and
  shows the text in a bubble over it (_basic/comp/tooltip.js, Tooltip.show(): it stays inside the screen; without
  tooltip.js only the orange button); the second click runs onClick. It forgets after style.ask.time. One button asks
  at a time. setAsk(text), cancelAsk(), isAsking. onBeforeClick(self) returns false: no ask and no onClick (Ex: a
  form with an error must not ask "Sure?" first). press(): a press like a click (the ask too), Ex: Enter in a field.
- WAITING: setWaiting(1) while a job runs (a download, a save): the text and the icon fade and a small animation is
  in the middle; the button can not be clicked. waitingType: "clock" (the default: the clock of the waiting views
  with moving hands; style.waiting.clock "ozden", or "ozdenDark" in the dark templates) or "dots" (three dots one
  after the other).
  setWaiting(0) ends it (after delay ms, if given). Nothing turns with prefers-reduced-motion.
  (_basic/comp/loading-screen.js draws its clock and its dots with SmartButton.createClockSvg / createDots)
- MOTION: animated: 1 (default): pressed 0.94 and a little darker. ripple: 0 (default; 1 gives a wave from the
  pressed point, from the middle for the keyboard; its color fits the button). setAnimated(0/1), setRipple(0/1).
- setStyle(style): changes the look after create with only the keys it gets.

USAGE:
SmartButton({ labelText: "Cancel", onClick: function (self) { } }); // the default: ozden, gray
SmartButton({ tone: "cyan", labelText: "Send", iconFile: "_basic/assets/icons/send.png", onClick: send });
SmartButton({ styleName: "pill", tone: "blue", labelText: "Follow" });
SmartButton({ styleName: "ozdenDark", tone: "blueDark", labelText: "Send" }); // on a dark page
SmartButton({ styleName: "ozden2", tone: "white", labelText: "", iconFile: "trash.svg", ariaLabel: "Delete", ask: "Click again to delete.", onClick: deleteFile });
SmartButton({ labelText: "Archive", style: { box: { color: "#C3DBCE" }, hover: { color: "#B5D0C1" } } }); // your own color
const btnDownload = SmartButton({ labelText: "Download", onClick: function (self) {
    self.setWaiting(1);
    download().then(function () { self.setWaiting(0); });
} });
btnSave.setTone("green"); // another color after create ("": the gray of its template)
```

# LightButton (light-button)

A light button for the things that are many: a button in every card or row of a long list. It looks like SmartButton and takes its tones (white, cyan, orange... and the dark ones), but it is only a group with an icon and a label: its hover, its press and its keyboard ring are one CSS rule for the page, and a look is made once and shared. 150 are made in about 8 ms (150 SmartButtons: 13.5 ms). Style packages: light, dark, minimal and minimalDark (28 px, for the rows of a data app). A single button stays a SmartButton.

- file: `_basic/comp/light-button.js`
- examples: `_basic/examples/light-button.htm`, `_basic/examples/minimal-themes.htm`

## LightButton

`_basic/comp/light-button.js` v26.12

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `width: "auto"`
- `height: 44`: not given: the height of the package (minimal: 28)
- `labelText: ""`
- `iconFile: ""`
- `tone: ""`: "white", "cyan", "orange", "yellow", "green", "blue", "cyanDark"..., "ink" / "inkDark" (minimal). "": the gray of the package
- `ariaLabel: ""`: "": the labelText (an icon button needs it)
- `enabled: 1`
- `animated: 1`: 1: pressed it goes in a little
- `onClick: function (self)`
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark", "minimalDanger", "minimalDangerDark" or a name added to LightButton.styles
- `style: {}`: Your own keys over the look (LightButton.styles.light lists them)

Functions: `setLabelText(text)`, `setIconFile(file)`, `setTone(tone)`, `setEnabled(value)`, `setAnimated(value)`

Style packages: `light`, `dark`, `minimal`, `minimalDark`, `minimalDanger`, `minimalDangerDark`

## Notes of its source

```text
LightButton - v26.12

A LIGHT BUTTON for the things that are many: a button in every card or row of a long list (the parts of a hundred
recipes, the tags of a hundred products). It looks like SmartButton (_basic/comp/smart-button.js: the gray surface, the edge,
the line at the bottom, the same tones), but it is only a group with an icon and a label:
- Its look under the mouse, its press and its keyboard ring are one CSS rule for all the light buttons of the page
  (the colors of a button are CSS variables on it), so it listens only to its click and its keys.
- A look (styleName + tone) is made once and shared by every button that uses it: nothing is copied for each one
  (the same style object, a constant of the page, is shared too).
- 150 of them were made in 8 ms, 150 SmartButtons in 13.5 ms (the item atlas of Rust & Riddle); 3 elements and 2
  listeners each, against 4 and 7.
- WHEN: a button repeated many times. A single button (Save, a toolbar, a dialog) stays a SmartButton: it has the
  templates, the waiting clock, the two-click ask and the ripple.

- Style packages: "light" (default: the ozden look of SmartButton) and "dark" (its ozdenDark); "minimal" and
  "minimalDark" (the minimal theme: 28 px high, a 13 px text, a 14 px icon, only a line that gets darker under the
  mouse), "minimalDanger" and "minimalDangerDark" (a delete in it: give it an icon drawn in the danger color). Select
  with styleName. The packages of MinimalAccent and MinimalThemes work too.
- tone: "white", "cyan" (the main action), "orange" (a delete), "yellow", "green", "blue"; on a dark page "cyanDark",
  "orangeDark", "yellowDark", "greenDark", "blueDark"; the main action of the minimal packages: "ink", "inkDark". "":
  the gray of the package. The colors of SmartButton.tones.
- style: your own keys over the look (the keys of LightButton.styles.light: color, hoverColor, textColor, edgeColor,
  hoverEdgeColor, bottomLine, round, fontSize, fontFamily, iconSize, iconOpacity, iconFilter, gap, padding,
  pressBrightness, pressScale, ringColor). Ex: style: { fontSize: 15, iconSize: 30, padding: 10 }
- labelText "": an icon button (a square); give it an ariaLabel.
- animated: 1 (default): pressed it goes in a little (0.15 s; not with prefers-reduced-motion). The color under the
  mouse changes with animated: 0 too.
- enabled: 0: no click, no keys, a faded look (setEnabled).
- Keyboard: it is in the Tab order; Enter and Space press it; the ring shows only for the keyboard (:focus-visible).

USAGE:
LightButton({ labelText: "Cable", iconFile: "assets/cable.png", onClick: function (self) { openItem(self.key); } });
LightButton({ labelText: "Lamp", tone: "cyan", key: "lamp", style: { fontSize: 15, iconSize: 30 } });
LightButton({ labelText: "", iconFile: "assets/plus.svg", ariaLabel: "Add", styleName: "dark" });
LightButton({ labelText: "Edit", styleName: "minimal", key: "7" }); // in every row of a data app
button.setLabelText("2 × Cable");
button.setTone("green");
button.setEnabled(0);
```

# HoldToConfirmButton (hold-to-confirm-button)

A button that runs only after it is pressed and held; for risky actions like delete.

- file: `_basic/comp/hold-to-confirm-button.js`
- examples: `_basic/examples/hold-to-confirm-button.htm`

## HoldToConfirmButton

`_basic/comp/hold-to-confirm-button.js` v26.01

Params:

- `key: "0"`
- `width: "auto"`
- `height: 50`
- `labelText: "Hold to Delete"`: Hold to Vanish, Hold to Delete
- `completedText: "DELETED"`: Poof! And it's gone.  // DELETED // REMOVED
- `allowHtml: 0`: 1: labelText and completedText are HTML (only for your own texts)
- `iconFile: "data:image/svg+xml;utf8," + encodeURIComponent…`: a bin (a page can give its own picture)
- `holdingIconFile: "data:image/svg+xml;utf8," + encodeURIComponent…`: the bin in red while it is held
- `onConfirm: function (self)`
- `onReset: function (self)`
- `holdDuration: 3000`: ms
- `resetDelay: 3000`: ms: the completed text stays this long
- `style: { layout, icon, label, holdingLabel, completedLabel, box, holdingBox, completedBox }`

Functions: `startHold(self, event)`, `cancelHold()`, `onHoldComplete()`, `refresh()`

## Notes of its source

```text
Hold To Confirm Button - v26.01

- A button that runs its action only after it is held down (holdDuration ms): a red layer fills it from the left.
- Released early: the layer goes back. Done: the completed text is shown, resetDelay ms later the button is ready again.

USAGE:
HoldToConfirmButton({
    labelText: "Hold to Delete",
    completedText: "DELETED",
    onConfirm: function (self) { println("deleted"); },
    onReset: function (self) { println("ready again"); },
});


Design inspired by a layout seen on Pinterest
Source: https://tr.pinterest.com/pin/528187862570909645/
```
