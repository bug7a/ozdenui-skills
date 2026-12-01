"use strict";

// POMODORO: focus periods and breaks on a ring. Space starts and pauses. The settings and the count of today are
// kept in the browser (basic.storage).

// *** CONSTANTS:

const PAGE_COLOR = "#121211";
const COLUMN_MAX_WIDTH = 420;
const TICK_MS = 250; // WHY not 1000: the shown second must not lag up to a second behind the clock
const RING_SIZE = 280;
const DOT_SIZE = 10;

const MODES = {
    // color: the ring; tabColor: the selected tab (deeper, under a white text)
    focus: { text: "Focus", color: "#E5735C", tabColor: "#A84F3C", minutesKey: "focusMinutes" },
    short: { text: "Short break", color: "#65A293", tabColor: "#3D7A6B", minutesKey: "shortMinutes" },
    long: { text: "Long break", color: "#6E95D1", tabColor: "#46699E", minutesKey: "longMinutes" },
};

const DEFAULT_SETTINGS = {
    focusMinutes: 25,
    shortMinutes: 5,
    longMinutes: 15,
    longEvery: 4, // focus periods before a long break
    autoStart: 0, // 1: the next period starts by itself
    sound: 1,
};

const STORAGE_SETTINGS = "pomodoro.settings";
const STORAGE_TODAY = "pomodoro.today";

const makeIcon = function (paths) {
    // WHY stroke black: the dark templates of SmartButton turn a black icon white
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black"'
        + ' stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + paths + "</svg>";
    return "data:image/svg+xml," + encodeURIComponent(svg);
};

const ICON_SETTINGS = makeIcon('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>');
const ICON_RESET = makeIcon('<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>');
const ICON_SKIP = makeIcon('<path d="M6 5l10 7-10 7z"/><path d="M19 5v14"/>');

// *** STATE:

const App = {
    settings: null,
    today: null,
    mode: "focus",
    isRunning: 0,
    remainingMs: 0,
    endTime: 0,
    cycleCount: 0, // focus periods done since the last long break
    shownSecond: -1,
    audio: null,
};

// *** START:

const start = function () {

    page.color = PAGE_COLOR;
    App.loadSettings();
    App.loadToday();
    App.remainingMs = App.getDuration(App.mode);

    // BOX: The page (it scrolls on a short screen)
    const boxPage = startBox(0, 0, "100%", "100%", { color: "transparent", scrollY: 1 });

        VGroup({
            width: "100%",
            height: "auto",
            align: "center",
            gap: 28,
            padding: [16, 32],
            clipContent: 0,
            css: { minHeight: "100%" }, // WHY: the column stays in the middle of a tall screen
        });

            App.createHeader();

            App.tabs = Tabs({
                styleName: "dark",
                variant: "pill",
                fullWidth: 1,
                width: "100%",
                css: { maxWidth: COLUMN_MAX_WIDTH + "px" },
                tabs: Object.keys(MODES).map(function (key) {
                    return { key: key, text: MODES[key].text, selectedColor: MODES[key].tabColor };
                }),
                value: App.mode,
                onChange: function (self) { App.setMode(self.value, 1); },
            });

            App.gauge = Gauge({
                styleName: "dark",
                width: RING_SIZE,
                height: RING_SIZE,
                radius: 124,
                value: 100,
                duration: 400,
                ariaLabel: "Time left",
                style: {
                    track: { width: 10 },
                    bar: { color: MODES.focus.color, width: 10 },
                    value: { fontSize: 62, textColor: White(0.92) },
                    sub: { fontSize: 15, textColor: White(0.5) },
                },
            });

            App.grpDots = HGroup({ hug: 1, gap: 10, align: "center" });
            endGroup();
            App.createDots();

            App.createControls();

            App.lblToday = Label({ text: "", fontSize: 14, textColor: White(0.5) });

            if (!basic.isMobile()) {
                Label({ text: "Space: start / pause", fontSize: 12, textColor: White(0.3) });
            }

        endGroup();

    endBox();
    ScrollBar({ scrollableBox: boxPage });

    Toast.setOptions({ theme: "dark", position: "top-center" });

    boxPage.every(TICK_MS, App.tick);
    boxPage.listenTo(window, "keydown", App.onKeyDown);

    App.render(1);

    // How the checker opens the other view
    window.checkViews = {
        // WHY the waits: the picture is taken after the dialog and the ring end their motion
        settings: async function () {
            App.openSettings();
            await basic.sleep(600);
        },
        runningBreak: async function () {
            App.setMode("short");
            App.startTimer();
            App.endTime -= 90 * 1000; // WHY: a ring that has moved, to see it in the picture
            await basic.sleep(1500);
        },
    };
};

