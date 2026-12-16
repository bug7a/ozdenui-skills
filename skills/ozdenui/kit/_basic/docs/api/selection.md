# Filters (filters)

A filter menu: a button and a panel with a search field, groups of check boxes, the number of the selected options and Clear all. In the page or as a popup.

- file: `_basic/comp/filters.js`
- uses when loaded: `_basic/comp/search-input.js` (the look of the search box), `_basic/comp/check-box.js` (the look of the options)
- examples: `_basic/examples/filters.htm`

## Filters

`_basic/comp/filters.js` v26.12

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `width: 380`: The width of the panel (the button stands at its right)
- `height: "auto"`: The button and the panel
- `panelHeight: 620`
- `panelOpened: 1`: 0: only the button; a click opens the panel
- `panelMode: "inline"`: "inline": the panel is under the button, in the layout of the page (it moves the objects under it). "popup": the panel opens over the page, under the right edge of the button (above it, when there is no space below); a click outside it or Escape closes it.
- `buttonText: "Filters"`
- `searchPlaceholder: "Search"`
- `selectedText: "Selected"`
- `clearText: "Clear all"`
- `noResultText: "No results"`
- `sections: []`: [{ key, text, opened, options: [{ key, text, checked }] or ["text"] }]
- `animated: 0`: 1: the panel and an opened section come in, the arrows turn (box.setAnimated(0/1))
- `searchInputParams: { styleName, width, height, fontSize, searchIconS… }`: The search field: the params of its SearchInput (_basic/comp/search-input.js). Its placeholder is searchPlaceholder; its animated is the animated of Filters (unless it is given here).
- `checkBoxParams: { styleName: "light", style: {} }`: The check boxes: the params of every CheckBox (_basic/comp/check-box.js). The row look is style.row and the checked mark is the accent; a style given here wins. Their animated is the animated of Filters (unless it is given here).
- `onChange: function (self)`: The selection changed: self.getSelected(). (Not at create time, not with silent: 1)
- `onPanelToggle: function (self)`: The panel opened / closed: self.panelOpened
- `styleName: "light"`: "light" or a name added to Filters.styles
- `style: { accentColor, textColor, softTextColor, fontSize, button, buttonIcon, panel, field, header, row, check, badge, footer, listGap, scrollBar }`: Light style package (default)

Functions: `getSelected()`, `getSelectedCount()`, `setSelected(sectionKey, optionKeys, silent = 0)`, `clearAll(silent = 0)`, `setSectionOpened(sectionKey, isOpened)`, `setSections(sections)`, `search(text)`, `openPanel()`, `closePanel()`, `togglePanel()`, `setPanelOpened(isOpened, silent = 0)`, `setButtonText(text)`, `setAnimated(value)`

Style packages: `light`

## Notes of its source

```text
Filters - v26.12

UI COMPONENT
- A filter menu: a "Filters" button, and under it a panel with a search field, groups of options with check
  boxes and a footer with the number of the selected options and "Clear all".
- The groups (sections) open and close (a click, or Enter / Space on the title); the search shows the options with
  the text; every change of the selection goes to onChange (not at create time, not with silent: 1).
- The fields of the kit: the search field is a SearchInput (_basic/comp/search-input.js, its
  params: searchInputParams, "ozden" by default) and every option is a CheckBox (_basic/comp/check-box.js, its params:
  checkBoxParams, "light" by default; the row is the check box, its checked mark takes the accent). Load them
  before this file; without them a plain field and a plain check are drawn.
- animated: 1: the panel and an opened section come with a fade and a short slide (they go faster),
  the arrows turn with a small spring, and the search field and the check boxes get their own motions (SearchInput,
  CheckBox). Nothing moves at the first view; off when the system asks for reduced motion. setAnimated(0/1).
- The icon of the button is two-tone: sliders on a light box, in the accent (style.buttonIcon).
- Style packages: "light" (default). Select with styleName. (Filters.styles)

USAGE:
const filters = Filters({
    sections: [
        { key: "type", text: "Type", opened: 1, options: [
            { key: "car", text: "Car" },
            { key: "truck", text: "Truck", checked: 1 },
        ] },
        { key: "status", text: "Status", opened: 0, options: ["Online", "Offline"] }, // a text: its key is the text
    ],
    onChange: function (self) { println(JSON.stringify(self.getSelected())); }, // { type: ["truck"], status: [] }
});
filters.setSelected("status", ["Online"]);  // onChange is called; setSelected("status", ["Online"], 1): silent
filters.clearAll();
filters.setSectionOpened("status", 1);
filters.openPanel(); filters.closePanel(); filters.togglePanel();
filters.search("tru");                       // the search field does it too
filters.setSections([...]);                  // new data (the selection comes from the data)
Filters({ panelOpened: 0 });                 // only the button: a click opens the panel
Filters({ panelMode: "popup", panelOpened: 0 }); // the panel opens over the page; a click outside / Escape closes it
Filters({ style: { accentColor: "#2E7D5B" } }); // change only some keys of the style
Filters({ animated: 1 });                    // the motions (filters.setAnimated(0) stops them)
Filters({ checkBoxParams: { styleName: "modern" }, searchInputParams: { styleName: "light" } });
```

# ItemList (item-list)

A list of items with an icon, a title and a description (or your own rows): vertical, horizontal or grid, single or multiple selection, section titles, search and keyboard; a picture gallery; a pressed flash and animated add / remove.

