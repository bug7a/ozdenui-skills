# UIEffects (ui-effects)

Press, hover and attention effects for any basic.js object: ripple, lift, tilt, spotlight and more.

- file: `_basic/comp/ui-effects.js`
- examples: `_basic/examples/ui-effects.htm`

(A helper: it has no list of params. Its functions are in the notes.)

## Notes of its source

```text
UIEffects - v26.12

Button, hover and attention effects for basic.js objects (Button, Box, groups, Label, Input, Icon).
- No CSS file. The effects set the styles of the object and use the Web Animations API.
- press(obj, type): hover + press effects and a pointer cursor. For a Button, a Box (a card that is a button),
  a Label...
- hover(obj, type): a hover effect only, to show that the pointer is over the object.
- Several effects can be used together: press(btn, ["lift", "ripple"]). Their transform, filter and
  box-shadow values are combined, so they do not overwrite each other.
- play(obj, name) plays an animation one time, loop(obj, name) repeats it until stop().
- press(), hover(), focusGroup() and loop() return a function that removes the effect: off() / stop().
- button() is the same function as press() and attention() is the same as loop(). They stay for the old code.
- Hover effects do not run for touch (no sticky hover on phones). Press effects do.
- A disabled button (btn.enabled = 0) has no effects.
- play() and loop() do nothing when the user prefers reduced motion (UIEffects.reduceMotion).

PRESS TYPES (press and hover):
default, press, lift, glow, ripple, shine, push, fill, ring, jelly, pop
HOVER TYPES (hover and press):
brighten, darken, grow, fade, color, border, underline, tilt, spotlight (and lift, glow, ring, shine)
ANIMATIONS (play and loop):
shake, jelly, pop, bounce, tada, heartbeat, wiggle, flash, pulse, breathe, glow

USAGE:
UIEffects.press(btn);                                       // The first effect of UIEffects: brightness + press.
UIEffects.press(btn, "ripple", { color: White(0.5) });
UIEffects.press(btn, ["lift", "ripple"]);
UIEffects.press(card, "lift");                              // A Box as a button.
UIEffects.hover(card, "ring", { color: "#4A90E2" });
UIEffects.hover(lblLink, "underline", { color: "#4A90E2" });
UIEffects.hover(card, "tilt", { angle: 10 });
const off = UIEffects.hover(box, "grow"); off();            // Removes the effect.
UIEffects.focusGroup([card1, card2, card3]);                // Dims the others while one is hovered.
UIEffects.play(txtPassword, "shake");                       // One time. Returns the Animation (or null).
const stop = UIEffects.loop(btnNew, "pulse"); stop();       // Repeats until stop().

NOTES:
- The effects move their own properties (Web Animations: from what is seen to the new value), not with the
  transition of the object, so setMotion() of the object does not change them. A property that the object's own
  motion names (or "all") is moved by that motion; one under a running play() or loop() changes at once. Nothing
  moves when the user prefers reduced motion.
- Set elem.style.boxShadow / transform / filter before the effect is added. The effect keeps those values
  and adds its own to them.
- A shadow, lift or ring outside the object is clipped by a parent box that clips its content (the default
  of a Box). Give the parent some padding or clipContent: 0.
- ripple, shine and spotlight add a <span> into the object for a short time (not on Icon and Input).
- Add your own type: UIEffects.types.myType = function (obj, o, fx) { return { motion: [...], render: function (st) {} }; };
  (fx.play(name) in render: a play() after the motion of that change.)
```

# UI Standards (ui-standards)

Design tokens and themes: colors, font sizes, corner radius and a light, dark or automatic theme.

- file: `_basic/comp/ui-standards.js`
- examples: `_basic/examples/ui-standards.htm`

(A helper: it has no list of params. Its functions are in the notes.)

## Notes of its source

