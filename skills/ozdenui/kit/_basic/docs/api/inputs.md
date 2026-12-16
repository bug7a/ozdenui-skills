# NumericKeyboard (numeric-keyboard)

Number keys on the screen for a PIN, an amount or a kiosk: two layouts, a hidden PIN, the keyboard of the computer too. The new version of UINumericKeyboard.

- file: `_basic/comp/numeric-keyboard.js`
- examples: `_basic/examples/numeric-keyboard.htm`

## NumericKeyboard

`_basic/comp/numeric-keyboard.js` v26.10

Params:

- `width: "auto"`: As wide as the keys
- `height: "auto"`
- `keyLayout: "wide"`: "wide": two rows; "phone": a 3 x 4 grid with an enter key
- `titleText: "PIN"`: "": no title
- `value: ""`
- `maxLength: 4`
- `mask: 0`: 1: a • for each digit (a PIN)
- `showValue: 1`: 0: only the keys (the value is shown somewhere else)
- `onChange: function (self)`
- `onEnter: function (self)`
- `styleName: "light"`: "light" ("classic": its old name), "dark" or a name added to NumericKeyboard.styles
- `style: { box, layout, title, value, key, keyHover, keyPressed, enterKey, focus }`: Classic style package

Functions: `setValue(value, silent = 0)`, `getValue()`, `clear(silent = 0)`, `setTitleText(text)`

Style packages: `light`, `dark`, `classic`

## Notes of its source

```text
Numeric Keyboard - v26.10

Number keys on the screen (a PIN, an amount, a kiosk, a touch screen): a title, the typed value, the keys.
The look: white keys with a thin
dark line and round corners, a big bold value, a small gray title.
- keyLayout "wide": two rows (1 2 3 4 5 ⌫ / 6 7 8 9 0). "phone": 1-9 in three rows, then ⌫ 0 ✓ (onEnter).
- maxLength: the most digits; mask: 1 shows • for each digit (a PIN).
- The keyboard of the computer works too while the component has the focus: the digits, Backspace, Enter.
- The backspace key is drawn with SVG (no image file).
- onChange(self) at every change of self.value; onEnter(self): the ✓ key or Enter.

USAGE:
const pin = NumericKeyboard({ titleText: "PIN", maxLength: 4, mask: 1, onChange: function (self) { println(self.value); } });
NumericKeyboard({ keyLayout: "phone", titleText: "AMOUNT", maxLength: 8, onEnter: function (self) { pay(self.value); } });
pin.setValue("12");
pin.clear();
```

# FilePicker (file-picker)

Drop zone and file dialog that lists the chosen files with image previews and sizes.

- file: `_basic/comp/file-picker.js`
- examples: `_basic/examples/file-picker.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## FilePicker

`_basic/comp/file-picker.js` v26.11

Params:

- `key: "0"`
- `width: 360`
- `height: "auto"`
- `zoneHeight: 170`
- `multiple: 0`: 1: Select more than one file. New files are added to the list.
- `directory: 0`: 1: Select a folder (all files in it). Click only, not drag.
- `accept: ""`: Ex: "image/*", ".pdf,.docx", "image/png,image/jpeg"
- `maxSize: 0`: Bytes. 0: No limit. Ex: 5 * 1024 * 1024 (5 MB)
- `maxFiles: 0`: 0: No limit (only for multiple: 1)
- `enabled: 1`
- `showIcon: 1`: 0: Hide the upload icon. (A zone too low for it hides it by itself.)
- `iconSvg: ""`: An "<svg" text of your own, drawn with currentColor. Empty: the icon of the style (box.setIconSvg())
- `iconFile: ""`: A picture of your own (a path or a data: address) in the place of the icon, with its own colors (box.setIcon())
- `animated: 0`: 1: the icon lifts under the mouse, and more while a file is dragged over. (box.setAnimated(0/1))
- `showList: 1`
- `showPreview: 1`: Image thumbnails in the list.
- `preventPageDrop: 1`: 1: A file dropped outside the zone does not open in the browser tab.
- `titleText: "Drag and drop a file here"`
- `descriptionText: "or click to select"`
- `hintText: ""`: Empty: created from accept and maxSize
- `dropText: "Drop to add"`
- `allowHtml: 0`: 1: titleText, descriptionText and dropText are HTML (only for your own texts)
- `onChange: function (self)`: self.files: [{ file, name, displayName, path, size, sizeText, type, extension, lastModified }]
- `onError: function (self, errors)`: errors: [{ type: "accept" | "maxSize" | "maxFiles", name, message }]
- `onOpenDialog: null`: function (self): the dialog of a program, in the place of the dialog of the page (see above)
- `styleName: "light"`: "light" ("classic": its old name), "dark", "minimal", "minimalDark" or a name added to FilePicker.styles
- `style: { zone, zoneHover, zoneDragOver, icon, title, desc, hint, item, itemName, itemSize, badge, removeButton, disabled }`

Functions: `open()`, `getFiles()`, `getFileDetails()`, `removeFile(index, silent = 0)`, `clear(silent = 0)`, `addFiles(fileList)`, `setAnimated(value)`, `setIconSvg(svgText)`, `setIcon(file)`, `setEnabled(enabled)`, `setTitleText(text)`, `setDescriptionText(text)`, `refresh()`

Style packages: `light`, `dark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
File Picker - v26.11

UI COMPONENT TEMPLATE
- A drop zone: drag and drop files, or click (Enter/Space) to open the file dialog.
- Shows the selected files as a list (image preview, name, size, remove button).
- Supports: multiple, accept (type filter), maxSize, maxFiles, directory selection, enabled.
- A low zone (zoneHeight): what does not fit is hidden: first the icon, then the hint, then the description. The title stays.
- Everything is drawn with code (no image files needed). iconSvg: an svg icon of your own (it takes the colors of the
  style); iconFile: a picture (a png, jpg or svg file, a data: address) in its place (it keeps its own colors).
- animated: 1 (off by default): the icon lifts a little under the mouse, and lifts and grows while a file is dragged
  over the zone. Only transform changes. Off when the system asks for reduced motion.
- Style packages: "light" (default; the old name "classic" works too), "dark", "minimal", "minimalDark". Select with styleName. (FilePicker.styles)

IMPORTANT: About the file path
- Browsers do NOT give the real disk path of a file (security rule).
  You get: name, size, type, lastModified and the File object (to read or upload the file).
- In folder selection (directory: 1), "path" is the relative path in the folder. (Ex: "photos/2026/a.jpg")
- In desktop environments (Electron), "path" is the real disk path when the environment provides it. The row shows the
  name; its bubble shows the path.
- A program that has the file dialog of its system and real paths (the Python library):
  onOpenDialog: function (self) {} opens its dialog in the place of the dialog of the page, and it gives what was chosen to
  addFiles([{ name, path, size, type, lastModified, previewAddress }]): plain objects, not File objects.
  previewAddress: a picture for the list (a plain object has no blob to make one from).
  getFileDetails(): the files without their File objects, for a program that keeps them as text.
```

# TagInput (tag-input)

A field of chips for tags, keywords or e-mails, with suggestions, validation and paste splitting.

- file: `_basic/comp/tag-input.js`
- examples: `_basic/examples/tag-input.htm`, `_basic/examples/minimal-theme.htm`

## TagInput

`_basic/comp/tag-input.js` v26.12

Params:

- `key: "0"`
- `width: 320`
- `height: "auto"`
- `tags: []`: ["audio", "guide"]
- `suggestions: []`: ["audio", "fitness", ...] Shown while typing. (Tags that are already added are hidden.)
- `allowCustom: 1`: 0: Only the suggestions can be added.
- `showSuggestionsOnFocus: 0`: 1: The suggestion list opens also when the input is empty.
- `maxSuggestions: 8`
- `maxTags: 0`: 0: No limit
- `minLength: 1`
- `maxLength: 32`
- `lowercase: 0`: 1: "Audio" -> "audio"
- `separators: ","`: Characters that end a tag while typing and when a text is pasted. (Enter always works.)
- `placeholder: "Add a tag..."`
- `emptyText: "No suggestions"`: Suggestion list, when the typed text does not match. (allowCustom: 0)
- `enabled: 1`
- `ariaLabel: "Tags"`
- `validate: function (tag, self)`: Returns an error text, or "" when the tag is ok.
- `onChange: function (self)`: self.getTags()
- `onAdd: function (self, tag)`
- `onRemove: function (self, tag)`
- `onReject: function (self, tag, reason)`: reason: "duplicate", "max", "short", "long", "notAllowed", "invalid" (or the validate() text)
- `messages: { duplicate, max, short, long, notAllowed }`
- `useScrollBar: 1`: basic/scroll-bar.js on a long suggestion list (when it is loaded before). 0: no bar.
- `styleName: "light"`: "light" ("classic": its old name), "modern", "dark", "minimal", "minimalDark" or a name added to TagInput.styles
- `style: { field, fieldHover, fieldFocus, fieldError, input, placeholder, tag, tagHover, tagSelected, tagText, tagRemove, panel, scrollBar, option, optionActive, highlight, empty, message, counter, disabled }`: Light style package (default)

Functions: `getTags()`, `addTag(tag, silent = 0)`, `removeTag(tag, silent = 0)`, `setTags(tags, silent = 0)`, `clear(silent = 0)`, `setSuggestions(suggestions)`, `setEnabled(enabled)`, `setPlaceholder(text)`, `setMaxTags(max)`, `focus()`, `blur()`

Style packages: `light`, `modern`, `dark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
Tag Input - v26.12

UI COMPONENT TEMPLATE
- A field that holds a list of small "chips" (tags, keywords, e-mail addresses, categories...).
- Type a text and press Enter (or a separator like ",") to add a tag. The tags are shown as chips with a remove (x) button.
- Suggestions: a list of known tags is shown under the field while typing. (ArrowUp / ArrowDown, Enter, mouse)
  allowCustom: 0 -> Only the suggestions can be added (Ex: fixed categories).
  A long list scrolls, with the bar of basic/scroll-bar.js (v26.12) when it is loaded before, made the first time it
  scrolls (useScrollBar: 0 -> no bar).
- Rules: unique (case-insensitive), maxTags, minLength / maxLength, lowercase, and a custom validate() function.
  A rejected tag shakes the field, shows the reason under it and calls onReject.
