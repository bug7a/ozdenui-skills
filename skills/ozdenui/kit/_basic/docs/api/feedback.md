# ProgressBar (progress-bar)

Horizontal progress bar with a title and a value text; determinate or indeterminate. Two parts (70 + 5) in their own colors, moving stripes, limit lines and a dark track.

- file: `_basic/comp/progress-bar.js`
- examples: `_basic/examples/progress-bar.htm`, `_basic/examples/progress-bar-ozden.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## ProgressBar

`_basic/comp/progress-bar.js` v26.12

Params:

- `key: "0"`
- `width: 320`
- `height: "auto"`
- `value: 0`: 0 - maxValue
- `secondValue: 0`: A second part after the value (value + secondValue <= maxValue). 0: none
- `maxValue: 100`
- `stripes: 0`: 1: moving stripes on the value part
- `secondStripes: 0`: 1: moving stripes on the second part
- `limits: []`: Lines at these values: [80] or [{ value: 80, color: "indianred" }]
- `darkTrack: 0`: 1: the track in the colors of style.darkTrack (the bars keep theirs)
- `indeterminate: 0`: 1: Progress is not known, show a moving bar.
- `status: "normal"`: "normal", "success", "error"
- `titleText: ""`
- `allowHtml: 0`: 1: titleText and the text of valueFormat are HTML (only for your own texts)
- `valuePosition: "top"`: "top", "right", "none" (Only at create time)
- `valueFormat: function (self)`: Returns the value text.
- `onChange: function (self)`: self.value
- `onComplete: function (self)`: Called once when the value reaches maxValue.
- `styleName: "light"`: "light" ("classic": its old name), "dark", "modern", "ozden", "ozdenDark", "minimal", "minimalDark" or a name added to ProgressBar.styles
- `style: { layout, track, darkTrack, bar, secondBar, stripes, limit, successBar, errorBar, title, valueText, indeterminate }`: The base of every package (a thin dark bar on a light gray track): a package changes only some keys

Functions: `getPercent()`, `setValue(value, silent = 0)`, `setSecondValue(value)`, `setValues(value, secondValue, silent = 0)`, `setStripes(value)`, `setSecondStripes(value)`, `setDarkTrack(value)`, `setLimits(limits)`, `addValue(step = 1)`, `setMaxValue(value)`, `setIndeterminate(indeterminate)`, `setStatus(status)`, `setTitleText(text)`, `reset()`, `refresh()`

Style packages: `light`, `dark`, `ozden`, `ozdenDark`, `modern`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
Progress Bar - v26.12

UI COMPONENT TEMPLATE
- A horizontal progress bar with a title and a value text.
- Determinate: value / maxValue (smooth animation when the value changes).
- Indeterminate: a moving bar, when the progress is not known. (Ex: "Connecting...")
- Status colors: "normal", "success", "error".
- Value text position: "top" (right of the title), "right" (right of the bar), "none".
- TWO PARTS: secondValue is a second part after the value (Ex: 70 done + 5 on the way);
  its own color (style.secondBar). The value text and onComplete are of the value only. It is drawn from 0 under the
  bar: a second part that is not transparent ("ozden") looks like a second bar next to it; bar.joinEdge: 0 leaves
  out the edge of the bar between them, the two colors meet ("ozden").
- STRIPES: stripes: 1 (the value) and secondStripes: 1 (the second part) draw light diagonal stripes that move
  slowly (a job is running); setStripes() / setSecondStripes(). Still with prefers-reduced-motion. (style.stripes)
- LIMITS: limits: [80] or [{ value: 30, color: "#7BA7D9" }, { value: 80, text: "80" }]: marks at these values (in
  the units of value / maxValue), a text under a mark (style.limit); setLimits(). limit.shape "line": a line over the
  bar, a little longer than it; "dot" ("ozden"): a dot inside the track that has the color of
  the part under it (limit.barColor on the bar, secondBarColor on the second part, color on the track; on a dark
  track darkTrack.limitColor), half and half while the end of the bar goes over it. The own color of a limit is
  its color on the track. limit.dotOpacity: every dot ("ozden": 0.85).
- Style packages: "light" (default; the old name "classic" works too) and "dark" (the light and dark look of the kit: a
  thin round track of 10 px with no edge, the bar in the accent: _designs/progress-bar.htm), "modern", "ozden" (the bar is a cyan SmartButton
  ozden, with its edge and its line at the bottom; a round track, the second part a light bar next to it; a dark
  limit line with a text). "ozdenDark" (for a dark page). Select with styleName.
  (ProgressBar.styles)
- THE ENDS: an end of a bar at an end of the track is as round as the track; an end in the middle of the track has
  style.bar.innerRound ("": as round as the track; "ozden": 0, straight).
- A DARK TRACK: darkTrack: 1 gives the track the colors of style.darkTrack (#242424 with a faint white edge;
  "ozden": Black(0.85) with no edge); the bars keep theirs. setDarkTrack().
- THE TRACK of the base (ProgressBarDefaults.style): 16 px, #F2F2F2, a 2 px light gray edge, round 4 ("light",
  "dark" and "modern" have their own: 10 px, no edge, round ends; "ozden" has round ends).
- Everything is drawn with code (no image files needed).

NOTE: _basic/comp/line-progress-bar.js (vertical lines style) is named LineProgressBar, so both can be loaded on the same page.
```

