# Tabs (tabs)

Tab bar with underline and pill variants, counts, badges, closable tabs, a vertical mode and optional panels.

- file: `_basic/comp/tabs.js`
- examples: `_basic/examples/tabs.htm`, `_basic/examples/tabs-2.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## Tabs

`_basic/comp/tabs.js` v26.12

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `width: "auto"`
- `height: "auto"`
- `tabs: []`: [{ key, text, iconFile, count, badge, disabled, closable, selectedColor, selectedTextColor, selectedIconFile }] or ["A", "B"]
- `value: null`: Key of the active tab. null: the first enabled tab.
- `variant: "underline"`: "underline", "pill" (Only at create time)
- `vertical: 0`: 1: Tabs are stacked. (Only at create time)
- `fullWidth: 0`: 1: Tabs share the bar width equally. (Only at create time)
- `closable: 0`: 1: Every tab has a close (x) button. (A tab can also set its own "closable".)
- `addButton: 0`: 1: "+" button at the end of the bar.
- `showArrows: "auto"`: "auto": Arrow buttons when the tabs do not fit. 0: Never.
- `panels: 0`: 1: A content Box for every tab. (Only at create time)
- `panelHeight: "auto"`: Height of the panels area. Ex: 300 or "auto" (grows with the content)
- `useScrollBar: 1`: panelHeight a number: basic/scroll-bar.js on a taller panel (when it is loaded before). 0: no bar.
- `barWidth: 200`: vertical + panels: Width of the tab bar. (The panels take the rest.)
- `scale: null`: Multiplies every size. null: basic.uiScale (1, or 1 / page.zoom on a fitted page). (Only at create time)
- `enabled: 1`
- `ariaLabel: "Tabs"`
- `onChange: function (self)`: self.value, self.previousValue, self.getActiveTab()
- `onClose: function (self, tab)`: Return false to keep the tab.
- `onAdd: function (self)`
- `styleName: "light"`: "light" ("classic": its old name), "modern", "dark", "minimal", "minimalDark" or a name added to Tabs.styles
- `style: { bar, pillBar, tab, tabHover, tabActive, pillActive, tabDisabled, indicator, pillIndicator, icon, count, badge, close, addButton, arrow, focus, panel, scrollBar, disabled }`: Light style package (default)

Functions: `setValue(value, silent = 0)`, `getValue()`, `getActiveTab()`, `getTab(key)`, `getTabs()`, `getIndex(key = box.value)`, `setTabs(tabs, silent = 1)`, `addTab(tab, index = -1, silent = 1)`, `removeTab(key, silent = 0)`, `updateTab(key, changes)`, `setCount(key, count)`, `setBadge(key, badge = 1)`, `setTabEnabled(key, enabled)`, `setEnabled(enabled)`, `getPanel(key = box.value)`, `startPanel(key)`, `endPanel()`, `setPanelContent(key, createContent)`, `refresh()`, `focus()`

Style packages: `light`, `modern`, `dark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
Tabs - v26.12

UI COMPONENT TEMPLATE
- THE CONTENT OF THE TABS (new pages): Tabs is the bar; the pages under it are a PageControl (_basic/comp/page-control.js),
  one page for each tab with the same key, and the onChange of the tabs opens it:
      const pages = PageControl({ width: "100%", height: 400, transition: "fade", pages: ["home", "orders"] });
      Tabs({ tabs: ["home", "orders"], value: "home", onChange: (self) => pages.open(self.value) });
  PageControl gives the pages their motion (slide, fade), hides the inactive ones from the keyboard and the screen
  readers and can be swiped. (panels: 1 stays for the pages made with it.)
- A tab bar: one tab is active, the others can be clicked. An animated indicator moves to the active tab.
- Variants: "underline" (a line under the active tab, default) and "pill" (a filled shape behind the active tab,
  like a segmented control).
- Tabs can have an icon, a count ("Orders 12"), a badge dot (something new), and can be disabled or closable (x).
- Add button ("+") at the end of the bar (addButton: 1) -> onAdd.
- Many tabs: the bar scrolls sideways (the scroll bar is hidden), arrow buttons appear at the sides, the mouse wheel scrolls
  and the active tab is scrolled into view.
- fullWidth: 1 -> the tabs share the bar width equally.
- vertical: 1 -> the tabs are stacked (Ex: settings sections). The indicator is on the left side.
- panels: 1 -> a content Box for every tab under the bar. Only the active one is shown. (New pages: a PageControl, above.)
  Fill a panel with setPanelContent(key, fn) or startPanel(key) ... endPanel(), or get it with getPanel(key).
  A panel of a fixed panelHeight scrolls, with the bar of basic/scroll-bar.js (v26.12) when it is loaded before, made the
  first time it scrolls (useScrollBar).
- Keyboard: ArrowLeft / ArrowRight (ArrowUp / ArrowDown when vertical), Home, End move between the tabs. Enter / Space
  activates, Delete closes a closable tab. Tab key moves the focus out of the bar (roving tabindex).
- Accessibility: tablist / tab / tabpanel roles, aria-selected, aria-controls.
- onChange is NOT called when the component is created or when the value is set with silent: 1.
- Style packages: "light" (default; the old name "classic" works too), "modern", "dark". Select with styleName. (Tabs.styles)
- Everything is drawn with code (no image files needed).
- scale: multiplies every size (the style, width / height / barWidth / panelHeight, the spaces in the code).
  Its default is basic.uiScale: on a page fitted with page.fit() (basic.uiScale = 1 / page.zoom) the tabs keep
  their size on the screen. (Needs basic.js v26.11.01 for a scale other than 1.)

