"use strict";

// A personal link page: a photo, a name, a short text and the social links as cards.
// Change the texts and the links in App.PROFILE and App.LINKS.

const App = {};

App.PROFILE = {
    photoFile: "assets/profil.svg",
    nameText: "Ayşe Yılmaz",
    titleText: "Tasarımcı & Geliştirici",
    bioText: "İstanbul'da yaşıyorum. Sade arayüzler tasarlıyor, web uygulamaları geliştiriyorum. Aşağıdan bana ulaşabilir, işlerime göz atabilirsiniz.",
    footerText: "© 2026 Ayşe Yılmaz",
};

App.LINKS = [
    { key: "instagram", text: "Instagram", description: "@kullaniciadi", url: "https://instagram.com/" },
    { key: "x", text: "X", description: "@kullaniciadi", url: "https://x.com/" },
    { key: "linkedin", text: "LinkedIn", description: "in/kullaniciadi", url: "https://linkedin.com/" },
    { key: "github", text: "GitHub", description: "github.com/kullaniciadi", url: "https://github.com/" },
    { key: "youtube", text: "YouTube", description: "Kanalım", url: "https://youtube.com/" },
    { key: "mail", text: "E-posta", description: "merhaba@example.com", url: "mailto:merhaba@example.com" },
];

App.COLOR = {
    main: "#2E8B57",
    mainDark: "#1F6B42",
    mainLight: "#E6F3EC",
    page: "#F3F8F5",
    card: "#FFFFFF",
    text: "#1C2B23",
    softText: "#5B6B62",
    line: "#DCE8E1",
};

const COLUMN_MAX_WIDTH = "480px";
const SIDE_PADDING = 16;
const PHOTO_SIZE = 112;
const CARD_HEIGHT = 68;
const ICON_TILE_SIZE = 44;

App.ICONS = {
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor"/>',
    x: '<path d="M4 4l16 16M20 4L4 20"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.9-2.3c3-.3 6-1.5 6-6.5a5 5 0 0 0-1.4-3.6 4.7 4.7 0 0 0-.1-3.6s-1.1-.3-3.6 1.4a12.5 12.5 0 0 0-6.5 0C6 1.2 4.9 1.5 4.9 1.5a4.7 4.7 0 0 0-.1 3.6A5 5 0 0 0 3.4 8.7c0 5 3 6.2 6 6.5a3 3 0 0 0-.9 2.3V21"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    arrow: '<path d="M9 6l6 6-6 6"/>',
};

App.makeSvg = function (iconKey, size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
        + 'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + App.ICONS[iconKey] + '</svg>';
};

App.addCardCss = function () {
    basic.addCss("app-link-card", `
        .app-link-card {
            cursor: pointer;
            box-shadow: 0 1px 2px rgba(20, 60, 40, 0.06);
            transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }
        .app-link-card:hover {
            transform: translateY(-2px) scale(1.01);
            box-shadow: 0 8px 20px rgba(20, 60, 40, 0.12);
            background-color: #FAFDFB !important;
        }
        .app-link-card:active {
            transform: scale(0.98);
            box-shadow: 0 1px 2px rgba(20, 60, 40, 0.06);
        }
        .app-link-card:focus-visible {
            outline: 2px solid ${App.COLOR.main};
            outline-offset: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
            .app-link-card, .app-link-card:hover, .app-link-card:active { transition: none; transform: none; }
        }
    `);
};

App.openLink = function (link) {
    const target = link.url.startsWith("mailto:") ? "_self" : "_blank";
    basic.go(link.url, target);
};

