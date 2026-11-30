"use strict";

// Image archive: the collections at the left, the pictures in the middle, the properties of the selected picture
// at the right (PropertyPanel).

const App = {};

// *** CONSTANTS:
App.STORAGE_KEY = "image-archive-v1";
App.MIN_PAGE_WIDTH = 900; // px: three columns need it; a narrower desktop window shows the page smaller
App.PHONE_MAX_WIDTH = 760; // px: under it the phone layout: one column, a menu and a bottom sheet
App.PHONE_HEADER_HEIGHT = 56;
App.SHEET_TOP_SPACE = 64; // px of the page that stay seen over the sheet
App.SHEET_MAX_HEIGHT = 680;
App.SHEET_ROUND = 16;
App.MOTION_MS = 250;
App.LEFT_WIDTH = 240;
App.PANEL_WIDTH = 240; // PropertyPanel's own width
App.HEADER_HEIGHT = 72;
App.SIDE_PADDING = 16;
App.SEARCH_WIDTH = 260;
App.SEARCH_HEIGHT = 44;
App.PAGE_COLOR = "#161615";
App.COLUMN_COLOR = "#1A1A19";
App.LINE_COLOR = "#30302E";
App.TEXT_COLOR = White(0.88);
App.SOFT_TEXT_COLOR = White(0.45);
App.MAX_RATING = 5;
App.ALL = "all";
App.FAVORITES = "favorites";

App.STAR_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none" ' +
    'stroke="currentColor" stroke-width="1.3" stroke-linejoin="round">' +
    '<path d="M8 2l1.8 3.8 4.2.5-3.1 2.9.8 4.1L8 11.3l-3.7 2 .8-4.1L2 6.3l4.2-.5z"/></svg>';

App.MENU_ICON = "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" ' +
    'stroke="#EDEDEB" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
);

App.STATUS_OPTIONS = [
    { value: "draft", text: "Draft" },
    { value: "ready", text: "Ready" },
    { value: "archived", text: "Archived" },
];

App.LABEL_COLORS = ["#65A293", "#5BBAC1", "#8A7FE0", "#B86BD6", "#D2553F", "#E0913F", "#E0C04A", "#9A9A97"];

// *** STATE:
App.state = {
    collections: [],
    images: [],
    activeCollection: App.ALL,
    selectedKey: null,
    searchText: "",
};

// *** DATA:

App.load = function () {
    const saved = basic.storage.loadOr(App.STORAGE_KEY, null);
    const isValid = saved && Array.isArray(saved.collections) && Array.isArray(saved.images);
    App.state.collections = isValid ? saved.collections : ArchiveData.COLLECTIONS.slice();
    App.state.images = isValid ? saved.images : ArchiveData.createImages();
};

App.save = function () {
    basic.storage.save(App.STORAGE_KEY, {
        collections: App.state.collections,
        images: App.state.images,
    });
};

App.findImage = function (key) {
    return App.state.images.find(function (image) { return image.key === key; }) || null;
};

App.findCollection = function (key) {
    return App.state.collections.find(function (collection) { return collection.key === key; }) || null;
};

App.isInActiveCollection = function (image) {
    const active = App.state.activeCollection;
    if (active === App.ALL) return true;
    if (active === App.FAVORITES) return image.favorite;
    return image.collection === active;
};

App.matchesSearch = function (image) {
    const text = App.state.searchText;
    if (!text) return true;
    const haystack = (image.title + " " + image.tags + " " + image.description + " " + image.author).toLowerCase();
    return haystack.indexOf(text) > -1;
};

App.getVisibleImages = function () {
    return App.state.images.filter(function (image) {
        return App.isInActiveCollection(image) && App.matchesSearch(image);
    });
};

App.countImages = function (collectionKey) {
    return App.state.images.filter(function (image) {
        if (collectionKey === App.ALL) return true;
        if (collectionKey === App.FAVORITES) return image.favorite;
        return image.collection === collectionKey;
    }).length;
};

App.makeUniqueKey = function (base) {
    let key = base;
    let number = 2;
    while (App.findImage(key) || App.findCollection(key)) {
        key = base + "-" + number;
        number++;
    }
    return key;
};

App.toSlug = function (text) {
    const slug = String(text).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return slug || "item";
};

// *** TEXTS:

App.imageCountText = function (count) {
    return count + (count === 1 ? " image" : " images");
};

