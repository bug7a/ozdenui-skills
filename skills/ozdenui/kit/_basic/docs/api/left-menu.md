# LeftMenu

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