// *** VIEW:

App.createHeader = function () {
    HGroup({
        width: "100%",
        height: "auto",
        align: "left center",
        justify: "space-between",
        clipContent: 0,
        css: { maxWidth: COLUMN_MAX_WIDTH + "px" },
    });
        Label({ text: "Pomodoro", fontSize: 22, fontFamily: "opensans-bold", textColor: White(0.92) });
        SmartButton({
            styleName: "ozden4Dark",
            labelText: "",
            iconFile: ICON_SETTINGS,
            ariaLabel: "Settings",
            onClick: function () { App.openSettings(); },
        });
    endGroup();
};

App.createControls = function () {
    HGroup({ hug: 1, gap: 16, align: "center", clipContent: 0 });

        SmartButton({
            styleName: "ozdenDark",
            labelText: "",
            iconFile: ICON_RESET,
            ariaLabel: "Reset",
            onClick: function () { App.resetTimer(); },
        });

        App.btnStart = SmartButton({
            styleName: "ozdenDark",
            tone: "cyanDark",
            labelText: "Start",
            width: 150,
            onClick: function () { App.toggleTimer(); },
        });

        SmartButton({
            styleName: "ozdenDark",
            labelText: "",
            iconFile: ICON_SKIP,
            ariaLabel: "Skip to the next period",
            onClick: function () { App.finishPeriod(1); },
        });

    endGroup();
};

// The dots of the cycle: one for every focus period before a long break
App.createDots = function () {
    (App.dots || []).forEach(function (dot) { dot.remove(); });
    App.dots = [];
    createIn(App.grpDots, function () {
        for (let i = 0; i < App.settings.longEvery; i++) {
            App.dots.push(Box({ width: DOT_SIZE, height: DOT_SIZE, round: DOT_SIZE, position: "relative" }));
        }
    });
    App.paintDots();
};

App.paintDots = function () {
    App.dots.forEach(function (dot, i) {
        const isDone = i < App.cycleCount;
        dot.color = isDone ? MODES.focus.color : White(0.12);
    });
};

