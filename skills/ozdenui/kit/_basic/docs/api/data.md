# GraphBox (graph-box)

Charts with no library: one file draws them as SVG. Line, area, bar, pie, doughnut, radar, scatter and bubble, with a tooltip, a legend, a table and its themes (light, dark, minimal).

- file: `_basic/comp/graph-box.js`
- examples: `_basic/examples/graph-box.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## GraphBox

`_basic/comp/graph-box.js` v26.12

Params:

- `key: "0"`
- `width: 500`
- `height: 300`
- `type: "line"`: "line", "area", "bar", "pie", "doughnut", "radar", "scatter", "bubble"
- `theme: "light"`: "light", "dark", "auto" (follows the system setting), "minimal", "minimalDark"
- `titleText: ""`
- `subtitleText: ""`
- `labels: null`: ["Jan", "Feb", "Mar"]
- `values: null`: [12, 19, 7] Shortcut: creates one dataset.
- `datasets: null`: [{ label: "2026", data: [12, 19, 7], ...see A DATASET above }]
- `data: null`: { labels, datasets } (Used instead of labels, values and datasets.)
- `legend: "auto"`: "auto" (2+ datasets; a pie: at the right, or at the bottom of a narrow box), "top", "bottom", "left", "right", "none"
- `stacked: 0`: 1: Bars one on the other, lines and areas over each other. The tooltip adds totalText.
- `horizontal: 0`: 1: The values grow to the right. (Long names read better so.)
- `totalText: "Total"`: The last row of the tooltip of a stacked chart. "": No total
- `targetLines: null`: [{ value: 90000, label: "Target", color: "" }] No label: its value. label: "": No text.
- `maxSlices: 8`: A pie, a doughnut: at most this many slices; the smallest ones become "Other". 0: No limit.
- `otherText: "Other"`: The name of that slice
- `centerText: ""`: The big text in the middle of a doughnut. Ex: "1,284"
- `centerSubText: ""`: The small text under it. Ex: "Users"
- `beginAtZero: 1`: 1: The value axis holds 0. (A bar chart always holds it: the length of a bar is its value.)
- `minValue: null`: null: From the values.
- `maxValue: null`: null: From the values. Ex: 100
- `softMinValue: null`: The axis goes at least this low. Unlike minValue, a smaller value still widens it.
- `softMaxValue: null`: The axis goes at least this high. Ex: 260
- `valueStep: 0`: 0: The axis finds its own step. Ex: 1: a line and a text for every whole number.
- `minX: null`: scatter, bubble: the limits of the x axis. null: From the values. (They do not hold 0 by themselves.)
- `maxX: null`
- `sizeText: "Size"`: bubble: the name of its size in the tooltip
- `xAxisText: ""`: A small title under the chart. Ex: "Height (cm)"
- `yAxisText: ""`: A small title at the left of the chart, turned. Ex: "Weight (kg)"
- `showValues: 0`: 1: The values on the chart, only where they fit.
- `tableView: 0`: 1: A table of the values in place of the chart. setTableView()
- `tableHeadText: ""`: The title of the first column of the table
- `useScrollBar: 1`: basic/scroll-bar.js on a long legend and on the table (when it is loaded before). 0: no bar.
- `maxLabels: 0`: At most this many labels on the index axis. 0: As many as fit.
- `curve: "linear"`: "linear", "smooth" (never goes over a value)
- `showPoints: "auto"`: "auto": When there is room for them. 1, 0
- `formatValue: null`: function (value) { return value + " ₺"; } For the tooltip and the value axis.
- `formatX: null`: scatter, bubble: the same for the x axis.
- `locale: ""`: "": The language of the browser. Ex: "tr-TR"
- `maxCount: 0`: addValue(): 0: No limit. Ex: 20 (the first value is removed, for live data)
- `emptyText: "No data"`: In the middle of a chart with no values. "": Nothing
- `animated: 0`: 1: Small motions when the data changes. setAnimated()
- `onClick: function (self, item, event)`: item: { datasetIndex, index, label, value, datasetLabel, dataset }
- `style: { box, colors, title, subtitle, legend, axis, bar, line, target, pie, radar, scatter, values, table, scrollBar, tooltip }`

Functions: `whenReady(func)`, `update()`, `setData(data)`, `setLabels(labels)`, `setDatasets(datasets)`, `setValues(values, datasetIndex = 0)`, `addValue(label, values)`, `addPoint(point, datasetIndex = 0)`, `addDataset(dataset)`, `removeDataset(position)`, `setDatasetVisible(position, visible)`, `setSliceVisible(index, visible)`, `setType(type)`, `setCenterText(text, subText = box.centerSubText)`, `setTitleText(text)`, `setSubtitleText(text)`, `setLegend(legend)`, `setShowValues(value)`, `setTableView(value)`, `getTableData()`, `getCanvas(scale = 2)`, `getImage(imageType = "image/png", scale = 2)`, `download(fileName = "chart.png")`, `setTargetLines(lines)`, `setMaxSlices(count)`, `setStacked(stacked)`, `setHorizontal(horizontal)`, `setAnimated(value)`, `setCurve(curve)`, `setValueLimits(minValue, maxValue)`, `setSoftLimits(softMinValue, softMaxValue)`, `setValueStep(step)`, `setXLimits(minX, maxX)`, `setAxisTexts(xAxisText, yAxisText)`, `setFormatValue(func)`, `setFormatX(func)`, `setTheme(theme)`, `setStyle(style)`

## Notes of its source

```text
GraphBox - v26.12

NEW PROJECTS: the chart of new pages and projects, with theme: "dark" on a dark page. The model
page is _basic/examples/graph-box.htm. A small box with a number and a graph stays MiniGraphBox / SparkLineBox.

UI COMPONENT
- Charts with no library: this one file draws the whole chart as one SVG. No Chart.js, no other file, no internet.
  (An old page of ChartBox, the bridge to Chart.js, can move over: see below.)
- Chart types: "line", "area", "bar" (more than one dataset: bars side by side; stacked: 1 one on the other;
  horizontal: 1 bars that grow to the right), "pie", "doughnut" (the first dataset: a part of the whole), "radar",
  "scatter" and "bubble" (two number axes: data: [{ x: 1, y: 2 }]).
- Light and dark themes ("light", "dark", "auto"), and "minimal", "minimalDark" (the lines of _designs/minimal-theme.htm:
  its colors and its shapes: smaller texts, less round, thin lines). A dataset gets its color from the theme and keeps it,
  also when another dataset is hidden or removed.
- The axis finds clean numbers by itself (0, 20K, 40K...). A label that has no room is skipped (a line chart: time)
  or it turns (a bar chart: every bar needs its name).
- Mouse, touch and keyboard: a tooltip with every dataset at that place. (Left / right arrows, Escape, Enter.)
- The legend hides and shows a dataset (or a slice of a pie) with a click.
- targetLines: a line of a goal or a limit over the chart, with no dataset: [{ value: 90000, label: "Target" }]. The axis
  holds it, and the tooltip shows it next to the values.
- maxSlices: a pie with too many slices can not be read, so its smallest slices become one "Other" slice. The tooltip
  names them and the table keeps every one of them.
- showValues: 1: the values on the chart, only where they fit: at the end of a bar, in a part of a stack, in a slice,
  at the end of a line. A value that has no room stays in the tooltip and in the table.
- setTableView(1): the same values as a table. A chart can not be read by everyone (a color, a screen reader); this
  can. getTableData() gives its rows.
- A long legend and the table scroll, with the bar of basic/scroll-bar.js (v26.12) when it is loaded before, made the
  first time they scroll (useScrollBar: 0 -> no bar).
- getImage() and download("chart.png"): the whole card as a picture.
- animated: 1: a change of the data moves the marks to their new places, a new value of a live chart slides in, the
  tooltip follows softly. No motion at the first view, and none when the system asks for less motion.

USAGE:
const sales = GraphBox({
    width: 500, height: 300,
    type: "bar",
    titleText: "Sales",
    labels: ["Jan", "Feb", "Mar"],
    values: [12, 19, 7], // Shortcut for one dataset. Or: datasets: [{ label: "2026", data: [12, 19, 7] }]
    formatValue: (value) => value + " ₺",
    onClick: (self, item) => println(item.label + ": " + item.value),
});
sales.addValue("Apr", 15);
sales.setTheme("dark");

A SCATTER DATASET: { label: "Group A", data: [{ x: 170, y: 65, label: "Ayşe" }, [182, 80]] }
- A bubble has a size too: { x: 170, y: 65, r: 12 } or [170, 65, 12]. (Its area follows the value.)
- graph.addPoint({ x: 1, y: 2 }, 0) adds a point to a dataset.

A DATASET: { label: "2026", data: [12, null, 7], color: "#2A78D6", type: "line" }
- null in data: no value at that place (a line breaks there).
- color: its own color. colors: [...]: a color for each bar.
- type: "line", "area", "bar" (only this dataset; the others keep the type of the chart: a mixed chart).
- fill: 1 (a soft area under the line), "gradient" (it fades towards the base line). fillTo: "start": the area ends at
  the start of the axis, not at 0. (Ex: a cold room: under 0 an area up to 0 would fill the part over the line.)
- showInLegend: 0: no item in the legend.
- curve: "linear", "smooth". dashed: 1 (Ex: a target). showPoints: 1, 0, "auto". hidden: 1.

MOVING A PAGE FROM ChartBox: the same functions (setType, setValues, addValue, setData, update, setTheme, download...)
and these changes:
- title, subtitle -> titleText, subtitleText. style.chart -> style.colors.
- In a dataset: tension -> curve: "smooth". borderDash -> dashed: 1. pointRadius: 0 -> showPoints: 0.
  borderColor / backgroundColor -> color. fill: true -> fill: 1. ChartBox.gradient() -> fill: "gradient".