TAB: { key, text, iconFile, count, badge, disabled, closable, selectedColor, selectedTextColor, selectedIconFile, ariaLabel }
- text: "": a tab with only an icon. ariaLabel: its name for a screen reader.
- selectedColor: Indicator color when the tab is active. (pill: the shape, underline: the line)
- selectedTextColor: Text color when the tab is active.
- selectedIconFile: Icon when the tab is active. (Ex: a filled version of the icon)
- A string is also accepted: "Orders" -> { key: "Orders", text: "Orders" }

USAGE:
const tabs = Tabs({
    tabs: ["All", { key: "open", text: "Open", count: 12 }, { key: "done", text: "Done", badge: 1 }],
    value: "open",
    onChange: (self) => println(self.value),
});
tabs.setValue("done");            // onChange is called
tabs.setValue("All", 1);          // silent
tabs.setCount("open", 13);
tabs.addTab({ key: "new", text: "New tab", closable: 1 });
tabs.removeTab("new");

const pages = Tabs({ width: "100%", panels: 1, panelHeight: 300, tabs: ["Details", "History"] });
pages.startPanel("Details");
    Label({ text: "Details content" });
pages.endPanel();
pages.setPanelContent("History", function () {
    Label({ text: "History content" });
});

Tabs({ variant: "pill", tabs: ["Day", "Week", "Month"] });
Tabs({ vertical: 1, width: 200, tabs: ["General", "Security", "Billing"] });
```

# TreeView (tree-view)

A tree of nested items with lazy branches, keyboard and type-ahead: a file explorer, a category tree, a menu or design tool layers.

- file: `_basic/comp/tree-view.js`
- examples: `_basic/examples/tree-view.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## TreeView

`_basic/comp/tree-view.js` v26.10

Params:

- `key: "0"`
- `width: 260`
- `height: 320`: "auto": no scrolling, the tree grows with its rows.
- `items: []`: [NODE] (See NODE above)
- `value: null`: Key of the selected node. null: nothing is selected.
- `emptyText: "No items"`
- `typeAhead: 1`: 1: Typing a letter jumps to the next row that starts with it.
- `useScrollBar: 1`: basic/scroll-bar.js (when it is loaded). 0: the scrollbar of the browser.
- `enabled: 1`
- `ariaLabel: "Tree"`
- `onSelect: function (self, node)`: self.value, self.previousValue
- `onActivate: function (self, node, event)`: Double click or Enter (event.type: "dblclick" or "keydown")
- `toggleOnDoubleClick: 1`: 0: a double click does not open / close the row (Ex: it renames it)
- `onToggle: function (self, node)`: node.expanded: 1 or 0
- `onHover: function (self, node)`: node: null when the mouse leaves the rows
- `onLoadChildren: function (self, node)`: hasChildren: 1 and no children. Call self.setChildren(node.key, [...]).
- `styleName: "light"`: "light" ("classic": its old name), "modern", "dark", "minimal", "minimalDark" or a name added to TreeView.styles
- `style: { box, row, rowHover, rowSelected, rowFocus, arrow, icon, tag, note, disabled, empty, scrollBar }`: Light style package (default)

Functions: `setItems(items, value = box.value)`, `getItems()`, `getNode(key)`, `getParent(key)`, `getPath(key)`, `getRowElem(key)`, `getSelectedNode()`, `getNodeOfEvent(event)`, `setValue(key, silent = 0)`, `expand(key)`, `collapse(key)`, `toggle(key)`, `expandAll()`, `collapseAll()`, `reveal(key)`, `updateNode(key, props = {})`, `setChildren(key, children)`, `addNode(parentKey, node, position = -1)`, `removeNode(key)`, `setEnabled(enabled)`, `focus()`, `setEmptyText(text)`