# Dialog (dialog)

A dialog over the page with fields and buttons: a button that asks again, a waiting button, keyboard; Dialog.confirm, alert and prompt.

- file: `_basic/comp/dialog.js`
- needs: `_basic/comp/tooltip.js`, `_basic/comp/text-field.js`, `_basic/comp/smart-button.js`
- examples: `_basic/examples/dialog.htm`, `_basic/examples/dialog-centered.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## Dialog

`_basic/comp/dialog.js` v26.12

Params:

- `key: "0"`
- `width: 460`: the card (a number); a small screen: as wide as the screen
- `titleText: ""`
- `messageText: ""`
- `allowHtml: 0`: 1: the title and the message are HTML (only for your own texts)
- `fields: []`: [{ key, titleText, placeholder, value, required, validate }]
- `content: null`: function (dialog) {}: objects in the body
- `buttons: []`: [{ text, type, key, iconFile, align, ask, ariaLabel, onClick }]
- `closeOnCover: 1`: a click on the cover closes it
- `closeOnEscape: 1`
- `autoOpen: 1`
- `removeOnClose: 1`: 0: close() only hides it; open() shows it again
- `useScrollBar: 1`: basic/scroll-bar.js on a long body (when it is loaded before). 0: no bar (basic.css hides the bar of the browser).
- `ariaLabel: ""`: when there is no title
- `variant: ""`: "": the buttons in a row at the bottom; "centered": the texts in the middle, the buttons one under the other
- `topIconFile: ""`: "centered": the icon at the top (a file, or an "<svg" text drawn with currentColor or LIGHT / STRONG)
- `topIconTone: ""`: "centered": "cyan", "orange", "yellow", "green", "blue": the circle and the icon in its tones; "": gray
- `scale: null`: every size multiplied (Ex: 1.5). null: basic.uiScale (1 / page.zoom on a page fitted with page.fit())
- `onOpen: function (self)`
- `onClose: function (self, reason, buttonKey)`: reason: "button", "escape", "cover", "api"
- `styleName: "ozden"`: "ozden", "ozdenDark", "minimal", "minimalDark" or a name added to Dialog.styles
- `style: { cover, card, title, message, status, footer, fieldStyleName, centered, buttons, scrollBar }`: The ozden style package (default): the first dialog of smart-button-3-ozden.htm

Functions: `open()`, `close(reason = "api", buttonKey = "")`, `isOpen()`, `setBusy(busy, buttonKey = "")`, `isBusy()`, `setStatus(text, type = "info")`, `setTitleText(text)`, `setMessageText(text)`, `getValues()`, `getButton(key)`

Style packages: `ozden`, `ozdenDark`, `minimal`, `minimalDark`

Of the component: `Dialog.confirm(params = {})`, `Dialog.alert(params = {})`, `Dialog.prompt(params = {})`

## Notes of its source

```text
Dialog - v26.12

A dialog window over the page: a title, a message, your fields (inputs) or any content, and buttons. The page under
it waits (a modal dialog: a dark cover, the keyboard stays in the dialog).

- Buttons (SmartButton, load it first): [{ text, type, key, iconFile, align, ask, ariaLabel, onClick }]
  - type: "primary" (the main action), "secondary" (Cancel), "danger" (a delete), "warning", "success", "info"
    (the tones of SmartButton: cyan, orange, yellow, green, blue), "icon" (only an icon: a white square).
  - align: "left": at the left side of the footer (Ex: the trash); the others stay at the right side.
  - ask: "Click again to delete." -> two clicks: the first one turns the button orange and shows the text in a bubble
    over it; the second one runs onClick. It forgets after 5 s. (The ask of SmartButton.)
  - onClick(dialog, button) returns false: the dialog stays open. A Promise: the button waits (its clock), the
    others are disabled, and the dialog closes when it ends (a rejected one keeps it open).
- Fields: fields: [{ key, titleText, placeholder, value, required, validate(value) -> error text }] make TextField
  fields (_basic/comp/text-field.js, load it with _basic/comp/tooltip.js; without it a plain Input). A "primary" button checks
  them first: an error is written under the message and the field gets the focus. getValues() -> { key: value }.
- content(dialog): any objects in the body (under the message).
- A long body scrolls, with the bar of basic/scroll-bar.js (v26.12) when it is loaded before, made the first time it
  scrolls (useScrollBar: 0 -> no bar).
- A plain text message (no allowHtml) keeps its "\n" as a new line.
- setStatus(text, type): a line under the content: "error" (red), "success" (green) or "info" (gray).
- Closes with a button, Escape, a click on the cover (closeOnCover) or close(). onClose(self, reason, buttonKey).
- Keyboard: Tab stays in the dialog; the first field (else the primary button) gets the focus; the focus goes back to
  the opener when it closes. More than one dialog: Escape closes the top one.