App.ratingText = function (image) {
    const rating = basic.clamp(Math.round(image.rating), 0, App.MAX_RATING);
    const stars = "★".repeat(rating) + "☆".repeat(App.MAX_RATING - rating);
    return image.favorite ? stars + "  ♥" : stars;
};

App.collectionName = function (key) {
    if (key === App.ALL) return "All images";
    if (key === App.FAVORITES) return "Favorites";
    const collection = App.findCollection(key);
    return collection ? collection.name : "";
};

// *** LIST ITEMS:

App.collectionItems = function () {
    const libraryItems = [
        { type: "section", text: "LIBRARY" },
        { key: App.ALL, text: "All images", description: App.imageCountText(App.countImages(App.ALL)) },
        { key: App.FAVORITES, text: "Favorites", description: App.imageCountText(App.countImages(App.FAVORITES)) },
        { type: "section", text: "COLLECTIONS" },
    ];
    const collectionItems = App.state.collections.map(function (collection) {
        return {
            key: collection.key,
            text: collection.name,
            description: App.imageCountText(App.countImages(collection.key)),
        };
    });
    return libraryItems.concat(collectionItems);
};

App.gridItem = function (image) {
    return {
        key: image.key,
        text: image.title,
        description: App.ratingText(image),
        iconFile: image.file,
        searchText: image.tags,
    };
};

// *** PANEL DATA:

App.emptyPanelData = function () {
    return {
        headerTitle: "Properties",
        empty: {
            icon: "pointer",
            title: "No image selected",
            text: "Choose an image to see and edit its properties.",
        },
    };
};

App.imagePanelData = function (image) {
    const collectionOptions = App.state.collections.map(function (collection) {
        return { value: collection.key, text: collection.name };
    });
    return {
        headerTitle: "Properties",
        title: image.title,
        titleActions: App.titleActions(),
        sections: [
            {
                key: "details",
                title: "Details",
                items: [
                    { key: "title", type: "text", label: "Title", value: image.title, span: "full" },
                    { key: "collection", type: "select", label: "Collection", value: image.collection, options: collectionOptions, span: "full" },
                    { key: "description", type: "textarea", label: "Description", value: image.description, rows: 3, caption: "A short note", span: "full" },
                    { key: "tags", type: "text", label: "Tags", value: image.tags, span: "full" },
                    { key: "author", type: "text", label: "Author", value: image.author, span: "full" },
                ],
            },
            {
                key: "review",
                title: "Review",
                mark: 1,
                items: [
                    [
                        { key: "rating", type: "number", label: "Rating", value: image.rating, min: 0, max: App.MAX_RATING, step: 1, unit: " / 5", span: 2 },
                        { key: "favorite", type: "iconButton", icon: App.STAR_ICON, toggle: 1, value: image.favorite, hint: "Favorite" },
                    ],
                    { key: "status", type: "segmented", label: "Status", value: image.status, options: App.STATUS_OPTIONS, span: "full" },
                    { key: "labelColor", type: "color", label: "Label color", value: image.labelColor, span: "full" },
                ],
            },
            {
                key: "file",
                title: "File",
                items: [
                    { key: "fileName", type: "text", label: "File", value: image.file.split("/").pop(), span: "full", enabled: 0 },
                    [
                        { key: "pixelWidth", type: "number", label: "Size", prefix: "W", value: 0, unit: "px", enabled: 0 },
                        { key: "pixelHeight", type: "number", prefix: "H", value: 0, unit: "px", enabled: 0 },
                    ],
                    { key: "added", type: "text", label: "Added", value: image.added, span: "full", enabled: 0 },
                ],
            },
        ],
    };
};

App.titleActions = function () {
    const actions = [
        { key: "duplicate", icon: "copy", hint: "Duplicate" },
        { key: "remove", icon: "trash", hint: "Delete" },
    ];
    if (App.isPhone) actions.push({ key: "closeSheet", icon: "close", hint: "Close" });
    return actions;
};

App.palettes = [
    { key: "labels", name: "Labels", colors: App.LABEL_COLORS },
];

// *** VIEW:

// Every object of the current layout: removed together when the layout changes (desktop <-> phone).
App.views = [];

App.keepView = function (obj) {
    App.views.push(obj);
    return obj;
};

App.removeViews = function () {
    App.views.forEach(function (obj) {
        if (obj && !obj.isRemoved) obj.remove();
    });
    App.views = [];
};