Style packages: `light`, `modern`, `dark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
TreeView - v26.10

UI COMPONENT TEMPLATE
- A tree of nested items: a file explorer, a category tree, the menu of an admin panel, the layers of a design tool.
- One row is one Label (an arrow, an optional icon, the text, a tag and a soft description in it), so a tree of
  thousands of rows stays light.
- Only the changed branch is drawn again: the children of a closed item are created the first time it opens,
  closing only hides them. updateNode() paints one row, setChildren() draws one branch.
- Lazy children: hasChildren: 1 and no children -> onLoadChildren(self, node) is called when it opens,
  then the code gives them with self.setChildren(node.key, [...]).
- Keyboard (the tree takes the focus): ArrowUp / ArrowDown move the selection, ArrowRight opens (or goes to the
  first child), ArrowLeft closes (or goes to the parent), Home, End, PageUp, PageDown, Enter -> onActivate,
  Space opens / closes, typing a letter jumps to the next row that starts with it (typeAhead).
- Mouse: click selects, a click on the arrow opens / closes, a double click -> onActivate (and opens / closes;
  toggleOnDoubleClick: 0 -> it only activates). onActivate(self, node, event): event.type "dblclick" or "keydown".
- getRowElem(key): the element of a row (its text: [data-part=text]), Ex: to put a field over it.
- Accessibility: tree / treeitem / group roles, aria-level, aria-expanded, aria-selected, aria-activedescendant.
- onSelect is NOT called when the component is created or when the value is set with silent: 1.
- Style packages: "light" (default; the old name "classic" works too), "modern", "dark", "minimal", "minimalDark". Select with styleName. (TreeView.styles)
- Everything is drawn with code (no image files needed).

NODE: { key, text, iconFile, tag, tagColor, description, descriptionColor, textColor, children, expanded, hasChildren, enabled, data }
- text: Plain text (never read as HTML).
- tag: A short second text after the text, in the accent color (Ex: the type of a layer). tagColor: its own color.
- description: A soft text at the end (Ex: a size, a count, a preview). descriptionColor: its own color. style.note is
  its look. enabled: 0 -> it can not be selected or opened.
- iconFile: An image (a file or a data:image/svg+xml URI).
- children: [NODE]. expanded: 1 -> open. hasChildren: 1 -> an arrow without children (lazy, see onLoadChildren).
- data: Anything of yours. It is kept by reference.
- A string is also accepted: "Docs" -> { key: "Docs", text: "Docs" }. A node without a key gets one.

USAGE:
const tree = TreeView({
    width: 260,
    height: 400,
    items: [
        { key: "src", text: "src", expanded: 1, children: [
            { key: "src/app.js", text: "app.js", description: "4 KB" },
            { key: "src/lib", text: "lib", children: ["a.js", "b.js"] },
        ] },
        { key: "readme", text: "readme.md" },
    ],
    value: "src/app.js",
    onSelect: function (self, node) { println(node.key); },
    onActivate: function (self, node) { println("open " + node.key); },
});
tree.setValue("readme");                         // onSelect is called
tree.updateNode("readme", { description: "changed" });  // paints one row
tree.setChildren("src/lib", ["c.js"]);           // draws one branch
tree.addNode("src", { key: "src/new.js", text: "new.js" });
tree.removeNode("readme");
tree.reveal("src/lib");                          // opens the parents and scrolls to it
```

# Breadcrumbs (breadcrumbs)

Shows where the current page is in a hierarchy: Home / Products / Laptops.

- file: `_basic/comp/breadcrumbs.js`
- examples: `_basic/examples/breadcrumbs.htm`

## Breadcrumbs

`_basic/comp/breadcrumbs.js` v26.09

Params:

- `key: "0"`
- `width: "auto"`: "auto": Wraps the items. A number or "100%": Fixed width.
- `height: "auto"`
- `items: []`: [{ text, key, url, iconFile, data }] or ["Home", "Products"]
- `separator: "chevron"`: "chevron" or a text. (Ex: "/", "›", "•")
- `maxItems: 0`: 0: No collapse. Ex: 4 -> Home / … / Laptops / Lenovo
- `itemsBeforeCollapse: 1`
- `itemsAfterCollapse: 2`
- `maxItemWidth: 180`: Long texts are cut with "...". 0: No limit.
- `wrap: 0`: 1: Items move to the next line when there is no space.
- `trimOnClick: 0`: 1: Clicking an item removes the items after it. (In-app navigation)
- `currentClickable: 0`: 1: The last item can be clicked too.
- `enabled: 1`
- `ariaLabel: "Breadcrumb"`
- `onClick: function (self, item, index)`: return false: Do not go to item.url
- `onChange: function (self)`: When items change with code or trimOnClick.
- `style: { layout, item, itemHover, current, separator, icon, focus, disabled }`

Functions: `setItems(items, silent = 0)`, `getItems()`, `getCurrentItem()`, `addItem(item)`, `goTo(index)`, `back()`, `clickItem(index, event)`, `expand()`, `collapse()`, `setSeparator(separator)`, `setMaxItems(maxItems)`, `setEnabled(enabled)`, `refresh()`

## Notes of its source

```text
Breadcrumbs - v26.09

UI COMPONENT TEMPLATE
- Shows the location of the current page in a hierarchy. (Ex: Home / Products / Laptops)
- The last item is the current page: not clickable, bold, aria-current="page".
- Separator: "chevron" (drawn with code) or any text. (Ex: "/", "›", "•")
- Collapse: With maxItems, the middle items are shown as "…". Click it to expand.
- Items can have an icon (iconFile) and a url.
- Keyboard: Tab to focus an item, Enter or Space to click.

ITEM: { text, key, url, iconFile, data }
- A string is also accepted: "Home" -> { text: "Home" }
- url: If it is set, the page goes to the url on click. (onClick can return false to stop it.)
```

# PageControl (page-control)

Sliding or fading pages for wizards, carousels and app screens, with swipe, dots, arrows and auto play.

- file: `_basic/comp/page-control.js`
- examples: `_basic/examples/page-control.htm`

## PageControl

`_basic/comp/page-control.js` v26.12

Params:

- `key: "0"`
- `width: 600`
- `height: 400`: "auto": as high as the open page (the page around it scrolls)
- `pages: []`: Keys of the pages to create at start. Ex: ["welcome", "details"]
- `value: null`: Key of the open page. null: the first page
- `transition: "slide"`: "slide", "slide-vertical", "fade", "none" (Only at create time)
- `motion: 0.3`: Seconds. 0: No animation
- `easing: "cubic-bezier(0.2, 0, 0, 1)"`
- `loop: 0`: 1: next() after the last page opens the first page.
- `swipe: 1`: 1: Drag with a finger or the mouse to change the page. (slide transitions)
- `mouseSwipe: 1`: 0: Only a finger drags the pages, not the mouse (with swipe: 1)
- `swipeThreshold: 0.2`: Part of the box size (0.2: 20%) to change the page. A fast flick also changes it.
- `keyboard: 1`: 1: Arrow keys (when the box has the focus), Home / End
- `dots: 0`: 1: Page dots at the bottom
- `arrows: 0`: 1: Previous / next buttons at the sides
- `autoPlay: 0`: Seconds. 0: Off. Ex: 4 -> next page every 4 seconds (loop is used)
- `pageScroll: 0`: 1: Every page scrolls its own content (scrollY)
- `useScrollBar: 1`: pageScroll: 1: basic/scroll-bar.js on a page taller than the box (when it is loaded before). 0: no bar.
- `enabled: 1`
- `ariaLabel: "Pages"`
- `onBeforeChange: function (self, fromKey, toKey)`: Return false to stop the change.
- `onChange: function (self)`: self.value, self.previousValue
- `onClose: function (self, key)`: The old page is out of the view (after the motion)
- `style: { box, page, scrollBar, dots, arrows, focus, disabled }`