- file: `_basic/comp/item-list.js`
- uses when loaded: `_basic/comp/search-input.js` (showSearch: 1)
- examples: `_basic/examples/item-list.htm`, `_basic/examples/item-list-2.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## ItemList

`_basic/comp/item-list.js` v26.12

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `width: 600`
- `height: 400`: "auto": grows with the rows (no scrolling)
- `items: []`: Strings or { key, text, description, iconFile, searchText, enabled }. A title row: { type: "section", text: "VIEWS" }
- `layout: "vertical"`: "vertical", "horizontal", "grid"
- `selection: "single"`: "single", "multiple", "none"
- `selectedKeys: []`: The keys selected at create time
- `scrollToSelected: 1`: 1: the list scrolls to the selected item at create time and after setSelected() / select()
- `createItemView: null`: function (item, row, self) { ... } Objects created here go into the row (instead of the icon and texts). Not called for a section.
- `createSectionView: null`: function (item, row, self) { ... } Your own section row (instead of its title)
- `animated: 0`: 1: addItem / removeItem move the rows (a new row fades in, a removed one fades out). setAnimated(0/1)
- `showSearch: 0`: 1: a search box over the list (_basic/comp/search-input.js SearchInput must be loaded)
- `searchParams: {}`: More params of the SearchInput. Ex: { placeholder: "Ara", searchIconFile: "_basic/comp/search-input/search.svg" }
- `itemFilter: null`: function (item) { return true; } Only the items it accepts are shown (with the search). setItemFilter()
- `emptyText: "No items"`
- `noResultText: "No results"`
- `enabled: 1`
- `useScrollBar: 1`: basic/scroll-bar.js. 0: the scrollbar of the browser.
- `ariaLabel: "List"`
- `onItemClick: function (self, item, index, event)`
- `onChange: function (self, selectedItems)`: Not at create time, not by setItems(), not with silent: 1
- `styleName: "ozden"`: "ozden", "ozdenDark", "light", "dark", "gallery", "galleryDark", "minimal", "minimalDark" or a name added to ItemList.styles
- `style: { box, list, row, tile, section, hover, pressed, selected, disabled, focus, icon, title, desc, check, empty, search, scrollBar }`: The ozden style package (default)

Functions: `setItems(items)`, `getItems()`, `getItem(key)`, `getRow(key)`, `addItem(item, index = -1)`, `removeItem(key, silent = 0)`, `updateItem(key, changes = {})`, `getSelectedKeys()`, `getSelected()`, `setSelected(keys, silent = 0)`, `select(key, silent = 0)`, `unselect(key, silent = 0)`, `clearSelection(silent = 0)`, `search(text)`, `setItemFilter(fn)`, `setLayout(layout)`, `setSelection(selection)`, `setEnabled(enabled)`, `setAnimated(value)`, `scrollToItem(key)`, `focusItem(key)`, `forEach(func)`, `refresh()`, `setActiveKey(key)`

Style packages: `ozden`, `classic`, `ozdenDark`, `light`, `dark`, `gallery`, `galleryDark`, `minimal`, `minimalDark`

## Notes of its source

```text
ItemList - v26.12

UI COMPONENT TEMPLATE
- NEW PROJECTS: use styleName "ozden" on a light page (the default: rows that are white with a thin line above
  and under them under the mouse; its search box the ozden SearchInput in white) and "ozdenDark" on a dark page (_basic/examples/item-list.htm), unless the user asks for
  another look.
- A list of items: an icon, a title and a description on every row, or your own row (createItemView).
- Layouts: "vertical" (a list), "horizontal" (one row of tiles: categories, cards) and "grid" (tiles that
  wrap: files, icons, pictures). setLayout() changes it later. style.tile.fitRow: 1: the tiles of a grid share the
  whole row (as many as fit at tile.width, then wider), so no empty end is left before the scroll bar.
- Selection: "single", "multiple" or "none". The selected keys: getSelectedKeys(), the items: getSelected().
  style.selected.canSelectAgain: 0 (ozden, ozdenDark; light and dark: 1): in a single list the selected row can not
  be chosen again: a click, Enter or Space does nothing (no onItemClick), no look under the mouse, no hand cursor.
  The keys can still go to it (its focus ring; a screen reader reads it as selected).
  onChange(self, selectedItems) is NOT called at create time, by setItems() or with silent: 1.
- Search box: showSearch: 1 puts a SearchInput (_basic/comp/search-input.js, load it first) over the list;
  its look is style.search, more params in searchParams (Ex: the icon paths for your page). box.searchInput.
- Search: search(text) shows only the matching items (text, description and searchText; Turkish letters are
  matched without their marks: "isik" finds "Işık"). It returns the count of the shown items.
- A filter of the page (a scope, a tab, a status): setItemFilter(fn) shows only the items fn(item) accepts, together
  with search(text). Both hide the rows that do not match and show them again: no row is made again (setItems()
  makes all of them), so a search and a filter stay fast. It returns the count of the shown items. null: no filter.
- Keyboard (a listbox): the arrow keys move the focus (Up / Down in a list, Left / Right in a row, all four in a
  grid), Home / End, PageUp / PageDown (a page of rows), letters (type-ahead: the next item whose text starts with
  them). Enter or Space is a click (onItemClick and the selection). Only one row is in the Tab order: the focused
  one, or the first selected one, or the first one. multiple: Shift + a move, Shift + Space and Shift + click select
  the rows from the last clicked one; Ctrl / Cmd + A selects all the shown items (again: none). With a search box:
  the arrow down goes from it into the list, the arrow up from the first line back to it, Escape clears it.
- A combobox whose keyboard stays in its field (SelectBox) shows its active row with setActiveKey(key): the look of
  the mouse (style.hover), also on a selected row, and only on that row. null: none.
- Items: strings or objects { key, text, description, iconFile, searchText, enabled }. Any other keys stay on the
  item for your createItemView. An item without a key gets its index as its key. style.title and style.desc are the
  look of its text and its description.
- Sections: an item { type: "section", text: "VIEWS" } is a title row between the items (style.section). It is
  never selected, focused, hovered or clicked, the arrow keys skip it, and getSelected(), search() and the empty
  text count only the items. It is shown while at least one item under it (until the next section) is shown: in
  a search, only the sections with a match (a section without items is hidden too).
  ItemList draws it, also with createItemView: createItemView gets only the items (a function written for your
  items does not break on a title). Your own section row: createSectionView(item, row, self).
  getItems() and forEach() give the sections too (item.type === "section").
- Tiles under the mouse and pressed: style.tile.hoverIconScale (Ex: 1.08) and pressedIconScale (Ex: 0.92) change the
  size of the icon, with tile.iconMotion (1: no change, the default).
- Pressed: style.pressed.color (null: none). A click, Enter or Space paints the row in this color at once, then
  the row fades back to its look with the row motion (style.row.motion).
- animated: 1 -> addItem() and removeItem() move the other rows to their new places (FLIP: transform), a new row
  fades in from a little higher, a removed row fades out and then leaves (its data and the counts change at once).
  Nothing moves at create time, with setItems() or with a search. Off when the system asks for reduced motion.
  setAnimated(0/1).
- height: "auto" -> The list grows with its rows (no scrolling). Otherwise it scrolls with basic/scroll-bar.js
  (if it is loaded).
- Style packages: "ozden" (default; the name "classic" still works), "ozdenDark" (the same on a dark page), "gallery" and
  "galleryDark" (pictures: layout "grid", a big photo on every tile with its title under it),
  "light" and "dark" (the light and dark look of the kit: a white box with one thin line, flat 56 px rows, the
  selected one in a tint of the accent with a full mark: _designs/item-list.htm), "minimal" and "minimalDark"
  (lines, 28 px rows: _designs/minimal-theme.htm).
  Select with styleName. (ItemList.styles)