App.createHeader = function () {

    // BOX: the round photo frame
    startBox({
        width: PHOTO_SIZE, height: PHOTO_SIZE, round: PHOTO_SIZE / 2,
        border: 4, borderColor: App.COLOR.card, color: App.COLOR.mainLight,
        position: "relative", boxShadow: "0 6px 18px rgba(20, 60, 40, 0.16)",
    });
        // ICON: the photo
        Icon(0, 0, "100%", "100%", { aria: { label: App.PROFILE.nameText } });
        that.load(App.PROFILE.photoFile);
    endBox();

    // GROUP: the name, the title and the short text
    VGroup({ width: "100%", height: "auto", align: "center top", gap: 6, padding: [0, 4, 0, 8] });
        Label({
            plainText: App.PROFILE.nameText, fontSize: 26, fontFamily: "opensans-bold",
            textColor: App.COLOR.text, textAlign: "center", width: "100%",
        });
        Label({
            plainText: App.PROFILE.titleText, fontSize: 15, fontFamily: "opensans-bold",
            textColor: App.COLOR.main, textAlign: "center", width: "100%",
        });
        Label({
            plainText: App.PROFILE.bioText, fontSize: 15, lineHeight: "1.55",
            textColor: App.COLOR.softText, textAlign: "center", width: "100%",
            padding: [8, 6, 8, 0],
        });
    endGroup();
};

App.createLinkCard = function (link) {

    // GROUP: the card, pressed like a link
    const card = HGroup({
        width: "100%", height: CARD_HEIGHT, align: "left center", gap: 14, padding: [12, 0],
        color: App.COLOR.card, round: 16, border: 1, borderColor: App.COLOR.line,
        clickable: 1, role: "link", tabIndex: 0, aria: { label: link.text + ": " + link.description },
    });
        // GROUP: the icon tile
        HGroup({
            width: ICON_TILE_SIZE, height: ICON_TILE_SIZE, align: "center", shrink: 0,
            color: App.COLOR.mainLight, round: 12,
        });
            Label({ text: App.makeSvg(link.key, 22), textColor: App.COLOR.main, width: 22, height: 22 });
        endGroup();

        // GROUP: the name and the account
        VGroup({ width: "auto", height: "auto", grow: 1, gap: 1, align: "left center", css: { minWidth: "0px" } });
            Label({
                plainText: link.text, fontSize: 16, fontFamily: "opensans-bold",
                textColor: App.COLOR.text, ellipsis: 1, width: "100%",
            });
            Label({
                plainText: link.description, fontSize: 13,
                textColor: App.COLOR.softText, ellipsis: 1, width: "100%",
            });
        endGroup();

        // LABEL: the arrow
        Label({ text: App.makeSvg("arrow", 20), textColor: App.COLOR.softText, width: 20, height: 20, shrink: 0 });
    endGroup();

    // WHY: basic.js has no prop for a CSS class; the class carries the hover, press and focus look in one rule.
    card.elem.classList.add("app-link-card");

    card.on("click", function () {
        App.openLink(link);
    });
    card.on("keydown", function (self, event) {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        App.openLink(link);
    });

    return card;
};

const start = function () {

    page.color = App.COLOR.page;
    page.title = App.PROFILE.nameText;
    App.addCardCss();

    // BOX: the scrolling page
    const scrollBox = startBox(0, 0, "100%", "100%", { color: "transparent", scrollY: 1 });

        // GROUP: centers the column
        VGroup({ width: "100%", height: "auto", align: "center top", padding: [SIDE_PADDING, 48], clipContent: 0 });

            // GROUP: the column
            VGroup({
                width: "100%", height: "auto", align: "center top", gap: 12, clipContent: 0,
                css: { maxWidth: COLUMN_MAX_WIDTH },
            });

                App.createHeader();

                App.LINKS.forEach(function (link) {
                    App.createLinkCard(link);
                });

                Label({
                    plainText: App.PROFILE.footerText, fontSize: 12, textColor: App.COLOR.softText,
                    textAlign: "center", width: "100%", padding: [0, 20, 0, 0],
                });

            endGroup();
        endGroup();
    endBox();

    if (typeof ScrollBar !== "undefined") ScrollBar({ scrollableBox: scrollBox });
};