- Dialog.confirm(), Dialog.alert(), Dialog.prompt(): Promises.
- variant: "centered": the title and the message in the middle, the buttons one under the other
  (as wide as the card; the primary / danger one first, on the gray band of the footer) and an icon at the top
  (topIconFile: a file or an "<svg" text: dark in a light gray circle). The look: style.centered.
  topIconTone: "cyan", "orange", "yellow", "green" or "blue" (the tones of SmartButton) puts
  the icon in three tones of it (Dialog.ICON_TONES): a light circle, and in an "<svg" text the words LIGHT and STRONG
  are filled in with a light and a strong tone (a two-tone icon; currentColor is the strong tone). "": gray.
  CIRCLE in it is the color of the circle: a ring that cuts a part out (Ex: around the dot of a new mail).
- Motion: the cover (box.cover, a layer under the card) fades in from nothing and the card rises 50 px while it comes
  (0.2 s); it goes at once; none with reduced motion.
- Style packages: "ozden" (default), "ozdenDark" (for a dark page; Dialog.confirm / alert / prompt take styleName too),
  "minimal", "minimalDark" (_designs/minimal-theme.htm: a card with a line, no shadow, the minimal buttons and fields).
  (Dialog.styles)
- The buttons: style.buttons[type] = { styleName, tone, style }: a template of SmartButton
  ("ozden"; Cancel and icon: "ozden3", a faint edge), a tone of it
  (primary: "cyan", danger: "orange"...; icon: "white") and only the keys that differ.
- Scale: scale multiplies every size of the dialog (its style, width, motion, its buttons and the bubble
  of their ask). null (default): basic.uiScale (1; a page fitted with page.fit() sets 1 / page.zoom: the dialog keeps
  its size on the screen). Dialog.confirm / alert / prompt take it too. The objects of content(dialog) are made by
  the page: dialog.scale is their scale. (The TextField fields keep their own px: TextField has no scale param yet.)

USAGE:
Dialog({
    titleText: "Publish the article?",
    messageText: "Your article will be seen by everyone on the blog.",
    fields: [{ key: "title", titleText: "ARTICLE TITLE", placeholder: "How I started to garden", required: 1 }],
    buttons: [
        { key: "delete", type: "icon", align: "left", iconFile: TRASH_ICON, ariaLabel: "Delete the draft", ask: "Click again to delete the draft.", onClick: deleteDraft },
        { key: "cancel", text: "Cancel", type: "secondary" },
        { key: "publish", text: "Publish", type: "primary", iconFile: PEN_ICON, onClick: function (dialog) { return publish(dialog.getValues()); } },
    ],
    onClose: function (self, reason, buttonKey) { },
});
if (await Dialog.confirm({ titleText: "Delete the file?", messageText: "It can not be undone.", confirmText: "Delete", danger: 1 })) { }
const name = await Dialog.prompt({ titleText: "Rename", value: "report.pdf", validate: (text) => (text.trim()) ? "" : "A name is needed." });
Dialog.alert({ titleText: "Saved", scale: 1.5 }); // every size x 1.5 (default: basic.uiScale)
```

# Notice (notice)

A short message in the middle of the screen over a soft cover: five types, an icon, a second line; it goes by itself. The new version of notice (M1).

- file: `_basic/comp/notice.js`
- examples: `_basic/examples/notice.htm`

## Notice

`_basic/comp/notice.js` v26.12

Params:

- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: "100%"`
- `messageText: "No message"`
- `descriptionText: ""`: "": no second line
- `type: "info"`: "info", "warning", "error", "note", "success"
- `iconFile: ""`: "": no icon
- `allowHtml: 0`: 1: the texts are HTML (only for your own texts)
- `displayTime: 2000`: ms; 0: it stays until a click or Escape
- `closeOnClick: 1`
- `onClose: function (self)`
- `styleName: "classic"`: "classic" or a name added to Notice.styles
- `style: { cover, message, text, desc, icon, motion }`: Classic style package

Functions: `close()`

Style packages: `classic`

Of the component: `Notice.show(params = {})`, `Notice.close()`

## Notes of its source

```text
Notice - v26.12

A short message in the middle of the screen over a soft dark cover: "Process completed", "No internet connection".
It comes in, stays a moment (displayTime) and goes. The look:
a round box with a thin line and a soft shadow, a big text, a color by its type, an icon at the left.
- Notice.show({ messageText, descriptionText, type, iconFile, displayTime }) makes it on page. Only one at a time: a new
  notice takes the place of the one that is seen.
- type: "info" (white), "warning" (yellow), "error" (red), "note" (blue), "success" (green). Notice.COLORS
- descriptionText: a smaller second line. The texts are plain text (allowHtml: 1: HTML, only for your own texts).
- A click (on the cover or the message) or Escape closes it before its time. displayTime 0: it stays until then.
- Motion: it grows in from a little smaller with a fade in 0.2 s and goes at once; none with reduced motion.
- Accessibility: role "status" (an error: "alert"), so a screen reader reads it.

USAGE:
Notice.show({ messageText: "Process completed" });
Notice.show({ messageText: "No internet connection.", descriptionText: "Please, try again later.", type: "warning" });
Notice.show({ messageText: "Failed to copy", type: "error", iconFile: "_basic/assets/icons/alert.png" });
const notice = Notice.show({ messageText: "Saving...", displayTime: 0 }); notice.close();
Notice.close(); // the notice that is seen
```

# Toast (toast)

Short messages that come and go: success, error, loading, and actions like Undo.