- Paste: "audio, guide; sale" is split into tags with the separators.
- Keyboard: Enter / separator adds. Backspace on an empty input selects the last chip, Backspace again removes it.
  ArrowLeft / ArrowRight move between the chips, Delete removes the selected chip. Escape closes the suggestions.
- Counter: "3 / 5" when there is a maxTags limit.
- Accessibility: The chips have role="listitem" and aria-labels, the suggestion list is a listbox.
- Style packages: "light" (default; the old name "classic" works too), "modern", "dark", "minimal", "minimalDark".
  Select with styleName. (TagInput.styles)
- Everything is drawn with code (no image files needed).

USAGE:
const tags = TagInput({
    width: 320,
    tags: ["audio", "guide"],
    suggestions: ["audio", "fitness", "guide", "sale", "home", "news"],
    maxTags: 5,
    onChange: (self) => println(self.getTags().join(", ")),
});
tags.addTag("sale");            // Returns 1 when added, 0 when rejected. onChange is called.
tags.setTags(["a", "b"], 1);    // silent: onChange is not called
tags.removeTag("a");
TagInput({ allowCustom: 0, suggestions: ["Red", "Green", "Blue"], placeholder: "Pick a color" });
TagInput({ validate: (tag) => (/^\S+@\S+\.\S+$/.test(tag)) ? "" : "Not an e-mail address", placeholder: "Add an e-mail" });
TagInput({ styleName: "dark" });
```

# Stepper (stepper)

Number stepper with decimals, a unit, typed editing and hold-to-repeat buttons. A line around the buttons and a round look (ozden; ozdenDark on a dark page).

- file: `_basic/comp/stepper.js`
- examples: `_basic/examples/stepper.htm`, `_basic/examples/stepper-2.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## Stepper

`_basic/comp/stepper.js` v26.12

Params:

- `key: "0"`
- `width: 150`
- `height: 44`
- `value: 1`
- `minValue: 0`
- `maxValue: 10`
- `step: 1`
- `precision: 0`: Decimals shown and used for rounding. (step: 0.5 -> precision: 1)
- `unitText: ""`: After the value. Ex: " kg" (with the space)
- `editable: 1`: 1: The value can be typed.
- `wrap: 0`: 1: After max comes min, before min comes max.
- `holdToRepeat: 1`: 1: Press and hold a button to change the value continuously.
- `layout: "horizontal"`: "horizontal": [-] value [+], "compact": value [-+] stacked at the right (Only at create time)
- `enabled: 1`
- `ariaLabel: "Value"`
- `valueFormat: function (value, self)`: Text of the value
- `onChange: function (self)`: self.value
- `onMinReached: function (self)`: Called when the value arrives at min
- `onMaxReached: function (self)`: Called when the value arrives at max
- `styleName: "light"`: "light" ("classic": its old name), "modern", "dark", "ozden", "ozdenDark", "minimal", "minimalDark" or a name added to Stepper.styles
- `style: { box, boxFocus, button, value, input, disabled }`: Light style package (default)

Functions: `setValue(value, silent = 0)`, `getValue()`, `increase(steps = 1)`, `decrease(steps = 1)`, `setMinValue(value)`, `setMaxValue(value)`, `setRange(minValue, maxValue)`, `setStep(step)`, `setPrecision(precision)`, `setUnitText(text)`, `setEnabled(enabled)`, `formatNumber(value)`, `focus()`, `refresh()`

Style packages: `light`, `modern`, `dark`, `ozden`, `ozdenDark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
Stepper - v26.12

UI COMPONENT TEMPLATE
- A number stepper: [ − ] value [ + ].
- minValue, maxValue, step and precision (decimals). Ex: 0.5 kg steps, 0.25 hours.
- Unit text after the value ("kg", "%", "pcs") and a valueFormat() for your own text ("1,250").
- Editable: click the value and type a number. Enter or blur applies it, Escape cancels. (editable: 1)
- Press and hold a button: the value keeps changing, faster after a while.
- Keyboard: ArrowUp / ArrowDown one step, PageUp / PageDown ten steps, Home / End min / max.
- wrap: 1 -> After max comes min (Ex: hours 0-23). Otherwise the buttons are disabled at the limits.
- Layout: "horizontal" (buttons at the sides, default) or "compact" (both buttons at the right, stacked).
- Everything is drawn with code (no image files needed). Accessibility: role="spinbutton", aria-valuenow...
- onChange is NOT called when the component is created or when the value is set with silent: 1.
- A line around the buttons: style.button.border and borderColor (0 and "transparent" by default: no line).
- style.button.opacity (1) / disabledOpacity: a button that can / can not be clicked (at min / max). fadeDuration:
  the time of the fade between them (s). 0: at once (the default).
- Style packages: "light" (default; the old name "classic" works too), "modern", "dark", "ozden", "ozdenDark". Select with styleName. (Stepper.styles)
-- "ozden": for a 600 px design. "ozdenDark": ozden on a dark page.
   It is a package of params (basic.js v26.10.27): it also gives the size, 150 x 50.

USAGE:
const qty = Stepper({ value: 1, minValue: 1, maxValue: 10, onChange: (self) => println(self.value) });
qty.setValue(5);                // onChange is called
qty.setValue(5, 1);             // silent
Stepper({ value: 2.5, minValue: 0, maxValue: 20, step: 0.5, precision: 1, unitText: " kg" });
Stepper({ value: 50, minValue: 0, maxValue: 100, step: 5, unitText: "%", editable: 0 });
Stepper({ value: 9, minValue: 0, maxValue: 23, wrap: 1, valueFormat: (value) => String(value).padStart(2, "0") + ":00" });
Stepper({ layout: "compact", width: 140 });
Stepper({ style: { button: { border: 1, borderColor: Black(0.3) } } }); // A line around the buttons
Stepper({ styleName: "ozden", value: 1, minValue: 1, maxValue: 10 });
```

# SliderField (slider-field)

A slider in the shape of a field: the label at the left, the value at the right, step dots, drag, click to jump and typed editing. The ozden look: a cyan fill with a white knob that never cuts a text.

- file: `_basic/comp/slider-field.js`
- examples: `_basic/examples/slider-field.htm`, `_basic/examples/slider-field-ozden.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## SliderField

`_basic/comp/slider-field.js` v26.12

Params:

- `key: "0"`
- `width: 320`
- `height: 44`
- `labelText: ""`: Text at the left. Ex: "Width"
- `value: 0`
- `minValue: 0`
- `maxValue: 10`
- `step: 1`
- `precision: "auto"`: Decimals shown and used for rounding. "auto": the decimals of the step (0.25 -> 2)
- `unitText: ""`: After the value. Ex: "px", " kg" (with the space)
- `editable: 1`: 1: A click on the value opens the typing.
- `showTicks: 1`: 1: Dots for the steps in the empty part.
- `maxTicks: 30`: More steps than this -> fewer dots
- `enabled: 1`
- `ariaLabel: "Value"`: Used when labelText is empty
- `valueFormat: function (value, self)`: Text of the value
- `onChange: function (self)`: self.value (also while dragging)
- `onChangeEnd: function (self)`: After a drag, a key step or a typed value
- `styleName: "light"`: "light" ("classic": its old name), "dark", "modern", "ozden", "minimal", "minimalDark" or a name added to SliderField.styles
- `style: { box, boxFocus, fill, handle, tick, label, value, input, disabled }`: The base of every package (a light gray field with a gray fill): a package changes only some keys

Functions: `setValue(value, silent = 0)`, `getValue()`, `increase(steps = 1)`, `decrease(steps = 1)`, `setRange(min, max)`, `setMinValue(min)`, `setMaxValue(max)`, `setStep(step)`, `setPrecision(precision)`, `setLabelText(text)`, `setUnitText(text)`, `setShowTicks(showTicks)`, `setEnabled(enabled)`, `formatNumber(value)`, `focus()`, `refresh()`

Style packages: `light`, `dark`, `ozden`, `modern`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
SliderField - v26.12

UI COMPONENT TEMPLATE
- A slider in the shape of a field: [ Width  |  ·  ·  ·  ·  ·     3 ]
  The label is at the left, the value at the right, the filled part ends with a small handle,
  and the dots in the empty part show the steps. (Like the property sliders of design tools.)
- Drag anywhere on the field, or click a point to jump there. A click on the value opens the typing (editable: 1).
- minValue, maxValue, step and precision (decimals, "auto": from the step). Unit text after the value ("px", "%")
  and a valueFormat() for your own text.
- Keyboard: ArrowRight / ArrowUp one step, ArrowLeft / ArrowDown one step back, PageUp / PageDown ten steps,
  Home / End min / max, Enter (or a digit) starts the typing, Escape cancels it.
- Step dots: one dot for each step, up to maxTicks and as many as there is room for (tick.minSpace; then fewer dots
  that divide the range evenly). Dots under the fill, the label or the value are hidden. showTicks: 0 hides them all.
- Width can be a percent ("100%"): the view is updated with box.onResize (basic.js removes it with the box).
- onChange is called while dragging (every new value), onChangeEnd when the change is finished
  (the drag is released, a key step, a typed value). Neither is called at create time or with silent: 1.
- Everything is drawn with code (no image files needed). Accessibility: role="slider", aria-valuenow...
- Style packages: "light" (default; the old name "classic" works too) and "dark" (the light and dark look of the kit:
  a quiet gray field, a fill in a tint of the accent, the handle and the focus in the accent: _designs/slider-field.htm),
  "modern", "ozden", "minimal", "minimalDark".
  Select with styleName. (SliderField.styles)
  "ozden" (a more usable look for general use), in the colors of SmartButton: a cyan fill with
  an edge and a white knob, a focus ring. Its sample: _basic/examples/slider-field-ozden.htm.
- The handle never crosses a text (style.fill.aroundLabel and beforeValue, 1 by default): at min the fill holds the
  label (and the handle stands 6 px after it), at max it ends before the value; the handle is always seen. 0: the
  handle can go under them (it hides there).
- Not the same as _basic/comp/slider.js (Slider: a track with a round thumb). THE SLIDER OF NEW PAGES is Slider "round";
  SliderField is the parallel design, for a page that asks for its shape.

USAGE:
const sfWidth = SliderField({ labelText: "Width", value: 3, minValue: 0, maxValue: 10, onChange: (self) => println(self.value) });
sfWidth.setValue(5);                // onChange and onChangeEnd are called
sfWidth.setValue(5, 1);             // silent
SliderField({ labelText: "Opacity", value: 80, minValue: 0, maxValue: 100, step: 5, unitText: "%" });
SliderField({ labelText: "Scale", value: 1.5, minValue: 0.5, maxValue: 3, step: 0.1 }); // precision "auto" -> 1 decimal
SliderField({ labelText: "Blur", width: "100%", valueFormat: (value) => (value === 0) ? "Off" : value + " px" });
SliderField({ styleName: "ozden", labelText: "Volume", value: 60, minValue: 0, maxValue: 100, unitText: "%" });
SliderField({ styleName: "ozden", labelText: "Speed", style: { fill: { color: "#7BC362", hoverColor: "#70B756", activeColor: "#67AD4D" } } }); // the green of SmartButton
```