USAGE:
const list = ItemList({
    width: 360,
    height: 400,
    items: [
        { key: "broccoli", text: "Broccoli", description: "Vegetable", iconFile: "assets/fruids/brokoli.png" },
        { key: "strawberry", text: "Strawberry", description: "Fruit", iconFile: "assets/fruids/cilek.png" },
    ],
    onChange: function (self, selectedItems) { println(self.getSelectedKeys()); },
});
list.search("fruit");                       // 1 (the count of the shown items)
list.setItemFilter(function (item) { return item.description === "Fruit"; }); // with the search; null: all
list.setSelected(["broccoli"], 1);          // silent: onChange is not called
list.addItem({ key: "tomato", text: "Tomato", description: "Vegetable" });
list.updateItem("tomato", { description: "Fruit, really" });
list.setLayout("grid");
ItemList({ selection: "multiple", styleName: "light" });
ItemList({ layout: "horizontal", height: 200, styleName: "dark" });
ItemList({ showSearch: 1, searchParams: { placeholder: "Ara" } });
ItemList({
    style: { row: { height: "auto" } },
    createItemView: function (item, row, self) {     // Objects created here go into the row.
        Label({ plainText: item.text, fontSize: 18 });
    },
});
ItemList({ items: [{ type: "section", text: "FRUITS" }, "Apple", "Banana", { type: "section", text: "VEGETABLES" }, "Carrot"] });
ItemList({ style: { hover: {} } }); // No look under the mouse
ItemList({ selection: "none", style: { pressed: { color: Black(0.2) }, row: { motion: "background-color 0.3s" } } });
const animatedList = ItemList({ animated: 1, items: ["A", "B", "C"] });
animatedList.removeItem("0");               // "A" fades out, then "B" and "C" move up
```

# SelectBox (select-box)

Dropdown select for single or multiple selection, with select all and clear.

- file: `_basic/comp/select-box.js`
- needs: `_basic/comp/search-input.js`
- uses when loaded: `_basic/comp/item-list.js` (createItemView: your own rows)
- examples: `_basic/examples/select-box.htm`, `_basic/examples/select-box-2-item-view.htm`, `_basic/examples/select-box-ozden-item.htm`, `_basic/examples/select-box-ozden-text.htm`, `_basic/examples/select-box-ozden-dark-text.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## SelectBox

`_basic/comp/select-box.js` v26.12

Params:

- `key: "0"`
- `width: 240`
- `height: 44`
- `options: []`: [{ value, label, description, iconFile, group, disabled }] or ["A", "B"]
- `value: null`: Single: a value or null. Multiple: [values]
- `multiple: 0`
- `searchable: "auto"`: 1, 0, "auto" (more than autoSearchCount options)
- `autoSearchCount: 8`
- `clearable: 0`: 1: Clear button in the field
- `closeOnSelect: null`: null: 1 for single, 0 for multiple
- `showSelectAll: 1`: Multiple: "Select all" and "Clear" buttons
- `placeholder: "Select..."`
- `searchPlaceholder: "Search..."`
- `emptyText: "No results"`
- `selectAllText: "Select all"`
- `clearText: "Clear"`
- `moreText: "+{count}"`: Multiple: field text when many are selected. Ex: "Apple, Banana +3"
- `fieldLabelCount: 2`: Multiple: how many labels are written in the field
- `panelMinWidth: 220`
- `panelMaxHeight: 320`
- `maxRenderCount: 300`
- `enabled: 1`
- `useScrollBar: 1`: basic/scroll-bar.js on the list (load it first). 0: the scrollbar of the browser (hidden by basic.css in Chrome).
- `useSearchInput: 1`: 1: the search box is a SearchInput when _basic/comp/search-input.js is loaded first (style.searchInput). 0: the own input (style.search)
- `fullHeightList: 0`: 1: the list opens from the top of the page to its bottom, as wide as the field, at its left. (box.setFullHeightList())
- `scale: null`: Multiplies every size. null: basic.uiScale (1, or 1 / page.zoom on a fitted page). (Only at create time)
- `ariaLabel: ""`
- `createItemView: null`: function (option, row, self) { ... } Your own rows: the list is an ItemList (load _basic/comp/item-list.js first). Its look: style.itemList
- `createValueView: null`: function (option, field, self) { ... } Your own view of the selected option in the field (single selection)
- `onChange: function (self)`: self.value, self.getSelectedOptions()
- `onOpen: function (self)`
- `onClose: function (self)`
- `onSearch: null`: function (self, text) { } The page searches (a server, a big list): called when the list opens and when its search text changes; the box shows self.options as they are (no search of its own) and the page gives the matches with setOptions(). Searchable then.
- `styleName: "light"`: "light" ("classic": its old name), "dark", "ozden", "ozdenDark", "minimal", "minimalDark" or a name added to SelectBox.styles
- `style: { field, fieldHover, fieldFocus, fieldText, fieldOption, placeholder, arrow, panel, searchInput, search, option, optionActive, optionSelected, optionDisabled, description, group, highlight, empty, footerButton, divider, disabled, itemListStyleName, itemList, scrollBar }`: Light style package (default)

Functions: `open(startText = "")`, `close()`, `toggle()`, `isOpen()`, `setValue(value, silent = 0)`, `getValue()`, `getSelectedOptions()`, `setOptions(options, silent = 1)`, `clear(silent = 0)`, `setEnabled(enabled)`, `setPlaceholder(text)`, `focus()`, `setFullHeightList(value)`

Style packages: `light`, `dark`, `classic`, `ozden`, `ozdenDark`, `minimal`, `minimalDark`

## Notes of its source