- file: `_basic/comp/toast.js`
- examples: `_basic/examples/toast.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## Toast

`_basic/comp/toast.js` v26.12

Params:

- `key: ""`: Same key: updates the visible toast.
- `type: "info"`: "success", "error", "warning", "info", "loading"
- `titleText: ""`
- `messageText: ""`
- `allowHtml: 0`: 0: titleText and messageText are shown as text. 1: As HTML (use only your own texts).
- `duration: null`: ms. null: Toast.options.durations[type]. 0: Stays until it is closed.
- `closable: 1`: 1: Close button
- `showProgress: 1`: 1: Time bar
- `pauseOnHover: 1`
- `action: null`: { text: "Undo", onClick: function (toast) {} } onClick returns false: the toast stays open.
- `position: null`: null: Toast.options.position
- `theme: null`: null: Toast.options.theme
- `scale: null`: every size multiplied (Ex: 1.5). null: Toast.options.scale
- `onClick: null`: function (toast) {} Click on the toast (not on the buttons)
- `onClose: function (self, reason)`: reason: "timeout", "close", "action", "limit", "api"
- `style: { card, icon, texts, title, message, action, close, progress }`: (its sizes are px, multiplied by scale)

Functions: `update(values = {})`, `bump()`, `close(reason = "api")`

Of the component: `Toast.show(params = {})`, `Toast.success(message, params = {})`, `Toast.error(message, params = {})`, `Toast.promise(promise, texts = {}, params = {})`, `Toast.setOptions(values = {})`

## Notes of its source

```text
Toast - v26.12

UI COMPONENT TEMPLATE
- Short messages that come and go: "Saved", "Copied", "Could not connect"...
- Types: "success", "error", "warning", "info", "loading". Icons are drawn with SVG (no image files).
- Title, message, an action button (Ex: "Undo") and a close button.
- A time bar shows when it closes. The time stops while the mouse (or the keyboard focus)
  is on the toast, and while the browser tab is hidden.
- key: A toast with the same key is updated, not added again. (Ex: pressing "Copy" many times)
- Toast.promise(): "loading" toast that becomes "success" or "error".
- Positions: "top-right", "top-center", "top-left", "bottom-right", "bottom-center", "bottom-left".
- Themes: "light", "dark", "auto" (follows the system setting).
- maxVisible: Old toasts are closed when there are too many.
- Small screens: Toasts use the full width.
- Accessibility: Errors use role="alert", others role="status". Escape closes the focused toast.
- Scale: scale multiplies every size of a toast (its style, its shadow, its motion); the scale of
  Toast.options multiplies the places of the toasts (width, offsets, gap, smallScreenWidth). null (default):
  Toast.options.scale, else basic.uiScale (1; a page fitted with page.fit() sets 1 / page.zoom: the toasts keep
  their size on the screen).

USAGE:
Toast.success("Changes are saved.");
Toast.error("Could not save the file.", { titleText: "Upload failed", duration: 0 });
Toast.show({ type: "info", titleText: "Item deleted", messageText: "report.pdf", action: { text: "Undo", onClick: undoDelete } });
Toast.show({ key: "copy", type: "success", messageText: "Link is copied." }); // Same key: updates the visible toast
Toast.promise(saveData(), { loading: "Saving...", success: "Saved.", error: (err) => "Failed: " + err.message });
Toast.setOptions({ position: "bottom-right", theme: "dark" });
Toast.setOptions({ scale: 1.5 }); // every toast and its place x 1.5 (default: basic.uiScale)

const toast = Toast.show({ type: "loading", messageText: "Uploading 0%" });
toast.update({ messageText: "Uploading 60%" });
toast.update({ type: "success", messageText: "Uploaded." }); // Starts its timer (loading has no timer)
toast.close();
```

# StatusBar (status-bar)

The thin bar at the bottom of a window: a short message that can go away by itself, a turning circle for a job, small parts that can be clicked. Light and dark themes.

- file: `_basic/comp/status-bar.js`
- examples: `_basic/examples/status-bar.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## StatusBar

`_basic/comp/status-bar.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `width: "100%"`
- `height: 28`
- `messageText: ""`
- `messageTone: ""`: "", "success", "warn", "error", "info"
- `items: []`: [{ key, text, icon, tone, ariaLabel, onClick }, "Text"]
- `busy: 0`
- `ariaLabel: "Status bar"`
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark" or a name added to StatusBar.styles
- `style: { box, layout, message, dot, busy, part, partHover, tones, focus }`: Light style package (default)

Functions: `setMessageText(text, tone = "", showTime = 0)`, `setBusy(value)`, `setItems(items)`, `getItem(key)`, `setItemText(key, text)`, `setItemVisible(key, value)`, `setTheme(styleName)`

Style packages: `light`, `dark`, `minimal`, `minimalDark`

## Notes of its source

```text
StatusBar - v26.11

UI COMPONENT
- The thin bar at the bottom of a window of a program: a short message at the left ("Saved"), small parts at the
  right ("3 files", "UTF-8", "100%").
- A message can have a tone (a colored dot: success, warn, error, info) and a time: after it the bar goes back to
  its lasting message.
- setBusy(1): a small turning circle in front of the message, while a job runs. (Still when the system asks for
  reduced motion.)