# PropertyPanel (property-panel)

A design tool style property inspector at the right side, built from a JSON: numbers, selects, segmented buttons, toggles and constraints, with change events.

- file: `_basic/comp/property-panel.js`
- uses when loaded: `_basic/comp/context-menu.js` (the menu of a color, with its submenu)
- examples: `_basic/examples/property-panel.htm`

## PropertyPanel

`_basic/comp/property-panel.js` v26.12

Params:

- `key: "0"`
- `width: 240`
- `data: {}`: tabs, activeTab, headerTitle, headerItem, title, titleActions, sections, footer, empty (See the USAGE above)
- `opened: 1`: 1: Open at create time.
- `onChange: function (self, change)`: Every change: { kind, key, value, oldValue, item, sectionKey }
- `palettes: null`: The color groups of the color picker: [{ key, name, colors, canAdd, emptyText }] or function (panel) -> that
- `recentColorsKey: ""`: The recent colors of the color picker are kept in basic.storage with this key. "": only until the page closes.
- `pickColor: null`: function (panel, done): the eyedropper where the browser has none (VS Code, Safari, Firefox): the page
- `style: { panel, grid, text, sectionTitle, tab, field, segmented, button, accent, menu, constraints, alignGrid, textarea, colorPicker, empty, swatch, scrollBar }`: lets the user pick a color itself and calls done("#RRGGBB") (done("") : nothing was picked)

Functions: `setData(data)`, `getData()`, `getValues()`, `getValue(key)`, `setValue(key, value, silent = 0)`, `openColorPickerFor(request)`, `buildColorStrip(request)`, `isColorPickerOpen()`, `closeColorPicker()`, `isPopupElement(element)`, `setValues(values, silent = 0)`, `setEnabled(key, enabled)`, `setItemVisible(key, visible)`, `getItem(key)`, `setTitle(text)`, `setActiveTab(key, silent = 0)`, `listen(fn)`, `open()`, `close()`, `toggle()`

## Notes of its source

```text
PropertyPanel - v26.12

UI COMPONENT TEMPLATE
- A property inspector at the right side of the screen, like the "Design" panel of design tools.
  Full height, 240 px wide (width), in the dark look of the kit: its warm dark, fields with a thin line, the
  accent #65A293, the titles of the sections in small capitals and a line under the chosen tab (style.tab.look:
  "pill" puts a field behind it; style.sectionTitle.uppercase: 0 writes the titles as they are).
- Built from a JSON (data): header tabs, a title with action icons, and sections of items.
  footer: one more section, fixed at the bottom (out of the scrolling part). Ex: a note field.
  A section with mark: 1 has a line in the accent color at its left (style.panel.markWidth): a place the eye
  finds again (Ex: Size and Position). WHY a line: a lighter background is too weak, an inverted one too strong.
  headerTitle: a name at the left of the header; the tabs and the headerItem come next to it.
  empty: { icon, title, text, hints: [{ keys, text }] } -> a page in the middle in place of the sections
  (Ex: nothing is selected).
  Each item has a type, a key, a value and its own settings. Every item type is a small object
  built by its own function (see *** ITEM TYPES):
    number     -> [X  396]  prefix text or icon (drag the prefix to change the value; prefixWidth for a word), unit, min, max, step, autoText
                  prefixClick: a click on the prefix (not a drag) gives this value, like a pick of the menu of a combo;
                  the prefix lights up under the mouse (Ex: "Left" -> the value "__side:right")
                  parseText(text): a text that is not a plain number goes to it; it returns the value ("100%", "auto")
                  or undefined (the old value comes back). A text value is shown as it is.
                  commaIsList: 1 -> a comma separates values ("12,0" goes to parseText as a list), it is not a decimal comma.
                  textToNumber(value): the number of a text value, to drag or step it (Ex: "100%" -> its width in px).
                  button: { icon, hint } -> [P  14, 10  ▢] a small button at the end of the field (also of a text). Its
                  click sends { kind: "action", key, value: "button", field } (field: the field, Ex: to open an editor
                  of the value at its height). So do a click on the prefix (not a drag; without prefixClick) and Alt+Down.
    text       -> [ name ]  a text field
    textarea   -> a text of more lines (rows: 2). caption: the first line of the placeholder (it goes while writing). Saved on blur or Cmd/Ctrl+Enter.
    select     -> [ Left ⌄]  a menu of options, optional icon, look: "plain" (no background)
    combo      -> [16  | ⌄]  a number field and a menu of preset values
    segmented  -> [≡|≡|≡]  icon or text buttons. With a value: one is selected. Without: action buttons.
    iconButton -> [◎]  an action, or a toggle (toggle: 1, value true/false)
    constraints-> Horizontal and vertical selects and the constraints diagram. value: { horizontal, vertical }
    alignGrid  -> a 3x3 grid of the places of the content (the align of a group). value: "left top", "center"...
    color      -> [■ #3871E0 | 100%]  a swatch, the color text and its opacity. A click on the swatch opens the
                  color picker (at the left of the panel): saturation / brightness, hue, opacity, the eyedropper (the browser's, or pickColor of the page)
                  (Chrome), the color text, and the color groups (palettes) under them.
                  palettes (a param of the panel): [{ key, name, colors, canAdd, emptyText }] or function (panel) -> that.
                  colors: ["#FFFFFF", { value: "var(--color-primary)", color: "#3871E0", hint: "Primary" }, ...]
                  canAdd: 1 -> an editable group: a + button adds the current color: change { kind: "addColor", key: palette key, value };
                  its colors are put in order by dragging: { kind: "orderColors", key, value: [the values in the new order] }.
                  A right click on a color: "Copy to ›" an editable group (they open at its side; addColor), "Delete" from an editable group
                  ({ kind: "removeColor", key, value }) or from Recent. A color with fixed: 1 is not moved (it can be deleted).
                  presets (of the item, old): shown as the first palette, "Presets".
                  Also: the color before / now (a click on "before" goes back), HEX / RGB / HSL text, and the
                  recent colors (recentColorsKey: kept in basic.storage).
                  The ticks before "Recent" and the group name: their colors are shown under every color field of
                  the panel (Recent | the selected group, two rows, "+N" shows the others); a click on one gives it to
                  the field, a right click opens the same menu (Copy to, Delete; a ContextMenu with a submenu when
                  _basic/comp/context-menu.js is loaded). Kept with recentColorsKey.
- Items of a row: put them in an array. span: 1 (one column), 2 (two columns), "full", or a width in px (a
  number over 2: Ex: a switch of 100 and a field of 108 fill a row with the gap). An iconButton takes the
  small last column. label: the caption above the item.
- Listen to every change from outside: onChange(panel, change) or panel.listen(fn): fn(panel, change) (returns a remover).
  change = { kind: "value" | "action" | "tab" | "addColor" | "removeColor" | "orderColors", key, value, oldValue, item, sectionKey }
  The panel keeps the values: getValues(), getValue(key), getData() (the JSON with the current values).
- openColorPickerFor(request): the same color picker (its groups, its recent colors) for a color that is not an item of
  the panel. Ex: a parameter of a component, a cell of a table. The title of the picker moves it (a double click on it: back).
- buildColorStrip(request): the colors under a color field (the ticks of the picker) for such a color.
- setValue(key, value, silent) changes an item from outside (Ex: another object was selected).
- It is always created on the page (whatever container is open) and opened at the right side.
  open() / close() / toggle() slide it. (Not show / hide: those are basic.js methods.)
- The menus (select, combo) are created on the page and removed with the panel.

USAGE:
const panel = PropertyPanel({
    data: {
        tabs: [{ key: "properties", text: "Properties" }, { key: "events", text: "Events" }],
        activeTab: "properties",
        title: "Label",
        sections: [
            { key: "position", title: "Position", items: [
                [{ key: "x", type: "number", label: "Position", prefix: "X", value: 396 },
                 { key: "y", type: "number", prefix: "Y", value: 668 }],
                { key: "rotation", type: "number", label: "Rotation", icon: "angle", value: 0, unit: "°" },
            ] },
        ],
    },
    onChange: function (self, change) { println(change.key + " = " + change.value); },
});
panel.setValue("x", 400, 1);        // silent
panel.getValues();                  // { x: 400, y: 668, rotation: 0 }
```

# LabelEditor (label-editor)

An object based editor: add labels, change their properties in a side panel, save the styles with a name and apply them to other labels.

- file: `_basic/comp/label-editor.js`
- needs: `_basic/comp/side-panel.js`, `_basic/comp/stepper.js`, `_basic/comp/color-picker.js`, `_basic/comp/tabs.js`, `_basic/comp/check-box.js`
- examples: `_basic/examples/label-editor.htm`

## LabelEditor

`_basic/comp/label-editor.js` v26.09

Params:

- `key: "0"`
- `width: 860`
- `height: 540`
- `labels: []`: Start labels: [{ text, fontSize, ... , styleName }]
- `savedStyles: []`: Start styles: [{ name, props: { fontSize, textColor, ... } }] (storageKey wins when it has data)
- `storageKey: ""`: "": the saved styles are not kept. Ex: "label-editor-styles"
- `newLabel: { text, fontSize, textColor, color, bold, italic,… }`: Properties of a new label
- `colorPalette: [ // The colors of the color pickers in the pan…`: The colors of the color pickers in the panel
- `panelWidth: 340`
- `useScrollBar: 1`
- `texts: { title, addButton, empty, panelTitle, text, font… }`
- `onChange: function (self)`: The labels changed. self.getLabels()
- `onSelect: function (self, index)`: index: -1 when nothing is selected
- `onStylesChange: function (self)`: The saved styles changed. self.getSavedStyles()
- `styleName: "light"`: "light" ("classic": its old name), "dark" or a name added to LabelEditor.styles
- `style: { box, header, list, selection, button, secondaryButton, panel, input, chip, sidePanelStyleName, stepperStyleName, tabsStyleName, checkBoxStyleName, selectColorStyleName, sidePanelStyle, stepperStyle, tabsStyle, checkBoxStyle, selectColorStyle, scrollBar }`: Light style package (default)