Functions: `addPage(key, index = -1)`, `startPage(key)`, `endPage()`, `getPage(key = box.value)`, `getKeys()`, `getIndex(key = box.value)`, `getCount()`, `open(key, silent = 0)`, `openIndex(index, silent = 0)`, `next(silent = 0)`, `previous(silent = 0)`, `isFirst()`, `isLast()`, `removePage(key, silent = 0)`, `clear()`, `setLoop(loop)`, `setAutoPlay(seconds)`, `setEnabled(enabled)`, `refresh()`, `focus()`

## Notes of its source

```text
PageControl - v26.12

UI COMPONENT TEMPLATE
- A box that holds pages side by side and shows one of them. The pages slide (or fade) when another one is opened.
  (Wizards, onboarding screens, carousels, mobile app screens...)
- Pages are created with addPage(key) and filled with startPage(key) ... endPage(), or with getPage(key).
  Every page is built once; opening it only moves or shows it. startPage(key) on a filled page builds it again
  (its old content is removed): in onChange, a page that is new at every open (USAGE).
- Transitions: "slide" (horizontal, default), "slide-vertical", "fade", "none". The move is done with CSS transforms.
- The pages always have the size of the box: width: "100%" and window resizes need no code. (No setSizes())
- height: "auto": the box is as high as its open page, and it follows the page when its content grows or a filter hides
  a part of it. In a ScrollArea the whole window scrolls (the title and the tabs over the pages go up with it), not the
  pages. Fill the pages with startPage() ... endPage(). (slide, fade, none; slide-vertical keeps a height of its own)
- Swipe with a finger or a mouse drag (swipe: 1), keyboard arrows when the box has the focus (keyboard: 1).
  mouseSwipe: 0: only a finger swipes (the mouse is left to the content: a text to select, a list to drag in).
- Dots (dots: 1) and arrow buttons (arrows: 1) drawn with code, loop: 1 (after the last page comes the first),
  autoPlay: seconds (carousel; it pauses while the mouse is over the box).
- Inactive pages are hidden from the keyboard and screen readers (inert, aria-hidden).
- pageScroll: 1: every page scrolls its own content, with the bar of basic/scroll-bar.js (v26.12) when it is loaded
  before, made the first time the page scrolls (useScrollBar: 0 -> no bar).
- Events: onBeforeChange(self, fromKey, toKey) can return false to stop the change (Ex: form validation),
  onChange(self) when the new page is opened, onClose(self, key) when the old page is out of the view (after the motion).
- onChange is NOT called when the component is created or when a page is opened with silent: 1.

USAGE:
const pages = PageControl({ width: "100%", height: 400, dots: 1, arrows: 1 });
pages.addPage("welcome");
pages.startPage("welcome");
    Label({ text: "Welcome" });
pages.endPage();
pages.addPage("details");
pages.open("details");            // Slides to the page. onChange is called.
pages.next(); pages.previous();
PageControl({ transition: "fade", autoPlay: 4, loop: 1, pages: ["a", "b", "c"] });
PageControl({ width: "100%", height: "auto", pages: ["list", "map"] }); // in a ScrollArea: the window scrolls

// A page built again at every open (the others stay as they were built):
const shop = PageControl({ pages: ["list", "cart"], onChange: function (self) {
    if (self.value === "cart") fillCart(); // (not called at create and with silent: 1: call it yourself there)
} });
const fillCart = function () {
    shop.startPage("cart"); // its old content is removed
        Label({ text: "Items: " + cart.length });
    shop.endPage();
};
```

# SearchResults (search-results)

The result list that opens under a search input, like an autocomplete or a command palette.

- file: `_basic/comp/search-results.js`
- needs: `_basic/comp/search-input.js`
- examples: `_basic/examples/search-results.htm`

## SearchResults

`_basic/comp/search-results.js` v26.09

Params:

- `key: "0"`
- `anchor: null`: The basic.js object the list opens under. (Ex: a SearchInput)
- `anchorAlign: "right"`: "right": the right edges meet, "left": the left edges meet.
- `matchAnchorWidth: 0`: 1: the list is as wide as the anchor (both edges meet; maxWidth is not used). setMatchAnchorWidth()
- `maxWidth: 380`
- `maxHeightRatio: 0.7`: Of the screen height.
- `offsetY: 6`: Space between the anchor and the list.
- `screenMargin: 8`: The list never comes closer than this to the edge of the screen.
- `emptyText: "No results for \"{query}\""`: {query} is replaced by the text that was searched.
- `showEmpty: 1`: 0: The list is not opened at all when there is no result.
- `hintText: "↑ ↓ to move · Enter to open · Esc to close"`
- `showHint: 1`
- `showGroups: 1`
- `openOnFocus: 1`: Focus on the input opens the last results again.
- `closeOnBlur: 1`
- `useScrollBar: 1`: basic/scroll-bar.js. 0: the scrollbar of the browser.
- `zIndexValue: 1000`: WHY: "zIndex" is a basic.js property of every box, the name is taken.
- `ariaLabel: "Search results"`
- `createItemView: null`: function (item, index, self) {} -> Your own row. (Optional)
- `onSelect: function (self, item, index)`
- `onOpen: function (self)`
- `onClose: function (self)`
- `onActiveChange: function (self, item, index)`
- `styleName: "light"`: "light" ("classic": its old name), "dark", "modern" or a name added to SearchResults.styles
- `style: { box, group, item, itemText, itemDesc, empty, hint, scrollBar }`: Light style package (default)

Functions: `setItems(newItems, searchedText = "")`, `getItems()`, `open()`, `close()`, `setActiveIndex(index)`, `getActiveIndex()`, `moveActive(delta)`, `selectIndex(index)`, `selectActive()`, `attachTo(element)`, `detach()`, `refresh()`, `setMatchAnchorWidth(value)`

Style packages: `light`, `dark`, `modern`, `classic`

## Notes of its source

```text
Search Results - v26.09

UI COMPONENT
- The result list that opens under a search input. (Command palette / autocomplete.)
- The items are plain objects: { text, description, group }. Anything else you put in them comes back
  to you in onSelect, so the page decides what "opening a result" means.
- Group headers: the items are shown in the order they are given, and a new "group" value starts
  a new header. (Ex: "Pages", "Users", "Orders")
- It is always created on the page and placed with fixed position, so it is never clipped by the
  bar or the group it is called from, and it stays on the screen on a small screen.
- The width: maxWidth (default 380) whatever the width of the anchor; matchAnchorWidth: 1
  makes the list as wide as the anchor, so both edges meet on a phone and on a wide screen (maxWidth is not used
  then). Never wider than the screen. setMatchAnchorWidth(). Sample: _basic/examples/search-results.htm
- The list scrolls with basic/scroll-bar.js (ScrollBar), not with the scrollbar of the browser.
- attachTo(inputElement) does the whole keyboard work: ArrowUp / ArrowDown move, Enter opens,
  Escape closes, focus reopens the last results and blur closes them.
- The texts are written with plainText (textContent), so a name with < or & is shown as it is.
- Style packages: "light" (default; the old name "classic" works too), "dark", "modern". Select with styleName. (SearchResults.styles)

USAGE:
const results = SearchResults({
    anchor: searchInput,                  // The object the list opens under
    styleName: "dark",
    onSelect: function (self, item) { item.open(); },
});
searchInput.onChange = function (self) { results.setItems(findResults(self.getSearchText()), self.getSearchText()); };
results.attachTo(searchInput.txtSearch.inputElement);
results.remove();                         // Also removes its window events and its ScrollBar.
```

# ActionTabBar (action-tab-bar)

A bottom tab bar with a big round + button for the main action of the app; a line slides under the selected tab. For a mobile app with a 600 px design (page.fit(600, 800)): on a normal page its sizes are too big.

- file: `_basic/comp/action-tab-bar.js`
- examples: `_basic/examples/action-tab-bar.htm`

## ActionTabBar

`_basic/comp/action-tab-bar.js` v26.12

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `width: 600`
- `height: 150`
- `items: []`: [{ key, text, iconFile }] (Only at create time)
- `value: null`: The key of the selected tab. null: the first tab
- `ariaLabel: "Tabs"`: The name of the tab list for a screen reader
- `actionAriaLabel: "Add"`: The name of the "+" button for a screen reader
- `onChange: function (self)`: self.value, self.previousValue, self.getIndex()
- `onAction: function (self)`: The "+" button
- `style: { bar, item, icon, label, indicator, action, focus }`

Functions: `setValue(key, silent = 0)`, `getIndex(key = box.value)`

## Notes of its source

```text
ActionTabBar - v26.12

UI COMPONENT
- A tab bar for the bottom of a mobile app, with a big round "+" button at its right end: the tabs (an icon over a
  text) change the page, the "+" runs the main action of the app (Ex: add a spending).
- The selected tab is clear (opacity 1), the others are faded. A short line under the selected tab slides to it
  (0.2 s). Only transform moves; no motion at the first view; none when the system asks for reduced motion.
- The "+" is drawn in SVG (no image file) and calls onAction. A tap on a tab selects it and calls onChange.
- KEYBOARD AND ACCESSIBILITY: the tabs are a tablist (role "tab", aria-selected) with one Tab stop (roving tabindex):
  Left / Right arrows, Home, End move between them, Enter / Space select. The "+" is a button (Tab reaches it,
  Enter / Space; its name: actionAriaLabel). A focus ring only for the keyboard.
- THE SIZES are px of a 600 px design (the page is fitted with page.fit(600, 800)): the tabs
  are 130 px wide from x 30, so three tabs fit next to the "+".
- onChange is NOT called when the component is created or when the value is set with silent: 1.
- NEEDS basic.js v26.10.23 (role, aria, tabIndex, setFocusRing).

USAGE:
const tabBar = ActionTabBar({
    bottom: 0,
    items: [
        { key: "status", text: "STATUS", iconFile: "_basic/assets/tab-bar/status.png" },
        { key: "receipts", text: "RECEIPTS", iconFile: "_basic/assets/tab-bar/transactions.png" },
        { key: "tools", text: "TOOLS", iconFile: "_basic/assets/tab-bar/settings.png" },
    ],
    value: "status",
    onChange: function (self) { openPage(self.value); },
    onAction: function (self) { openNewSpending(); },
});
tabBar.setValue("tools");        // onChange is called
tabBar.setValue("status", 1);    // silent: onChange is not called
tabBar.getIndex();               // 0: the index of the selected tab
```