- A part with onClick is a real button (Tab, Enter, Space); a part without it is only a text.
- Stands at the bottom of its Box by itself; in a VGroup it takes its place in the column.
- Style packages: "light" (default), "dark", "minimal", "minimalDark" (a package of params: its height too; setTheme()
  changes only the colors and the shapes). Select with styleName (StatusBar.styles), or later with setTheme().

PART: { key, text, icon, tone, ariaLabel, onClick }
- A string is also accepted: "UTF-8" -> { key: "UTF-8", text: "UTF-8" }
- icon: an SVG text ("<svg ...>", your own code, not a user text), drawn with the color of the text of the part.
- tone: "", "success", "warn", "error", "info": the color of its text.
- onClick: function (self, part) {}: self is the StatusBar.

USAGE:
const bar = StatusBar({
    messageText: "Ready",
    items: [
        { key: "files", text: "3 files" },
        "UTF-8",
        { key: "zoom", text: "100%", onClick: function (self, part) { println(part.text); } },
    ],
});
bar.setMessageText("Ready");                 // the lasting message
bar.setMessageText("Saved", "success", 3000); // for 3 seconds, then "Ready" again
bar.setMessageText("The disk is full", "error"); // stays
bar.setBusy(1);
bar.setItemText("files", "4 files");
bar.setItemVisible("zoom", 0);
bar.setItems(["One", "Two"]);
bar.setTheme("dark");
StatusBar({ styleName: "dark" });
```

# SidePanel (side-panel)

A drawer that slides in from a side of the screen, or of a box like an app column, over the page.

- file: `_basic/comp/side-panel.js`
- examples: `_basic/examples/side-panel.htm`, `_basic/examples/side-panel-2.htm`, `_basic/examples/minimal-theme.htm`

## SidePanel

`_basic/comp/side-panel.js` v26.12

Params:

- `key: "0"`
- `side: "right"`: "right", "left", "bottom", "top" (Only at create time)
- `container: null`: null: the page. A box: the panel and its backdrop are made in it. (Only at create time)
- `panelSize: 420`: Width of a left/right panel, height of a top/bottom panel.
- `screenMargin: 60`: The panel never comes closer than this to the opposite edge (of the page or the container).
- `duration: 300`: Length of the animation, in milliseconds.
- `fade: 1`: 1: The panel fades in / out with its slide. 0: It only slides. (The backdrop always fades.) (Only at create time)
- `titleText: ""`
- `allowHtml: 0`: 1: titleText is HTML (only for your own texts)
- `showHeader: 1`: 0: No header. (The close button goes with it.)
- `showCloseButton: 1`
- `showBackdrop: 1`
- `closeOnBackdrop: 1`
- `closeOnEscape: 1`
- `exclusive: 1`: 1: Opening this panel closes the other open panel.
- `opened: 0`: 1: Open when it is created. (No animation.)
- `ariaLabel: "Panel"`
- `useScrollBar: 1`: basic/scroll-bar.js on the body (when it is loaded before). 0: no bar (basic.css hides the bar of the browser).
- `onOpen: function (self)`
- `onClose: function (self)`
- `onBeforeClose: function (self)`: Return false to keep the panel open.
- `styleName: "light"`: "light" ("classic": its old name), "modern", "dark", "minimal", "minimalDark" or a name added to SidePanel.styles
- `style: { panel, header, title, closeButton, body, backdrop, scrollBar }`: Light style package (default)

Functions: `open()`, `close()`, `toggle()`, `setTitleText(text)`, `setPanelSize(value)`, `startBody()`, `endBody()`, `getBody()`

Style packages: `light`, `modern`, `dark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
Side Panel - v26.12

UI COMPONENT
- A panel (drawer / sheet) that slides in from a side of the screen, over the page.
- side: "right", "left", "bottom" or "top". The size is the width or the height.
- It is always created on the page (or in its container), whatever container is open when it is
  called, so it is never clipped by a group or by a scrolling box.
- container: a box (Ex: the 600 px column of a mobile app in the middle of a wide screen). The panel
  and its backdrop are made in it, sized by it instead of the page and they follow its size. Nothing
  outside it is covered. The box clips its content (the default of a Box) and does not scroll.
- Its own backdrop darkens the page (or the container). A click on it closes the panel. (closeOnBackdrop)
- ESC closes the open panel. (closeOnEscape)
- exclusive: 1 -> Opening a panel closes the one that is already open.
- The panel never covers the whole screen: it keeps screenMargin pixels free on a small screen.
- fade: 1 -> The panel fades in / out with its slide. 0 -> It only slides. (The backdrop always fades.)
- style.panel.round: the corners that face the page are round (a right panel: its left corners,
  a bottom sheet: its top corners).
- The content goes into the body with startBody() ... endBody(). The body scrolls when it is tall, with the bar of
  basic/scroll-bar.js (v26.12) when it is loaded before, made the first time it scrolls (useScrollBar: 0 -> no bar).
- onBeforeClose can stop the closing. (Ex: unsaved changes.)
- Everything is drawn with code (no image files needed). Accessibility: role="dialog", aria-modal.
- Style packages: "light" (default; the old name "classic" works too), "modern", "dark", "minimal", "minimalDark".
  Select with styleName. (SidePanel.styles)