Functions: `addLabel(props = {}, select = 0)`, `removeLabel(index)`, `duplicateLabel(index)`, `moveLabel(fromIndex, toIndex)`, `selectLabel(index)`, `getSelectedIndex()`, `getLabels()`, `setLabels(list)`, `saveStyle(name, index = -1)`, `applyStyle(name, index = -1)`, `removeStyle(name)`, `getSavedStyles()`, `setSavedStyles(list)`, `refresh()`

Style packages: `light`, `dark`, `classic`

## Notes of its source

```text
LabelEditor - v26.09

UI COMPONENT TEMPLATE
- An object based editor for labels.
- "Add label" adds a label to the list. The labels are stacked one under the other.
- Click a label: the properties panel opens at the right side of the screen (full height, SidePanel).
  Text, font size, bold, italic, alignment, width (auto / full), text color, background, padding,
  corner radius and border are changed there. The panel has no backdrop: another label can be
  clicked while it is open.
- The panel is made of components: SidePanel, Stepper, ColorPicker, Tabs (pill), CheckBox and the
  Input / Button of basic.js.
- Saved styles: give the properties of a label a name and save them. Click a saved style to apply it
  to the selected label. The chips show a preview of each style.
- A style is linked: saving a style again with the same name updates every label that uses it.
  A label that was changed after its style was applied shows "(changed)" in the panel.
- storageKey: "..." -> The saved styles are kept in basic.storage (localStorage) and loaded next time.
- Keyboard: Tab to a label, Enter / Space selects it, Delete removes it, Escape closes the panel.
- getLabels() / setLabels() give and take plain objects, to save the work or to draw it somewhere else.
- The label texts are shown as plain text (not HTML).
- Style packages: "light" (default; the old name "classic" works too), "dark". Select with styleName. (LabelEditor.styles)

NEEDS: basic.js v26.10.27 (its "dark" package is a package of params).
NEEDS (load them before this file):
_basic/comp/side-panel.js, _basic/comp/stepper.js, _basic/comp/color-picker.js, _basic/comp/tabs.js, _basic/comp/check-box.js

USAGE:
const editor = LabelEditor({
    width: 860,
    height: 540,
    storageKey: "my-label-styles",
    onChange: function (self) { println(self.getLabels()); },
});
editor.addLabel({ text: "Monthly report", fontSize: 26, bold: 1 });
editor.saveStyle("Title", 0);            // The style of label 0 is saved as "Title"
editor.addLabel({ text: "Sales" });
editor.applyStyle("Title", 1);           // Label 1 gets the "Title" style
editor.getLabels();                      // [{ text, fontSize, textColor, color, bold, italic, textAlign, fullWidth, padding, round, border, borderColor, styleName }, ...]
editor.remove();                         // Also removes its panel from the page.
```

# RichTextEditor (rich-text-editor)

A simple rich text editor with a toolbar (bold, headings, lists, quote, link, undo), cleaned HTML output and a character limit.

- file: `_basic/comp/rich-text-editor.js`
- examples: `_basic/examples/rich-text-editor.htm`

## RichTextEditor

`_basic/comp/rich-text-editor.js` v26.09

Params:

- `key: "0"`
- `width: 560`
- `height: 300`
- `htmlText: ""`: Start content (HTML, it is cleaned)
- `placeholder: "Write something..."`
- `tools: ["bold", "italic", "underline", "strike", "|",…`
- `pasteAs: "clean"`: "clean": keeps the allowed formats, "text": plain text
- `maxLength: 0`: Characters of the text. 0: no limit
- `showCounter: 0`: 1: "120 / 500" (or "120 characters") at the bottom right
- `readOnly: 0`
- `enabled: 1`
- `spellCheck: 1`
- `useScrollBar: 1`: basic/scroll-bar.js for the writing area. 0: the scrollbar of the browser.
- `ariaLabel: "Text editor"`
- `texts: { bold, italic, underline, strike, h2, h3, ul, ol… }`
- `onChange: function (self)`: self.getHtmlText(), self.getText()
- `onFocus: function (self)`
- `onBlur: function (self)`
- `styleName: "light"`: "light" ("classic": its old name), "modern", "dark" or a name added to RichTextEditor.styles
- `style: { box, boxFocus, toolbar, button, separator, content, linkBar, counter, disabled, scrollBar }`: Light style package (default)

Functions: `getHtmlText()`, `setHtmlText(html)`, `getText()`, `getLength()`, `isEmpty()`, `clear()`, `insertText(text)`, `insertHtml(html)`, `runTool(name)`, `focus()`, `focusEnd()`, `setPlaceholder(text)`, `setMaxLength(maxLength)`, `setReadOnly(readOnly)`, `setEnabled(enabled)`, `refresh()`

Style packages: `light`, `modern`, `dark`, `classic`

## Notes of its source

```text
RichTextEditor - v26.09

UI COMPONENT TEMPLATE
- A simple rich text editor: a toolbar and a writing area.
- Tools: bold, italic, underline, strike, heading (h2, h3), bullet / numbered list, quote, link,
  clear formatting, undo, redo. Choose them and their order with "tools" ("|" is a separator).
- The toolbar shows the format at the cursor (Ex: B is pressed inside bold text).
- Link: the link bar opens under the toolbar (no browser prompt). Ctrl / Cmd + K opens it too.
- Keyboard: Ctrl / Cmd + B, I, U (the browser), Ctrl / Cmd + Z undo. Tab leaves the editor (accessibility).
- Paste: "clean" (default) keeps only the allowed tags (the formats of the toolbar), "text" pastes plain text.
- getHtmlText() is always cleaned: only b, strong, i, em, u, s, strike, del, h2, h3, p, div, br, ul, ol, li,
  blockquote and a (href: http, https, mailto, tel or a relative address). No scripts, styles or events.
  setHtmlText() cleans its input the same way before it is shown.
- maxLength (characters of the text, 0: no limit) and a counter at the bottom right (showCounter: 1).
- placeholder, readOnly, enabled. height: the whole editor. The writing area scrolls with
  basic/scroll-bar.js (if it is loaded).
- onChange(self) is called while the user writes. It is NOT called when the component is created or by setHtmlText().
- Everything is drawn with code (no image files needed).
- Style packages: "light" (default; the old name "classic" works too), "modern", "dark". Select with styleName. (RichTextEditor.styles)

USAGE:
const editor = RichTextEditor({
    width: 560,
    height: 300,
    placeholder: "Write the product description...",
    onChange: function (self) { println(self.getHtmlText()); },
});
editor.setHtmlText("<p>Hello <b>world</b></p>");
editor.getHtmlText();   // "<p>Hello <b>world</b></p>"
editor.getText();       // "Hello world"
editor.isEmpty();       // 0
RichTextEditor({ tools: ["bold", "italic", "|", "ul", "ol"], maxLength: 500, showCounter: 1 });
RichTextEditor({ styleName: "dark", pasteAs: "text" });
```

# SortableList (sortable-list)

A list whose order is changed by drag and drop, the keyboard or up / down buttons, with locked rows.

- file: `_basic/comp/sortable-list.js`
- examples: `_basic/examples/sortable-list.htm`, `_basic/examples/gallery-styled.htm`

## SortableList

`_basic/comp/sortable-list.js` v26.12

Params:

- `key: "0"`
- `width: 340`
- `height: 320`: "auto": grows with the rows (no scrolling)
- `items: []`: Strings or { key, text, description, locked } (style.desc is the look of the description)
- `dragBy: "handle"`: "handle": drag by the grip at the left, "row": drag by the whole row (touch: the list then scrolls only by the scroll bar)
- `showHandle: 1`: The grip at the left. (dragBy: "row" can hide it)
- `showNumbers: 1`: Position numbers
- `showButtons: 0`: Up / down buttons
- `removable: 0`: A remove button and the Delete key
- `enabled: 1`
- `rowGap: 6`: Space between the rows
- `emptyText: "No items"`
- `useScrollBar: 1`: basic/scroll-bar.js. 0: the scrollbar of the browser.
- `ariaLabel: "Sortable list"`
- `createItemView: null`: function (item, index, self) { ... } Objects created here go into the content group of the row.
- `texts: { handle, moveUp, moveDown, remove, locked, grabb… }`
- `onChange: function (self, item, fromIndex, toIndex)`: self.getItems() for the new order
- `onRemove: function (self, item, index)`
- `onItemClick: function (self, item, index)`
- `onDragStart: function (self, item, index)`
- `onDragEnd: function (self, item, index)`: index: the new position
- `styleName: "light"`: "light" ("classic": its old name), "modern", "dark" or a name added to SortableList.styles
- `style: { box, row, rowFocus, rowDragging, rowLocked, handle, number, text, desc, button, empty, disabled, scrollBar }`: Light style package (default)

Functions: `setItems(items)`, `getItems()`, `getKeys()`, `getIndexByKey(key)`, `moveItem(fromIndex, toIndex, silent = 0)`, `moveUp(index)`, `moveDown(index)`, `addItem(item, index = -1)`, `removeItem(index, silent = 0)`, `setEnabled(enabled)`, `focusItem(index = 0)`, `refresh()`

Style packages: `light`, `modern`, `dark`, `classic`

## Notes of its source