# AppBar (app-bar)

The top bar of a tab page of a mobile app: a title in the middle or at the left, a back and a menu button. For a mobile app with a 600 px design (page.fit(600, 800)): on a normal page its sizes are too big.

- file: `_basic/comp/app-bar.js`
- needs: `_basic/comp/smart-button.js`
- examples: `_basic/examples/app-bar.htm`

## AppBar

`_basic/comp/app-bar.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`: The bar stands at the top of its container (a page)
- `top: 0`
- `width: "100%"`
- `height: 105`
- `color: "white"`: The background of the bar
- `titleText: ""`
- `titleAlign: "center"`: "center" or "left" (set later with setTitleAlign)
- `line: 0`: 1: a soft line at the bottom (setLine)
- `showBack: 0`: 1: the back button at the left (setBackVisible)
- `showMenu: 1`: 1: the menu button at the right (setMenuVisible)
- `backIconFile: ""`: "": a back arrow drawn in SVG (Ex: "assets/icons/back.svg")
- `menuIconFile: ""`: "": three dots drawn in SVG
- `iconColor: Black(0.8)`: The color of the drawn icons (a file keeps its own colors)
- `backAriaLabel: "Back"`: What a screen reader says for the buttons
- `menuAriaLabel: "Menu"`
- `onBack: function (self)`
- `onMenu: function (self)`
- `style: { layout, title, button, line }`

Functions: `setTitleText(text)`, `setTitleAlign(align)`, `setLine(value)`, `setBackVisible(value)`, `setMenuVisible(value)`

## Notes of its source

```text
AppBar - v26.11

THE TOP BAR OF A TAB PAGE of a mobile app.
- The sizes are px of a 600 px design: the page is fitted with page.fit(600, 800), like the mobile template
  (04-templates/mobile-app-template/classic).
- A white bar, 105 px high. The title (28 px, bold) in the middle (titleAlign "center") or at the left ("left");
  a long title ends with "...". In the middle it keeps the same room at both sides, so it stays in the middle of
  the bar when only one button is shown.
- A back button at the left (showBack: 1) and a menu button at the right (showMenu: 1): 40 x 40, 20 px from the
  sides. The buttons and the title stand 24 px from the bottom of the bar.
- The buttons are SmartButtons (styleName "ozden4": a gray square under the mouse), with only an icon and an
  aria label: the keyboard and the screen readers work as with every SmartButton.
- The icons are drawn in SVG in iconColor (a back arrow with a shaft, three dots), or your own files
  (backIconFile, menuIconFile: a file keeps its own colors).
- line: 1 -> a 2 px soft line at the bottom. Its place is always there (a clear line when it is off), so the title
  and the buttons do not move when it changes.
- NEEDS: _basic/comp/smart-button.js, loaded before the bar is created.

USAGE:
const bar = AppBar({ titleText: "Settings", titleAlign: "left", line: 1, onMenu: function (self) { menu.open(); } });
AppBar({ titleText: "Details", showBack: 1, onBack: function (self) { App.goBack(); } });
AppBar({ titleText: "Green", color: "#5ABB9F", iconColor: "white", style: { title: { textColor: "white" } } });
bar.setTitleText("Tasks");
bar.setTitleAlign("center");
bar.setLine(0);
bar.setBackVisible(1);
bar.setMenuVisible(0);
```

# PageHeader (page-header)

The header of a page that slides in over the tabs of a mobile app: a small back link over a big title. For a mobile app with a 600 px design (page.fit(600, 800)): on a normal page its sizes are too big.

- file: `_basic/comp/page-header.js`
- examples: `_basic/examples/page-header.htm`

## PageHeader

`_basic/comp/page-header.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`: The header stands at the top of its container (a page)
- `top: 0`
- `width: "100%"`
- `height: 105`
- `color: "white"`: The background of the header
- `titleText: ""`
- `backText: "Back"`: The text of the back link (Ex: the name of the page it goes back to)
- `showBack: 1`: 1: the back link over the title (setBackVisible)
- `backColor: "#689BD2"`: The drawn chevron and the text of the back link
- `backIconFile: ""`: "": a chevron drawn in SVG in backColor
- `onBack: function (self)`: The back link is clicked (or pressed with Enter / Space)
- `style: { layout, back, title, line, focus }`

Functions: `setTitleText(text)`, `setBackText(text)`, `setBackVisible(value)`

## Notes of its source

```text
PageHeader - v26.11

THE HEADER OF A PAGE THAT SLIDES IN OVER THE TABS of a mobile app.
- The sizes are px of a 600 px design: the page is fitted with page.fit(600, 800), like the mobile template
  (04-templates/mobile-app-template/classic).
- A white header, 105 px high, a thin soft line at the bottom.
- A small back link at the top left: a chevron and a text ("Back", or the name of the page under it: "Settings"),
  in a soft blue. It can be clicked (a bigger place than it looks, for a finger), Tab reaches it, Enter / Space
  press it (role "button", a focus ring only for the keyboard).
- A big title (28 px, bold) under it, at the left; a long title ends with "...".
- The chevron is drawn in SVG in backColor, or your own file (backIconFile).

USAGE:
const header = PageHeader({ titleText: "Security", backText: "Settings", onBack: function (self) { App.goBack(); } });
header.setTitleText("Privacy");
header.setBackText("Back");
header.setBackVisible(0);
PageHeader({ titleText: "Details", backColor: "indianred", color: "whitesmoke" });
```

