"use strict";

// Image archive: the collections at the left, the pictures in the middle, the properties of the selected picture
// at the right (PropertyPanel).

const App = {};

// *** CONSTANTS:
App.STORAGE_KEY = "image-archive-v1";
App.MIN_PAGE_WIDTH = 900; // px: three columns need it; a narrower window (a phone) shows the page smaller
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
        titleActions: [
            { key: "duplicate", icon: "copy", hint: "Duplicate" },
            { key: "remove", icon: "trash", hint: "Delete" },
        ],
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

App.palettes = [
    { key: "labels", name: "Labels", colors: App.LABEL_COLORS },
];

// *** VIEW:

App.createCollectionsColumn = function () {
    // BOX: The left column
    startBox(0, 0, App.LEFT_WIDTH, "100%", { color: App.COLUMN_COLOR, border: [0, 0, 1, 0], borderColor: App.LINE_COLOR });

        // LABEL: The name of the app
        Label({
            left: App.SIDE_PADDING,
            top: 20,
            text: "Image Archive",
            fontSize: 18,
            bold: 1,
            textColor: App.TEXT_COLOR,
        });

        App.collectionList = ItemList({
            left: 8,
            top: App.HEADER_HEIGHT - 8,
            width: App.LEFT_WIDTH - 16,
            height: "calc(100% - " + (App.HEADER_HEIGHT + 64) + "px)",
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
            },
        });

        // BUTTON: New collection
        SmartButton({
            left: App.SIDE_PADDING,
            bottom: 16,
            width: App.LEFT_WIDTH - App.SIDE_PADDING * 2,
            height: 40,
            styleName: "ozdenDark",
            labelText: "New collection",
            style: { label: { fontSize: 15 } },
            onClick: App.askNewCollection,
        });

    endBox();
};

App.createImagesColumn = function () {
    const width = "calc(100% - " + (App.LEFT_WIDTH + App.PANEL_WIDTH) + "px)";

    // BOX: The middle column
    startBox(App.LEFT_WIDTH, 0, width, "100%", { color: App.PAGE_COLOR });

        // BOX: The title of the collection and the search box
        startBox(0, 0, "100%", App.HEADER_HEIGHT, { color: "transparent", border: [0, 0, 0, 1], borderColor: App.LINE_COLOR });

            VGroup({
                left: App.SIDE_PADDING + 4,
                top: 0,
                width: "calc(100% - " + (App.SEARCH_WIDTH + App.SIDE_PADDING * 3) + "px)",
                height: "100%",
                align: "left center",
                gap: 2,
            });
                App.lblTitle = Label({ text: "", fontSize: 18, bold: 1, textColor: App.TEXT_COLOR, ellipsis: 1, width: "100%" });
                App.lblCount = Label({ text: "", fontSize: 13, textColor: App.SOFT_TEXT_COLOR });
            endGroup();

            App.searchInput = SearchInput({
                right: App.SIDE_PADDING,
                top: (App.HEADER_HEIGHT - App.SEARCH_HEIGHT) / 2,
                width: App.SEARCH_WIDTH,
                height: App.SEARCH_HEIGHT,
                fontSize: 15,
                styleName: "ozdenDark",
                placeholder: "Search title, tags",
                placeholderColor: White(0.35),
                clearOnEscape: 1,                onChange: function (self) {
                    App.state.searchText = self.getSearchText().trim();
                    App.refreshImages();
                },
            });

        endBox();

        App.imageGrid = ItemList({
            left: 8,
            top: App.HEADER_HEIGHT + 8,
            width: "calc(100% - 16px)",
            height: "calc(100% - " + (App.HEADER_HEIGHT + 16) + "px)",
            layout: "grid",
            styleName: "galleryDark",
            style: {
                tile: { width: 150, iconSize: 130, fitRow: 1 },
            },
            items: [],
            emptyText: "No images here",
            noResultText: "No images match the search",
            ariaLabel: "Images",
            onChange: function (self, selectedItems) {
                const key = selectedItems.length ? selectedItems[0].key : null;
                App.selectImage(key);
            },
        });

    endBox();
};

App.createPropertyPanel = function () {
    App.panel = PropertyPanel({
        width: App.PANEL_WIDTH,
        data: App.emptyPanelData(),
        palettes: App.palettes,
        recentColorsKey: "image-archive-colors",
        onChange: function (self, change) {
            if (change.kind === "value") App.applyChange(change.key, change.value);
            if (change.kind === "action") App.runAction(change.key);
        },
    });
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

    // WHY page.fit: under MIN_PAGE_WIDTH the three columns are drawn at that width and made smaller
    page.fit(App.MIN_PAGE_WIDTH);
    page.onResize(function () { page.fit(App.MIN_PAGE_WIDTH); });
    page.color = App.PAGE_COLOR;
    page.title = "Image Archive";

    App.load();
    App.createCollectionsColumn();
    App.createImagesColumn();
    App.createPropertyPanel();

    App.refreshImages();
    const firstImage = App.getVisibleImages()[0];
    if (firstImage) {
        App.selectImage(firstImage.key);
        App.imageGrid.setSelected([firstImage.key], 1);
    }

    window.checkViews = {
        empty: function () { App.selectImage(null); App.imageGrid.setSelected([], 1); },
        drinks: function () { App.collectionList.setSelected(["drinks"], 1); App.showCollection("drinks"); },    };

};