```text
SortableList - v26.12

UI COMPONENT TEMPLATE
- A list whose order can be changed.
- Items: strings or objects { key, text, description, locked }. getItems() / getKeys() give the new order.
- Mouse and touch: drag the handle (dragBy: "handle", default) or the whole row (dragBy: "row").
  The other rows slide out of the way. Near the top / bottom edge the list scrolls by itself.
- Keyboard: ArrowUp / ArrowDown move the focus. Space or Enter grabs the row, the arrow keys move it,
  Space / Enter drops it, Escape puts it back. Alt (or Ctrl) + ArrowUp / ArrowDown moves the row at once.
  Screen readers hear the moves (aria-live). Texts are in "texts" (English by default).
- showButtons: 1 -> Up / down buttons on every row. removable: 1 -> A remove (x) button (and the Delete key).
- locked: 1 on an item -> It does not move and the other rows can not pass it (Ex: a fixed first row).
- showNumbers: 1 -> The position number (1, 2, 3...) at the left of the row.
- createItemView(item, index, self) -> Draw your own row content (instead of the text and the description).
- height: "auto" -> The list grows with its rows. Otherwise it scrolls with basic/scroll-bar.js (if it is loaded).
- onChange(self, item, fromIndex, toIndex) is NOT called when the component is created,
  by setItems() or by the silent: 1 parameter.
- Everything is drawn with code (no image files needed).
- Style packages: "light" (default; the old name "classic" works too), "modern", "dark". Select with styleName. (SortableList.styles)

USAGE:
const list = SortableList({
    width: 360,
    height: 320,
    items: ["Sales", "Stock", "Collections", "Branches"],
    onChange: function (self, item, fromIndex, toIndex) { println(self.getKeys()); },
});
list.getItems();                          // Items in the new order (the same objects / strings you gave)
list.moveItem(0, 2);                      // onChange is called
list.addItem({ key: "hr", text: "Staff", description: "Headcount by department" });
list.removeItem(1);
SortableList({ items: [{ key: "home", text: "Home", locked: 1 }, "Orders", "Reports"], showButtons: 1, removable: 1 });
SortableList({ height: "auto", dragBy: "row", showNumbers: 0, styleName: "modern" });
```

# CodeEditor (code-editor)

A text editor for code: line numbers, colors for Python, JavaScript, Go, Ruby, JSON, HTML, CSS, SQL and Bash, indent keys, code completion (your items, the columns of a table after a dot, the keywords), and a file of 100000 lines stays fast. Light, dark and minimal themes.

- file: `_basic/comp/code-editor.js`
- examples: `_basic/examples/code-editor.htm`, `_basic/examples/code-editor-2.htm`, `_basic/examples/code-editor-3-sql-completion.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## CodeEditor

`_basic/comp/code-editor.js` v26.12

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: 320`
- `value: ""`: The text
- `language: "text"`: A name of CodeEditor.languages
- `tabSize: 4`: The spaces of one level
- `readOnly: 0`
- `showLineNumbers: 1`
- `placeholder: ""`
- `changeDelay: 0`: ms: onChange waits for the typing to rest
- `ariaLabel: "Code"`
- `completionItems: []`: Code completion: [{ text, kind, description, parent }] (Ex: the tables and the columns of a database)
- `completeKeywords: 1`: The keywords of the language are in the list too, after the items
- `completeWhileTyping: 1`: The list opens by itself while typing. 0: only with Ctrl + Space
- `minCompletionLetters: 2`: The letters of a word that open it while typing
- `onChange: function (self)`: self.value changed. (Not at create time, not with silent: 1)
- `onCursorChange: function (self)`: self.cursorLine, self.cursorColumn (from 1)
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark" or a name added to CodeEditor.styles
- `style: { box, text, gutter, activeLine, selection, placeholder, scrollBar, completionList, completionRow, completionActive, completionMatch, completionNote, kinds }`: Light style package (default)

Functions: `setValue(value, silent = 0)`, `getValue()`, `insertText(text)`, `getSelectedText()`, `setLanguage(language)`, `setReadOnly(value)`, `setShowLineNumbers(value)`, `setTabSize(size)`, `goToLine(lineNumber)`, `focusEditor()`, `setTheme(styleName)`, `setCompletionItems(items)`, `openCompletion()`, `closeCompletion()`, `isCompletionOpen()`

Style packages: `light`, `dark`, `minimal`, `minimalDark`

Of the component: `CodeEditor.colorHtml(text, language = "text", styleName = "light")`

## Notes of its source

```text
CodeEditor - v26.12

UI COMPONENT
- A text editor for code: line numbers, colors by language, the line of the cursor. A long line does not wrap: the
  view scrolls sideways.
- Languages: "python", "javascript", "go", "ruby", "json", "html", "css", "sql", "bash", "text". CodeEditor.languages
  takes your own.
- The typing is the <textarea> of the browser: selection, copy, paste, undo and the input of every language work as
  they do everywhere. The colors are drawn behind it, only for the lines that are seen, so a file of 100000 lines stays
  fast.
- Keys: Tab and Shift + Tab indent (also many lines), Enter keeps the indent of its line (one more after ":" in Python,
  after "{", "[" or "(" in the others), Backspace in the indent goes back one level, Ctrl (or Cmd) + / comments the
  lines out. Undo takes all of them back. Escape, then Tab leaves the editor (for a keyboard user).
- changeDelay (ms): onChange waits for the typing to rest (for a big text sent to another place).
- Code completion (v26.12): a list under the line of the caret (over it when there is no room under it).
  completionItems: [{ text, kind, description, parent }]: text goes in place of the word; kind ("table", "column",
  "function"...) and description are faint at its side; an item with a parent is offered only right after "parent."
  (the columns of a table), never for a plain word. The keywords of the language come after the items
  (completeKeywords: 0: not them). It opens by itself after minCompletionLetters letters of a word and right after a
  "." (completeWhileTyping: 0: only with Ctrl + Space); Ctrl + Space opens it any time (no letters: all of the place).
  The typed letters narrow it: the items that start with them first, then the ones that hold them. Up and Down choose,
  Enter or Tab put the item in place of the whole word, in the case of the item (one step of undo); Escape, a click
  outside, the caret out of the word, the wheel or setValue close it. An item that is already the word as it is leaves
  Enter and Tab their own work. In a language that ignores case (sql), a keyword takes the case of the typed letters:
  "SEL" gives "SELECT". A read only editor has no list. The focus stays in the editor (aria-activedescendant).
  The list is made on the page the first time it opens (over a Dialog that holds the editor) and goes with the editor.
  Its look: the keys completionList, completionRow, completionActive, completionMatch, completionNote of the style.
- Style packages: "light" (default), "dark", "minimal", "minimalDark" (the minimal theme, _designs/minimal-theme.htm).
  Select with styleName (CodeEditor.styles), or later with setTheme().
- CodeEditor.colorHtml(text, language, styleName): the same colors without an editor, as HTML for a Label (its parts
  escaped): a short code that is only read and must wrap (an editor keeps a long line on one line and has a height of
  its own). The text without a kind takes the color of the Label.

USAGE:
const editor = CodeEditor({
    width: 600, height: 400,
    language: "python",
    value: "def hello():\n    print('Hello')\n",
    onChange: function (self) { println(self.value.length); },
    onCursorChange: function (self) { println(self.cursorLine + ":" + self.cursorColumn); },
});
editor.setValue("x = 1\n");        // onChange is called; setValue(text, 1): silent. Undo starts again.
editor.getValue();                 // the text now (self.value too)
editor.insertText("print(x)");     // at the cursor; undo takes it back
editor.getSelectedText();
editor.setLanguage("javascript");
editor.setReadOnly(1);
editor.setShowLineNumbers(0);
editor.setTabSize(2);
editor.goToLine(120);
editor.focusEditor();
editor.setTheme("dark");
CodeEditor({ styleName: "dark", placeholder: "Write here", changeDelay: 150 });

CODE COMPLETION:
const sqlEditor = CodeEditor({ language: "sql", completionItems: [
    { text: "customers", kind: "table" },
    { text: "email", kind: "column", description: "varchar(120)", parent: "customers" }, // after "customers."
    { text: "COUNT", kind: "function" },
] });
sqlEditor.setCompletionItems(items);  // a new list (the open list follows it)
sqlEditor.openCompletion();           // as Ctrl + Space. closeCompletion(), isCompletionOpen()

A NEW LANGUAGE:
CodeEditor.languages.toml = { lineComment: "#", strings: ['"""', '"', "'"], multiLineStrings: ['"""'], keywords: ["true", "false"], propertyWords: 1 };
Its keys: lineComment, blockComment: [start, end], strings (the longest first), multiLineStrings, keywords, builtins,
ignoreCase: 1, callWords: 1 (a word before "(" is a function), propertyWords: 1 (a word before ":" is a property),
propertyStrings: 1 (a string before ":" is a property), decorators: "@", variables: "$", indentAfter: ":" (the letters
at the end of a line that open one more level). tokenize: function (text, state): your own, instead of all of them:
returns { parts: [[kind, text], ...], state }. kind: "keyword", "string", "number", "comment", "builtin", "function",
"property", "tag", "attribute", "variable", "" (plain). state goes to the next line.
```

# TextField (text-field)

Labeled text field with an icon, a unit, hints and validation; the base of EmailField, PasswordField and the other fields.