# BottomBar (bottom-bar)

Mobile app bottom bar built from a JSON list of buttons, with badges; the name of the selected item next to it, over it for a moment or hidden, a color per item, keyboard ready.

- file: `_basic/comp/bottom-bar.js`
- needs: `_basic/comp/badge.js`
- examples: `_basic/examples/bottom-bar.htm`, `_basic/examples/bottom-bar-2.htm`

## BottomBar

`_basic/comp/bottom-bar.js` v26.11

Params:

- `selectedIndex: 0`
- `left: 0`
- `width: "100%"`
- `height: 100`
- `items: []`: [{ iconFile: "home.png", selectedIconFile: "homes.png", text: "Home", color: "#5ABB9F" }] (selectedIconFile, color: optional)
- `onItemClick: function (self, item, index)`
- `hoverEffect: true`: For desktop usage
- `labelMode: "inline"`: "inline": the name next to the selected icon, "float": over it for a moment, "none": no names
- `allowHtml: 0`: 1: the names of the items are HTML (only for your own texts)
- `floatLabelTime: 600`: ms: from the moment the name shows over the selected item to its fade out ("float")
- `badge: { showZero, dotForOne, maxValue, dotSize, style,… }`: The params of the Badge of every item (_basic/comp/badge.js)
- `style: { container, background, layout, icon, label, selectedBox, floatLabel, focus }`

Functions: `refreshOneTime()`, `setBadge(index, value)`, `selectNone()`, `selectByIndex(index)`, `setLabelMode(mode)`, `refresh()`

## Notes of its source

```text
Component: BottomBar - v26.11
Description: Mobile application bottom bar component that creates buttons from a JSON list.

- Design idea from an Instagram post by shahinurstk02

NEEDS: _basic/comp/badge.js (Badge), loaded before the first item is created.
ITEMS: { iconFile, selectedIconFile, text, color }. selectedIconFile is the icon of the selected item ("": its iconFile).

THE NAME OF THE SELECTED ITEM (labelMode):
- "inline" (the default): next to its icon, in the selected box.
- "float": the selected box is only around the icon; the name shows over it in a small pill (style.floatLabel) and
  fades out after floatLabelTime ms. The pill follows the selected box. (Sample: _basic/examples/bottom-bar-2.htm)
- "none": no names.
ITEM COLORS: items[i].color is the color of the selected box behind that item (else style.selectedBox.color).
BADGES: the badge param goes to the Badge of every item (its style is the badgeStyle of Badge). An item shows its
  badge after bar.setBadge(index, value); bar.setBadge(index, "") removes it.
THE SPACE AFTER THE NAME: layout.labelEndSpace (and the empty side of an icon box bigger than its icon) goes after
  the name, so the selected box looks even at both ends.
KEYBOARD AND SCREEN READERS: every item is a button named by its text ("Tab 1"... without a text); the Tab key
  reaches it, Enter / Space choose it like a click.
MOTION: the first view shows at once (also a selectByIndex() of the page at start); a change after it moves.

USAGE:
const bar = BottomBar({
    top: page.height - 100,
    items: [{ iconFile: "home.png", selectedIconFile: "homes.png", text: "Home" }, { iconFile: "search.png", text: "Search" }],
    onItemClick: function (self, item, index) { println(item.data.text); },
});
bar.setBadge(1, 5);
bar.selectByIndex(0);
bar.setLabelMode("float");

// A tab bar: a white bar, a circle in the color of the item behind the selected
// icon, its name over it for a moment, a number badge with a white ring (also "0" and "1").
BottomBar({
    bottom: 0,
    height: 80,
    labelMode: "float",
    items: [{ iconFile: "home.png", text: "Home", color: "#5ABB9F" }, { iconFile: "tasks.png", text: "Tasks" }],
    badge: {
        showZero: 1,
        dotForOne: 0,
        style: { color: "indianred", border: 3, borderColor: "white", textColor: "white" },
        numberStyle: { fontSize: 14, bold: 1, padding: [8, 3], round: 20, top: -10, right: -14 },
    },
    style: {
        container: { gradient: "white" }, // NOTE: gradient is the CSS background of the box: it is written over color.
        background: { gradient: "none", round: 0 },
        layout: { barHeight: 80, padding: 20, itemSpacing: 40, iconGap: 0, selectionPadding: 8 },
        selectedBox: { color: "#141414", border: 0 },
    },
});
```

# StepBar (step-bar)

The steps of a job in a row: a cart, an address, a payment. A step that is behind has a check mark and can be clicked to go back, the step of now is filled. For a history of what happened: TimeLine. Light, dark and minimal looks.