// LIST: The collections (the left column on a desktop, the menu on a phone).
App.createCollectionList = function (place) {
    App.collectionList = ItemList(Object.assign({
        styleName: "ozdenDark",
        style: {
            box: { color: "transparent", border: 0 },
            row: { height: 48, padding: [12, 6], round: 8 },
            list: { gap: 2 },
            title: { fontSize: 14 },
            desc: { fontSize: 12, marginTop: 0 },
            section: { fontSize: 11, padding: [12, 6] },
            hover: { color: White(0.05), lineColor: "" },
            selected: { color: "rgba(101, 162, 147, 0.18)", opacity: 1, canSelectAgain: 0 },
        },
        items: App.collectionItems(),
        selectedKeys: [App.state.activeCollection],
        ariaLabel: "Collections",
        onChange: function (self, selectedItems) {
            if (!selectedItems.length) return;
            App.showCollection(selectedItems[0].key);
            if (App.menuPanel) App.menuPanel.close();
        },
    }, place));
    return App.collectionList;
};

App.createNewCollectionButton = function (place) {
    return SmartButton(Object.assign({
        height: 40,
        styleName: "ozdenDark",
        labelText: "New collection",
        style: { label: { fontSize: 15 } },
        onClick: App.askNewCollection,
    }, place));
};

App.createTitleLabels = function (place) {
    VGroup(Object.assign({ align: "left center", gap: 2 }, place));
        App.lblTitle = Label({ text: "", fontSize: 18, bold: 1, textColor: App.TEXT_COLOR, ellipsis: 1, width: "100%" });
        App.lblCount = Label({ text: "", fontSize: 13, textColor: App.SOFT_TEXT_COLOR });
    endGroup();
};

App.createSearchInput = function (place) {
    App.searchInput = SearchInput(Object.assign({
        height: App.SEARCH_HEIGHT,
        fontSize: 15,
        styleName: "ozdenDark",
        value: App.state.searchText,
        placeholder: "Search title, tags",
        placeholderColor: White(0.35),
        clearOnEscape: 1,
        onChange: function (self) {
            App.state.searchText = self.getSearchText().trim();
            App.refreshImages();
        },
    }, place));
};

// LIST: The pictures. On a phone a tap also opens the properties sheet.
App.createImageGrid = function (place, tile) {
    App.imageGrid = ItemList(Object.assign({
        layout: "grid",
        styleName: "galleryDark",
        style: { tile: tile },
        items: [],
        emptyText: "No images here",
        noResultText: "No images match the search",
        ariaLabel: "Images",
        onChange: function (self, selectedItems) {
            const key = selectedItems.length ? selectedItems[0].key : null;
            App.selectImage(key);
        },
        onItemClick: function (self, item) {
            if (!App.isPhone) return;
            App.selectImage(item.key);
            App.openSheet();
        },
    }, place));
};

// DESKTOP: three columns.

App.createDesktopView = function () {
    App.keepView(startBox(0, 0, "100%", "100%", { color: App.PAGE_COLOR }));
        App.createCollectionsColumn();
        App.createImagesColumn();
    endBox();
    App.createPropertyPanel();
};

App.createCollectionsColumn = function () {
    // BOX: The left column
    startBox(0, 0, App.LEFT_WIDTH, "100%", { color: App.COLUMN_COLOR, border: [0, 0, 1, 0], borderColor: App.LINE_COLOR });

        // LABEL: The name of the app
        Label({ left: App.SIDE_PADDING, top: 20, text: "Image Archive", fontSize: 18, bold: 1, textColor: App.TEXT_COLOR });

        App.createCollectionList({
            left: 8,
            top: App.HEADER_HEIGHT - 8,
            width: App.LEFT_WIDTH - 16,
            height: "calc(100% - " + (App.HEADER_HEIGHT + 64) + "px)",
        });

        App.createNewCollectionButton({
            left: App.SIDE_PADDING,
            bottom: 16,
            width: App.LEFT_WIDTH - App.SIDE_PADDING * 2,
        });

    endBox();
};