- options.scales.y.max -> maxValue. suggestedMax -> softMaxValue. ticks.stepSize -> valueStep.
  options.scales.x.ticks.maxTicksLimit -> maxLabels. options.cutout -> style.pie.hole.
  options.elements.point.radius: 0 -> showPoints: 0. A color for each slice: backgroundColor: [...] -> colors: [...].
  fill: "start" -> fillTo: "start". maxBarThickness -> style.bar.maxThickness. A legend filter -> showInLegend: 0.
- There is no options, plugins and box.chart: this is not Chart.js. A chart with two value axes can not be made, on purpose:
  where two scales meet is free, so it shows a relation that is not in the data. (Two charts, one under the other.)
- "polarArea" is not here yet.

NEEDS: basic.js v26.10.25 (basic.resolveTheme, listenTo, setFocusRing...).
```

# Gauge (gauge)

A value drawn on an arc: a full ring or a half arc.

- file: `_basic/comp/gauge.js`
- examples: `_basic/examples/gauge.htm`

## Gauge

`_basic/comp/gauge.js` v26.09

Params:

- `key: "0"`
- `width: 180`
- `height: 180`
- `value: 0`
- `minValue: 0`
- `maxValue: 100`
- `startAngle: 0`: 0: the top (12 o'clock). They grow clockwise.
- `sweepAngle: 360`: 360: a full ring. 180: a half arc.
- `radius: 74`
- `markerValue: null`: null: no marker line. (A target, a reserve, a limit...)
- `valueText: ""`: "": the value itself, with decimals and valueSuffix.
- `valueSuffix: "%"`
- `decimals: 0`
- `subText: ""`: The small line under the value.
- `titleText: ""`: Under the whole gauge.
- `duration: 600`: Length of the animation, in milliseconds.
- `ariaLabel: "Gauge"`
- `onChange: function (self)`
- `styleName: "light"`: "light" ("classic": its old name), "dark", "modern" or a name added to Gauge.styles
- `style: { track, bar, marker, value, sub, title }`: Light style package (default)

Functions: `setValue(value, silent = 0)`, `setMarkerValue(value)`, `setBarColor(color)`, `setValueText(text)`, `setValueSuffix(text)`, `setSubText(text)`, `setTitleText(text)`, `setRange(minValue, maxValue)`, `refresh()`

Style packages: `light`, `dark`, `modern`, `classic`

## Notes of its source

```text
Gauge - v26.09

UI COMPONENT
- A value drawn on an arc: a full ring (sweepAngle: 360) or a half arc (sweepAngle: 180).
  Both are the same drawing, only the swept angle is different.
- Parts: the track behind, the bar of the value, an optional marker line (a target, a reserve,
  a limit), the value in the middle, a line under it and a title under the whole gauge.
- Everything is one SVG, so it stays sharp at every size and the value moves with a CSS
  transition. No image file and no other library is needed.