- file: `_basic/comp/step-bar.js`
- examples: `_basic/examples/step-bar.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## StepBar

`_basic/comp/step-bar.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: "auto"`
- `steps: []`: [STEP]: a text or { key, text, description }
- `currentStep: 0`: The step of now, from 0. steps.length: every step is done.
- `canGoBack: 1`: 1: a step that is behind can be clicked (onStepClick)
- `showTitles: 1`
- `ariaLabel: "Steps"`
- `onStepClick: function (self, index)`: A step that is behind was chosen. setStep() goes there.
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark" or a name added to StepBar.styles
- `style: { circle, title, note, line, colors, focus }`: Light style package (default)

Functions: `setStep(index)`, `next()`, `previous()`, `getStep()`, `setSteps(steps)`, `setTheme(styleName)`

Style packages: `light`, `dark`, `minimal`, `minimalDark`

## Notes of its source

```text
StepBar - v26.11

UI COMPONENT
- The steps of a job in a row: a cart, an address, a payment, done. A step that is behind has a check mark, the step of
  now is filled, the next ones are empty; a line joins them.
- A step: a text, or { key, text, description }. Plain texts (never HTML). style.title and style.note are their look.
- canGoBack: 1: a click (or Enter) on a step that is behind calls onStepClick(self, index); the page decides to go
  back with setStep(index). A step that is not reached yet can not be clicked.
- A narrow screen: the titles get thinner and wrap; showTitles: 0 leaves only the circles.
- For a history of what happened (it grows with new items): TimeLine.
- Style packages: "light" (default), "dark", "minimal", "minimalDark". Select with styleName (StepBar.styles), or later
  with setTheme().

USAGE:
const steps = StepBar({
    width: "100%",
    steps: ["Cart", "Address", { text: "Payment", description: "Card or cash" }, "Done"],
    currentStep: 1,
    onStepClick: function (self, index) { self.setStep(index); },
});
steps.next();
steps.previous();
steps.setStep(3);
steps.setSteps(["One", "Two"]);
```

# LeftMenu (left-menu)

Icon side menu that opens on hover, or with a tap on touch screens. Style packages: dark (default) and light (for a light page).

- file: `_basic/comp/left-menu.js`
- examples: `_basic/examples/left-menu.htm`, `_basic/examples/left-menu-2.htm`

## LeftMenu

`_basic/comp/left-menu.js` v26.09

Params:

- `key: "0"`
- `expandedWidth: 250`: Expanded width on hover
- `itemHeight: 40`: The height of a button item
- `topBarHeight: 40`: Height of top bar to account for
- `backgroundColor: "#141414"`: Menu background color
- `hoverColor: "rgba(255, 255, 255, 0.05)"`: Hover color for buttons
- `selectedColor: "#583432"`: Selected button color
- `titleColor: "#8E342F"`
- `textColor: "rgba(255, 255, 255, 0.6)"`: Text color
- `selectedTextColor: "rgba(255, 255, 255, 0.95)"`
- `allowHtml: 0`: 1: the texts of the items are HTML (only for your own texts)
- `invertIconColor: 1`
- `lineColor: ""`: A line at the right side of the menu ("": none)
- `expandedShadow: ""`: The shadow of the open menu over the page ("": none). Ex: "6px 0 18px rgba(0, 0, 0, 0.08)"
- `scrollBarColor: "#FFFFFF"`: The bar of the scroll of the items (a dark one on a light menu)
- `openOnClick: "auto"`: "auto": Tap on a touch device, hover with a mouse. 1: Always tap, 0: Always hover.
- `items: []`: [{ key, type: "button", text, iconFile }, { key, type: "header", text }]
- `onItemClick: function (self, item)`: Callback when item is clicked
- `onMenuToggle: function (self, isExpanded)`: Callback when menu expands/collapses
- `styleName: "dark"`: "dark", "light" or a name added to LeftMenu.styles
- `style: {}`: WHY: the look is in the flat params above; the packages are packages of params (LeftMenu.styles)

Functions: `clearSelection()`, `setOpenOnClick(openOnClick)`, `isTapMode()`, `addItemToTop(item)`, `addItemToBottom(item)`, `removeItem(itemKey)`, `getSelectedItem()`, `setSelectedItem(itemKey)`, `expand()`, `collapse()`, `toggle()`

Style packages: `dark`, `light`

## Notes of its source

```text
LeftMenu - v26.09

UI COMPONENT TEMPLATE
- You can customize, this template code as you need:

- The menu opens when the mouse is over it. On a touch device there is no hover, so it opens with a tap:
  the first tap opens the menu (it does not select an item, because the texts are not visible when it is closed),
  the second tap selects the item and closes the menu. A tap outside the menu also closes it.
-- openOnClick: "auto" (touch device: tap, mouse: hover), 1: always tap, 0: always hover, "direct": a tap selects at
   once and the menu stays closed (for a short menu with clear icons).
-- itemHeight: the height of a button item. A page fitted with page.fit() is zoomed: for a finger give Ex: 44 / page.zoom.
-- leftMenu.setOpenOnClick(1) changes it later.
- Style packages: "dark" (default: a dark menu with a red selection) and "light" (for a light
  page: a light menu with a line at its right side, a soft shadow while it is open over the page, the cyan of
  SmartButton in light tones, dark icons and a dark scroll bar). A package is a package of params (LeftMenu.styles):
  LeftMenu({ styleName: "light" }), LeftMenu({ styleName: "light", selectedColor: "#DCEBEC" }) (a param wins).
  Samples: _basic/examples/left-menu.htm (dark), left-menu-2.htm (light).
- An item: { key, type: "button", text, iconFile, dontSelect } (dontSelect: 1: a click opens it, the selection stays)
  or a title { key, type: "header", text }. addItemToTop(item) / addItemToBottom(item) add one later.
```