```text
UI Standards - v26.09

The design tokens of a page: colors, text sizes, corner radius, spacing, motion time and screen sizes.
And the themes (light, dark, your own) of those colors.
- One file, no CSS file: the theme colors are written into the page as CSS variables (--color-primary...).
- The color tokens are CSS variables (UI.COLOR_PRIMARY = "var(--color-primary)"), so a theme change updates
  every object at once. There is no need to create the objects again or to reload the page.
- The names say the job of a token, and the job is the same in every theme: UI.COLOR_SURFACE is the card
  color (white in light, black in dark), UI.COLOR_TEXT is the text color.
- Themes: "light" (default), "dark", "auto" (follows the operating system) and the themes you define.
- Style presets: prop lists for labels, buttons and cards. Use them when you create an object or later.
- Effects (hover, press, animations) are not here: use _basic/comp/ui-effects.js (UIEffects).

LOAD ORDER: basic.css, basic.js, ui-standards.js, components, page code.
Load it in <head>: the theme is set before the page is drawn, so there is no white flash in the dark theme.

TOKENS:
Backgrounds: COLOR_PAGE, COLOR_SURFACE, COLOR_SURFACE_SOFT
Texts:       COLOR_TEXT, COLOR_TEXT_STRONG, COLOR_TEXT_SOFT, COLOR_BUTTON_TEXT
Lines:       COLOR_BORDER
Brand:       COLOR_PRIMARY, COLOR_SECONDARY
States:      COLOR_SUCCESS, COLOR_WARNING, COLOR_DANGER, COLOR_INFO
Palette:     COLOR_PINK, COLOR_GREEN, COLOR_BLUE, COLOR_RED, COLOR_YELLOW, COLOR_SAND
Grays:       COLOR_GRAY_100, 200, 300, 500, 700, 900
Text:        FONT_XXL (32), FONT_XL (26), FONT_L (20), FONT_M (16), FONT_S (12), FONT_FAMILY, FONT_FAMILY_BOLD
Corners:     ROUND_XS (2), ROUND_S (4), ROUND_M (8), ROUND_L (13), ROUND_FULL (100)
Space:       PADDING_X, PADDING_Y, MARGIN_X, MARGIN_Y, SPACING_S (8), SPACING_M (16), SPACING_L (32)
Other:       TRANSITION, BREAKPOINTS
Styles:      title, text, caption, tag, invertedTag, badge, button, secondaryButton, textButton, card, panel

USAGE:
page.color = UI.COLOR_PAGE;
Label({ text: "Title", ...UI.styles.title });                // A style preset when creating.
Button({ text: "Save", ...UI.styles.button, width: 160 });   // Your props after the preset win.
UI.style(that, "secondaryButton");                          // A style preset after creating.
Box({ color: UI.alpha(UI.COLOR_PRIMARY, 0.15) });           // A token with alpha (follows the theme).
UI.setTheme("dark");    UI.setTheme("auto");    UI.toggleTheme();
UI.loadTheme("light");                                      // The saved theme (or "light"). Later changes are saved.
UI.onThemeChange(function (themeName) { ... });             // Returns a remover function.
UI.isDark();                                                // 1 or 0
UI.getColor(UI.COLOR_PRIMARY);                              // "#689BD2" (for canvas, Chart.js...)
UI.defineTheme("sepia", { page: "#F4ECD8", primary: "#8B5E3C" });  // Missing colors come from "light".
UI.motion(["background-color", "opacity"]);                 // "background-color 0.2s ease, opacity 0.2s ease"
UI.breakpoint();                                            // "XS", "SM", "MD", "LG" or "XL" (window width)
```

# TapEffect (tap-effect)

A soft circle where the screen is tapped, over everything; it never catches the tap. TapEffect.start() / stop(), also on a page fitted with page.fit().

- file: `_basic/comp/tap-effect.js`
- examples: `_basic/examples/tap-effect.htm`

## TapEffect

`_basic/comp/tap-effect.js` v26.12

Params:

- `x: 0`: px: the middle of the circle (the place of the tap)
- `y: 0`
- `size: 80`: px: the width of the circle
- `color: "#000000"`
- `opacity: 0.05`: at the start; it fades to 0
- `duration: 0.2`: s: the fade
- `zIndex: 100001`: WHY: over everything: Tooltip (100000), Notice (50000), Dialog (4000 and up)

Of the component: `TapEffect.start(options = {})`, `TapEffect.stop()`, `TapEffect.show(x, y)`

## Notes of its source