USAGE:
const panel = SidePanel({ side: "right", titleText: "Filters" });
panel.startBody();
    Label({ text: "The content of the panel" });
panel.endBody();

button.on("click", panel.open);

SidePanel({ side: "bottom", panelSize: 280, styleName: "dark", titleText: "Share" });
SidePanel({ side: "left", panelSize: 320, showBackdrop: 0, onClose: (self) => println("closed") });
SidePanel({ container: appColumn, side: "bottom", panelSize: 300, style: { panel: { round: 13 } } });
SidePanel({ container: appColumn, side: "right", fade: 0, duration: 200 }); // It only slides.
panel.setTitleText("Filters (3)");
panel.remove();    // Also removes its backdrop and its window events.
```

# LoadingScreen (loading-screen)

Full cover splash and loading screen with an icon, a title, a spinner and progress.

- file: `_basic/comp/loading-screen.js`
- needs: `_basic/comp/smart-button.js`
- examples: `_basic/examples/loading-screen.htm`, `_basic/examples/minimal-theme.htm`

## LoadingScreen

`_basic/comp/loading-screen.js` v26.12

Params:

- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: "100%"`
- `styleName: "light"`: "light", "dark", "ozden", "ozdenDark", "minimal", "minimalDark" or a name added to LoadingScreen.styles
- `iconFile: ""`: An image file (Ex: the app icon)
- `iconSvg: ""`: Or an SVG text (works with no file, also offline)
- `titleText: ""`
- `allowHtml: 0`: 1: titleText and messageText are HTML, only for your own texts (Ex: "Please wait.<br>It takes a few seconds.")
- `messageText: ""`
- `spinnerType: "clock"`: "clock" (the default wait, the user), "ring", "dots", "none"
- `progress: -1`: 0 - 1: a progress bar is shown. -1: no progress bar
- `opened: 1`: 0: created closed, open() shows it
- `minDuration: 600`: ms. A close() before this time waits. (No short flash on a fast load)
- `fadeDuration: 0.35`: seconds
- `removeOnClose: 0`: 1: The object is removed after it is closed (a splash screen that is used once)
- `onClose: function (self)`: After the fade out
- `style: { box, layout, icon, title, message, spinner, dots, clock, progress }`

Functions: `open()`, `close()`, `setTitleText(text)`, `setMessageText(text)`, `setProgress(value)`

Style packages: `light`, `ozden`, `ozdenDark`, `dark`, `minimal`, `minimalDark`

## Notes of its source

```text
LoadingScreen - v26.12

UI COMPONENT
- A full cover that is shown while an app or a page is getting ready (a splash / loading screen).
  It covers its container (the page by default) and fades out when close() is called.
- Parts (all optional): an icon (an image file or an SVG text), a title, a message, a spinner
  ("ring", "dots" or "clock") and a progress bar (setProgress(0 - 1)).
- spinnerType "clock": the clock of the waiting views
  (a white face, a dark edge and dark hands) with moving hands: the minute hand turns fast, the hour hand 12 times
  slower. Always 30 px: the hour hand 2 px, the minute hand (the long one) 2 px in indianred, and an
  indianred dot (4 px) in the middle over the place where the hands meet. Drawn as SVG in px (no file);
  style.clock. The hands stand still with prefers-reduced-motion.
  THE DEFAULT WAIT: spinnerType is "clock" by default. Its two looks are LoadingScreen.clocks
  "ozden" (a white face, dark lines: the default) and "ozdenDark" (a dark face, light lines, a yellow minute hand); the style packages
  "ozden" and "ozdenDark" are the screens made for them.
- NEEDS _basic/comp/smart-button.js, loaded first: the clock and the dots are the drawings of SmartButton
  (SmartButton.clocks, createClockSvg, createDots): one drawing for the whole suite.
- minDuration: the screen stays at least this long, so a fast load does not show a short flash.
- The cover takes the clicks, so nothing under it can be clicked while it is open.
- Style packages: "light" (default), "dark", "ozden", "ozdenDark", "minimal", "minimalDark". Select with styleName.
  (LoadingScreen.styles) The minimal packages wait with the ring of the minimal SmartButton.
- NOTE: The methods are open() / close(), not show() / hide(): those are basic.js methods of every
  object (they only change "visible").

USAGE:
const loading = LoadingScreen({ styleName: "dark", iconFile: "icon/icon-192.png", titleText: "My App" });
loading.close();                                   // Fades out (after minDuration).
loading.open();                                    // Shows it again.
loading.setMessageText("Loading the data...");
loading.setProgress(0.4);                          // A progress bar under the spinner. -1 hides it.
LoadingScreen({ spinnerType: "dots", removeOnClose: 1, onClose: (self) => println("ready") });
LoadingScreen({ spinnerType: "clock", messageText: "Saving..." });   // The moving clock
```

# LineProgressBar (line-progress-bar)

A progress bar drawn with vertical lines: thin, or thick with round ends; the value in a bubble with an arrow.

- file: `_basic/comp/line-progress-bar.js`
- needs: `_basic/comp/tooltip.js`
- examples: `_basic/examples/line-progress-bar.htm`

## LineProgressBar