```text
Select Box - v26.12

UI COMPONENT TEMPLATE
- A dropdown select: a field that opens a list (popup) under or above it.
- Single or multiple selection (multiple: 1). "Select all" and "Clear" for multiple.
- Search in the list (searchable: "auto" -> when there are more than 8 options). Matches are highlighted.
- The page searches (onSearch(self, text): a server, a list too big to give): it is called when the list opens and
  when its search text changes, and the page gives the matches with setOptions() (the box does not search them again).
- The search box is a SearchInput (_basic/comp/search-input.js, with its clear button) when that file is loaded
  before this one (useSearchInput: 1). Its look: style.searchInput (the params of SearchInput). Without it the
  search box is an own input (its look: style.search).
- The list at the full height of the page (fullHeightList: 1): as wide as the field, at its left, from the top
  of the page to its bottom, and it stays that high when a search leaves a few rows.
  A resize of the page places it again (the normal list closes).
- Options can have a description, an icon, a group title and can be disabled.
- style.optionSelected.canSelectAgain: 0 (ozden, ozdenDark): the selected row (single) can not be chosen again:
  no look under the mouse or the keys, the keys skip it, a click on it does nothing.
- An edge around the rows (style.option.border, borderColor; optionActive.borderColor, optionSelected.borderColor) and
  space between them (style.option.space): the minimal packages frame the row under the mouse and the selected one.
  optionSelected.tickSize: the tick of the selected row (16).
- Clear button in the field (clearable: 1).
- Keyboard: Enter / Space / ArrowDown opens. ArrowUp / ArrowDown / Home / End move, Enter selects,
  Escape closes, Tab closes. Typing on the closed field opens the search with the typed letter.
- Accessibility: combobox + listbox roles, aria-expanded, aria-selected, aria-activedescendant.
- onChange is NOT called when the component is created or when the value is set with silent: 1.
- Big lists: Only the first "maxRenderCount" matches are drawn. (Search shows the others.)
- The list scrolls with basic/scroll-bar.js (useScrollBar: 1, style.scrollBar) when it is loaded before.
- Your own rows: createItemView(option, row, self) draws an option with your objects. The list is then a
  ItemList (load _basic/comp/item-list.js before this file; without it: a warning and the normal rows).
  The search box, the keyboard, single / multiple, disabled options and onChange work the same.
  (Not in this mode: the group titles, the highlight of the search and maxRenderCount.) The list: box.itemList.
  The search finds the label, the description, the group and option.searchText (Turkish letters without marks).
- Your own field: createValueView(option, field, self) draws the selected option in the field with your
  objects (single selection; the placeholder and the multiple text stay as they are).
- Style packages: "light" (default; the old name "classic" works too), "dark", "ozden" (a package of params: 350 x 50, a search box, the list goes down to the bottom of the page),
  "ozdenDark" (the same on a dark page). Select with styleName. (SelectBox.styles)
  NEW PROJECTS: use "light" (the default) on a light page and "dark" on a dark page, the
  looks of _basic/examples/select-box.htm, unless the user asks for another look ("ozden" / "ozdenDark" only when
  asked).
- scale: multiplies every size (the style, width / height / panelMinWidth / panelMaxHeight, the spaces in the
  code, the search box, the rows, the checks). Its default is basic.uiScale: on a page fitted with page.fit()
  (basic.uiScale = 1 / page.zoom) the field and its list keep their size on the screen. The objects of
  createItemView / createValueView are yours: multiply their sizes with self.scale (Ex: fontSize: 16 * self.scale).
  (Needs basic.js v26.11.01 for a scale other than 1.)

OPTION: { value, label, description, iconFile, group, disabled }
- A string or a number is also accepted: "Apple" -> { value: "Apple", label: "Apple" }

USAGE:
const fruit = SelectBox({
    width: 260,
    options: ["Apple", "Banana", { value: "cherry", label: "Cherry", description: "Red and sweet" }],
    value: "Banana",
    clearable: 1,
    onChange: (self) => println(self.value),
});
fruit.setValue("cherry");               // onChange is called
fruit.setValue("Apple", 1);             // silent: onChange is not called
const skills = SelectBox({ multiple: 1, options: ["JS", "CSS", "SQL"], value: ["JS"] });
skills.getSelectedOptions();            // [{ value: "JS", label: "JS", ... }]

// Your own rows and field (load _basic/comp/item-list.js first). The other keys of an option stay on it.
const country = SelectBox({
    styleName: "ozden",
    options: [{ value: "TR", label: "Türkiye", code: "+90", searchText: "Turkey" }, { value: "DE", label: "Germany", code: "+49" }],
    value: "TR",
    createItemView: function (option, row, self) {    // Objects created here go into the row (an HGroup).
        Label({ plainText: option.code, fontSize: 16 });
        Label({ plainText: option.label, fontSize: 20 });
    },
    createValueView: function (option, field, self) { // Objects created here go into the field (an HGroup).
        Label({ plainText: option.code + " " + option.label, fontSize: 20 });
    },
});
```

# FullScreenSelect (full-screen-select)

A select field whose list opens on the whole screen, with a search box: for phones and long lists. The new version of UISelectText.

- file: `_basic/comp/full-screen-select.js`
- needs: `_basic/comp/search-input.js`
- examples: `_basic/examples/full-screen-select.htm`

## FullScreenSelect

`_basic/comp/full-screen-select.js` v26.12

Params:

- `width: 200`
- `height: 50`
- `items: []`: [{ key, text }] or ["Text"] (the text is its key)
- `selectedKey: null`: null: the first item
- `placeholder: "Search"`
- `emptyText: "No results"`
- `autoWidth: 0`: 1: the field is as wide as the text of the selected item
- `showSearch: 1`: 0: no search box (a short list)
- `arrowIconFile: "data:image/svg+xml;utf8," + encodeURIComponent…`
- `closeIconFile: "data:image/svg+xml;utf8," + encodeURIComponent…`
- `searchIconFile: ""`: The icons of the search box. "": the files of SearchInput (or of its style package)
- `clearIconFile: ""`
- `ariaLabel: ""`: "": the text of the selected item is read
- `onChange: function (self)`: self.selectedKey changed (not at create time, not with silent: 1)
- `onOpen: function (self)`
- `onClose: function (self)`
- `styleName: "light"`: "light" ("classic": its old name), "dark" or a name added to FullScreenSelect.styles
- `style: { box, focus, label, arrow, panel, search, searchStyleName, closeButton, list, item, itemHover, itemFocus, itemSelected, empty, scrollBar }`: Light style package (default)

Functions: `setSelectedKey(key, silent = 0)`, `setSelectedIndex(index, silent = 0)`, `getSelectedIndex()`, `getSelectedItem()`, `setItems(items)`, `open()`, `close()`

Style packages: `light`, `dark`, `classic`

## Notes of its source

```text
Full Screen Select - v26.12

A select field that opens its list on the whole screen: a search box at the top, a close button, the items under it
(a phone app, a long list).
- The field: the text of the selected item, two small arrows at the right side. A click (or Enter, Space, the down
  arrow) opens the list. autoWidth: 1 -> the field is as wide as its text.
- The list: it comes in from below with a fade. The search box (_basic/comp/search-input.js SearchInput, load it
  first; without it there is no search box) shows only the items with the typed text (Turkish letters are found
  without their marks); Enter selects the first one. The selected item has a soft yellow color.
  searchIconFile / clearIconFile: the icons of the search box ("": the default files of SearchInput, which are
  found from a page one folder under the repository: a page in another place gives its own paths).
- Keyboard in the list: Escape closes, the arrow keys move over the items, Enter selects. The focus goes back to
  the field when the list closes.
- Only one list is open at a time (FullScreenSelect.openedSelect). The list is made on page when it first opens,
  hidden when it closes and removed with the field (box.own); setItems() makes it again at the next open.
- Motion: the list comes in from below with a fade in 0.2 s (transform and opacity) and goes out at once
; no motion when the system asks for reduced motion.
- Style packages: "light" (default; the old name "classic" works too), "dark". (FullScreenSelect.styles)

USAGE:
const fruits = FullScreenSelect({
    width: 320,
    items: [{ key: "banana", text: "Banana" }, { key: "peach", text: "Peach" }, "Kiwi"],
    selectedKey: "banana",
    onChange: function (self) { println(self.selectedKey); },
});
fruits.setSelectedKey("peach");      // onChange runs (silent: fruits.setSelectedKey("peach", 1))
fruits.setItems(otherItems);
fruits.getSelectedItem();            // { key, text } or null
fruits.open(); fruits.close();
FullScreenSelect({ styleName: "dark", ... });
```