- file: `_basic/comp/text-field.js`
- needs: `_basic/comp/tooltip.js`
- examples: `_basic/examples/text-field-8-light-dark.htm`, `_basic/examples/text-field.htm`, `_basic/examples/text-field-2.htm`, `_basic/examples/text-field-3-style.htm`, `_basic/examples/text-field-4-custom-unit.htm`, `_basic/examples/text-field-5-warning-icon.htm`, `_basic/examples/text-field-6-modern-dark.htm`, `_basic/examples/text-field-7-modern.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## TextField

`_basic/comp/text-field.js` v26.12

Params:

- `key: "0"`
- `styleName: "light"`: "light", "dark", "modern" ("classic": its old name), "modernDark", "ozden", "ozdenDark", "minimal", "minimalDark" or a name added to TextField.styles
- `type: "text"`
- `width: 350`
- `height: "auto"`
- `leftPadding: 20`
- `rightPadding: 60`
- `titleFontSize: 16`: THE SIZES (the minimal packages make them small)
- `inputFontSize: 20`
- `inputHeight: 40`: px: the row of the text
- `fieldPadding: 14`: px: over and under the title and the text (titlePosition "inside")
- `descriptionFontSize: 14`
- `titlePosition: "inside"`: "inside": the title in the field, over the text. "above": the title over the field (the field is only the row of the text). (Only at create time)
- `titleGap: 4`: px between the title and the field (titlePosition "above")
- `titleText: "INPUT NAME"`
- `placeholder: "input value"`
- `value: ""`
- `maxLength: 30`: 0: no limit (as TextAreaField)
- `showDescription: 0`
- `descriptionText: ""`
- `allowHtml: 0`: 1: titleText, descriptionText and unitText are HTML (only for your own texts)
- `backgroundColor: "#F6F6F6"`
- `focusBackgroundColor: "#F3F4E0"`
- `hoverBackgroundColor: ""`: the field under the mouse (not while it is selected). "": no change
- `lineColor: "#373836"`
- `focusLineColor: "#65A293"`
- `backBorderColor: Black(0)`
- `focusBackBorderColor: Black(0)`
- `hoverBackBorderColor: ""`: the edge under the mouse (not while it is selected). "": no change
- `backBorderTopRound: 2`
- `backBorderBottomRound: 0`
- `titleTextColor: "#555555"`
- `titleBold: 0`: 1: the title in bold (opensans-bold)
- `titleLetterSpacing: ""`: "": normal. Ex: "0.06em"
- `inputTextColor: "#373836"`
- `inputColorScheme: ""`: "": the page's. "dark": the autofill colors of the browser stay dark (on a dark field)
- `placeholderColor: ""`: "": the color of the browser
- `descriptionTextColor: "#999999"`
- `warningBallBorderColor: "#373836"`
- `required: 0`
- `requiredText: "Required"`
- `requiredColor: "white"`
- `warningText: "Invalid value format"`
- `warningColor: "#E5885E"`
- `animatedWarningBall: 1`
- `warningBallType: "color"`: "color": colored ball, "icon": icon image
- `warningBallSize: 16`: px: the colored ball (warningBallType "color")
- `warningBallBorder: 2`: px: the edge of the colored ball (warningBallBorderColor)
- `warningBorderColor: ""`: the edge of the field while it shows a warning (not while typing). "": no change
- `warningIconSize: 20`
- `requiredIconFile: ""`: image path or data URI. "": built-in icon
- `warningIconFile: ""`: image path or data URI. "": built-in icon
- `requiredIconColor: "#373836"`: built-in required icon color (built-in warning icon uses warningColor)
- `tooltipStyle: { color, hintColor, textColor, border, borderColo… }`: The tooltip of the warning ball (required / warning text), and of the buttons of the field (the show password button of PasswordField)
- `selectStyle: { color, round, spacing, invertIconColor, listBac… }`: The select inside the field (the protocol of UrlField, a TinySelect) and its open list WHY a ground a little darker than the field (in every package but minimal): it shows that there is something to choose, and the space at the start of the select sits right on it (with no ground it looked pushed in).
- `showLeftBox: 0`
- `showRightBox: 0`
- `showUnit: 0`
- `createInput: 1`
- `unitText: ""`
- `unitStyle: { padding, color, textColor, round, fontSize }`
- `onFocus: function (self)`
- `onBlur: function (self)`
- `onChange: function (self)`: the user changed the text (not at create time, not by setValue())

Functions: `applyFormattedValueToInput(value)`, `checkIfInputIsRequiredAndEmpty()`, `isValid()`, `checkInputValue()`, `showWarningIfNotValid(isValid)`, `setTitleText(titleText)`, `setDescriptionText(descriptionText)`, `setMaxLength(count)`, `setPlaceholder(text)`, `setValue(value)`, `getValue()`, `paintFocus(isFocused)`, `applyTextColors(fieldElement)`, `setBackgroundColor(color)`, `setFocusBackgroundColor(color)`, `setLineColor(color)`, `setFocusLineColor(color)`, `setRequired(isRequired)`, `setRequiredText(text)`, `setWarningText(text)`, `setWarningColor(color)`, `setRequiredIcon(path)`, `setWarningIcon(path)`, `setUnitText(text)`, `focusFunc()`, `blurFunc()`, `inputFunc()`

Style packages: `light`, `dark`, `modern`, `modernDark`, `ozden`, `ozdenDark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
TextField - v26.12

UI COMPONENT TEMPLATE
- You can customize, this template code as you need:
- NEW PROJECTS: use the default styleName "light" on a light page and "dark" on a dark page (the
  look of _basic/examples/text-field-8-light-dark.htm), unless the user asks for another one. The fields made from TextField
  (EmailField, PhoneField, PasswordField, UrlField, NumberField, CurrencyField, TextAreaField) take the same
  packages: give them the same styleName. The default is light; the pages made before name modern.
- _basic/comp/tooltip.js, loaded before this file, shows the hint of the warning ball in a bubble; without it the ball
  has no bubble.
```

# EmailField (email-field)

A TextField that checks e-mail addresses.

- file: `_basic/comp/email-field.js`
- needs: `_basic/comp/tooltip.js`, `_basic/comp/text-field.js`
- examples: `_basic/examples/email-field.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## EmailField

`_basic/comp/email-field.js` v26.11. Made from TextField: its params and functions too.

Params:

- `required: 1`
- `type: "email"`
- `titleText: "EMAIL"`
- `placeholder: "example@site.com"`
- `warningText: "Invalid email format"`
- `warningColor: "#E5885E"`
- `maxLength: 40`

Functions: `isValid()`

## Notes of its source

```text
EmailField - v26.11

UI COMPONENT TEMPLATE
- You can customize, this template code as you need:
- NEW PROJECTS: styleName "light" (the default) on a light page, "dark" on a dark page (the packages
  of TextField, _basic/comp/text-field.js; the look of _basic/examples/text-field-8-light-dark.htm), unless the user asks for another one.
```

# PasswordField (password-field)

Password field with a show and hide button.

- file: `_basic/comp/password-field.js`
- needs: `_basic/comp/tooltip.js`, `_basic/comp/text-field.js`
- examples: `_basic/examples/password-field.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## PasswordField

`_basic/comp/password-field.js` v26.12. Made from TextField: its params and functions too.

Params:

- `required: 0`
- `requiredText: "Password must be entered"`
- `type: "password"`
- `titleText: "PASSWORD"`
- `placeholder: "Enter your password"`
- `warningText: ""`
- `warningColor: "#E5885E"`
- `maxLength: 25`
- `showPassword: 0`
- `showShowPasswordButton: 1`: enable show/hide icon by default
- `showPasswordIconFile: "data:image/svg+xml;utf8," + encodeURIComponent…`: an eye (a page can give its own picture)
- `hidePasswordIconFile: "data:image/svg+xml;utf8," + encodeURIComponent…`: a crossed eye
- `eyeIconSize: ""`: px: the size of the eye (both icons). "": by the height of the field (32; a small field less)
- `showPasswordHintText: "Show Password"`
- `hidePasswordHintText: "Hide Password"`
- `minLength: 0`
- `minLengthWarningText: ""`: "": "Password must be at least (minLength) characters"
- `mustUseNumber: 0`
- `mustUseNumberWarningText: "Password must contain at least one number"`
- `mustUseLetter: 0`
- `mustUseLetterWarningText: "Password must contain at least one letter"`
- `mustUseUppercase: 0`
- `mustUseUppercaseWarningText: "Password must contain at least one uppercase l…`
- `mustUseLowercase: 0`
- `mustUseLowercaseWarningText: "Password must contain at least one lowercase l…`
- `mustUseSpecialChar: 0`
- `mustUseSpecialCharWarningText: "Password must contain at least one special cha…`
- `invertIconColor: 0`

Functions: `isValid()`, `setShowPassword(show)`, `refresh()`

## Notes of its source

```text
PasswordField - v26.12

UI COMPONENT TEMPLATE
- You can customize, this template code as you need:
- NEW PROJECTS: styleName "light" (the default) on a light page, "dark" on a dark page (the packages
  of TextField, _basic/comp/text-field.js; the look of _basic/examples/text-field-8-light-dark.htm), unless the user asks for another one.
- _basic/comp/tooltip.js, loaded before this file, shows the hint of the eye button in a bubble; without it there is no bubble.
- No warning by default (required and the checks of the password are 0): a field to sign in. A page that makes a new
  password turns them on: required: 1, minLength: 8, mustUseNumber: 1... (LoginPage: its sign up form).
```

# NumberField (number-field)

A TextField that accepts only numbers.

- file: `_basic/comp/number-field.js`
- needs: `_basic/comp/tooltip.js`, `_basic/comp/text-field.js`
- examples: `_basic/examples/number-field.htm`, `_basic/examples/gallery-styled.htm`

## NumberField

`_basic/comp/number-field.js` v26.11. Made from TextField: its params and functions too.

Params:

- `required: 0`
- `type: "number"`
- `titleText: "NUMERIC"`
- `maxLength: 35`
- `placeholder: "(auto)"`
- `allowNegative: 0`
- `allowDecimal: 1`
- `decimalSeparator: "."`: ","
- `maxDecimalDigits: 2`

Functions: `applyFormattedValueToInput()`

## Notes of its source

```text
NumberField - v26.11

UI COMPONENT TEMPLATE
- You can customize, this template code as you need:
- NEW PROJECTS: styleName "light" (the default) on a light page, "dark" on a dark page (the packages
  of TextField, _basic/comp/text-field.js; the look of _basic/examples/text-field-8-light-dark.htm), unless the user asks for another one.
```

# PhoneField (phone-field)

Phone number field with a country code; one example opens a country list.

- file: `_basic/comp/phone-field.js`
- needs: `_basic/comp/tooltip.js`, `_basic/comp/text-field.js`
- examples: `_basic/examples/phone-field.htm`, `_basic/examples/phone-field-select-country.htm`, `_basic/examples/gallery-styled.htm`

## PhoneField

`_basic/comp/phone-field.js` v26.11. Made from TextField: its params and functions too.

Params:

- `required: 1`
- `titleText: "PHONE NUMBER"`
- `placeholder: "(auto)"`
- `warningText: "Invalid phone number format"`
- `warningColor: "#E5885E"`
- `countryCode: "+90"`
- `phoneMask: " (___) ___-____"`
- `unitText: "TR"`: phoneMask: " (___) ___ __ __", phoneMask: " ___ ___ __ __", phoneMask: " ___ ___-__-__",

Functions: `applyFormattedValueToInput()`, `setValue(value)`, `setPhoneMask(mask)`, `setCountryCode(code)`, `getValue()`, `isValid()`, `refreshInput()`, `fillAutoPlaceholder()`, `focusFunc()`, `blurFunc()`, `inputFunc()`