`_basic/comp/line-progress-bar.js` v26.12

Params:

- `width: 300`
- `height: 50`
- `progress: 0`: 0 to 100
- `primaryColor: "indianred"`: the full lines
- `secondaryColor: "lightgray"`: the empty lines
- `lineWidth: 1`: px
- `lineGap: 3`: px between two lines
- `lineRound: 3`: px, or "full": the top and the bottom of a line are half circles
- `headGrow: 1`: 1: the line at the progress and its two neighbors are wider and longer; 0: every line the same
- `showValueLabel: false`: the value in a small label for a moment when it changes
- `valueBubble: 0`: 1: the value all the time in a bubble with an arrow over the last full line (_basic/comp/tooltip.js)
- `valueBubbleLook: {}`: the keys of Tooltip.BUBBLE_LOOK (its color: primaryColor)
- `animated: 0`: 1: the bubble of the value slides to a new value (box.setAnimated(0/1))
- `backgroundColor: "transparent"`

Functions: `setProgress(val)`, `setPrimaryColor(color)`, `setSecondaryColor(color)`, `setAnimated(value)`

## Notes of its source

```text
Component: LineProgressBar
Version: v26.12
Created: November 2025
Description: A progress bar component composed of vertical lines.

- The lines: lineWidth, lineGap and lineRound ("full": the top and the bottom are half
  circles). headGrow: 1 (default) makes the line at the progress and its two neighbors wider and longer; 0: every
  line is the same. primaryColor: the full lines; secondaryColor: the empty ones.
- valueBubble: 1 shows the value all the time in a bubble of _basic/comp/tooltip.js (load it first) over the last full
  line, its arrow pointing at it (valueBubbleLook: the keys of Tooltip.BUBBLE_LOOK; its color is primaryColor).
  showValueLabel: the small label that shows for a moment when the value changes.
- animated: 1 (_basic/docs/basic-js-animated-rules.md): the bubble slides to a new value in 0.25 s
  (a transform from where it is seen, so a quick row of values is one smooth way); it does not slide at the first
  view, with a scroll or a resize, nor when the system asks for reduced motion. setAnimated(0/1).
- 0% has no full line (one line was full at 0%).

USAGE:
const bar = LineProgressBar({ width: 300, height: 40, showValueLabel: true });
bar.setProgress(45); // 0 to 100
const upload = LineProgressBar({ width: 360, height: 36, lineWidth: 6, lineGap: 4, lineRound: "full", headGrow: 0,
    primaryColor: "#7BC362", secondaryColor: "#E2E1DD", valueBubble: 1 }); // thick round lines, a bubble
upload.setPrimaryColor("#52A8D0");

WHY the name: _basic/comp/progress-bar.js is the standard "ProgressBar"; this one draws lines.

Created by AI (Antigravity Gemini)
```

# Tooltip (tooltip)

A hint bubble over an object: it follows the mouse or stays at the object, with an optional bordered arrow, always inside the screen; your own content in it, or a popover that stays and can be clicked.

- file: `_basic/comp/tooltip.js`
- examples: `_basic/examples/tooltip.htm`, `_basic/examples/tooltip-2.htm`, `_basic/examples/tooltip-3.htm`, `_basic/examples/tooltip-4.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## Tooltip

`_basic/comp/tooltip.js` v26.12

Params:

- `target: null`
- `hintText: ""`
- `hintPosition: "top"`: "top", "left", "bottom", "right"
- `lbl_fontSize: 12`
- `lbl_spaceX: 8`
- `lbl_spaceY: 3`
- `lbl_color: "rgba(255, 255, 255, 0.90)"`
- `lbl_textColor: "rgba(0, 0, 0, 0.85)"`
- `lbl_round: 3`
- `lbl_border: 1`
- `lbl_borderColor: "rgba(0, 0, 0, 0.9)"`
- `lbl_arrow: 0`: px: the side of the arrow (0: no arrow)
- `content: null`: function (bubble): its own objects in the bubble, in place of hintText
- `trigger: "hover"`: "hover": it follows the mouse; "click": a popover (it stays, its content can be clicked)
- `look: null`: Tooltip.BUBBLE_LOOK keys over the lbl_ ones (Ex: { shadow, padding: [16, 14], contentGap })
- `styleName: ""`: a look of Tooltip.looks under look ("minimal", "minimalDark"). "": the lbl_ params
- `scale: null`: every size of the bubble multiplied (Ex: 1.5); null: basic.uiScale when the bubble opens
- `visible: 0`

Functions: `setHintText(text)`, `hideHint()`, `setLbl_color(color)`

Of the component: `Tooltip.show(target, text, look, side = "top", content = null)`, `Tooltip.openPopover(target, content, look, side = "bottom", text = "", options = {})`, `Tooltip.closePopover()`

## Notes of its source

```text
Tooltip - v26.12

- A hint over an object: it follows the mouse while the mouse is on its target (Tooltip({ target, hintText })).
- THEMES: styleName "minimal" / "minimalDark" (Tooltip.looks: on the ground of the window with a line, no shadow,
  no arrow); Tooltip.show(target, text, Tooltip.looks.minimal) for a bubble at an object.