- Angles: 0 is the top (12 o'clock) and they grow clockwise. A half arc that opens upwards is
  startAngle: -90, sweepAngle: 180.
- The drawing area is measured from the arc itself, so a half arc does not leave an empty half.

USAGE:
const battery = Gauge({ width: 180, height: 180, value: 46, subText: "Charging", styleName: "dark" });
battery.setValue(72);
battery.setBarColor("#F2B24C");

const nozzle = Gauge({
    width: 200, height: 130,
    startAngle: -90, sweepAngle: 180,      // half arc
    maxValue: 300, value: 215,
    valueSuffix: "°", titleText: "Nozzle",
    markerValue: 220,                      // the target line
});
nozzle.setMarkerValue(240);
```

# MiniGraphBox (mini-graph-box)

Small KPI box with a title, a value, an icon and a live bar graph.

- file: `_basic/comp/mini-graph-box.js`
- examples: `_basic/examples/mini-graph-box.htm`

## MiniGraphBox

`_basic/comp/mini-graph-box.js` v26.12

Params:

- `key: "0"`
- `width: 200`
- `height: 80`
- `titleText: "Sold Items"`
- `valueText: "1.3K"`
- `allowHtml: 0`: 1: titleText and valueText are HTML (only for your own texts)
- `iconFile: ""`: "": No icon
- `barColor: "tomato"`
- `values: []`: [10, 20, { value: 15, color: "orange" }]
- `maxValue: 0`: 0: Auto (the biggest visible value is the top of the graph)
- `animated: 1`: 1: Bar heights change with a short motion.
- `showTooltip: 1`: 1: the value of the bar under the mouse, in a small box (at once)
- `valueFormat: function (value, index, self)`: The text of the tooltip
- `onClick: function (self)`
- `style: { box, text, title, valueText, icon, bars, tooltip }`

Functions: `addValue(value, color)`, `setValues(values)`, `getValues()`, `getLastValue()`, `clear()`, `setTitleText(text)`, `setValueText(text)`, `setIcon(iconFile)`, `setBarColor(color)`, `setMaxValue(maxValue)`, `refresh()`

## Notes of its source

```text
MiniGraphBox - v26.12

UI COMPONENT TEMPLATE
- A small box with a title, a value text, an icon and a bar graph.
- The title, value text and icon can be changed. (setTitleText, setValueText, setIcon)
- The bar color can be changed. (setBarColor) A value can have its own color too. (addValue(12, "red"))
- New values are added to the right. When the graph is full, the first value is removed
  and all the bars move one step to the left.
- WHY: Bar objects are created one time. Only their heights and colors change. (Fast for live data)
- Bar count: As many bars as fit in the width. It is calculated again when the size changes.
- TOOLTIP ("at once, no delay"): the mouse over the bars shows the value of the bar under it in a
  small box over the bar. The bar is found from the mouse x (the bars are thin), the box follows live values.
  valueFormat(value, index, self) makes its text; showTooltip: 0 turns it off.

VALUE: A number, or { value, color }

USAGE:
const graph = MiniGraphBox({ titleText: "Sold Items", valueText: "1.3K", iconFile: "carrot.png", barColor: "tomato" });
graph.addValue(24);
graph.addValue(30, "orange");
graph.setValues([10, 20, 15]);
MiniGraphBox({ valueFormat: function (value) { return value + " items"; } });
```

# SparkLineBox (spark-line-box)

KPI box with a line graph, a trend badge, min/max dots and a hover tooltip.

- file: `_basic/comp/spark-line-box.js`
- examples: `_basic/examples/spark-line-box.htm`

## SparkLineBox

`_basic/comp/spark-line-box.js` v26.12

Params:

- `key: "0"`
- `width: 200`
- `height: 80`
- `titleText: "Sold Items"`
- `valueText: "1.3K"`
- `allowHtml: 0`: 1: titleText, valueText, trendText and the text of valueFormat are HTML (only for your own texts)
- `iconFile: ""`: "": No icon
- `lineColor: "tomato"`
- `values: []`: [10, 20, { value: 15, color: "orange" }]
- `maxPoints: 30`: How many values are shown
- `minValue: null`: null: Auto. 0: The base line is always zero.
- `maxValue: 0`: 0: Auto (the biggest visible value is the top of the graph)
- `curve: "smooth"`: "smooth", "linear"
- `showArea: 1`: 1: Light fill under the line
- `showLastDot: 1`: 1: A dot on the last value
- `showMinMax: 0`: 1: Dots on the smallest and the biggest value
- `showTrend: 1`: 1: Trend badge (last value compared with the first visible value)
- `trendText: ""`: Your own badge text. "": Calculated. (Ex: "▲ 12%")
- `showTooltip: 1`: 1: Tooltip with the value on mouse over
- `animated: 1`: 1: The line moves with a short motion when a value is added.
- `valueFormat: function (value)`: Tooltip text
- `onClick: function (self)`
- `style: { box, text, title, valueText, icon, trend, graph, tooltip }`

Functions: `addValue(value, color)`, `setValues(values)`, `getValues()`, `getLastValue()`, `clear()`, `setTitleText(text)`, `setValueText(text)`, `setIcon(iconFile)`, `setLineColor(color)`, `setMaxValue(maxValue)`, `setMinValue(minValue)`, `setTrendText(text)`, `setMaxPoints(maxPoints)`, `refresh()`

## Notes of its source

```text
SparkLineBox - v26.12

UI COMPONENT TEMPLATE
- An alternative to MiniGraphBox: a small KPI box with a title, a value text, an icon and a line graph (sparkline)
  instead of bars. Same API: addValue, setValues, setTitleText, setValueText, setIcon...
- The line is drawn with SVG (one path for the line, one for the area under it). Objects are created one time,
  only the path data changes. (Fast for live data)
- Trend badge: "▲ 12%" or "▼ 3%", the last value compared with the first visible value. (showTrend, or your own trendText)
- Last value dot, optional min / max dots, and marked values: addValue(95, "red") draws a dot in that color.
- Mouse over: a tooltip shows the value of the nearest point. (showTooltip: 1)
- maxPoints: How many values are kept. New values are added to the right, the first value is removed when it is full.
- minValue / maxValue: 0 or null means auto (the smallest / biggest visible value). minValue: 0 keeps the base line at zero.
- curve: "smooth" or "linear".

VALUE: A number, or { value, color }

USAGE:
const graph = SparkLineBox({ titleText: "Sold Items", valueText: "1.3K", iconFile: "carrot.png", lineColor: "tomato" });
graph.addValue(24);
graph.addValue(95, "red"); // Marked value: a red dot on the line
graph.setValues([10, 20, 15]);
SparkLineBox({ titleText: "CPU", maxValue: 100, minValue: 0, valueFormat: (value) => value + "%" });
```

# TimeLine (time-line)

A vertical time line of what happened, and when: a dot for every item and a line between the dots; it grows with new items. For the steps of a job and the step of now: StepBar. Light, dark and minimal looks.

- file: `_basic/comp/time-line.js`
- examples: `_basic/examples/time-line.htm`, `_basic/examples/minimal-theme.htm`

## TimeLine

`_basic/comp/time-line.js` v26.09

Params:

- `key: "0"`
- `width: 320`: A number or "100%". (The height always grows with the items.)
- `items: []`: [{ time, text, description, color, key, data }] or ["Order created"]
- `itemGap: 20`: Space between two items. (The line is drawn in it.)
- `dotSize: 12`
- `lineWidth: 2`
- `showLine: 1`: 0: Only the dots.
- `clickableItems: 0`: 1: An item can be clicked. (onClick)
- `enabled: 1`
- `onClick: function (self, item, index)`
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark" or a name added to TimeLine.styles
- `style: { row, dot, line, time, title, description, hover, disabled }`: Light style package (default)

Functions: `setItems(items)`, `getItems()`, `addItem(item)`, `clear()`, `setEnabled(enabled)`, `refresh()`, `setTheme(styleName)`

Style packages: `light`, `dark`, `minimal`, `minimalDark`

## Notes of its source

```text
Time Line - v26.09

UI COMPONENT TEMPLATE
- A simple vertical time line: a dot for every item and a line between the dots.
- An item has a time, a text and a description. All of them are optional.
- The component grows with its items (height is always "auto"). Put it in a scrolling
  Box or in a VGroup for a long list.
- Every color, size and space is in the style object. Nothing else is needed: no image
  files, no other component.
- What happened, and when: a history that grows (addItem). For the steps of a job and the step of now: StepBar.
- Style packages: "light" (default), "dark", "minimal", "minimalDark". Select with styleName (TimeLine.styles), or
  later with setTheme(). minimal and minimalDark also give the sizes (dotSize, lineWidth, itemGap) the page does not give.

ITEM: { time, text, description, color, key, data } (style.title and style.description are the look of the two texts)
- A string is also accepted: "Order created" -> { text: "Order created" }
- color: The color of the dot of that item. (Empty: style.dot.color)
- key and data are not shown. They come back in onClick.

USAGE:
const timeLine = TimeLine({
    width: 320,
    items: [
        { time: "09:30", text: "Order created", description: "Order #1024 was created." },
        { time: "11:00", text: "Packed", color: "#E0A038" },
    ],
    clickableItems: 1,
    onClick: function (self, item, index) { println(item.text); },
});
timeLine.addItem({ time: "14:20", text: "Sent" });
timeLine.setItems([]);
TimeLine({ styleName: "dark", items: ["Order created", "Packed"] }); // On a dark page
timeLine.setTheme("minimal");
```

# JsonView (json-view)

A value of JSON as a tree: the answer of a server, a settings file. Keys and values in colors, the path of a row, right click to copy. A list of a million items opens at once. A text that is not JSON shows its error. Light and dark themes.

- file: `_basic/comp/json-view.js`
- needs: `_basic/comp/tree-view.js`, `_basic/comp/context-menu.js`
- examples: `_basic/examples/json-view.htm`, `_basic/examples/gallery-styled.htm`

## JsonView

`_basic/comp/json-view.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: "100%"`: A number or "100%": its rows scroll inside it. "auto": it grows with its rows.
- `value: null`: A value of JSON. null: emptyText
- `expandLevel: 1`: How many levels are open at the start. 0: only the first rows, closed.
- `pageSize: 100`: A list or an object with more items than this comes in pages.
- `emptyText: "No value"`
- `copyValueText: "Copy value"`
- `copyPathText: "Copy path"`
- `useScrollBar: 1`: basic/scroll-bar.js (when it is loaded), with a height that is not "auto". 0: the scrollbar of the browser
- `ariaLabel: "JSON"`
- `onSelect: function (self, entry)`: A row was chosen (See AN ENTRY above). (Not at create time, not with selectPath())
- `onCopy: function (self, text)`: A value or a path is on the clipboard.
- `styleName: "light"`: "light", "dark" or a name added to JsonView.styles
- `style: { box, fontFamily, kinds, tree, error, menuStyleName, menu, menuMinWidth }`: Light style package (default)

Functions: `setValue(value)`, `getValue()`, `setJsonText(text)`, `getSelectedPath()`, `getSelectedPathText()`, `getSelectedValue()`, `selectPath(path)`, `expandAll()`, `collapseAll()`, `setTheme(styleName)`

Style packages: `light`, `dark`

## Notes of its source

```text
JsonView - v26.11

UI COMPONENT
- A value of JSON as a tree: the answer of a server, a settings file, a dictionary of a program. Its keys and its values in
  colors, a branch opens with its arrow.
- NEEDS _basic/comp/tree-view.js, loaded first. _basic/comp/context-menu.js, when it is loaded, gives the right click its menu.
- A value of any size: the rows of a branch are made when it opens, and a long list comes in pages ([0 … 99], [100 … 199]),
  so a list of a million items opens at once.
- Which value is this? A click on a row gives its path (users[0].name) with onSelect. Right click, or Ctrl+C on a row: its
  value (a list or an object as JSON text) or its path goes to the clipboard.
- A text of JSON: setJsonText(). A text that is not JSON shows its error, it does not stop the page.
- Keyboard: the keys of TreeView: the arrows, Home, End, a letter jumps to a key.
- height: a number or "100%": its rows scroll inside it. "auto": it grows with its rows.
- Style packages: "light" (default), "dark". Select with styleName (JsonView.styles), or later with setTheme().

USAGE:
const view = JsonView({
    height: 400,
    value: { name: "Ada", age: 36, tags: ["a", "b"], address: { city: "İzmir" }, active: true, phone: null },
    expandLevel: 1,
    onSelect: function (self, entry) { println(entry.pathText + " " + entry.kind); },
});
view.setValue({ a: 1 });
view.setJsonText('{"a": 1}');
view.getValue();
view.getSelectedPath();                 // ["tags", 0]
view.getSelectedPathText();             // tags[0]
view.getSelectedValue();                // "a"
view.selectPath(["address", "city"]);   // opens the rows down to it
view.expandAll();
view.collapseAll();
view.setTheme("dark");

AN ENTRY (onSelect): { key, label, kind, path, pathText, value }
- kind: "object", "array", "string", "number", "boolean", "null", or "page" (a row like [0 … 99]).
- value: the value of a string, a number, a boolean or null. An object or a list: null (getSelectedValue() gives it).
```

# JsonEditor (json-editor)

A list or an object of JSON written in a table: add, sort and drag rows; a switch, a color, a picture or a choice in a cell; a list in a cell opens as a table of its own. Paste from a spreadsheet, a JSON view, its own undo. In the page, or in a window with Apply. Light, dark and minimal themes.

- file: `_basic/comp/json-editor.js`
- needs: `_basic/comp/context-menu.js`, `_basic/comp/search-input.js`
- examples: `_basic/examples/json-editor.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## JsonEditor

`_basic/comp/json-editor.js` v26.12

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: 400`
- `value: []`: A list or an object (or its JSON text). The editor reads it into its rows: the value of the page does not change.
- `titleText: ""`: The name of the value at the start of the path. "": texts.list or texts.object
- `noteText: ""`: A soft line under the title (Ex: what a row holds)
- `columns: []`: [A COLUMN] (See A COLUMN above): the columns of an empty list; the kind and the choices of a column
- `showTitleBar: "auto"`: "auto": when there is a title, a note or a table opened in a cell. 1: always
- `showHint: 1`: The keys of the cells at the bottom
- `showViewSwitch: 1`: Table | JSON and the copy of the JSON at the top right. 0: the page shows the text itself (a Text view of its own)
- `exactNumbers: 0`: 1: a number JavaScript keeps another way (0.123456789012345678, 9007199254740993) is not taken from a cell, a paste or the JSON view: the cell keeps its value, the status and the next getValue() say why (a page that saves the JSON of a database)
- `pictureBase: ""`: The address the relative pictures of the cells are read from. "": the page
- `ariaLabel: ""`: "": the titleText
- `texts: { list, object, name, value, addRow, addColumn, a… }`
- `onChange: function (self, value)`: The value changed in the table: a list or an object. (Not at create time, not with setValue())
- `onPickColor: null`: function (self, cell) { }: your own color picker for a color cell (See A CELL above). null: the one of the browser
- `onPickPicture: null`: function (self, cell) { }: a list of pictures for a picture cell (a click on its picture). null: the address is written
- `colorOf: null`: function (value, self) { return a color }: the color a swatch paints, when only the page can read it (Ex: a token of another document). null: the value
- `optionsOf: null`: function (key, value, self) { return [choices] or null }: the choices of a text of this name (a column, a row of an object), besides columns
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark" or a name added to JsonEditor.styles
- `style: { box, colors, fontSize, headFontSize, titleFontSize, codeFontFamily, rowHeight, headHeight, scrollBarSize, scrollBarInset, scrollBarHoverInset, popupShadow, searchStyleName, search, menuStyleName, window }`: Light style package (default)

Functions: `getValue()`, `setValue(value)`, `setJsonText(text)`, `getJsonText()`, `setView(view)`, `getView()`, `undo()`, `redo()`, `hasChanges()`, `setTitleText(titleText, noteText = box.noteText)`, `focus()`

Style packages: `light`, `dark`, `minimal`, `minimalDark`

Of the component: `JsonEditor.open(options = {})`

## Notes of its source

```text
JsonEditor - v26.12

UI COMPONENT
- A list or an object of JSON written in a table: the items of a menu, the products of a shop, the settings of a
  program. + adds a row, a click on a cell writes in it, a title sorts, a row is dragged to another place.
- Every shape of a list is kept: [{ a, b }], ["A", "B"], [[1, 2], [3, 4]] and mixed ones ["A", { text: "B" }, "-"].
  An object is a table of names and values.
- A cell that holds a list or an object opens as a table of its own; the path at the top goes back.
- The kind of a column comes from its values and its name: a text, a number, on / off (a switch), a color (a swatch:
  a click on it opens the color picker of the browser, or onPickColor), a picture (a small picture: onPickPicture
  chooses one), a choice (columns: options, or optionsOf). The menu of a column changes its kind, sorts, renames, moves
  and deletes it.
- Paste: a block of a spreadsheet (from the chosen cell), or a JSON list (its items become rows).
  Cmd/Ctrl+C copies the chosen rows as lines of cells.
- The JSON view shows the same value as a text. A text that is not JSON says where its fault is; the table waits.
  showViewSwitch: 0 hides its switch: a page that shows the text in a view of its own.
- Its own undo (Cmd/Ctrl+Z, Shift for redo) and a search of the rows. Only the rows in sight are drawn, so a list of
  thousands of rows opens at once.
- The functions of the rows (onClick...) stay in their rows: a table and a JSON text can not hold their code.
- JsonEditor.open(): the editor in a window over the page, with Cancel and Apply.
- NEEDS _basic/comp/context-menu.js and _basic/comp/search-input.js, loaded first.
- Style packages: "light" (default), "dark", "minimal", "minimalDark" (the minimal theme, _designs/minimal-theme.htm).
  Select with styleName (JsonEditor.styles).

USAGE:
const editor = JsonEditor({
    height: 360,
    titleText: "Products",
    value: [{ name: "Apple", price: 1.2, unit: "kg", color: "#D64545", inStock: true }],
    columns: [{ key: "unit", options: ["kg", "piece"] }],
    onChange: function (self, value) { println(JSON.stringify(value)); },
});
editor.getValue();              // The list or the object. null: the table can not make one now (editor.errorText)
editor.setValue({ a: 1 });      // A new value; its undo starts again. (onChange is not called)
editor.setJsonText('[1, 2]');   // A text that is not JSON shows its error, the table stays.
editor.getJsonText();           // The value as a JSON text of 2 spaces
editor.setView("json");         // "table" or "json"
editor.undo();
editor.redo();
const win = JsonEditor.open({
    titleText: "Products",
    value: products,
    onApply: function (value) { products = value; }, // Apply, when something was changed
    onClose: function () { },                         // after Apply, Cancel or win.close()
});
win.close();                    // win.editor is the JsonEditor of the window
JsonEditor({
    pictureBase: "https://example.com/shop/",          // the relative pictures of the cells are read from here
    onPickPicture: function (self, cell) { myPictureList(cell.value, cell.setValue); },
    colorOf: function (value) { return myTheme.colorOf(value); },             // "var(--brand)" -> "#E0A038"
    optionsOf: function (key) { return (key === "size") ? ["S", "M", "L"] : null; },
});

A COLUMN (columns): { key, kind, options, note, columns }
- key: the name of the column. An empty list shows these columns. In an object: the name of a row.
- kind: "text", "number", "flag" (on / off), "color", "picture", "option". (None: from its values and its name)
- options: the choices of a cell: ["kg", "piece"]. A cell takes another value too, when it is written.
- note: a soft text on the title of the column.
- columns: [A COLUMN]: the columns of the list in its cells (the table it opens as).

A CELL (onPickColor, onPickPicture): { value, key, title, x, y, rect, setValue(value) }
- key: the name of the value (its column, or the name of the row of an object). x, y: the click. rect: the cell on the screen.
- setValue(): writes the cell (the calls of one pick are one step of the undo: a picker may write while it is dragged).

KEYS:
- A cell: a click or a letter writes in it. Tab: the next cell. Enter: the next row. Shift+Enter: a new line in it.
  ↑ ↓: the next row. Esc: gives up. Delete: empties it. Enter on a list or an object opens it.
- The rows: a click on a number chooses it (Shift: up to it, Cmd/Ctrl: one more). Delete deletes them,
  Cmd/Ctrl+D duplicates them, Alt+↑ ↓ moves them. Right click: the menu of a row.
- The window: Cmd/Ctrl+Enter applies. Esc closes it (when something was changed, at the second press).
```

# MarkdownView (markdown-view)

A text written in Markdown, drawn on the page: a report, the answer of an AI. Headings, lists, tables, pictures, code with colors and a button that copies it. A text is never read as HTML. A text that comes piece by piece. Light and dark themes.

- file: `_basic/comp/markdown-view.js`
- needs: `_basic/comp/code-editor.js`
- examples: `_basic/examples/markdown-view.htm`, `_basic/examples/gallery-styled.htm`

## MarkdownView

`_basic/comp/markdown-view.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: "100%"`: A number or "100%": the text scrolls inside it. "auto": it grows with its text.
- `markdownText: ""`: The text. setMarkdownText(), appendText()
- `emptyText: ""`: Shown when there is no text
- `autoScroll: 1`: 1: with appendText() the view follows the end, until the reader scrolls up
- `remotePictures: 0`: 1: a picture with an http address is drawn, not a link (See the note at the top)
- `useScrollBar: 1`: basic/scroll-bar.js (when it is loaded), with a height that is not "auto". 0: the scrollbar of the browser
- `ariaLabel: "Document"`
- `copyText: "Copy"`: The button of a code
- `copiedText: "Copied"`
- `onLinkClick: null`: function (self, address) {}: a link comes to you, not to the browser. null: it opens in a new tab.
- `styleName: "light"`: "light", "dark" or a name added to MarkdownView.styles
- `style: { box, page, text, heading, link, inlineCode, quote, table, line, check, code, codeStyleName, empty, focus, scrollBar }`: Light style package (default)

Functions: `setMarkdownText(text)`, `appendText(text)`, `getMarkdownText()`, `clear()`, `setEmptyText(text)`, `setAutoScroll(value)`, `getHeadings()`, `scrollToHeading(id)`, `scrollToTop()`, `scrollToEnd()`, `setTheme(styleName)`

Style packages: `light`, `dark`

Of the component: `MarkdownView.parse(text, options = {})`

## Notes of its source

```text
MarkdownView - v26.11

UI COMPONENT
- A text written in Markdown, drawn on the page: a report, the notes of a program, the answer of an AI.
- Headings, lists (in lists, with numbers, with check marks), quotes, code, tables, lines, links, pictures, **bold**, *italic*,
  ~~deleted~~, `code`.
- A text is never read as HTML: "<b>" is shown as it is, and a link or a picture with an address like "javascript:..." stays
  a text. No script of a text runs. A picture with a remote address stays a link: a browser loads a picture by itself, so its
  server would learn that the text was opened, and its address can carry data (the answer of an AI). A text you trust:
  remotePictures: 1. A picture of the page and a data: address are always drawn.
- A text that comes piece by piece: appendText(). Only the blocks that changed are drawn again, and the view follows the end
  until the reader scrolls up.
- Code: a button copies it. _basic/comp/code-editor.js, when it is loaded, gives it colors: "python", "javascript", "go", "ruby",
  "json", "html", "css", "sql", "bash" (and "py", "js", "rb", "sh"...).
- height: a number or "100%": the text scrolls inside it (basic/scroll-bar.js when it is loaded). "auto": it grows with its text.
- A click on a link: onLinkClick when it is given, else a new tab. A link to "#a-heading" goes to that heading of the text.
- Style packages: "light" (default), "dark". Select with styleName (MarkdownView.styles), or later with setTheme().

USAGE:
const view = MarkdownView({
    height: 400,
    markdownText: "# A report\n\nSome **bold** words and a [link](https://example.com).",
    onLinkClick: function (self, address) { println(address); },
});
view.setMarkdownText("# Another text");
view.appendText("\n\nThe next words");
view.getMarkdownText();
view.getHeadings();                     // [{ id: "another-text", level: 1, text: "Another text" }]
view.scrollToHeading("another-text");
view.setTheme("dark");

MarkdownView.parse("# Hi").title;       // "Hi": the text without a view
```

# ChatView (chat-view)

A conversation with an AI: the messages of the user in bubbles, the answers drawn as Markdown, an answer that comes piece by piece and three dots while it is waited for, a field that grows, with Send and Stop. Light, dark and minimal themes.

- file: `_basic/comp/chat-view.js`
- needs: `_basic/comp/code-editor.js`, `_basic/comp/markdown-view.js`, `_basic/comp/scroll-area.js`
- examples: `_basic/examples/chat-view.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## ChatView

`_basic/comp/chat-view.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `width: 480`
- `height: 560`: A number or "100%". (Not "auto": the messages scroll above the field.)
- `messages: []`: [{ key, role: "user" | "assistant" | "system", text }]: the messages at the start (a text: an answer)
- `placeholder: "Write a message"`
- `emptyText: ""`: Shown while there is no message (Ex: "Ask something")
- `sendText: "Send"`: The name of the button: a screen reader says it, the mouse shows it
- `stopText: "Stop"`
- `showInput: 1`: 0: only the messages (the page has a field of its own)
- `sendOnEnter: 1`: 1: Enter sends, Shift+Enter makes a new line. 0: Enter makes a new line, Ctrl / Cmd + Enter sends.
- `maxInputLines: 6`: The field grows up to this many lines, then it scrolls
- `busy: 0`: 1: an answer is coming: the dots, and Stop in the place of Send. setBusy()
- `autoScroll: 1`: 1: the view follows a new message and an answer that comes, until the reader scrolls up
- `remotePictures: 0`: 1: a picture of an answer with an http address is drawn (See the note of MarkdownView)
- `ariaLabel: "Conversation"`
- `copyText: "Copy"`: The button of a code in an answer
- `copiedText: "Copied"`
- `onSend: function (self, text, key)`: The user sent a text: its message (key) is on the view, the field is empty again
- `onStop: function (self)`: Stop was pressed (busy is 0 already)
- `onLinkClick: null`: function (self, address) {}: a link of an answer comes to you. null: it opens in a new tab.
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark" or a name added to ChatView.styles
- `style: { box, page, user, system, answerStyleName, answer, dots, field, button, empty, focus, scrollBar }`: Light style package (default)

Functions: `addMessage(message)`, `appendText(key, text)`, `setMessageText(key, text)`, `getMessageText(key)`, `removeMessage(key)`, `clear()`, `setMessages(messages)`, `getMessages()`, `setBusy(value)`, `send()`, `stop()`, `setInputText(text)`, `getInputText()`, `focus()`, `setPlaceholder(text)`, `setEmptyText(text)`, `setShowInput(value)`, `scrollToEnd()`, `scrollToTop()`, `setTheme(styleName)`

Style packages: `light`, `dark`, `minimal`, `minimalDark`

## Notes of its source

```text
ChatView - v26.11

UI COMPONENT
- A conversation with an AI (or with a person): the messages one under the other, an answer that comes piece by piece,
  and a field at the bottom for the next message.
- A message: { key, role, text }. role "user": a bubble on the right, its text as it is written. "assistant" (an answer):
  the whole width, its text is Markdown, drawn by _basic/comp/markdown-view.js (headings, lists, tables, code with a button that
  copies it). "system": a small soft line in the middle. A text is never read as HTML.
- An answer that comes: addMessage({ role: "assistant" }) gives its key, appendText(key, piece) adds every piece. Only the
  end of the answer is drawn again, and the view follows it until the reader scrolls up.
- The field: Enter sends, Shift+Enter makes a new line (sendOnEnter: 0: Enter makes a new line, Ctrl / Cmd + Enter sends).
  The message of the user is added, the field is emptied and onSend(self, text, key) is called (key: the key of that
  message): the page asks for the answer.
  setBusy(1) while it comes: three dots until its first words, and Stop in the place of Send (Stop: setBusy(0), then
  onStop(self)).
- showInput: 0 -> only the messages: the page has a field of its own and adds every message.
- height: a number or "100%" (the messages scroll above the field).
- Needs _basic/comp/markdown-view.js and _basic/comp/scroll-area.js (basic/scroll-bar.js for the bar; _basic/comp/code-editor.js colors the code).
- Style packages: "light" (default), "dark", "minimal", "minimalDark" (_designs/minimal-theme.htm: small and made of
  lines; MinimalAccent makes them in a color of the page). Select with styleName (ChatView.styles), or later with setTheme().

USAGE:
const chat = ChatView({
    width: "100%",
    height: 560,
    emptyText: "Ask something",
    onSend: function (self, text) {
        const key = self.addMessage({ role: "assistant" });
        self.setBusy(1);
        askTheAi(text, function (piece) { self.appendText(key, piece); }, function () { self.setBusy(0); });
    },
});
chat.addMessage({ role: "user", text: "Hello" });
chat.addMessage({ role: "assistant", text: "**Hello!** How can I help?" });
chat.setMessages([{ role: "system", text: "A new conversation" }]);
chat.getMessages();                  // [{ key, role, text }]
chat.setTheme("dark");
```

# LogView (log-view)

The output of a program: colored lines with their time and level, following the last line. Fast output is drawn in batches. Light and dark themes.

- file: `_basic/comp/log-view.js`
- examples: `_basic/examples/log-view.htm`, `_basic/examples/gallery-styled.htm`

## LogView

`_basic/comp/log-view.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `width: "100%"`
- `height: 260`
- `lines: []`: The first lines: "Text" or { text, level, time }
- `maxLines: 1000`: The oldest lines go. 0: no limit
- `autoScroll: 1`: 1: follows the last line
- `showTime: 1`
- `showLevel: 1`
- `wrapLines: 1`
- `emptyText: "No output yet."`
- `newLinesText: "{count} new"`: The button that goes back to the end
- `levelTexts: { info, success, warn, error, debug }`
- `ariaLabel: "Output"`
- `styleName: "light"`: "light", "dark" or a name added to LogView.styles
- `style: { box, line, area, time, levels, empty, newLines, scrollBar, focus }`: Light style package (default)

Functions: `addLine(text, level = "info", time = "")`, `info(text)`, `success(text)`, `warn(text)`, `error(text)`, `debug(text)`, `clearLines()`, `getText()`, `scrollToEnd()`, `setAutoScroll(value)`, `setShowTime(value)`, `setShowLevel(value)`, `setWrapLines(value)`, `setMaxLines(value)`, `setLevels(levels)`, `setTheme(styleName)`

Style packages: `light`, `dark`

## Notes of its source

```text
LogView - v26.11

UI COMPONENT
- The output of a program: one line for each message, colored by its level (info, success, warn, error, debug),
  with its time and the name of its level.
- It follows the last line. A scroll up stops that (the lines being read stay in place); a small "12 new" button
  goes back to the end. It also waits while a text is selected.
- The texts are shown as they are (never as HTML), they can be selected and copied, and their spaces are kept.
  A text with many lines becomes many lines. A long line wraps under its own text (wrapLines: 0: it does not wrap,
  the view scrolls sideways).
- maxLines: the oldest lines go, so a program that writes for days does not fill the memory.
- A fast program does not draw for each line: the lines that come together are drawn together.
- setLevels(["warn", "error"]) shows only those levels.
- Uses ScrollBar (basic/scroll-bar.js) if the page has loaded it; it works without it too.
- Style packages: "light" (default), "dark". Select with styleName (LogView.styles), or later with setTheme().

USAGE:
const log = LogView({ width: 600, height: 300 });
log.addLine("Reading config.json");
log.success("14 files found");
log.warn("photo.jpg is very large");
log.error("disk.bin can not be read");
log.debug("cache: 31 items");
log.addLine("A line of a level of your own", "myLevel");  // its look: style.levels.myLevel (or info)
log.clearLines();
log.getText();                                            // all the lines that are shown, as a text
log.setLevels(["warn", "error"]);  log.setLevels([]);     // [] : all of them
log.setShowTime(0);
log.setShowLevel(0);
log.setWrapLines(0);
log.setAutoScroll(0);                                     // it does not follow the last line
log.setTheme("dark");                                     // the lines stay
log.scrollToEnd();                                        // goes to the end, and follows again
LogView({ styleName: "dark", lines: ["First line", { text: "Second line", level: "warn" }] });
LogView({ levelTexts: { info: "BİLGİ", warn: "UYARI", error: "HATA" }, emptyText: "Henüz çıktı yok.", newLinesText: "{count} yeni" });
```

# ScrollingText (scrolling-text)

A one line text that slides to show its end when it does not fit: always, or only under the mouse.

- file: `_basic/comp/scrolling-text.js`
- examples: `_basic/examples/scrolling-text.htm`

## ScrollingText

`_basic/comp/scrolling-text.js` v26.12

Params:

- `width: 200`
- `height: "auto"`: As high as the text (with the padding)
- `labelText: ""`
- `allowHtml: 0`: 1: the text is HTML (only for your own texts)
- `mode: "always"`: "always": it slides again and again; "hover": only while the mouse is over it
- `speed: 40`: px in a second
- `waitTime: 1.2`: s: at the start and at the end (the longest wait: a short slide waits less)
- `minWaitTime: 0.5`: s: the wait of a very short slide (a few hidden letters are read quickly, but not in a blink)
- `fullWaitDistance: 120`: px: a slide this long (or longer) waits the whole waitTime; a shorter one waits less
- `styleName: "classic"`: "classic" or a name added to ScrollingText.styles
- `style: { box, label, fade }`

Functions: `setLabelText(text)`, `refresh()`

Style packages: `classic`

## Notes of its source

```text
Scrolling Text - v26.12

A one line text that slides to show its end when it does not fit in its box (a long name, a title, a cell).
The text waits at its start, slides to its end, waits, and goes back.
- mode "always": it slides again and again (the faded edges show that there is more text).
- The edges: the left one is clear while the text is at its start, the right one fades where the text goes on; at
  the end the text slides a little more (fade.width), so its last letters are clear too.
- mode "hover": "..." at the end while it waits. The mouse comes: the right edge fades over the "..." (0.3 s), then
  the whole text slides at once; the mouse leaves: it goes back in 0.3 s and "..." comes again
  (Ex: the cells of _basic/comp/tiny-table.js).
- A text that fits never moves. The speed is in px per second, so a long text takes longer, not faster.
- The texts are plain text; allowHtml: 1 lets them be HTML (only for texts of your own code).
- No motion when the system asks for reduced motion: the text ends with "...".

USAGE:
ScrollingText({ width: 200, labelText: "Start. Vegetables are healthy. End." });
ScrollingText({ width: 120, labelText: "A long name of a file.pdf", mode: "hover" });
ScrollingText({ width: 200, labelText: "A long title", waitTime: 2, minWaitTime: 0.8, fullWaitDistance: 200 });
text.setLabelText("Another text");
```

# TinyTable (tiny-table)

A light table for short lists: a colored title row, one line rows (a long text slides under the mouse), a soft color under the mouse; scrolling rows. The new version of TinyTable (M1).

- file: `_basic/comp/tiny-table.js`
- needs: `_basic/comp/scrolling-text.js`
- examples: `_basic/examples/tiny-table.htm`

## TinyTable

`_basic/comp/tiny-table.js` v26.10

Params:

- `width: "auto"`: As wide as the columns
- `height: "auto"`
- `columns: []`: [{ title, width (px), align: "left" | "center" | "right" }]
- `rows: []`: [["text", "text", ...], ...]
- `bodyHeight: "auto"`: "auto" or a number: the rows scroll
- `allowHtml: 0`: 1: the titles and the cells are HTML (only for your own texts)
- `onCellCreate: function (cell, self)`: cell.rowIndex, cell.columnIndex, cell.value, cell.label (Ex: cell.label.bold = 1)
- `onRowClick: function (self, rowIndex)`
- `styleName: "classic"`: "classic", "light", "dark" or a name added to TinyTable.styles
- `style: { box, header, body, cell, rowHover, scrollBar }`: Classic style package (default)

Functions: `setRows(rows)`

Style packages: `classic`, `light`, `dark`

## Notes of its source

```text
Tiny Table - v26.10

A light table for short lists: a colored title row, one line rows (a long text ends with "..."), a soft color under
the mouse.
WHEN TO USE IT: a small table between the lines of a page, like a table in a text, for small
data that needs nothing more: it has no sorting, no search and no selection. A table with them: _basic/comp/data-table.js
(DataTable); very big data: _basic/comp/smart-table.js (SmartTable).
- columns: [{ title, width, align }]; rows: [["1", "404", "Not found"], ...]. The texts are plain text;
  allowHtml: 1 lets them be HTML (Ex: <b>bold</b>), only for texts of your own code, never for user input.
- bodyHeight: "auto" (as high as the rows) or a number: the rows scroll (basic/scroll-bar.js ScrollBar when loaded).
- A text that does not fit ends with "..." and slides under the mouse (_basic/comp/scrolling-text.js ScrollingText,
  mode "hover"; load it first. Without it: only "..."). The text of a cell or a title is cell.label.
- onCellCreate(cell, self): change a cell when it is made (cell.rowIndex, cell.columnIndex, cell.value, cell.label).
- onRowClick(self, rowIndex): a click on a row.
- setRows(rows): new rows (the cells are made again).
- Style packages: "classic" (default), "light", "dark". (TinyTable.styles)

USAGE:
TinyTable({
    columns: [{ title: "ID", width: 50, align: "center" }, { title: "VALUE", width: 80 }, { title: "DESCRIPTION", width: 380 }],
    rows: [["1", "404", "HTTP status code for Not Found"], ["2", "null", "The absence of a value"]],
    style: { header: { color: "indianred" } },
});
```

# DataTable (data-table)

A table for lists of any length: only the rows near the scroll are made (10,000 or 50,000 rows on the screen in about 10 ms), rows of any height, sorting, search, keyboard selection (many rows, from cell to cell), copying as TSV, resizable columns, your own cells and row updates by id. Millions of rows or very many columns: SmartTable.

- file: `_basic/comp/data-table.js`
- needs: `_basic/comp/search-input.js`
- uses when loaded: `_basic/comp/tooltip.js` (a title cut by its column shows its whole text in a bubble)
- examples: `_basic/examples/data-table.htm`, `_basic/examples/data-table-2.htm`, `_basic/examples/data-table-3.htm`, `_basic/examples/data-table-4.htm`, `_basic/examples/data-table-5.htm`, `_basic/examples/data-table-6.htm`, `_basic/examples/minimal-theme.htm`

## DataTable

`_basic/comp/data-table.js` v26.12

Params:

- `width: 600`
- `height: 400`
- `columns: []`: See "A COLUMN" above.
- `rows: []`: [[1, "John", "Paris"], ...] or [{ id: 1, name: "John", city: "Paris" }, ...]
- `idIndex: 0`: The id of a row array: row[idIndex]
- `idKey: "id"`: The id of a row object: row[idKey]
- `sortKey: ""`: "": the order of the data
- `sortDirection: "asc"`: "asc" or "desc"
- `sortRows: 1`: 0: a sort shows its arrow and calls onSort; the rows keep the order of their data (a server orders them)
- `canSelect: 1`: 0: a click runs onRowClick, no row is selected
- `rowHeight: "auto"`: "auto": as high as its text (more lines); a number: one line, cut with "..."
- `titleText: ""`: "": no title in the header
- `showSearch: 0`: 1: a search box in the header (_basic/comp/search-input.js SearchInput must be loaded)
- `searchParams: {}`: More params of the SearchInput. Ex: { placeholder: "Ara" }
- `rowFilter: null`: function (data) { return true; } Only the rows it accepts are seen (with the search). setRowFilter()
- `paintCell: null`: function (cell, value, row, self): paints a cell (cell.color, cell.label.textColor...) when it is made and when its value changes; paintCells() runs it again on the made cells (a state the data does not hold). null: none
- `emptyText: "There are no records."`
- `noResultText: "No records found."`
- `sortIconFile: "data:image/svg+xml;utf8," + encodeURIComponent…`
- `useScrollBar: 1`: basic/scroll-bar.js ScrollBar
- `multiple: 0`: 1: more rows can be selected (Shift, Cmd / Ctrl + a click or an arrow, Cmd / Ctrl + A)
- `canSelectCell: 0`: 1: a cell of the selected row is selected too: Left / Right, Tab go from cell to cell
- `onRowClick: function (self, row)`: A click on a row, or Enter on the selected row
- `onSelect: function (self, row)`: The selected row changed (row: null when nothing is selected), the selected rows (multiple: getSelectedIds()) or the selected cell (canSelectCell: self.selectedColumn). Not with silent: 1
- `onSort: function (self)`: self.sortKey, self.sortDirection
- `onCopy: function (self, text, copied)`: The selection went to the clipboard (Cmd / Ctrl + C, copySelection()). copied: what was selected at the press, { ids, column } (column: the one of the copied cell, null when rows were copied); the selection may be another one now
- `onColumnResize: function (self, column)`: A drag changed the width of a column (column.width: a number now)
- `onRowDoubleClick: function (self, row, column, event)`: column: the column of the cell under the mouse, or null
- `onContextMenu: null`: function (self, row, column, x, y, event): a right click on a row, or the menu key on the selected one; open your menu at x, y (px of the window). null: the menu of the browser
- `styleName: "light"`: "light" ("classic": its old name), "plain", "dark", "minimal", "minimalDark" or a name added to DataTable.styles
- `style: { box, focus, header, headerTitle, search, searchStyleName, titleHintStyleName, titleRow, titleCell, titleIcon, sortIcon, row, empty, scrollBar }`: Light style package (default)

Functions: `setRows(rows)`, `updateRows(rows)`, `addRow(data)`, `updateRow(data)`, `removeRow(id)`, `clearRows()`, `getRows()`, `getRow(id)`, `sortBy(key, direction = "asc")`, `clearSort()`, `search(text, key = "")`, `setRowFilter(fn)`, `select(id, silent = 0)`, `selectCell(id, key, silent = 0)`, `selectAll(silent = 0)`, `clearSelection(silent = 0)`, `getSelectedId()`, `getSelectedData()`, `getSelectedIds()`, `getSelectedText(withTitles = 0)`, `copySelection(withTitles = 0)`, `getCellOfEvent(event)`, `paintCells()`, `scrollToRow(id)`, `setColumnWidth(key, width)`, `setTitleText(text)`, `getBiggestId()`

Style packages: `light`, `plain`, `dark`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
Data Table - v26.12

A table made from data: the columns from a list of objects, the rows from a list of arrays (or objects).
WHEN TO USE IT: the better looking table (style packages, sorting, search, selection, your own
cells, rows of any height). Only the rows near the scroll are made (THE WINDOW, below), so a long list costs as much as
a short one. Measured (headless Chrome, Apple M1, 4 columns), the time to the screen: 2 000, 10 000 or 50 000 rows
about 10 ms (before the window: 0.25 s, 1.2 s, 7.9 s); 50 000 rows: a sort 120 ms, a search 205 ms. Millions of rows,
very many columns: _basic/comp/smart-table.js (SmartTable: rows of one height, it scrolls sideways by columns). A few rows
inside a text: _basic/comp/tiny-table.js (TinyTable).
- Samples: _basic/examples/data-table.htm, data-table-2.htm ... data-table-6.htm (data: assets/data-table/).
- Sorting: a click on a sortable title (again: the other direction), the keyboard (Enter / Space on a title), sortBy().
- Search: showSearch: 1 puts a SearchInput (_basic/comp/search-input.js, load it first) in the header; search(). Escape
  clears it (searchParams: { clearOnEscape: 0 } turns it off).
- A filter of the page (a scope, a status): setRowFilter(fn) shows only the rows whose data fn(data) accepts, together
  with the search. The data stays as it is (no updateRows), and only the rows near the scroll are made. null: no filter.
- Selection: a click, the arrow keys (Home / End), Enter runs onRowClick. select(id), getSelectedData().
- multiple: 1, more rows: Shift + a click or an arrow selects the rows between, Cmd / Ctrl + a click adds a row or takes
  it away, Cmd / Ctrl + A selects them all (selectAll()). getSelectedIds(): the selected rows in their order.
- canSelectCell: 1, a cell of the selected row is selected too (a ring): a click, Left / Right, Tab and Shift + Tab
  (Tab goes on to the next row). selectCell(id, key), box.selectedColumn.
- Cmd / Ctrl + C copies the selected rows as TSV: a tab between the values, a line for each row (they paste into a
  spreadsheet); one row with canSelectCell: its selected cell. getSelectedText() and copySelection(): the rows (1: the
  titles in the first line too); onCopy.
- A column with resizable: 1: a drag of the edge at the right of its title changes its width. setColumnWidth(key,
  width), onColumnResize.
- A title cut by its column (...) shows its whole text in a bubble under the mouse (_basic/comp/tooltip.js, loaded before the
  table is used; without it the title of the browser). Its look: style.titleHintStyleName (Tooltip.looks).
- A double click on a row: onRowDoubleClick(self, row, column, event). A right click, or the menu key (ContextMenu,
  Shift + F10) on the selected row: onContextMenu(self, row, column, x, y, event) opens your menu (_basic/comp/context-menu.js)
  at x, y; the row of the click becomes the selection unless it is one of the selected rows. Without it: the menu of
  the browser. getCellOfEvent(event): the row and the cell under any event of the mouse.
- A state the data does not hold (a changed cell, a row to delete): paintCell(cell, value, row, self) paints a cell
  when it is made (also a row the scroll makes later) and when its value changes; paintCells() paints them again.
- Rows ordered by a server (a page of many): sortRows: 0, a click on a title shows its arrow and calls onSort, and the
  rows keep the order of their data.
- updateRows() adds, changes and removes rows by their id: the sorting, the search and the selection stay.
- Your own cell: column.createView(cell, value, row, self) makes objects in the cell (a chart, a button). It runs
  again when the value of the row changes (updateRows, updateRow).
- The rows scroll with the ScrollBar of basic.js (basic/scroll-bar.js, load it first; useScrollBar: 0 turns it off).
- A table narrower than its columns (a phone): the rows scroll to the side and the titles go with them; an "auto"
  column is never narrower than its minWidth.
- THE WINDOW: up to 300 rows seen, all of them are made (their heights are real, the scroll bar is exact). More: only
  the rows of the screen and half a screen above and under it are made; the others are the empty room of the scroll
  (their measured height, or the mean of the measured rows), so the scroll bar is as long as all the rows. A scroll
  makes the rows that come; past 400 made rows the farthest ones are removed (made again when they come back). The
  sort and the search work on the data, not on the rows; the keys, select() and a sort reach a row not made yet.
  A row is measured again when the font comes, when the width changes and when a row of the screen grows (a picture
  of createView). 10 000 rows: about 200 DOM nodes instead of 90 000; the scroll stays at 60 frames a second.
- box.rowList: the rows that are made now; box.shownRows: the records that are seen ({ id, data, row }: row is null
  while it is not made); getRow(id): the row object or null. The data of every row: getRows(), getSelectedData().
- The values are shown as plain text (a value can not inject HTML).
- Style packages: "light" (default; the old name "classic" works too), "plain" (white, lines only), "dark",
  "minimal", "minimalDark" (the minimal theme, _designs/minimal-theme.htm: as SmartTable "minimal"). (DataTable.styles)

A COLUMN:
{
    key: "age",           // its name (sortBy("age"), search(text, "age"))
    title: "Age",         // the text of the title ("": an empty title)
    valueIndex: 3,        // the index of the value in a row array (no value: the index of the column).
                          // A row object: row[key].
    type: "number",       // "text" (default) or "number": how it is sorted (a text of a long number by all its digits)
    width: 100,           // a number or "auto" (default): the "auto" columns share the width that is left
    minWidth: 100,        // an "auto" column is never narrower (default 100); a narrower table scrolls to the side
    align: "left",        // "left" (default), "center", "right"
    sortable: 1,          // a click on the title sorts the rows
    resizable: 1,         // a drag of the edge at the right of the title changes the width (not under its title)
    iconFile: "",         // a small icon before the title
    cellColor: "",        // the color of the cells of the column ("": the color of the row)
    cellStyle: {},        // props of the labels of the column (Ex: { fontSize: 12, bold: 1 })
    createView: null,     // function (cell, value, row, self) {}: your objects in the cell (cell.label is hidden)
}

USAGE:
const table = DataTable({
    width: 600,
    height: 400,
    titleText: "Customers",
    showSearch: 1,
    columns: [
        { key: "id", title: "#", valueIndex: 0, type: "number", width: 60, sortable: 1 },
        { key: "name", title: "Name", valueIndex: 1, sortable: 1 },
        { key: "city", title: "City", valueIndex: 2 },
    ],
    rows: [[1, "John Smith", "New York"], [2, "Jane Doe", "Paris"]],
    sortKey: "name",
    onRowClick: function (self, row) { println(row.data); },
});
table.updateRows(newRows);
table.sortBy("id", "desc");
table.search("paris");
table.setRowFilter(function (data) { return data[2] == "Paris"; }); // with the search; null: all
table.select(2);
DataTable({ styleName: "dark", ... });
DataTable({ multiple: 1, canSelectCell: 1, columns: [{ key: "name", title: "Name", resizable: 1 }], ... });
table.getSelectedIds(); // [2, 5, 6]
table.copySelection(1); // the selected rows to the clipboard, the titles in the first line
```

# SmartTable (smart-table)

Virtual-scroll table for millions of rows, with filtering, sorting, custom cells and editing. Style packages: light (default; its old name classic) and dark, the looks of DataTable, and green (the old look). A cut text shows all of it in a bubble.

- file: `_basic/comp/smart-table.js`
- needs: `_basic/comp/search-input.js`, `_basic/comp/context-menu.js`, `_basic/comp/tooltip.js`
- examples: `_basic/examples/smart-table.htm`, `_basic/examples/smart-table-2.htm`, `_basic/examples/smart-table-3.htm`, `_basic/examples/smart-table-4.htm`, `_basic/examples/smart-table-5.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## SmartTable

`_basic/comp/smart-table.js` v26.11

Params:

- `key: "0"`
- `titleHeight: 50`
- `itemHeight: 40`
- `infoHeight: 50`
- `itemLineCount: 16`
- `highlightTitle: true`
- `highlightLine: true`
- `invertColor: 0`
- `noDataFoundAlert: "No data found!"`
- `searchKeyword: ""`
- `searchTitleIndex: -1`: -1: Search in all columns (ALL). 0, 1...: Search only in this column.
- `showSearchTitleSelect: 1`: 0: Hide the column select box (ALL) next to the search input.
- `wheelScroll: 0`: 1: The mouse wheel scrolls the rows (and the page does not scroll). 0: The wheel is left to the page.
- `touchScroll: 1`: 1: A finger drag over the rows moves them. 0: The finger is left to the page.
- `allowHtml: 0`: 1: The cell values, the titles of the columns and the texts are written as HTML. 0: As plain text (safe for the text of the users)
- `showCellTooltip: 1`: 1: a cell whose text does not fit shows all of it in a bubble (_basic/comp/tooltip.js). 0: no bubble
- `allTitlesText: "ALL"`
- `canSelect: 1`: 1: a click or a key selects a row; Enter runs onSelect. 0: no selection, no keys
- `fitLineCount: 0`: 1: rows of about itemHeight px, as many as the height of the table holds
- `locale: ""`: the numbers of the info line ("": the language of the page). Ex: "en-US", "tr-TR"
- `sortByTitleIndex: 0`
- `sortDirection: "A-Z"`: "A-Z" or "Z-A"
- `fillTestData: 0`
- `onSelect: function (self, itemData)`
- `createCellView: null`: function (cell, titleDataIndex, self) { } Once for every cell (a cell shows other rows as the table scrolls): objects created here go into the cell; cell.label is its text
- `updateCellView: null`: function (cell, titleDataIndex, value, self) { } Every time a cell shows a value: paint what createCellView made
- `titleDataList: [ { name: "ID", dataTitle: "id", dataType: "int…`
- `itemDataList: [ { id: 1, name: "Bugra", desc: "about", email:…`
- `scrollBarParams: { bar_border, bar_round, bar_borderColor, bar_wid… }`
- `searchTitleMenuParams: {}`: The params of the list of the columns in the filter (ContextMenu): only its look, the component gives its onClick.
- `searchInputParams: { styleName, width, height, fontSize, searchIconS… }`: The filter box (a SearchInput): its colors and edges come from the SearchInput package of styleName.
- `styleName: "light"`: "light" ("classic": its old name), "dark", "green", "minimal", "minimalDark" or a name added to SmartTable.styles
- `style: { width, height, round, line1Color, line2Color, highlightItemCellColor, selectedItemCellColor, selectedBar, focusRingColor, highlightTitleCellColor, titleUppercase, verticalScrollWidth, verticalScrollMargin, btnScrollDownIconFile, btnScrollUpIconFile, btnScrollCenterIconFile, sortIconFile, loadingIconFile, searchTitleCheckIconFile, invertIconColor, sortIcon, cellTooltip, box, boxBorder, boxTitleLine, boxTitleCell, lblTitleCell, boxItemCell, lblItemCell, boxInfoLine, lblBoxInfoLine, lblNoDataFound, lblSearchTitle, btnScrollCenter, btnScrollUp, btnScrollDown, boxSort }`: Light style package (default): the look of DataTable "light"

Functions: `setState(state)`, `refresh(time = 3)`, `refreshData()`, `setVerticalScrollEnabled(enabled)`, `setTitleCellWidth(titleCellIndex, width)`, `createTitleLine()`, `setTitleDataList(titleDataList)`, `createSortIcon(titleCell)`, `resetSortIcons(currentTitleCell)`, `createTitleCell(titleData, titleCellIndex)`, `updateSortIcon()`, `clearColumnHighlight(titleCell)`, `applyColumnHighlight(titleCell)`, `createItemLines()`, `createItemLine(itemData, itemLineIndex)`, `setShowCellTooltip(value)`, `createItemCell(cellWidth, titleDataIndex, itemLine)`, `initScrollMetrics()`, `syncScrollPosition()`, `createScrollEvents()`, `getSelectedIndex()`, `selectItem(itemData)`, `clearSelection()`, `setCanSelect(value)`, `scrollPage(direction)`, `updateInfoLabel()`, `setLocale(locale)`, `setScrollToTop()`, `setItemDataList(itemDataList)`, `filterAndSortData()`, `generateTestData()`, `createVerticalScroll()`, `createToolbar()`, `stretchLastCell(width)`, `calcLastCellWidth()`, `setItemHeight(itemHeight)`, `setHeight(height)`, `setWidth(width)`, `getTotalWidth()`, `getVerticalScrollWidth()`, `createLoading()`, `showLoading(show)`, `createNoDataFoundLabel()`, `updateSearchTitleSelect()`, `setSearchTitleIndex(titleIndex)`, `selectNextSearchTitle()`, `setShowSearchTitleSelect(show)`, `setWheelScroll(enabled)`, `setTouchScroll(enabled)`, `setItemLineCount(count)`, `setFitLineCount(value)`, `createResizeEvent()`, `init()`

Style packages: `light`, `dark`, `green`, `classic`, `minimal`, `minimalDark`

## Notes of its source

```text
SmartTable - v26.11 - "Optimized for big data"

WHEN TO USE IT: to show very big data well, in both directions: very many rows (only the rows
that are seen are made) and very many columns (it scrolls sideways). A table that looks better, with rows of any height
(it makes only the rows near the scroll too): _basic/comp/data-table.js (DataTable). A few rows inside a text: _basic/comp/tiny-table.js (TinyTable).

STYLE PACKAGES: "light" (default; the old name "classic" works too) and "dark" are the looks of DataTable (_basic/comp/data-table.js);
"minimal" / "minimalDark": the minimal theme (_designs/minimal-theme.htm);
new pages use "light" on a light page and "dark" on a dark page. "green" is the look of SmartTable before them (the
green title line, the dark edge). A package is a package of params: it also gives searchInputParams (the filter box is
a SearchInput package: "ozden" / "ozdenDark"), scrollBarParams and searchTitleMenuParams. (SmartTable.styles)
Sample: _basic/examples/smart-table.htm (the model page of SmartTable).
- SmartTable({ styleName: "dark" }), SmartTable({ styleName: "dark", style: { lblItemCell: { fontSize: 14 } } })
- A page with its own colors over the green look names it: SmartTable({ styleName: "green", style: {...} }) (the keys it
  does not give come from that package, not from classic).
- A cut text: a cell whose text does not fit (its end is "...") shows all of it in a bubble over
  the cell when the mouse rests on it (style.cellTooltip: the look; showCellTooltip: 0 turns it off). The bubble is
  _basic/comp/tooltip.js (Tooltip.show); without that file the browser's own hint (the title of the cell) shows the text.

- SmartTable is a JavaScript table component designed to run smoothly even with millions of records. Thanks to its virtual scroll architecture, it only writes the visible rows to the DOM, eliminating memory and performance issues with large datasets. It makes data exploration easy with real-time filtering, multi-column sorting, and both horizontal and vertical scroll support. Custom cell designs can be created for each column via createCellView / updateCellView, allowing flexible visual content per column. Since column widths, heights, and colors are all configurable through parameters, it can be quickly adapted to different projects.


- The search column: a press on the label at the right end of the search box (ALL) opens the list of the columns. The search looks only in the chosen column.
-- The chip is in the filter box at its right end; the clear icon shows at its left while
   there is a text, and a narrow box shows no clear icon (searchInputParams.clearIconMinTextWidth: 80 px of text).
   A narrow table gives the filter box the room up to the count (up to 240 px). Escape clears the filter
   (searchInputParams.clearOnEscape: 1); in an empty filter it goes on to the page (a Dialog around closes).
-- searchTitleIndex: -1 (ALL: every column); showSearchTitleSelect: 0 hides the label.
-- The list needs _basic/comp/context-menu.js. Without it, every press on the label goes to the next column.
- fitLineCount: 1: the rows are about itemHeight px high and their count follows the height of the table
  (style.height "100%" in a window that grows or shrinks). 0 (default): itemLineCount rows share the height of the table.
  setItemLineCount(count) makes another count of rows.
- The keys (canSelect: 1 by default): a click selects a row and gives the table the focus. The selected
  row: style.selectedItemCellColor (null: the color of the row under the mouse) and the line style.selectedBar at its
  left. Then ↑ ↓ move one row, Page Up / Page Down one page, Home / End to the first / the last record, Enter runs
  onSelect like a click. The selected row stays seen after a sort or a filter. The edge of the table shows the focus
  of the keyboard (style.focusRingColor). selectItem(itemData), clearSelection(), getSelectedIndex(),
  box.selectedItemData. canSelect: 0: no selection and no keys (a click only runs onSelect).
- locale: the language of the numbers of the info line. "": the language of the page (<html lang>); a page
  with no language keeps "tr-TR". Ex: "en-US" -> 12,499, "tr-TR" -> 12.499. setLocale(locale).
- wheelScroll: 1: the mouse wheel scrolls the rows of the table (the page does not move). The default 0: the wheel scrolls the page; the rows move with the scroll bar and its buttons.
-- smartTable.setWheelScroll(1) turns it on later.
- touchScroll: 1 (default): a finger drag over the rows moves them (a phone has no wheel), while there are more rows
  than the table shows; the finger moves the columns sideways and drags the scroll button too. 0: the finger scrolls
  the page. smartTable.setTouchScroll(0).
- The scroll buttons stand right of the table, outside its box (22 px: getVerticalScrollWidth()). The table keeps that
  room: a width in percent is that much narrower, another width has a margin at its right, so in a group the next
  object stands after the buttons. A table with a place of its own (left, top): leave the room yourself.
- allowHtml: 0 (default): the values of the cells are written as plain text (a name or a title a user wrote does not
  run as HTML). 1: the values are written as HTML (Ex: "<b>12</b>"). Your own values written with cell.label.text in
  createCellView / updateCellView are not touched.
- numberFormat on a column: its numbers are shown in a format (the options of Intl.NumberFormat), and the data keeps
  the number, so a sort is by the number, the filter looks in the number and updateCellView gets the number.
  Ex: { name: "AMOUNT", dataTitle: "amount", numberFormat: { style: "currency", currency: "USD" } }: 1200 -> "$1,200.00".
  The language is locale (above), or a locale of its own: numberFormat: { locale: "tr-TR", style: "currency", currency: "TRY" }.
```

# Canvas (canvas)

A place to draw on: lines, rectangles, circles, polygons, texts and pictures, each with a key; a click finds the shape, a shape can be dragged, free drawing with a pen, the drawing as a picture. Light and dark looks.

- file: `_basic/comp/canvas.js`
- examples: `_basic/examples/canvas.htm`, `_basic/examples/gallery-styled.htm`

## Canvas

`_basic/comp/canvas.js` v26.11

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: 400`
- `height: 300`
- `shapes: []`: [SHAPE]: the first shapes. Later: addShape(), setShapes()
- `drawing: 0`: 1: the mouse draws free lines with the pen
- `penColor: ""`: "": the pen color of the style
- `penWidth: 3`
- `ariaLabel: "A drawing"`
- `onClick: function (self, x, y, shape)`: shape: the shape at that place (the top one), or null
- `onShapeMove: function (self, shape)`: A draggable shape was put down at its new place.
- `onDrawEnd: function (self, shape)`: A free line is finished: it is in the list (shape.key).
- `styleName: "light"`: "light", "dark" or a name added to Canvas.styles
- `style: { box, pen, shape, text, image }`: Light style package (default)

Functions: `addShape(shape)`, `addLine(x1, y1, x2, y2, look = {})`, `addRect(x, y, width, height, look = {})`, `addCircle(x, y, radius, look = {})`, `addEllipse(x, y, radiusX, radiusY, look = {})`, `addPolyline(points, look = {})`, `addPolygon(points, look = {})`, `addText(x, y, text, look = {})`, `addImage(x, y, width, height, imageFile, look = {})`, `updateShape(key, changes = {})`, `moveShape(key, dx, dy)`, `removeShape(key)`, `bringToFront(key)`, `getShape(key)`, `getShapes()`, `setShapes(shapes)`, `clear()`, `setDrawing(isOn)`, `setPen(color, width)`, `getImage(imageType = "image/png")`, `setTheme(styleName)`

Style packages: `light`, `dark`

## Notes of its source

```text
Canvas - v26.11

UI COMPONENT
- A place to draw on: lines, rectangles, circles, ellipses, lines of many points, polygons, texts and pictures.
  For a teacher, a small game, a sketch, a plan. A Box can not draw a slanted line or a curve.
- Every shape has a key and stays in a list: it can be changed (updateShape), moved, removed, and a click finds it.
  The list is drawn on a <canvas> in one go after a change (WHY <canvas>, not SVG: measured in Chrome, 10000 shapes
  that all move: SVG 15 ms a frame, <canvas> 4 ms; 50000: 74 ms and 16 ms).
- drawing: 1: the mouse or a finger draws free lines with the pen (setPen). Each finished line is a shape too
  (onDrawEnd). draggable: 1 on a shape: it is moved with the mouse (onShapeMove at the end).
  WHY on the page: a move of the mouse sent to a program (Python) at every step stutters; only the end is sent.
- The places are in px from the left top of the box. The picture is sharp on every screen (devicePixelRatio).
- Style packages: "light" (default), "dark". Select with styleName (Canvas.styles), or later with setTheme().

A SHAPE: { key, type, ...its places, ...its look }
  line:      x1, y1, x2, y2
  rect:      x, y, width, height, round
  circle:    x, y (the middle), radius
  ellipse:   x, y (the middle), radiusX, radiusY
  polyline:  points: [[x, y], ...] (open)        polygon: points (closed)
  text:      x, y (the left top; align "center": the top middle), text, fontSize, bold, align, fontFamily
  image:     x, y, width, height, imageFile
  The look: color (the line), fill, lineWidth, dash ([6, 4]), opacity, draggable.
  A shape with no color and no fill: a line takes the pen color, a closed shape the fill of the style, a text the text color.

USAGE:
const board = Canvas({
    width: 600,
    height: 400,
    onClick: function (self, x, y, shape) { println(shape ? shape.key : x + ", " + y); },
});
board.addLine(20, 20, 200, 120, { color: "tomato", lineWidth: 4 });
const sun = board.addCircle(300, 100, 40, { fill: "orange", draggable: 1 });
board.addText(20, 300, "Hello", { fontSize: 24, bold: 1 });
board.addRect(20, 160, 120, 60, { fill: "gold", round: 8 });
board.updateShape(sun, { radius: 60 });
board.setDrawing(1);
board.setPen("#3F8D94", 4);
board.getImage(); // "data:image/png;base64,..."
board.clear();
```