# DatePicker (date-picker)

Date picker as a popup or an always visible calendar, with a month and year view.

- file: `_basic/comp/date-picker.js`
- examples: `_basic/examples/date-picker.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## DatePicker

`_basic/comp/date-picker.js` v26.11

Params:

- `key: "0"`
- `width: 220`: Field width (not used if inline: 1)
- `height: 44`: Field height (not used if inline: 1)
- `date: null`: Date, "YYYY-MM-DD" or null
- `minDate: null`: Date, "YYYY-MM-DD" or null
- `maxDate: null`: Date, "YYYY-MM-DD" or null
- `format: "DD.MM.YYYY"`: Tokens: YYYY, MMMM, MMM, MM, M, DD, D, dddd, ddd
- `language: "en"`: "en", "tr"
- `firstDayOfWeek: 1`: 0: Sunday, 1: Monday
- `placeholder: ""`: Empty: uses the language text
- `inline: 0`: 1: Calendar is always visible, no field.
- `scale: null`: Multiplies every size. null: basic.uiScale (1, or 1 / page.zoom on a fitted page). (Only at create time)
- `enabled: 1`
- `closeOnSelect: 1`
- `showTodayButton: 1`
- `showClearButton: 1`
- `onChange: function (self)`: self.date (Date or null), self.value ("YYYY-MM-DD"), self.dateText
- `onOpen: function (self)`
- `onClose: function (self)`
- `styleName: "light"`: "light" ("classic": its old name), "dark", "minimal", "minimalDark" or a name added to DatePicker.styles
- `style: { field, fieldHover, fieldFocus, fieldText, placeholder, icon, panel, title, arrow, weekDay, day, today, selectedDay, disabledDay, footerButton, divider, disabled }`: Light style package (default)

Functions: `setDate(date, silent = 0)`, `getDate()`, `open()`, `close()`, `toggle()`, `isOpen()`, `setEnabled(enabled)`, `setMinDate(date)`, `setMaxDate(date)`, `refresh()`

Style packages: `light`, `dark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
Date Picker - v26.11

UI COMPONENT TEMPLATE
- A date picker: a field that opens a calendar panel (popup), or an always visible calendar (inline: 1).
- Day view and month/year view (click the title).
- Supports: minDate, maxDate, first day of week, date format, language (en, tr),
  Today/Clear buttons, enabled, keyboard navigation.
- Everything is drawn with code (no image files needed).
- Style packages: "light" (default; the old name "classic" works too), "dark", "minimal", "minimalDark" (a package of
  params: its height too). Select with styleName. (DatePicker.styles)
- scale: multiplies every size (the style, width / height, the field, the calendar and its cells). Its default is
  basic.uiScale: on a page fitted with page.fit() (basic.uiScale = 1 / page.zoom) the field and the calendar keep
  their size on the screen. (Needs basic.js v26.11.01 for a scale other than 1.)

Keyboard (when the calendar is focused):
- Arrow keys: move day, PageUp/PageDown: move month, Enter/Space: select, Escape: close.
```

# TimePicker (time-picker)

Time picker with scrollable hour and minute columns, as a popup or inline.

- file: `_basic/comp/time-picker.js`
- examples: `_basic/examples/time-picker.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## TimePicker

`_basic/comp/time-picker.js` v26.11

Params:

- `key: "0"`
- `width: 160`: Field width (not used if inline: 1)
- `height: 44`: Field height (not used if inline: 1)
- `time: null`: "HH:mm", Date or null
- `minTime: null`: "HH:mm" or null
- `maxTime: null`: "HH:mm" or null. If it is smaller than minTime, the range goes over midnight.
- `minuteStep: 5`: 1, 5, 10, 15, 30...
- `format: "HH:mm"`: Tokens: HH, H, hh, h, mm, A (AM/PM), a (am/pm)
- `language: "en"`: "en", "tr"
- `placeholder: ""`: Empty: uses the language text
- `inline: 0`: 1: Panel is always visible, no field.
- `enabled: 1`
- `closeOnSelect: 1`: 1: Close after a minute is selected.
- `useScrollBar: 1`: basic/scroll-bar.js. 0: the scrollbar of the browser.
- `showNowButton: 1`
- `showClearButton: 1`
- `onChange: function (self)`: self.value ("19:30" or ""), self.hours, self.minutes (number or null), self.timeText
- `onOpen: function (self)`
- `onClose: function (self)`
- `styleName: "light"`: "light" ("classic": its old name), "dark", "minimal", "minimalDark" or a name added to TimePicker.styles
- `style: { field, fieldHover, fieldFocus, fieldText, placeholder, icon, panel, columnTitle, column, scrollBar, cell, selectedCell, disabledCell, footerButton, divider, disabled }`: Light style package (default)

Functions: `setTime(time, silent = 0)`, `getTime()`, `open()`, `close()`, `toggle()`, `isOpen()`, `setEnabled(enabled)`, `setMinTime(time)`, `setMaxTime(time)`, `setMinuteStep(minuteStep)`, `refresh()`

Style packages: `light`, `dark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
Time Picker - v26.11

UI COMPONENT TEMPLATE
- A time picker: a field that opens a panel (popup), or an always visible panel (inline: 1).
- The panel has two scrollable columns: hours (00-23) and minutes (with minuteStep).
- The columns scroll with basic/scroll-bar.js (ScrollBar), not with the scrollbar of the browser.
  (useScrollBar: 0, or the file is not loaded: the scrollbar of the browser is used.)
- Supports: minTime, maxTime (also over midnight: 22:00 - 02:00), minuteStep, format,
  language (en, tr), Now/Clear buttons, enabled, keyboard navigation.
- Everything is drawn with code (no image files needed).
- Value: "HH:mm" text. (Ex: "19:30")
- Style packages: "light" (default; the old name "classic" works too), "dark", "minimal", "minimalDark" (a package of
  params: its height too). Select with styleName. (TimePicker.styles)

Keyboard (when the panel is focused):
- ArrowUp/ArrowDown: change the value of the active column, ArrowLeft/ArrowRight: change the column,
  Enter: close, Escape: close.
```