## Notes of its source

```text
PhoneField - v26.11

UI COMPONENT TEMPLATE
- You can customize, this template code as you need:
- NEW PROJECTS: styleName "light" (the default) on a light page, "dark" on a dark page (the packages
  of TextField, _basic/comp/text-field.js; the look of _basic/examples/text-field-8-light-dark.htm), unless the user asks for another one.
```

# CurrencyField (currency-field)

Money field that formats the amount and shows its currency.

- file: `_basic/comp/currency-field.js`
- needs: `_basic/comp/tooltip.js`, `_basic/comp/text-field.js`
- examples: `_basic/examples/currency-field.htm`, `_basic/examples/gallery-styled.htm`

## CurrencyField

`_basic/comp/currency-field.js` v26.11. Made from TextField: its params and functions too.

Params:

- `required: 0`
- `titleText: "CURRENCY"`
- `placeholder: "(auto)"`
- `maxLength: 35`
- `allowNegative: 1`
- `allowDecimal: 1`
- `decimalSeparator: "."`: or ","
- `maxDecimalDigits: 2`
- `groupSeparator: ","`: for thousands grouping
- `unitText: "TL"`

Functions: `getValueAsNumber()`, `applyFormattedValueToInput()`, `setValue(value)`

## Notes of its source

```text
CurrencyField - v26.11

UI COMPONENT TEMPLATE
- You can customize, this template code as you need:
- NEW PROJECTS: styleName "light" (the default) on a light page, "dark" on a dark page (the packages
  of TextField, _basic/comp/text-field.js; the look of _basic/examples/text-field-8-light-dark.htm), unless the user asks for another one.
```

# UrlField (url-field)

Web address field with a protocol selector.

- file: `_basic/comp/url-field.js`
- needs: `_basic/comp/tooltip.js`, `_basic/comp/text-field.js`, `_basic/comp/tiny-select.js`
- examples: `_basic/examples/url-field.htm`, `_basic/examples/gallery-styled.htm`

## UrlField

`_basic/comp/url-field.js` v26.11. Made from TextField: its params and functions too.

Params:

- `width: 400`
- `required: 1`
- `titleText: "URL"`
- `placeholder: "example.com"`
- `warningText: "Invalid URL format"`
- `warningColor: "#E5885E"`
- `maxLength: 255`
- `rightPadding: 20`
- `tinySelectParams: { titleText, list, selectedIndex, paddingX, arrow… }`

Functions: `isValid()`, `getValue()`, `setValue(value)`, `focusFunc()`, `blurFunc()`, `inputFunc()`

## Notes of its source

```text
UrlField - v26.11

UI COMPONENT TEMPLATE
- You can customize, this template code as you need:
- NEW PROJECTS: styleName "light" (the default) on a light page, "dark" on a dark page (the packages
  of TextField, _basic/comp/text-field.js; the look of _basic/examples/text-field-8-light-dark.htm), unless the user asks for another one.
```

# TextAreaField (text-area-field)

Multi-line text field in the TextField style, with a character counter.

- file: `_basic/comp/text-area-field.js`
- needs: `_basic/comp/tooltip.js`, `_basic/comp/text-field.js`
- examples: `_basic/examples/text-area-field.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## TextAreaField

`_basic/comp/text-area-field.js` v26.12. Made from TextField: its params and functions too.

Params:

- `type: "textarea"`
- `titleText: "MESSAGE"`
- `placeholder: "How can we help you?"`
- `required: 1`
- `minCharCount: 80`: 0, 80
- `showCount: 1`: 0, 1
- `lengthText: "length: "`
- `warningText: "The entered text must be longer than 80"`
- `warningColor: "#E5885E"`
- `maxLength: 255`: 0: no limit
- `height: 170`: 170 (4line)
- `rightPadding: 5`
- `unitStyle: { padding, color, textColor }`
- `scrollBarStyle: { bar_border, bar_round, bar_borderColor, bar_wid… }`: The scroll bar of the text (the params of ScrollBar)

Functions: `setValue(value)`, `getValue()`, `setPlaceholder(text)`, `setMaxLength(count)`, `isValid()`, `focusFunc()`, `blurFunc()`, `inputFunc()`

## Notes of its source

```text
TextAreaField - v26.12

UI COMPONENT TEMPLATE
- You can customize, this template code as you need:
- NEW PROJECTS: styleName "light" (the default) on a light page, "dark" on a dark page (the packages
  of TextField, _basic/comp/text-field.js; the look of _basic/examples/text-field-8-light-dark.htm), unless the user asks for another one.
- scrollBarStyle: the scroll bar of the text (the params of ScrollBar; a style package can give it: minimal).
- rightPadding is its own (5): a style package does not change it (on the right is the scroll bar). Under its title
  (titlePosition "above", minimal), from the right edge: the scroll bar right inside the edge, the warning ball left
  of it, then the text.
- maxLength: the most letters of the text; 0: no limit (as RichTextEditor).
- A FIELD WITH NOTHING AROUND IT (the cell of a table, a note in a panel): no title row, no count, no minimum, no limit;
  the text and the scroll bar of the package only. Its keys (Enter...) are the page's: listen to box.textareaElem.
  Over other objects give it a ground (backgroundColor, focusBackgroundColor): minimal and minimalDark are transparent.
  USAGE: TextAreaField({ styleName: "minimal", titleText: "", titlePosition: "above", placeholder: "", required: 0,
         minCharCount: 0, showCount: 0, maxLength: 0, width: 360, height: 120, value: text });
```

# SearchInput (search-input)

Search field with a search icon and a clear button.

- file: `_basic/comp/search-input.js`
- examples: `_basic/examples/search-input.htm`, `_basic/examples/search-input-2-light.htm`, `_basic/examples/search-input-3-dark.htm`, `_basic/examples/search-input-place.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## SearchInput

`_basic/comp/search-input.js` v24.04

Params:

- `left: 0`
- `top: 0`
- `width: 300`
- `height: 50`
- `searchIconFile: "data:image/svg+xml;utf8," + encodeURIComponent…`
- `clearIconFile: "data:image/svg+xml;utf8," + encodeURIComponent…`
- `searchIconSize: 24`
- `searchIconLeft: 16`: px: the search icon from the left side of the box
- `searchIconGap: 8`: px: between the search icon and the text
- `clearIconRight: 16`: px: the clear icon from the right side of the box (more: the right end is for an object of the page)
- `textEndSpace: null`: px between the end of the text and the clear icon. null: 20 - searchIconSize (where it always was)
- `showClearIcon: 1`
- `clearIconMinTextWidth: 0`: px: the clear icon is not shown when the text beside it would be narrower (0: always shown)
- `textFadeWidth: 24`: px: a text longer than the box fades out over this width where it is cut (0: cut sharply)
- `clearOnEscape: 0`: 1: Escape clears the text (as the clear icon); in an empty field it goes on to the page
- `value: ""`: The text in the box: typing changes it. setValue(), getValue()
- `placeholder: "Search"`
- `color: "whitesmoke"`
- `textColor: "rgba(0, 0, 0, 0.8)"`
- `placeholderColor: ""`: "": the color of the browser. On a dark ground give a color like White(0.35).
- `searchIconOpacity: 1`
- `clearIconOpacity: 0.6`: The clear icon while it is shown
- `border: 0`
- `borderColor: "rgba(0, 0, 0, 0.1)"`
- `borderBottomStyle: "2px solid rgba(0, 0, 0, 0.06)"`
- `focusBorderColor: ""`: the edge while typing: 2 px of this color ("": it does not change)
- `focusBorderWidth: 2`: px of the edge while typing: 2 the edge and a 1 px line inside it, 1 only the edge
- `round: 6`
- `fontSize: 20`
- `textOffsetY: 0`: px: the text up (-) or down (+) from the middle of the box (the ozden packages: -2)
- `clearIconOffsetY: 0`: px: the clear icon up (-) or down (+) from the middle of the box (the ozden packages: -1)
- `searchIconOffsetY: 0`: px: the search icon up (-) or down (+) from the middle of the box (light and dark: 1)
- `invertIconColor: 0`: 1: both icons are inverted (white icons for a dark field)
- `invertSearchIconColor: null`: null: invertIconColor. 0 / 1: only the search icon
- `invertClearIconColor: null`: null: invertIconColor. 0 / 1: only the clear icon
- `animated: 0`: 1: small hover / focus / clear motions. (box.setAnimated(0/1))
- `hoverRingColor: "rgba(0, 0, 0, 0.08)"`: animated: the thin line inside the border under the mouse
- `focusRingColor: "rgba(0, 0, 0, 0.16)"`: animated: the line while typing
- `onChange: function (self)`: The text changed (typed, pasted, cleared, setValue()): self.value, self.getSearchText() (lower case). Not at create time, not with setValue(value, 1)
- `onEnter: function (self)`: Enter, and the clear icon: self.getSearchText()
- `styleName: "ozden"`: "ozden", "ozdenDark", "original" (the look of these defaults), "light" ("classic": its old name), "dark", "minimal", "minimalDark" or a name added to SearchInput.styles
- `style: {}`: WHY: the look is in the flat params above; the packages are packages of params (see SearchInput.styles).

Functions: `setValue(value, silent = 0)`, `getValue()`, `getSearchText()`, `setPlaceholder(text)`, `focus()`, `setAnimated(value)`, `setClearIconRight(right)`

