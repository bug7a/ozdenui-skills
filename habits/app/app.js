"use strict";

// Habit tracker: habits in rows, the last 14 days as squares to tick, saved in the browser.

const App = {
    DAY_COUNT: 14,
    STORAGE_KEY: "habit-tracker.habits",
    PAGE_PADDING: 16,
    CARD_PADDING: 12,
    SQUARE_GAP: 4,
    COLORS: {
        page: "#F4F4F2",
        card: "#FFFFFF",
        cardEdge: "#E4E4E0",
        text: "#222222",
        mutedText: "#77776F",
        empty: "#ECECE8",
        emptyEdge: "#DADAD4",
        done: "#36898F",
        today: "#222222",
    },
    WEEKDAY_LETTERS: ["S", "M", "T", "W", "T", "F", "S"],

    habits: [],
    days: [],
    cards: {},
};

// *** DATA:

App.dayKey = function (date) {
    return date.getFullYear() + "-" + basic.twoDigitFormat(date.getMonth() + 1) + "-" + basic.twoDigitFormat(date.getDate());
};

App.makeDays = function () {
    const days = [];
    const today = new Date();
    for (let i = App.DAY_COUNT - 1; i >= 0; i--) {
        const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
        days.push({ key: App.dayKey(date), date: date, isToday: i === 0 });
    }
    return days;
};

App.load = function () {
    App.habits = basic.storage.loadOr(App.STORAGE_KEY, []);
};

App.save = function () {
    basic.storage.save(App.STORAGE_KEY, App.habits);
};

App.isDone = function (habit, dayKey) {
    return basic.isOn(habit.done[dayKey]);
};

App.toggleDay = function (habit, dayKey) {
    if (App.isDone(habit, dayKey)) {
        delete habit.done[dayKey];
    } else {
        habit.done[dayKey] = 1;
    }
    App.save();
};

// Days in a row up to today; today may still be open, so the streak counts from yesterday then.
App.countStreak = function (habit) {
    const date = new Date();
    if (!App.isDone(habit, App.dayKey(date))) date.setDate(date.getDate() - 1);
    let streak = 0;
    while (App.isDone(habit, App.dayKey(date))) {
        streak++;
        date.setDate(date.getDate() - 1);
    }
    return streak;
};

App.countDoneInRange = function (habit) {
    return App.days.filter(function (day) { return App.isDone(habit, day.key); }).length;
};

// *** VIEW HELPERS:

App.svgIcon = function (body) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' + body + "<\/svg>";
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
};

App.PLUS_ICON = App.svgIcon('<path d="M12 5v14M5 12h14" fill="none" stroke="white" stroke-width="2.4" stroke-linecap="round"/>');
App.TRASH_ICON = App.svgIcon(
    '<path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l1 12.5h9l1-12.5M10.2 10.5v6M13.8 10.5v6" fill="none" stroke="#77776F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
);

App.addStyles = function () {
    // WHY: hover, press and the keyboard focus ring of the squares need CSS selectors, one rule for all of them.
    basic.addCss("habit-square", [
        ".habit-square { transition: background-color 0.15s, transform 0.15s; }",
        ".habit-square:hover { filter: brightness(0.94); }",
        ".habit-square:active { transform: scale(0.88); }",
        ".habit-square:focus-visible { outline: 2px solid " + App.COLORS.done + "; outline-offset: 2px; }",
    ].join("\n"));
};

App.formatDayName = function (date) {
    return date.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
};

App.formatRange = function () {
    const options = { month: "short", day: "numeric" };
    const first = App.days[0].date.toLocaleDateString(undefined, options);
    const last = App.days[App.days.length - 1].date.toLocaleDateString(undefined, options);
    return first + " – " + last;
};

// *** OBJECT VIEW:

App.createHeader = function () {
    // GROUP: title and the add button
    HGroup({ width: "100%", height: "auto", align: "left center", gap: 12 });
        VGroup({ width: "auto", height: "auto", grow: 1, align: "left top", gap: 2, css: { minWidth: "0px" } });
            Label({ text: "Habits", fontSize: 26, bold: 1, textColor: App.COLORS.text });
            App.lblRange = Label({ text: "", fontSize: 14, textColor: App.COLORS.mutedText });
        endGroup();
        SmartButton({
            labelText: "Add habit",
            tone: "cyan",
            iconFile: App.PLUS_ICON,
            onClick: App.askNewHabit,
        });
    endGroup();
};