- THE BUBBLE: an optional arrow (lbl_arrow, px) that points at the mouse / the target; the
  edge of the bubble (lbl_border) goes around the arrow too, as one line. The bubble never goes out of the screen:
  it slides inside, or goes to the other side when there is no room (top <-> bottom, left <-> right); the arrow
  still points at its place.
- Tooltip.show(target, text, look, side, content): a bubble at an object, not under the mouse (Ex: the "Click
  again" of a SmartButton ask); it returns the bubble, bubble.remove() takes it away. look: Tooltip.BUBBLE_LOOK keys.
  It stays at its target while a box under it scrolls, and hides while the target is out of sight. The popover does the same.
- CONTENT: content: function (bubble) { ... } builds its own objects in the bubble in place of the text
  (a title and a text, a shortcut, a user card...); they are made one under the other (look.contentGap).
- POPOVER: trigger: "click" (or Tooltip.openPopover()): a click on the target opens the bubble and it
  stays; its content can be clicked (buttons, fields). A click outside, Escape or a second click on the target closes
  it. One popover at a time (Tooltip.closePopover()).
- SCALE: scale (the param of Tooltip(), look.scale of Tooltip.show() / openPopover()) multiplies every
  size of the bubble: its text, padding, round corners, edge, shadow, arrow and its gaps. null (default):
  basic.uiScale when the bubble opens (1; a page fitted with page.fit() sets 1 / page.zoom: the bubble keeps its
  size on the screen). The objects of content(bubble) are made by the page: bubble.look.scale is their scale.

USAGE:
btn.tooltip = Tooltip({ target: btn, hintText: "Save the file", hintPosition: "top", lbl_arrow: 10 });
avatar.tooltip = Tooltip({ target: avatar, content: function (bubble) { Label({ text: "Ayşe Kaya", bold: 1 }); } });
btnShare.tooltip = Tooltip({ target: btnShare, trigger: "click", lbl_arrow: 12, content: function (bubble) {
    Label({ text: "Share the link" });
    SmartButton({ labelText: "Copy", onClick: function () { Tooltip.closePopover(); } });
} });
const bubble = Tooltip.show(button, "Click again to delete.", { color: "#E8796D", textColor: "white", arrow: 12 });
bubble.remove();
Tooltip.show(button, "Saved", { arrow: 10, scale: 1.5 }); // every size x 1.5 (default: basic.uiScale)
```

# Badge (badge)

Notification badge on an object: a dot or a number; 0 and 1 can be shown as numbers, and the dot and the number can have their own look; style packages ozden (the default), light and dark.

- file: `_basic/comp/badge.js`
- examples: `_basic/examples/badge.htm`

## Badge

`_basic/comp/badge.js` v26.11

Params:

- `key: "0"`
- `value: 0`
- `maxValue: 99`
- `showPlus: 1`: 1: over maxValue -> "99+"
- `showZero: 0`: 1: 0 is shown as "0" (0: hidden)
- `dotForOne: 1`: 1: a dot for 1, 0: the number "1"
- `dotSize: 10`
- `badgeStyle: { color, border, borderColor, textColor }`: The dot and the number (Ex: a white ring: border: 3, borderColor: "white")
- `dotStyle: {}`: Only the dot, over badgeStyle: top, right...
- `numberStyle: {}`: Only the number, over badgeStyle: fontSize, bold, padding, round, top, right...
- `styleName: "ozden"`: "ozden", "light", "dark" or a name added to Badge.styles
- `style: {}`: WHY: the look is in the params above; the packages are packages of params (see Badge.styles).

Functions: `setValue(value)`, `getValue()`, `show()`, `hide()`, `getState()`, `isVisible()`, `setState(state)`

Style packages: `ozden`, `light`, `dark`

## Notes of its source

```text
Badge - v26.11

UI COMPONENT
- A notification badge on an object: it covers its container (100%) and shows a dot or a number at its top
  right corner.
- 0: hidden (showZero: 1 -> "0"), 1: a dot (dotForOne: 0 -> "1"), more: the number (over maxValue: "99+").
- "", null or undefined: no value, hidden (also with showZero: 1). getValue() gives 0 for it.
- badgeStyle is the look of the dot and the number; dotStyle changes only the dot and numberStyle only the number
  (over badgeStyle).
- Style packages (styleName): "ozden" (the default: an indianred mark with a thin dark edge, a dark number),
  "light" and "dark" (the look of the kit: a pill in the danger color with a white bold number, a circle for one
  digit, a ring in the color of the page around it). Badge.styles. A param you give wins over the package.

USAGE:
const badge = Badge({ value: 5 }); // In the object that gets the badge (or: box.add(badge))
badge.setValue(0); // hidden
badge.setValue(1); // a dot
badge.setValue(12); // the number

Badge({ styleName: "light", value: 5 }); // the look of the kit ("dark" on a dark page)

// A number with a white ring, also for 0 and 1:
Badge({
    value: 0,
    showZero: 1,
    dotForOne: 0,
    badgeStyle: { color: "indianred", border: 3, borderColor: "white", textColor: "white" },
    numberStyle: { fontSize: 14, bold: 1, padding: [8, 3], round: 20, top: -10, right: -14 },
});
// NOTE: A number that stands out of the corner (top / right < 0) needs a container with clipContent: 0.
```