App.formatTime = function (ms) {
    const totalSeconds = Math.ceil(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    return basic.twoDigitFormat(minutes) + ":" + basic.twoDigitFormat(totalSeconds % 60);
};

App.getStatusText = function () {
    if (App.isRunning) return MODES[App.mode].text;
    if (App.remainingMs < App.getDuration(App.mode)) return "Paused";
    return "Ready";
};

// Everything that changes with the clock and the state. force: 1 draws also when the second did not change.
App.render = function (force = 0) {
    const second = Math.ceil(App.remainingMs / 1000);
    if (!force && second === App.shownSecond) return;
    App.shownSecond = second;

    const timeText = App.formatTime(App.remainingMs);
    const percentLeft = 100 * App.remainingMs / App.getDuration(App.mode);

    App.gauge.setValueText(timeText);
    App.gauge.setSubText(App.getStatusText());
    App.gauge.setValue(percentLeft);

    App.btnStart.setLabelText(App.getStartText());
    page.title = App.isRunning ? timeText + " · " + MODES[App.mode].text : "Pomodoro";

    App.paintDots();
    App.lblToday.text = App.getTodayText();
};

App.getStartText = function () {
    if (App.isRunning) return "Pause";
    if (App.remainingMs < App.getDuration(App.mode)) return "Resume";
    return "Start";
};

App.getTodayText = function () {
    const count = App.today.count;
    if (count === 0) return "No focus periods yet today";
    const periodWord = (count === 1) ? "period" : "periods";
    return "Today: " + count + " focus " + periodWord + " · " + App.today.minutes + " min";
};

// *** TIMER:

App.getDuration = function (mode) {
    return App.settings[MODES[mode].minutesKey] * 60 * 1000;
};

// fromTabs: 1 when the tabs changed it (they show it already)
App.setMode = function (mode, fromTabs = 0) {
    App.isRunning = 0;
    App.mode = mode;
    App.remainingMs = App.getDuration(mode);
    if (!fromTabs) App.tabs.setValue(mode, 1);
    App.gauge.setBarColor(MODES[mode].color);
    App.render(1);
};

App.toggleTimer = function () {
    if (App.isRunning) App.pauseTimer();
    else App.startTimer();
};

App.startTimer = function () {
    App.prepareSound();
    App.endTime = Date.now() + App.remainingMs;
    App.isRunning = 1;
    App.render(1);
};

App.pauseTimer = function () {
    App.remainingMs = Math.max(0, App.endTime - Date.now());
    App.isRunning = 0;
    App.render(1);
};

App.resetTimer = function () {
    App.isRunning = 0;
    App.remainingMs = App.getDuration(App.mode);
    App.render(1);
};

App.tick = function () {
    if (!App.isRunning) return;
    // WHY from the end time: a hidden browser tab slows the timers down, the clock does not
    App.remainingMs = Math.max(0, App.endTime - Date.now());
    if (App.remainingMs === 0) App.finishPeriod(0);
    else App.render();
};

// The period ends (isSkipped: 1 when Skip ended it: it is not counted, no sound)
App.finishPeriod = function (isSkipped) {
    const wasFocus = (App.mode === "focus");

    if (wasFocus && !isSkipped) App.countFocusPeriod();
    if (!wasFocus && App.mode === "long") App.cycleCount = 0;

    const nextMode = App.getNextMode(wasFocus);
    if (!isSkipped) App.announceEnd(wasFocus, nextMode);

    App.setMode(nextMode);
    if (App.settings.autoStart && !isSkipped) App.startTimer();
};

App.getNextMode = function (wasFocus) {
    if (!wasFocus) return "focus";
    if (App.cycleCount >= App.settings.longEvery) return "long";
    return "short";
};

App.countFocusPeriod = function () {
    App.cycleCount++;
    App.refreshTodayDate();
    App.today.count++;
    App.today.minutes += App.settings.focusMinutes;
    basic.storage.save(STORAGE_TODAY, App.today);
};

App.announceEnd = function (wasFocus, nextMode) {
    if (App.settings.sound) App.playChime();
    const titleText = wasFocus ? "Focus period done" : "Break is over";
    const messageText = "Next: " + MODES[nextMode].text.toLowerCase() + ", " + App.settings[MODES[nextMode].minutesKey] + " min.";
    Toast.show({ type: wasFocus ? "success" : "info", titleText: titleText, messageText: messageText });
};

App.onKeyDown = function (self, event) {
    // WHY only on the page itself: Space on a focused button or field must do its own job
    const isOnPage = (event.target === document.body || event.target === document.documentElement);
    if (event.code !== "Space" || !isOnPage) return;
    event.preventDefault();
    App.toggleTimer();
};

// *** SOUND:

// WHY at the first Start: a browser lets a page make sound only after a press of the user
App.prepareSound = function () {
    if (App.audio || !window.AudioContext) return;
    App.audio = new AudioContext();
};

// Three soft notes, made by the browser (no sound file)
App.playChime = function () {
    if (!App.audio) return;
    const NOTES = [660, 880, 990];
    const NOTE_GAP = 0.22; // s
    const NOTE_LENGTH = 0.5; // s
    const startTime = App.audio.currentTime;
    NOTES.forEach(function (frequency, i) {
        const oscillator = App.audio.createOscillator();
        const gain = App.audio.createGain();
        const noteStart = startTime + i * NOTE_GAP;
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.25, noteStart + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + NOTE_LENGTH);
        oscillator.connect(gain).connect(App.audio.destination);
        oscillator.start(noteStart);
        oscillator.stop(noteStart + NOTE_LENGTH);
    });
};