// The weekday letters and day numbers over the squares; the same padding and gaps as a card keep them in line.
App.createDayHeader = function () {
    App.dayHeader = HGroup({
        width: "100%", height: "auto", align: "left bottom", gap: App.SQUARE_GAP,
        padding: [App.CARD_PADDING + 1, 0],
    });
    App.dayHeader.labels = [];
    App.days.forEach(function () {
        // GROUP: one day
        const grpDay = VGroup({ width: "auto", height: "auto", grow: 1, align: "center top", gap: 0, css: { minWidth: "0px", flexBasis: "0px" } });
            grpDay.lblWeekday = Label({ text: "", fontSize: 11, textColor: App.COLORS.mutedText, textAlign: "center" });
            grpDay.lblNumber = Label({ text: "", fontSize: 11, textColor: App.COLORS.mutedText, textAlign: "center" });
        endGroup();
        App.dayHeader.labels.push(grpDay);
    });
    endGroup();
};

App.paintDayHeader = function () {
    App.days.forEach(function (day, i) {
        const grpDay = App.dayHeader.labels[i];
        const textColor = day.isToday ? App.COLORS.text : App.COLORS.mutedText;
        grpDay.lblWeekday.props({ text: App.WEEKDAY_LETTERS[day.date.getDay()], textColor: textColor, bold: day.isToday ? 1 : 0 });
        grpDay.lblNumber.props({ text: String(day.date.getDate()), textColor: textColor, bold: day.isToday ? 1 : 0 });
    });
    App.lblRange.text = "Last " + App.DAY_COUNT + " days · " + App.formatRange();
};

App.createSquare = function (card, habit, day) {
    // BOX: one day of a habit, pressed like a button
    const square = Box({
        width: "auto", height: "auto", grow: 1,
        round: 5, border: 1, clickable: 1, cursor: "pointer",
        role: "button", tabIndex: 0,
        css: { minWidth: "0px", flexBasis: "0px", aspectRatio: "1 / 1", position: "relative" },
    });
    square.elem.classList.add("habit-square");
    square.day = day;

    const toggle = function () {
        App.toggleDay(habit, day.key);
        App.paintSquare(square, habit);
        App.paintStats(card, habit);
    };
    square.on("click", toggle);
    square.on("keydown", function (self, event) {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        toggle();
    });
    return square;
};

App.paintSquare = function (square, habit) {
    const isDone = App.isDone(habit, square.day.key);
    let borderColor = isDone ? App.COLORS.done : App.COLORS.emptyEdge;
    if (square.day.isToday && !isDone) borderColor = App.COLORS.today;
    square.props({
        color: isDone ? App.COLORS.done : App.COLORS.empty,
        borderColor: borderColor,
        border: square.day.isToday ? 2 : 1,
        aria: {
            label: habit.name + ", " + App.formatDayName(square.day.date) + (isDone ? ", done" : ", not done"),
            pressed: isDone ? "true" : "false",
        },
    });
};

App.paintStats = function (card, habit) {
    const streak = App.countStreak(habit);
    const doneCount = App.countDoneInRange(habit);
    const streakText = streak === 1 ? "1 day streak" : streak + " day streak";
    card.lblStats.text = streakText + " · " + doneCount + "/" + App.DAY_COUNT;
};

App.createCard = function (habit) {
    // BOX: the card of a habit
    const card = startBox({
        width: "100%", height: "auto", position: "relative",
        color: App.COLORS.card, border: 1, borderColor: App.COLORS.cardEdge, round: 12,
    });
        VGroup({ width: "100%", height: "auto", align: "left top", gap: 8, padding: [App.CARD_PADDING, 8, App.CARD_PADDING, App.CARD_PADDING], position: "relative" });
            // GROUP: name, stats and delete
            HGroup({ width: "100%", height: "auto", align: "left center", gap: 8 });
                VGroup({ width: "auto", height: "auto", grow: 1, align: "left top", gap: 2, css: { minWidth: "0px", flexBasis: "0px" } });
                    Label({ plainText: habit.name, fontSize: 16, bold: 1, textColor: App.COLORS.text, ellipsis: 1, width: "100%" });
                    card.lblStats = Label({ text: "", fontSize: 13, textColor: App.COLORS.mutedText });
                endGroup();
                SmartButton({
                    labelText: "",
                    styleName: "ozden4",
                    iconFile: App.TRASH_ICON,
                    width: 36, height: 36, shrink: 0,
                    ariaLabel: "Delete " + habit.name,
                    onClick: function () { App.askDeleteHabit(habit); },
                });
            endGroup();
            // GROUP: the squares
            card.squares = [];
            HGroup({ width: "100%", height: "auto", align: "left center", gap: App.SQUARE_GAP, padding: [0, 0, 4, 2], clipContent: 0 });
                App.days.forEach(function (day) {
                    card.squares.push(App.createSquare(card, habit, day));
                });
            endGroup();
        endGroup();
    endBox();

    card.squares.forEach(function (square) { App.paintSquare(square, habit); });
    App.paintStats(card, habit);
    App.cards[habit.id] = card;
    return card;
};