Style packages: `original`, `light`, `dark`, `ozden`, `ozdenDark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
Search Input - v24.04

UI COMPONENT TEMPLATE
- You can customize, this template code as you need:
- Style packages: "ozden" (the default), "ozdenDark", "original" (the first look: whitesmoke with a soft bottom line,
  the values of SearchInputDefaults), "light" (its old name "classic") and
  "dark" (the light and dark look of the kit: a white / dark field with one thin line, round 10, a line search icon,
  a soft round clear button, the accent on the edge while typing: _designs/search-input.htm).
  Select with styleName. (SearchInput.styles)
-- "light", "dark", "ozden" and "ozdenDark" are 44 px high ("original" and the defaults: 50). A
   height given by the page wins over it.
- focusBorderColor: the edge while typing, 2 px of this color ("": the edge does not change). It is a
  color, not a motion: also with animated: 0. "light" and "dark" have it. focusBorderWidth: 1 only the edge (minimal).
- The vertical place: textOffsetY / clearIconOffsetY / searchIconOffsetY move the text and the icons from the
  middle of the box. ozden / ozdenDark: -2 / -1: center() does not count their 3 px bottom line, and the small letters
  of Open Sans sit low in their line (measured: the text was about 3 px low, the clear icon 1 px; the search icon is
  right where it is: its round lens is over the middle, its handle under it). light / dark: the icons 1 px under the
  middle, at the middle of the small letters of the text.
-- A package is a package of params (basic.js v26.10.27): its keys fill the params you did not give.
-- SearchInput.styles.myStyle = { style: {}, color: "white", textColor: "#222", ... };
- animated: 1 adds small motions (not at the first view): under the mouse a thin line and a bigger search icon,
  while typing a stronger line and a tilted search icon (a small pulse at every letter), the clear icon grows in
  and turns under the mouse. Off in every package, "ozden" and "ozdenDark" too: give animated: 1.
  Only transform, opacity and box-shadow change (smooth, cheap). Off when the system asks for reduced motion.
- Place: left / top (default 0, 0), or right / bottom: SearchInput({ right: 20, bottom: 20 }) is at the right bottom
  corner of its box (the default left / top is not used then). Sample: _basic/examples/search-input-place.htm
- The right end: clearIconRight moves the clear icon and the end of the text to the left, so
  the right end of the box is kept for an object of the page (the column chip of SmartTable); setClearIconRight().
  A click on such an object keeps its own click (it does not start typing). textEndSpace: the px between the end of
  the text and the clear icon (light and dark: 6). clearIconMinTextWidth: a narrow box does
  not show its clear icon when the text beside it would be narrower than this; the text gets its place.
- A cut text: a text longer than the box is not cut sharply: it fades out over textFadeWidth px
  at the side where it goes on (under the clear icon, an object of the page, or the search icon). While not typing,
  it goes on under the icon at its end (SearchInput.TEXT_UNDER_END: 20 px, the width of the clear icon) and fades
  out slowly into it. While typing, the text ends before the icon and only the far side of a caret at the end of the
  text fades, so the caret is always seen. textFadeWidth: 0 cuts sharply.
- Escape: clearOnEscape: 1 makes Escape clear the text, as the clear icon (also in a narrow
  box with no clear icon). The key is used (preventDefault): a Dialog or a SidePanel around the field does not close;
  in an empty field Escape goes on to them. Off by default; SmartTable turns it on for its filter.
```

# Slider (slider)

Slider for choosing a value in a range, on a step. Looks: round (a thin track and a round white knob: the look of new pages), roundDark for a dark page, and split (inspired by Material 3; splitDark for a dark page).

- file: `_basic/comp/slider.js`
- examples: `_basic/examples/slider.htm`, `_basic/examples/slider-2-split.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## Slider

`_basic/comp/slider.js` v26.11

Params:

- `key: 0`
- `width: 250`
- `value: 0`: Current selected value
- `minValue: 0`: The value at the left end (setMinValue)
- `maxValue: 100`: The value at the right end (setMaxValue)
- `step: 1`: The values are min + n * step (Ex: 0.5). setStep()
- `minThumbHeight: 44`
- `thumbColor: "rgba(0,0,0,0.7)"`: Color of the draggable button
- `trackHeight: 16`: Ex: 16, 50
- `trackColor: "cadetblue"`: Color of the filled part
- `trackBackgroundColor: "rgba(0,0,0,0.05)"`: Color of the unfilled part
- `onChangeStart: function (self)`: A drag starts (a tap and a key are short drags)
- `onChange: function (self)`: self.value changed: while dragging, a tap, a key. Not at create time, not by setValue()
- `onChangeEnd: function (self)`: The drag ends: a page that saves, saves here
- `showValueAtStart: 0`
- `showValueOnSet: 1`
- `showValueOnDrag: 1`
- `ariaLabel: ""`: The name a screen reader says (Ex: "Volume"). "": none
- `styleName: "split"`: "split", "splitDark", "round", "roundDark", "minimal", "minimalDark" or a name added to Slider.styles
- `style: { thumb, dragging, track, trackDot, value, focus }`: The split style package (default): inspired by Material 3

Functions: `setValue(val)`, `getValue()`, `showValue()`, `showValueClean()`, `setMinValue(val)`, `setMaxValue(val)`, `setStep(val)`, `setTrackColor(color)`, `setTrackBackgroundColor(color)`, `setThumbColor(color)`

Style packages: `split`, `splitDark`, `round`, `roundDark`, `minimal`, `minimalDark`

## Notes of its source

```text
Slider - v26.11

UI COMPONENT TEMPLATE
- NEW PROJECTS: a page or a project that needs a slider uses this component with styleName
  "round" (_basic/examples/slider.htm), unless the user asks for another look. "split" stays the default
  of the file, for the pages made before. On a dark page: "roundDark". SliderField (_basic/comp/slider-field.js, a
  slider in the shape of a field) is a parallel design: only when a page asks for that shape.
- A value from minValue to maxValue (0 - 100 by default) on a step (1), chosen by dragging the thumb. The value
  bubble over the thumb shows the value while it is dragged (showValueOnDrag) and for a while after setValue()
  (showValueOnSet). (minValue, maxValue, step, setMinValue(), setMaxValue(), setStep().)
- A press on the track: the mouse moves the thumb there and drags from there. A finger: a move to the
  side drags from there, a tap moves the thumb there, a move up or down scrolls the page (touch-action: pan-y).
- The keyboard: ArrowRight / ArrowUp one step, ArrowLeft / ArrowDown one step back, PageUp / PageDown
  ten steps, Home / End the ends. role "slider" with aria-valuenow / valuemin / valuemax (ariaLabel: its name);
  a ring around the thumb only for the keyboard (style.focus).
- A key, a tap and a click on the track are short drags for the page: onChangeStart(self), onChange(self),
  onChangeEnd(self), so a page that saves in onChangeEnd saves them too.
- Style packages: "split" (the default: inspired by Google Material 3: a thick track split in two at the
  thumb, a thin line for the thumb, a dot at the end), "splitDark" (split for a dark page), "round" (a thin track and
  a round white knob: the look of most web and phone sliders; a ring in the track color while it is dragged) and
  "roundDark" (round for a dark page).
  Select with styleName. (Slider.styles)
  The colors and the height of the track stay params (trackColor, trackHeight...): a package fills the ones the
  page does not give, so Slider({ styleName: "round", trackColor: "tomato" }) is a tomato round slider.
- Needs basic.js v26.10.27 (a package of params).

USAGE:
const volume = Slider({ width: 280, value: 70, onChange: function (self) { println(self.value); } });
volume.setValue(40);
Slider({ styleName: "round", width: "100%", value: 30 });
Slider({ styleName: "round", minValue: 12, maxValue: 24, step: 0.5, value: 16 }); // 12, 12.5 ... 24
```

# RangeSlider (range-slider)

A range of values on a thin bar: two knobs and the part between them: a price, the hours of a day. A step, the smallest distance, its own text in the bubble, the keyboard. Light and dark looks.

- file: `_basic/comp/range-slider.js`
- examples: `_basic/examples/range-slider.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## RangeSlider

`_basic/comp/range-slider.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: 250`
- `height: 44`: WHY: The place a finger can take; the bar stands in its middle.
- `minValue: 0`: The value at the left end
- `maxValue: 100`: The value at the right end
- `step: 1`: The values are min + n * step (Ex: 0.5)
- `lowValue: null`: The left knob. null: minValue
- `highValue: null`: The right knob. null: maxValue
- `minGap: 0`: The smallest distance between the two values
- `showValueOnMove: 1`: 1: the bubble of the value over a knob that moves
- `formatValue: null`: function (value) { return text; }: the text of its bubble
- `enabled: 1`
- `lowAriaLabel: "Minimum"`: The names a screen reader says
- `highAriaLabel: "Maximum"`
- `onChange: function (self)`: It moves: self.lowValue, self.highValue
- `onChangeEnd: function (self)`: It was let go
- `styleName: "round"`: "round", "roundDark", "minimal", "minimalDark" or a name added to RangeSlider.styles
- `style: { track, knob, dragging, value, disabled, focus }`: The round style package (default)

Functions: `setValues(low, high)`, `getValues()`, `setMinValue(value)`, `setMaxValue(value)`, `setStep(value)`, `setMinGap(value)`, `setEnabled(value)`, `setTheme(styleName)`

Style packages: `round`, `roundDark`, `minimal`, `minimalDark`

## Notes of its source

```text
RangeSlider - v26.11

UI COMPONENT
- A range of values on a thin bar: two knobs, a part of the bar between them: a price from 100 to 500, the hours of a day.
  One value: _basic/comp/slider.js. The look of its "round" package.
- A value is minValue + n * step (0 - 100 and 1 by default). minGap: the smallest distance between the two values.
- The mouse: a knob is dragged; a press on the bar brings the nearest knob there and drags from there. Two knobs at one place: the
  direction of the first move chooses one of them.
- A finger: as the mouse on a knob. On the bar a move to the side drags, a tap moves the nearest knob, a move up or down scrolls
  the page.
- The keyboard: each knob is one Tab stop: ArrowRight / ArrowUp one step, ArrowLeft / ArrowDown one step back, PageUp / PageDown ten
  steps, Home / End as far as it can go. role "slider" with aria-valuenow / valuemin / valuemax.
- A bubble over a knob shows its value while it moves. formatValue: function (value) { return value + " TL"; }.
- onChange(self) runs while it moves, onChangeEnd(self) when it is let go. A key and a tap are short moves: they call both.
  Read self.lowValue and self.highValue. Not at create time, not with setValues().
- Style packages: "round" (default), "roundDark", "minimal", "minimalDark" (packages of params: the height too). Select
  with styleName (RangeSlider.styles), or later with setTheme().

USAGE:
const price = RangeSlider({
    width: 280,
    minValue: 0,
    maxValue: 1000,
    step: 50,
    lowValue: 200,
    highValue: 800,
    minGap: 100,
    formatValue: function (value) { return value + " TL"; },
    onChangeEnd: function (self) { println(self.lowValue + " - " + self.highValue); },
});
price.setValues(100, 500);
price.getValues();                      // [100, 500]
price.setEnabled(0);
price.setTheme("roundDark");
```