// *** SAVED DATA:

App.loadSettings = function () {
    const saved = basic.storage.loadOr(STORAGE_SETTINGS, {});
    App.settings = Object.assign({}, DEFAULT_SETTINGS, saved);
};

App.getDateKey = function () {
    return new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, the local day
};

App.loadToday = function () {
    App.today = basic.storage.loadOr(STORAGE_TODAY, null);
    App.refreshTodayDate();
};

// A new day starts a new count
App.refreshTodayDate = function () {
    const dateKey = App.getDateKey();
    if (App.today && App.today.date === dateKey) return;
    App.today = { date: dateKey, count: 0, minutes: 0 };
};

// *** SETTINGS DIALOG:

App.openSettings = function () {
    const controls = {};
    Dialog({
        styleName: "ozdenDark",
        titleText: "Settings",
        width: 420,
        content: function () {
            VGroup({ width: "100%", height: "auto", gap: 14, padding: [0, 6], clipContent: 0 });
                controls.focusMinutes = App.createStepperRow("Focus", App.settings.focusMinutes, 1, 90, " min");
                controls.shortMinutes = App.createStepperRow("Short break", App.settings.shortMinutes, 1, 30, " min");
                controls.longMinutes = App.createStepperRow("Long break", App.settings.longMinutes, 1, 60, " min");
                controls.longEvery = App.createStepperRow("Focus periods before a long break", App.settings.longEvery, 2, 8, "");
                controls.autoStart = App.createToggleRow("Start the next period by itself", App.settings.autoStart);
                controls.sound = App.createToggleRow("Sound at the end", App.settings.sound);
            endGroup();
        },
        buttons: [
            { key: "cancel", text: "Cancel", type: "secondary" },
            {
                key: "save", text: "Save", type: "primary",
                onClick: function () { App.saveSettings(controls); },
            },
        ],
    });
};

App.createSettingRow = function (text, createControl) {
    let control;
    HGroup({ width: "100%", height: "auto", align: "left center", gap: 12, clipContent: 0 });
        Label({ text: text, fontSize: 15, textColor: White(0.85), grow: 1, css: { minWidth: "0px", whiteSpace: "normal" } });
        control = createControl();
    endGroup();
    return control;
};

App.createStepperRow = function (text, value, minValue, maxValue, unitText) {
    return App.createSettingRow(text, function () {
        return Stepper({
            styleName: "dark",
            width: 140,
            value: value,
            minValue: minValue,
            maxValue: maxValue,
            unitText: unitText,
            ariaLabel: text,
        });
    });
};

App.createToggleRow = function (text, value) {
    return App.createSettingRow(text, function () {
        return Toggle({ styleName: "ozdenDark", value: value });
    });
};

App.saveSettings = function (controls) {
    const oldDuration = App.getDuration(App.mode);
    const isUntouched = !App.isRunning && App.remainingMs === oldDuration;

    Object.keys(controls).forEach(function (key) {
        App.settings[key] = controls[key].value;
    });
    basic.storage.save(STORAGE_SETTINGS, App.settings);

    // WHY only an untouched timer: a period that runs or is paused keeps its time
    const newDuration = App.getDuration(App.mode);
    if (isUntouched) App.remainingMs = newDuration;
    App.remainingMs = Math.min(App.remainingMs, newDuration);
    App.endTime = Math.min(App.endTime, Date.now() + newDuration);
    App.cycleCount = Math.min(App.cycleCount, App.settings.longEvery);
    App.createDots();
    App.render(1);
};