App.createEmptyText = function () {
    App.lblEmpty = Label({
        text: "No habits yet. Press “Add habit” to start one.",
        fontSize: 15, textColor: App.COLORS.mutedText, textAlign: "center",
        width: "100%", padding: [0, 32],
    });
};

App.refreshEmptyState = function () {
    const hasHabits = App.habits.length > 0;
    App.lblEmpty.visible = hasHabits ? 0 : 1;
    App.dayHeader.visible = hasHabits ? 1 : 0;
};

App.createAllCards = function () {
    Object.keys(App.cards).forEach(function (id) { App.cards[id].remove(); });
    App.cards = {};
    createIn(App.list, function () {
        App.habits.forEach(App.createCard);
    });
};

// *** ACTIONS:

App.askNewHabit = async function () {
    const name = await Dialog.prompt({
        titleText: "New habit",
        fieldText: "NAME",
        placeholder: "Read 20 pages",
        confirmText: "Add",
        validate: function (text) { return text.trim() ? "" : "Give the habit a name."; },
    });
    if (name === null || !name.trim()) return;
    App.addHabit(name.trim());
};

App.addHabit = function (name) {
    const habit = { id: String(Date.now()), name: name, done: {} };
    App.habits.push(habit);
    App.save();
    createIn(App.list, function () { App.createCard(habit); });
    App.refreshEmptyState();
};

App.askDeleteHabit = async function (habit) {
    const isConfirmed = await Dialog.confirm({
        titleText: "Delete “" + habit.name + "”?",
        messageText: "Its ticked days are deleted too.",
        confirmText: "Delete",
        danger: 1,
    });
    if (!isConfirmed) return;
    App.habits = App.habits.filter(function (item) { return item.id !== habit.id; });
    App.save();
    App.cards[habit.id].remove();
    delete App.cards[habit.id];
    App.refreshEmptyState();
};

// A new day moves every square one place to the left.
App.refreshIfNewDay = function () {
    const todayKey = App.dayKey(new Date());
    if (App.days[App.days.length - 1].key === todayKey) return;
    App.days = App.makeDays();
    App.paintDayHeader();
    App.createAllCards();
};

// *** OBJECT INIT CODE:

const start = function () {
    page.color = App.COLORS.page;
    App.addStyles();
    App.load();
    App.days = App.makeDays();

    // BOX: the scrolling page
    const scrollBox = startBox(0, 0, "100%", "100%", { color: "transparent", scrollY: 1 });
        VGroup({ width: "100%", height: "auto", align: "center top", padding: [App.PAGE_PADDING, 20, App.PAGE_PADDING, 32], clipContent: 0 });
            VGroup({ width: "100%", height: "auto", align: "left top", gap: 16, clipContent: 0, css: { maxWidth: "480px" } });
                App.createHeader();
                VGroup({ width: "100%", height: "auto", align: "left top", gap: 8, clipContent: 0 });
                    App.createDayHeader();
                    App.list = VGroup({ width: "100%", height: "auto", align: "left top", gap: 10, clipContent: 0 });
                    endGroup();
                endGroup();
                App.createEmptyText();
            endGroup();
        endGroup();
    endBox();
    if (typeof ScrollBar !== "undefined") ScrollBar({ scrollableBox: scrollBox });

    App.paintDayHeader();
    App.createAllCards();
    App.refreshEmptyState();
};

const loop = function () {
    App.refreshIfNewDay();
};

// The check tool opens the page with no saved habits: this view shows it with a few.
window.checkViews = {
    withHabits: function () {
        const today = new Date();
        const sample = function (name, pattern) {
            const habit = { id: name, name: name, done: {} };
            for (let i = 0; i < App.DAY_COUNT; i++) {
                if (pattern[i] !== "x") continue;
                const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (App.DAY_COUNT - 1 - i));
                habit.done[App.dayKey(date)] = 1;
            }
            return habit;
        };
        App.habits = [
            sample("Read 20 pages", "xx.xxx.xxxxxxx"),
            sample("Walk 30 minutes", "x.x.x.xx..xx.."),
            sample("No sugar after 8 pm, every single evening of the week", "..xxxxxx.xxxx."),
        ];
        App.createAllCards();
        App.refreshEmptyState();
    },
};