App.createImagesColumn = function () {
    const width = "calc(100% - " + (App.LEFT_WIDTH + App.PANEL_WIDTH) + "px)";

    // BOX: The middle column
    startBox(App.LEFT_WIDTH, 0, width, "100%", { color: App.PAGE_COLOR });

        // BOX: The title of the collection and the search box
        startBox(0, 0, "100%", App.HEADER_HEIGHT, { color: "transparent", border: [0, 0, 0, 1], borderColor: App.LINE_COLOR });

            App.createTitleLabels({
                left: App.SIDE_PADDING + 4,
                top: 0,
                width: "calc(100% - " + (App.SEARCH_WIDTH + App.SIDE_PADDING * 3) + "px)",
                height: "100%",
            });

            App.createSearchInput({
                right: App.SIDE_PADDING,
                top: (App.HEADER_HEIGHT - App.SEARCH_HEIGHT) / 2,
                width: App.SEARCH_WIDTH,
            });

        endBox();

        App.createImageGrid({
            left: 8,
            top: App.HEADER_HEIGHT + 8,
            width: "calc(100% - 16px)",
            height: "calc(100% - " + (App.HEADER_HEIGHT + 16) + "px)",
        }, { width: 150, iconSize: 130, fitRow: 1 });

    endBox();
};

// PHONE: the pictures full width, the collections in a menu, the properties in a sheet from the bottom.

App.createPhoneView = function () {
    const searchTop = App.PHONE_HEADER_HEIGHT;
    const gridTop = searchTop + App.SEARCH_HEIGHT + 8;

    App.keepView(startBox(0, 0, "100%", "100%", { color: App.PAGE_COLOR }));

        // BUTTON: Opens the collections menu
        SmartButton({
            left: 8,
            top: (App.PHONE_HEADER_HEIGHT - 44) / 2,
            width: 44,
            styleName: "ozden4Dark",
            labelText: "",
            iconFile: App.MENU_ICON,
            ariaLabel: "Collections",
            onClick: function () { App.menuPanel.open(); },
        });

        App.createTitleLabels({
            left: 60,
            top: 0,
            width: "calc(100% - 76px)",
            height: App.PHONE_HEADER_HEIGHT,
        });

        App.createSearchInput({
            left: App.SIDE_PADDING,
            top: searchTop,
            width: "calc(100% - " + App.SIDE_PADDING * 2 + "px)",
        });

        App.createImageGrid({
            left: 4,
            top: gridTop,
            width: "calc(100% - 8px)",
            height: "calc(100% - " + (gridTop + 4) + "px)",
        }, { width: 160, iconSize: 150, fitRow: 1 });

    endBox();

    App.createCollectionsMenu();
    App.createSheetBackdrop();
    App.createPropertyPanel();
    App.placeSheet();
    App.closeSheet(1);
};

App.createCollectionsMenu = function () {
    App.menuPanel = App.keepView(SidePanel({
        side: "left",
        panelSize: 300,
        styleName: "dark",
        titleText: "Collections",
        ariaLabel: "Collections",
        style: { body: { padding: [12, 16], gap: 16 } },
    }));
    App.menuPanel.startBody();
        App.createCollectionList({ width: "100%", height: "auto" });
        App.createNewCollectionButton({ width: "100%" });
    App.menuPanel.endBody();
};

// BOX: Darkens the grid behind the sheet; a tap on it closes the sheet.
App.createSheetBackdrop = function () {
    App.sheetBackdrop = App.keepView(Box(0, 0, "100%", "100%", { color: Black(0.55), opacity: 0, visible: 0 }));
    App.sheetBackdrop.clickable = 1;
    App.sheetBackdrop.setMotion("opacity " + App.MOTION_MS + "ms");
    App.sheetBackdrop.on("click", function () { App.closeSheet(); });
    App.sheetBackdrop.listenTo(window, "keydown", function (self, event) {
        if (event.key === "Escape" && App.isSheetOpen) App.closeSheet();
    });
};

App.createPropertyPanel = function () {
    App.panel = App.keepView(PropertyPanel({
        width: App.isPhone ? page.width : App.PANEL_WIDTH,
        data: App.emptyPanelData(),
        palettes: App.palettes,
        recentColorsKey: "image-archive-colors",
        onChange: function (self, change) {
            if (change.kind === "value") App.applyChange(change.key, change.value);
            if (change.kind === "action") App.runAction(change.key);
        },
    }));
};

// The PropertyPanel is a right side panel: on a phone it is moved to the bottom and slides up.
App.placeSheet = function () {
    const height = Math.min(page.height - App.SHEET_TOP_SPACE, App.SHEET_MAX_HEIGHT);
    App.panel.top = page.height - height;
    App.panel.height = height;
    App.panel.round = [App.SHEET_ROUND, App.SHEET_ROUND, 0, 0];
    App.panel.boxShadow = "0 -12px 40px rgba(0, 0, 0, 0.5)";
};