# ColorPicker (color-picker)

Color picker: a field that opens a palette, or an always visible palette.

- file: `_basic/comp/color-picker.js`
- examples: `_basic/examples/color-picker.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## ColorPicker

`_basic/comp/color-picker.js` v26.11

Params:

- `key: "0"`
- `width: 170`: Field width (not used if inline: 1)
- `height: 44`: Field height (not used if inline: 1)
- `selectedColor: ""`: "#3871E0" or "" (nothing is selected). WHY: not "color", Box.color is the background.
- `colors: [ // The palette. Any CSS color text is accepte…`: The palette. Any CSS color text is accepted. ("red", "rgb(0, 0, 0)"...)
- `columns: 5`
- `showText: 1`: 1: The color text is written in the field.
- `placeholder: "Select color"`
- `inline: 0`: 1: The palette is always visible, no field.
- `enabled: 1`
- `closeOnSelect: 1`
- `onChange: function (self)`: self.value ("#3871E0" or "")
- `onOpen: function (self)`
- `onClose: function (self)`
- `styleName: "light"`: "light" ("classic": its old name), "dark", "minimal", "minimalDark" or a name added to ColorPicker.styles
- `style: { field, fieldHover, fieldFocus, fieldText, placeholder, fieldSwatch, panel, swatch, mark, disabled }`: Light style package (default)

Functions: `setColor(colorText, silent = 0)`, `getColor()`, `setColors(colors)`, `open()`, `close()`, `toggle()`, `isOpen()`, `setEnabled(enabled)`, `refresh()`

Style packages: `light`, `dark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
Color Picker - v26.11

UI COMPONENT TEMPLATE
- A color picker: a field that opens a palette (popup), or an always visible palette (inline: 1).
- The palette is a simple grid of colors. A click selects the color and closes the panel.
- The selected color has a mark (a dot) in a color that can be seen on it (light or dark).
- Everything is drawn with code (no image files needed).
- Value: the color text. (Ex: "#3871E0")
- Style packages: "light" (default; the old name "classic" works too), "dark", "minimal", "minimalDark" (a package of
  params: its height too). Select with styleName. (ColorPicker.styles)

Keyboard:
- Field: Enter, Space or ArrowDown opens the panel.
- Panel: Arrow keys select the color next to the selected one, Enter or Escape closes.

USAGE:
const picker = ColorPicker({
    width: 170,
    selectedColor: "#3871E0",
    onChange: function (self) { page.color = self.value; },
});
picker.setColor("#D64545");
picker.setColors(["#000000", "#FFFFFF"]);   // Your own palette
```

# PeriodBar (period-bar)

A month switcher: this month and the months before it in a white capsule, with round buttons and sliding months. For a mobile app with a 600 px design (page.fit(600, 800)): on a normal page its sizes are too big.

- file: `_basic/comp/period-bar.js`
- examples: `_basic/examples/period-bar.htm`

## PeriodBar

`_basic/comp/period-bar.js` v26.12

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `width: 600`
- `height: 160`
- `monthCount: 12`: This month and the months before it. (Only at create time)
- `language: "en"`: "en", "tr" or a key added to PeriodBar.TEXTS (Only at create time)
- `value: null`: The index of the selected month: 0 the oldest, monthCount - 1 this month. null: this month
- `ariaLabel: ""`: "": the name of the bar in the language ("Month")
- `onChange: function (self)`: self.value, self.previousValue, self.getSelectedDate()
- `style: { pill, title, name, button, focus, motion }`

Functions: `setValue(value, silent = 0)`, `selectNext(silent = 0)`, `selectPrevious(silent = 0)`, `getSelectedDate()`, `setVisible(isVisible)`, `focus()`

## Notes of its source

```text
PeriodBar - v26.12

UI COMPONENT
- A month switcher: a white capsule with the selected month in its middle (a small title over a big name) and a
  round button with a chevron at each side.
- The months are this month and the months before it (monthCount):
  "TODAY" / "1 November" (this month, with the day of today), "LAST MONTH" / "October", "2 MONTHS AGO" / "September"...
  A month of another year gets its year: "December 2025".
- language: "en" or "tr" (PeriodBar.TEXTS: the titles, the month names of basic.js, the aria labels).
  Another language: PeriodBar.TEXTS.de = { today: "HEUTE", ... } (the keys of PeriodBar.TEXTS.en).
- value is the index of the selected month: 0 is the oldest one, monthCount - 1 is this month (the default).
- MOTIONS: the new month comes in from the side it goes to (the next one from the right), growing and
  fading in, while the old one leaves to the other side, shrinking and fading out (0.2 s). setVisible(0 / 1): the bar
  goes up / drops in from above, with a fade (0.3 s). Only transform and opacity move. No motion at the first view;
  none when the system asks for reduced motion. (style.motion: the times; 0 -> no motion)
- KEYBOARD AND ACCESSIBILITY: Left / Right arrows when the bar has the focus (Tab reaches it; a ring around the capsule,
  only for the keyboard). The buttons have the role "button", aria labels ("Previous month") and aria-disabled at the
  first / last month. The month in the capsule is read by a screen reader when it changes (aria-live).
- THE SIZES are px of a 600 px design (the page is fitted with page.fit(600, 800)).
  The capsule follows the size of the box (style.pill.space from its edges).
- onChange is NOT called when the component is created or when the value is set with silent: 1.
- NEEDS basic.js v26.10.23 (role, aria, tabIndex, basic.addCss, basic.isOn).

USAGE:
const periodBar = PeriodBar({
    monthCount: 12,
    language: "en",
    onChange: function (self) {
        const date = self.getSelectedDate(); // { year: 2026, month: 10 }
        showSpending(date.year, date.month);
    },
});
periodBar.selectPrevious();          // one month back (onChange is called)
periodBar.selectNext();
periodBar.setValue(0);               // the oldest month
periodBar.setValue(11, 1);           // silent: onChange is not called
periodBar.getSelectedDate();         // { year, month (1-12) }
periodBar.setVisible(0);             // it goes up (setVisible(1): it drops in)
PeriodBar({ language: "tr", monthCount: 24 });
```

# CheckBox (check-box)

Check box with a label, drawn with code; classic, modern, dark, minimal and minimalDark style packages.

- file: `_basic/comp/check-box.js`
- examples: `_basic/examples/check-box.htm`, `_basic/examples/check-box-2.htm`, `_basic/examples/check-box-3.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## CheckBox

`_basic/comp/check-box.js` v26.12

Params:

- `key: "0"`
- `width: "auto"`
- `height: "auto"`
- `checked: 0`: 0, 1
- `enabled: 1`: 0, 1
- `labelText: ""`
- `allowHtml: 0`: 1: labelText is HTML (only for your own texts)
- `labelPosition: "right"`: "right", "left"
- `wrapLabel: 0`: 1: a long label wraps (the check box needs a width); 0: one line
- `animated: 0`: 1: the square grows a little under the mouse, the tick draws in (box.setAnimated(0/1))
- `onChange: function (self)`: self.checked
- `styleName: "light"`: "light" ("classic": its old name), "modern", "dark", "minimal", "minimalDark" or a name added to CheckBox.styles
- `style: { box, hoverBox, checkedBox, hoverCheckedBox, layout, mark, checkedMark, hoverMark, tick, label, disabled, focus }`: Light style package (default)

Functions: `setChecked(checked, silent = 0)`, `toggle()`, `setEnabled(enabled)`, `setLabelText(text)`, `refresh()`, `setAnimated(value)`

Style packages: `light`, `modern`, `dark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
Check Box - v26.12

UI COMPONENT TEMPLATE
- A customizable check box with a label.
- Checkmark is drawn with code (no image files needed).
- Supports: checked, enabled, label position (left/right), keyboard (Space/Enter).
- wrapLabel: 1 -> a long label wraps to more lines (give the check box a width, or grow: 1 in an HGroup).
  The label is HTML: a text of the user goes in with basic.escapeHtml(text).
- Whole object background can change on hover and checked states (style.hoverBox, style.checkedBox).
- The empty square under the mouse: style.hoverMark (its borderColor, and its color when given; v26.11).
- animated: 1 (_basic/docs/basic-js-animated-rules.md): the square grows a little under the mouse
  (1.05) and the tick draws in from 0.6 with a fade, in 0.25 s with a soft stop. Nothing moves at the first view; off
  when the system asks for reduced motion. animated: 0 (default) keeps the short tick motion it always had.
  setAnimated(0/1).
- style.focus.ringColor: the keyboard focus shows on the mark (its edge in this color, 2 px). "": none (the old
  packages); "minimal" / "minimalDark" have it.
- Style packages: "light" (default; the old name "classic" works too), "modern", "dark", "minimal", "minimalDark". Select with styleName. (CheckBox.styles)
  NEW PROJECTS: use "light" on a light page and "dark" on a dark page, unless the user
  asks for another one ("modern" only when asked).
```

# RadioButton (radio-button)

Radio buttons that work in groups, with keyboard support and style packages.

- file: `_basic/comp/radio-button.js`
- examples: `_basic/examples/radio-button.htm`, `_basic/examples/radio-button-2.htm`, `_basic/examples/radio-button-3.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## RadioButton

`_basic/comp/radio-button.js` v26.12

Params:

- `key: "0"`
- `width: "auto"`
- `height: "auto"`
- `group: "default"`: Radio buttons with the same group name work together.
- `value: ""`: Returned by RadioButton.getValue(group)
- `checked: 0`: 0, 1
- `enabled: 1`: 0, 1
- `labelText: ""`
- `allowHtml: 0`: 1: labelText is HTML (only for your own texts)
- `labelPosition: "right"`: "right", "left"
- `onChange: function (self)`: Called when this radio button is selected.
- `styleName: "light"`: "light" ("classic": its old name), "modern", "dark", "minimal", "minimalDark" or a name added to RadioButton.styles
- `style: { box, hoverBox, checkedBox, hoverCheckedBox, layout, mark, checkedMark, hoverMark, dot, label, disabled, focus }`: Light style package (default)

Functions: `select(silent = 0)`, `setChecked(checked, silent = 0)`, `_uncheck()`, `setEnabled(enabled)`, `setLabelText(text)`, `refresh()`

Style packages: `light`, `modern`, `dark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
Radio Button - v26.12

UI COMPONENT TEMPLATE
- A customizable radio button with a label.
- Radio buttons with the same "group" name work together: only one can be selected.
- Mark is drawn with code (no image files needed).
- Supports: checked, enabled, value, label position (left/right),
  keyboard (Space/Enter to select, Arrow keys to move in the group).
- Whole object background can change on hover and checked states (style.hoverBox, style.checkedBox).
- The empty circle under the mouse: style.hoverMark (its borderColor, and its color when given; v26.11).
- style.focus.ringColor: the keyboard focus shows on the mark (its edge in this color, 2 px). "": none (the old
  packages); "minimal" / "minimalDark" have it.
- Style packages: "light" (default; the old name "classic" works too), "modern", "dark", "minimal", "minimalDark". Select with styleName. (RadioButton.styles)
  NEW PROJECTS: use "light" on a light page and "dark" on a dark page, unless the user
  asks for another one ("modern" only when asked).
```

# Toggle (toggle)

On and off switch for light and dark pages. Many looks: ozden (the default), light and dark (the look of the kit), classic, the shapes float, round, slim, outline and square, and tick, badge and label with a check, a cross or a text.

- file: `_basic/comp/toggle.js`
- examples: `_basic/examples/toggle.htm`, `_basic/examples/toggle-2.htm`, `_basic/examples/toggle-3.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## Toggle

`_basic/comp/toggle.js` v26.12

Params:

- `key: "0"`
- `width: 70`: Standard box features are added automatically.
- `height: 40`
- `spacing: 3`: px: between the track and the knob
- `value: 0`
- `invertColor: 0`
- `offButtonScale: 0.6`: The size of the knob when off. (1: the same size as on)
- `onMark: ""`: Shows when on: "check", "cross" or a text ("ON"). "": nothing
- `offMark: ""`: Shows when off
- `markPlace: "track"`: "track": on the free side of the track, "knob": in the knob (Only at create time)
- `animated: 1`: 1: small motions of a toggle with marks. (box.setAnimated(0/1))
- `focusRingColor: ""`: the ring of the keyboard focus. "": the ring of basic.js
- `markStyle: { size, lineWidth, fontSize, color, selectedColor }`
- `onChange: function (self)`: self.value changed (a click, a key, setValue()). Not at create time, not with setValue(value, 1)
- `backgroundStyle: { color, selectedColor, border, borderColor, sele… }`: The track
- `buttonStyle: { color, selectedColor, border, round, shadow, se… }`: The knob
- `styleName: "ozden"`: "ozden", "ozdenDark", "light", "dark", "classic", "float", "round", "slim", "outline", "square", "tick", "badge", "label", "minimal", "minimalDark" or a name added to Toggle.styles
- `style: {}`: WHY: the look is in the params above; the packages are packages of params (see Toggle.styles).

Functions: `switch()`, `setValue(value, silent = 0)`, `setBackgroundSelectedColor(color)`, `setState(state)`, `setMarks(onMark, offMark)`, `setAnimated(value)`, `setSecondState(state)`, `refresh()`

Style packages: `ozden`, `ozdenDark`, `light`, `dark`, `classic`, `float`, `round`, `slim`, `outline`, `square`, `tick`, `badge`, `label`, `minimal`, `minimalDark`

## Notes of its source

```text
Toggle - v26.12

UI COMPONENT TEMPLATE
- An on / off switch: a round knob (box.button) slides on a track (box.background). A click switches it.
- Style packages: "ozden" (default: the knob is smaller when off), "ozdenDark" (for a dark page), "light" and
  "dark" (the light and dark look of the kit), "classic" and more shapes (toggle-2.htm). Select with styleName.
  (Toggle.styles)
-- "ozden": a darker line around the colored track when on (selectedBorderColor: the light
   look had no clear edge when on). Its size: 70 x 40, a round knob.
   When on, a shadow to the left of the knob and a thin line around it, so the white knob stands
   out on the track (buttonStyle.selectedShadow). A page with its own selectedShadow keeps that.
-- "light" / "dark" (_designs/toggle.htm): a flat pill track of 52 x 30 that turns to the accent of the kit when on, a
   white (dark: light gray) knob of the same size on and off with a soft shadow, 12 px marks. A mark in the knob
   (markPlace "knob"): give it a dark color, markStyle: { color: Black(0.6), selectedColor: Black(0.6) }.
-- "classic": for a 600 px design: 60 x 40, a light
   gray track that turns blue, a white knob of the same size on and off, with a shadow.
-- A package is a package of params (basic.js v26.10.27): its keys fill the params you did not give, also the
   keys inside backgroundStyle and buttonStyle (Ex: the classic package with your own selectedColor).
-- "float", "round", "slim", "outline", "square": other shapes, with their sizes, in soft colors
   (the "Soft" palette of basic.js Designer). "float": a knob bigger than its track, "round": a big knob, "slim": a low
   track, "outline": a line around the track when off, "square": small corners.
-- "tick", "badge", "label": with marks. "tick": a check or a cross on the track, "badge": in the knob, on a green or
   red track, "label": ON / OFF on the track, small corners.
- onMark, offMark: what shows when on / off: "check", "cross" or a text ("ON"). "": nothing. setMarks() changes them.
  markPlace: "track" (on the free side of the track) or "knob" (in the knob). markStyle: its size and colors.
- animated: 1 (the default) gives a toggle with marks small motions (not at the first view): a drawn mark (check,
  cross) on the track grows in behind the knob, in the knob it turns in with a small spring, it grows a little under
  the mouse; the knob gets flatter while pressed. A text mark (ON / OFF) has no motion: it shows and goes at once. A
  toggle without marks does not change. Off with prefers-reduced-motion. setAnimated().
- offButtonScale: the size of the knob when off (1: the same size as on).
- focusRingColor: the ring of the keyboard focus ("": the ring of basic.js). The ring follows the round of the track.
- backgroundStyle.selectedBorderColor: the line of the track when on ("": the same as borderColor). A page that gives
  its own borderColor and no selectedBorderColor keeps that line when on too (the line of "ozden" when on is for
  its own colors).
- backgroundStyle.left, top, width, height: a track of another size than the box (Ex: "float").
- buttonStyle.shadow / buttonStyle.selectedShadow: the shadow of the knob when off / on.

USAGE:
const toggle = Toggle({ value: 1, onChange: (self) => println(self.value) });
toggle.switch();
toggle.setValue(0);                             // onChange is called
toggle.setValue(1, 1);                          // silent: onChange is not called
toggle.setBackgroundSelectedColor("tomato");
Toggle({ styleName: "classic" });
Toggle({ styleName: "classic", backgroundStyle: { selectedColor: "#6AC966" } }); // A green classic toggle
Toggle({ styleName: "outline" });
Toggle({ onMark: "check", offMark: "cross", markPlace: "knob" });
Toggle({ styleName: "label", onMark: "AÇIK", offMark: "KAPALI", width: 92 }); // A param you give wins.
Toggle({ styleName: "badge", animated: 0 });    // No motion
```

# TinySelect (tiny-select)

Small inline select that fits into a sentence: Theme: Supernova.

- file: `_basic/comp/tiny-select.js`
- examples: `_basic/examples/tiny-select.htm`

## TinySelect

`_basic/comp/tiny-select.js` v24.06

Params:

- `titleText: ""`
- `list: []`: [{ value: "1", label: "(none)" },]
- `onChange: function (self)`: Another item is chosen: self.selectedIndex, self.getSelectedItem() ({ value, label }). Not at create time; setSelectedIndex(index) calls it, setSelectedIndex(index, 1) does not.
- `selectedIndex: 0`
- `fontSize: 20`
- `border: 0`
- `color: "transparent"`: "whitesmoke"
- `round: 3`
- `width: "auto"`
- `height: 50`
- `paddingX: 12`
- `enabled: 1`: 0: it can not be opened, a little transparent (setEnabled)
- `arrowIconFile: "data:image/svg+xml;utf8," + encodeURIComponent…`
- `arrowBorder: 0`: 1
- `arrowBorderColor: "rgba(0, 0, 0, 0.2)"`
- `arrowBackgroundColor: "transparent"`: "white"
- `arrowRound: 3`: 30
- `arrowSize: 24`
- `listFontSize: 14`
- `listTextColor: "rgba(0, 0, 0, 0.8)"`
- `listOverTextColor: "indianred"`
- `listBackgroundColor: "whitesmoke"`
- `listBorder: 1`
- `listBorderColor: "rgba(0, 0, 0, 0.6)"`
- `useScrollBar: 1`: basic/scroll-bar.js on a list made shorter to fit the page (when it is loaded before). 0: no bar.
- `emptyText: "Empty"`
- `allowHtml: 0`: 1: titleText, emptyText and the labels of the list are HTML (only for your own texts)
- `invertIconColor: 0`
- `labelBold: 1`
- `labelTextColor: "rgba(0,0,0,0.8)"`

Functions: `setList(list, selectedIndex = 0)`, `setSelectedIndex(index, silent = 0)`, `setTitleText(titleText)`, `setEnabled(value)`, `getSelectedItem()`, `getIndexByValue(value)`, `setColor(color)`

## Notes of its source

```text
Tiny Select - v24.06

UI COMPONENT TEMPLATE
- You can customize, this template code as you need:
```