```text
Tap Effect - v26.12

A soft circle where the screen is tapped. A black circle
(80 px, opacity 0.05) comes in the middle of the tap, fades to 0 in 0.2 s (it starts 50 ms after the tap) and goes
(removed at 250 ms). It is over everything and never catches a tap: the tap goes to the object under it.
- TapEffect.start(options): the taps of the page make circles. TapEffect.stop(): no more circles (its window
  listener is removed; a circle that is seen goes by itself). TapEffect.isOn: 1 while it is started.
- options (TapEffect.DEFAULT_OPTIONS): { color: "#000000", opacity: 0.05, size: 80, duration: 0.2, oneAtATime: 1 }
  -- size: page px (on a page fitted with page.fit() the circle is zoomed with the page)
  -- duration: s, the fade
  -- oneAtATime: 1: a tap while a circle is seen makes no new one. 0: every tap gets its own circle.
- TapEffect.show(x, y): a circle at a place of the page (page px) with the options of start(). It returns the
  circle, or null when there is none (one at a time, reduced motion). It works without start() too.
- Only real taps: a click of the keyboard or of the code (event.detail 0) has no place on the screen.
- A tap does not change "that" of the page. (TapEffect.show() called by your code makes the circle "that".)
- A page fitted with page.fit(): the place of the tap is read in page px (withPageZoom of clientX / clientY).
- Nothing when the system asks for reduced motion.
- TapEffect(params): one circle in the current container (x, y: its middle; size, color, opacity, duration).
  TapEffect.show() makes it on page.

USAGE:
TapEffect.start();
TapEffect.start({ color: "#FFFFFF", opacity: 0.12 }); // on a dark page
TapEffect.stop();
TapEffect.show(200, 300); // a circle at x 200, y 300 of the page
if (TapEffect.isOn) TapEffect.stop();
```

# MinimalAccent (minimal-accent)

The minimal theme in a color of the page: MinimalAccent.addPackages("minimalBlue", "#2A78D6") gives every minimal component a light and a dark package in that color (an on toggle, a checked box, the selected tab, the main button). The lines and the texts stay as they are. With an object in place of the color ({ accent, light, dark }) each window has its own: the dark ground (Ex: a night blue "#161B27"), the focus rings, the red of an error, the colors of the code.

- file: `_basic/comp/minimal-accent.js`
- examples: `_basic/examples/minimal-accent.htm`

(A helper: it has no list of params. Its functions are in the notes.)

## Notes of its source

```text
MinimalAccent - v26.12

HELPER
- The minimal theme (_designs/minimal-theme.htm) in the colors of the page. MinimalAccent.addPackages(name, colors)
  gives every minimal component loaded before it two new packages: name (a light window) and name + "Dark" (a dark one).
- colors, all of them by their names:
    accent: the color of both windows; the dark one takes it lighter, until it reads on its ground (4.5:1)
    light: { accent, focus, danger, code }: only of the light window
    dark: { accent, ground, focus, danger, code }: only of the dark window
  One color in place of the object is its accent: addPackages("minimalBlue", "#2A78D6"). A window with no accent gets no
  packages (an app with dark windows only: { dark: { ... } }).
- accent goes where the minimal theme draws its ink: a toggle that is on, a checked box, the fill of a slider and of a
  progress bar, the selected tab, row and day, the edge of a field while typing, the main button. The text on it (a
  selected day, the value of a slider): white or dark, the one that reads better. The light window takes the color as it
  is: choose one that reads on white (4.5:1, Ex: "#2A78D6"), it is the text of a selected tab too.
- ground puts the dark window on another dark color (Ex: a night blue "#161B27") in place of #1A1A19: the ground of
  every component (a dialog, a menu, a table, a field, the code, a bubble) and the surfaces a little lighter than it (a
  row under the mouse) move onto it by the same step. The lines and the texts are alphas of white: they need nothing.
- focus: the rings (the keyboard focus, the selected cell of a table) and the selection of the code, in place of the
  blue of the theme (Ex: the accent itself, on a ground where the blue looks foreign).
- danger: the red of an error and of a delete (Ex: a rose, when the accent is near the red). The filled red of the
  question of a button ("Sure?", a white text on it) stays.
- code: the colors of the code it names, the kinds of CodeEditor (Ex: { number: "#8FC0F5" }); the others stay.
- SmartButton and LightButton: the templates name / name + "Dark" (the minimal ones) and the tones of the same names (the main action
  in the accent); with focus or danger the delete of a Dialog takes a template of its own (name + "Danger", name +
  "DarkDanger"). Toast: the themes. Tooltip: the looks. GraphBox: the themes, only its ground and its ring are new (its
  series keep their own colors: give the color to a dataset).
- Four ready dark themes (a ground and an accent): _basic/comp/minimal-themes.js.
- A component makes its minimal packages with X.createMinimalStyle(X.MINIMAL_COLORS) (and X.MINIMAL_DARK_COLORS): the
  new ones come from the same function. A component with minimal packages and without those colors gets them as
  they are under the new names.
- Call it after the components are loaded (Ex: at the start of start()); a component loaded later does not have them.

USAGE:
const look = MinimalAccent.addPackages("minimalBlue", "#2A78D6"); // { light: "minimalBlue", dark: "minimalBlueDark" }
Toggle({ styleName: "minimalBlue", value: 1 });
CheckBox({ styleName: "minimalBlue", labelText: "Remember me" });
SmartButton({ styleName: "minimalBlue", tone: "minimalBlue", labelText: "Save" }); // the main action
Toast.show({ messageText: "Saved", theme: "minimalBlue" });
MinimalAccent.addPackages("minimalGreen", { accent: "#1F7A5C", dark: { accent: "#7FE3B5" } }); // the color of the dark window too
MinimalAccent.addPackages("minimalNight", { accent: "#2A78D6", dark: { ground: "#161B27" } }); // a night blue dark window
MinimalAccent.addPackages("minimalForest", { // only dark windows: minimalForestDark
    dark: { accent: "#E3C15A", ground: "#14211A", focus: "#E3C15A", code: { number: "#8FC0F5" } },
});
```