App.openSheet = function () {
    if (!App.isPhone || !App.state.selectedKey) return;
    App.isSheetOpen = 1;
    App.panel.visible = 1;
    App.sheetBackdrop.visible = 1;
    // WHY after(0): the sheet and the backdrop are drawn once where they are, so the change below slides / fades
    App.sheetBackdrop.after(0, function () {
        App.panel.open();
        App.panel.css.transform = "translateY(0px)";
        App.sheetBackdrop.opacity = 1;
    });
};

App.closeSheet = function (isInstant = 0) {
    if (!App.isPhone) return;
    App.isSheetOpen = 0;
    App.panel.close(); // WHY: it also closes its open menus; its own slide (translateX) is replaced below
    App.panel.css.transform = "translateY(100%)";
    App.sheetBackdrop.opacity = 0;
    if (isInstant) {
        App.hideClosedSheet();
        return;
    }
    App.sheetBackdrop.after(App.MOTION_MS, App.hideClosedSheet);
};

// WHY hidden: a closed sheet waits under the screen; hidden, the Tab key and screen readers do not reach it
App.hideClosedSheet = function () {
    if (App.isSheetOpen) return;
    App.sheetBackdrop.visible = 0;
    App.panel.visible = 0;
};

// LAYOUT: the phone layout under PHONE_MAX_WIDTH, the desktop one above it.

App.readScreenWidth = function () {
    page.zoom = 1; // WHY: page.width is read without the zoom of the desktop layout
    return page.width;
};

App.build = function () {
    const width = App.readScreenWidth();
    App.isPhone = width < App.PHONE_MAX_WIDTH;
    App.builtWidth = width;    App.removeViews();
    App.menuPanel = null;
    App.isSheetOpen = 0;

    if (App.isPhone) {
        App.createPhoneView();
    } else {
        page.fit(App.MIN_PAGE_WIDTH);
        App.createDesktopView();
    }

    const selectedKey = App.state.selectedKey;
    App.state.selectedKey = null;
    App.refreshImages();
    App.selectImage(selectedKey);
    App.imageGrid.setSelected(selectedKey ? [selectedKey] : [], 1);
};

App.onPageResize = function () {
    const width = App.readScreenWidth();
    const isPhone = width < App.PHONE_MAX_WIDTH;
    // WHY: a phone keyboard changes only the height: the sheet is placed again, nothing is built again
    if (isPhone !== App.isPhone || (isPhone && width !== App.builtWidth)) {
        App.build();
        return;
    }
    if (isPhone) {
        App.placeSheet();
        return;
    }
    page.fit(App.MIN_PAGE_WIDTH);
};

// *** SHOWING:

App.showCollection = function (key) {
    App.state.activeCollection = key;
    App.refreshImages();
};

// The grid, its title and the panel follow the state.
App.refreshImages = function () {
    const images = App.getVisibleImages();
    App.lblTitle.plainText = App.collectionName(App.state.activeCollection);
    App.lblCount.plainText = App.imageCountText(images.length);
    App.imageGrid.setItems(images.map(App.gridItem));

    const isSelectedShown = images.some(function (image) { return image.key === App.state.selectedKey; });
    if (!isSelectedShown) App.selectImage(null);
    App.imageGrid.setSelected(App.state.selectedKey ? [App.state.selectedKey] : [], 1);
};

App.refreshCollectionCounts = function () {
    App.collectionList.setItems(App.collectionItems());
};

App.selectImage = function (key) {
    if (key === App.state.selectedKey && key !== null) return;
    App.state.selectedKey = key;
    const image = key ? App.findImage(key) : null;
    if (!image) {
        App.state.selectedKey = null;
        App.panel.setData(App.emptyPanelData());
        if (App.isSheetOpen) App.closeSheet();
        return;
    }
    App.panel.setData(App.imagePanelData(image));
    App.measureImage(image);
};

// The pixel size is read from the file itself.
App.measureImage = function (image) {
    const picture = new window.Image();
    picture.onload = function () {
        if (App.state.selectedKey !== image.key) return;
        App.panel.setValues({ pixelWidth: picture.naturalWidth, pixelHeight: picture.naturalHeight }, 1);
    };
    picture.src = image.file;
};

// *** EDITING:

App.applyChange = function (key, value) {
    const image = App.findImage(App.state.selectedKey);
    if (!image) return;

    switch (key) {
        case "title": App.renameImage(image, value); break;
        case "collection": App.moveImage(image, value); break;
        case "rating": App.rateImage(image, value); break;
        case "favorite": App.setFavorite(image, value); break;
        default: image[key] = value;
    }
    App.save();
};

App.renameImage = function (image, value) {
    const title = String(value).trim();
    if (!title) {
        App.panel.setValue("title", image.title, 1);
        return;
    }
    image.title = title;
    App.panel.setTitle(title);
    App.imageGrid.updateItem(image.key, { text: title });
};

App.moveImage = function (image, collectionKey) {
    image.collection = collectionKey;
    App.refreshCollectionCounts();
    App.refreshImages();
};

App.rateImage = function (image, value) {
    image.rating = basic.clamp(Math.round(Number(value) || 0), 0, App.MAX_RATING);
    App.imageGrid.updateItem(image.key, { description: App.ratingText(image) });
};

App.setFavorite = function (image, value) {
    image.favorite = value ? true : false;
    App.imageGrid.updateItem(image.key, { description: App.ratingText(image) });
    App.refreshCollectionCounts();
    if (App.state.activeCollection === App.FAVORITES) App.refreshImages();
};

App.runAction = function (key) {
    if (key === "duplicate") App.duplicateSelected();
    if (key === "remove") App.askDeleteSelected();
    if (key === "closeSheet") App.closeSheet();
};

App.duplicateSelected = function () {
    const image = App.findImage(App.state.selectedKey);
    if (!image) return;
    const copy = Object.assign({}, image, {
        key: App.makeUniqueKey(image.key + "-copy"),
        title: image.title + " copy",
        added: new Date().toISOString().slice(0, 10),
    });
    const index = App.state.images.indexOf(image);
    App.state.images.splice(index + 1, 0, copy);
    App.save();
    App.refreshCollectionCounts();
    App.state.selectedKey = null;
    App.refreshImages();
    App.selectImage(copy.key);
    App.imageGrid.setSelected([copy.key], 1);
};

App.askDeleteSelected = async function () {
    const image = App.findImage(App.state.selectedKey);
    if (!image) return;
    const isConfirmed = await Dialog.confirm({
        styleName: "ozdenDark",
        titleText: "Delete this image?",
        messageText: "\"" + image.title + "\" will be removed from the archive.",
        confirmText: "Delete",
        cancelText: "Cancel",
        danger: 1,
    });
    if (!isConfirmed) return;
    App.state.images = App.state.images.filter(function (item) { return item !== image; });
    App.save();
    App.refreshCollectionCounts();
    App.refreshImages();
};

App.askNewCollection = async function () {
    if (App.menuPanel) App.menuPanel.close();
    const name = await Dialog.prompt({
        styleName: "ozdenDark",
        titleText: "New collection",
        fieldText: "Name",
        placeholder: "Ex: Summer 2026",
        confirmText: "Create",
        cancelText: "Cancel",
        validate: function (text) {
            return String(text).trim() ? "" : "A name is needed.";
        },
    });
    if (name === null) return;
    const collection = { key: App.makeUniqueKey(App.toSlug(name)), name: String(name).trim() };
    App.state.collections.push(collection);
    App.save();
    App.refreshCollectionCounts();
    App.collectionList.setSelected([collection.key], 1);
    App.showCollection(collection.key);
};

// *** START:

const start = function () {

    page.color = App.PAGE_COLOR;
    page.title = "Image Archive";

    App.load();

    // A desktop starts with the first picture selected; a phone starts with the grid alone.
    const firstImage = App.getVisibleImages()[0];
    const isPhone = App.readScreenWidth() < App.PHONE_MAX_WIDTH;
    if (firstImage && !isPhone) App.state.selectedKey = firstImage.key;

    App.build();
    page.onResize(App.onPageResize);

    window.checkViews = {
        empty: function () { App.selectImage(null); App.imageGrid.setSelected([], 1); },
        drinks: function () { App.collectionList.setSelected(["drinks"], 1); App.showCollection("drinks"); },
        menu: function () { if (App.menuPanel) App.menuPanel.open(); },
        sheet: async function () {
            App.selectImage("fig");
            App.imageGrid.setSelected(["fig"], 1);
            // WHY no slide here: the headless check browser does not move CSS transitions forward before it measures
            App.panel.css.transition = "none";
            App.openSheet();
            await basic.sleep(App.MOTION_MS);
        },
    };

};