# MinimalThemes (minimal-themes)

Four colored dark themes for every component that has the minimal look: Night blue, Warm brown, Forest green and Deep teal. const theme = MinimalThemes.use("nightBlue") makes the packages; theme.styleName goes to every component, theme.colors (ground, accent, text, line...) to the objects of your own page. A theme of your own is one line: a ground and an accent.

- file: `_basic/comp/minimal-themes.js`
- needs: `_basic/comp/minimal-accent.js`
- examples: `_basic/examples/minimal-themes.htm`

(A helper: it has no list of params. Its functions are in the notes.)

## Notes of its source

```text
MinimalThemes - v26.12

HELPER
- Four colored dark themes for every component that has the minimal look. One line at the start of the page:
  const theme = MinimalThemes.use("nightBlue"), then give theme.styleName to the components.
    "nightBlue": a light blue on a night blue
    "warmBrown": a cadet blue on a warm brown
    "forestGreen": gold on a forest green
    "deepTeal": yellow on a deep teal
- MinimalThemes.use(name) makes the packages of the theme (with MinimalAccent) and gives back the theme:
    name, labelText: "nightBlue", "Night blue" (a text for a list of the themes)
    styleName: one name for everything: the styleName of a component (a Tooltip and a Dialog too), the tone of the main
      SmartButton or LightButton, the theme of a Toast and of a GraphBox
    dangerStyleName: the styleName of a SmartButton or a LightButton that deletes
    colors: for the objects of your own page:
      ground (the page), sideGround (a side panel: darker), barGround (a title bar, a head: lighter; faintText does
      not read on it, softText does)
      accent (the selected one, the main action), onAccent (a text on the accent)
      text, softText, faintText, line, edge (the edge of a field), hover (a row under the mouse), danger, ok
- Load it after the components and after _basic/comp/minimal-accent.js, and call use() before the components are made. A
  component loaded later does not have the theme.
- Another theme at run time: use() again and make the page again (a component takes its package when it is made).
- A theme of your own: a new line in MinimalThemes.THEMES. Only ground and accent are needed; the accent must read on
  the ground (4.5:1). Without colors, the plain looks of the kit are "minimal" (light) and "minimalDark".
- A name that is not there (Ex: an old one in the storage) gives the first theme, with a warning.

NEEDS: _basic/comp/minimal-accent.js

USAGE:
const theme = MinimalThemes.use("nightBlue"); // "warmBrown", "forestGreen", "deepTeal"
page.color = theme.colors.ground;
SmartButton({ styleName: theme.styleName, tone: theme.styleName, labelText: "Save" }); // the main action
SmartButton({ styleName: theme.styleName, labelText: "Cancel" });
SmartButton({ styleName: theme.dangerStyleName, labelText: "Delete" });
CheckBox({ styleName: theme.styleName, labelText: "Remember me" });
GraphBox({ theme: theme.styleName, labels: ["Jan", "Feb"], values: [12, 19] });
Toast.show({ theme: theme.styleName, messageText: "Saved" });
Label({ text: "Your own text", textColor: theme.colors.softText });
MinimalThemes.THEMES.plum = { labelText: "Plum", ground: "#241A2B", accent: "#E0A3F0" }; // your own, before use("plum")
```
