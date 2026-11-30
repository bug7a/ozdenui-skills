"use strict";

// The first content of the archive. After the first change, the archive is kept in basic.storage.
// WHY _basic/assets: the sample pictures of the kit. Put your own pictures in assets/ and change the paths.

const ArchiveData = {};

ArchiveData.COLLECTIONS = [
    { key: "botanicals", name: "Botanicals" },
    { key: "drinks", name: "Drinks" },
    { key: "produce", name: "Produce" },
];

ArchiveData.makeImage = function (key, title, file, collection, extra = {}) {
    return {
        key: key,
        title: title,
        file: file,
        collection: collection,
        description: extra.description || "",
        tags: extra.tags || "",
        author: extra.author || "",
        rating: extra.rating || 0,
        favorite: extra.favorite ? true : false,
        status: extra.status || "draft",
        labelColor: extra.labelColor || "#65A293",
        added: extra.added || "2026-11-01",
    };
};

ArchiveData.createImages = function () {
    const make = ArchiveData.makeImage;
    const CARDS = "basic-assets/cards/";
    const DRINKS = "basic-assets/categories/";
    const PRODUCE = "basic-assets/fruids/";
    return [
        make("almond", "Almond blossom", CARDS + "almond-blossom.png", "botanicals", { tags: "flower, spring", rating: 5, favorite: 1, status: "ready", added: "2026-03-14", description: "Pale blossoms on a bare branch." }),
        make("blackberry", "Blackberry", CARDS + "blackberry.png", "botanicals", { tags: "berry, fruit", rating: 4, added: "2026-07-22" }),
        make("borage", "Borage", CARDS + "borage.png", "botanicals", { tags: "flower, herb", rating: 3, added: "2026-06-02" }),
        make("chamomile", "Chamomile", CARDS + "chamomile.png", "botanicals", { tags: "flower, tea", rating: 4, status: "ready", added: "2026-05-18" }),
        make("dill", "Dill", CARDS + "dill.png", "botanicals", { tags: "herb", rating: 2, added: "2026-05-30" }),
        make("eucalyptus", "Eucalyptus", CARDS + "eucalyptus.png", "botanicals", { tags: "leaf", rating: 3, added: "2026-04-11" }),
        make("fennel", "Fennel", CARDS + "fennel.png", "botanicals", { tags: "herb, seed", rating: 3, added: "2026-08-09" }),
        make("fig", "Fig", CARDS + "fig.png", "botanicals", { tags: "fruit", rating: 5, favorite: 1, status: "ready", added: "2026-09-01", labelColor: "#B86BD6" }),
        make("juniper", "Juniper", CARDS + "juniper.png", "botanicals", { tags: "berry", rating: 2, status: "archived", added: "2026-01-20" }),
        make("lavender", "Lavender", CARDS + "lavender.png", "botanicals", { tags: "flower, scent", rating: 5, favorite: 1, status: "ready", added: "2026-07-03", labelColor: "#8A7FE0" }),
        make("lemon", "Lemon", CARDS + "lemon.png", "botanicals", { tags: "citrus, fruit", rating: 4, added: "2026-02-27", labelColor: "#E0C04A" }),
        make("olives", "Olives", CARDS + "olives.png", "botanicals", { tags: "fruit, tree", rating: 4, added: "2026-10-12" }),
        make("oregano", "Oregano", CARDS + "oregano.png", "botanicals", { tags: "herb", rating: 3, added: "2026-06-21" }),
        make("pepper", "Pepper", CARDS + "pepper.png", "botanicals", { tags: "spice", rating: 3, added: "2026-08-30" }),
        make("physalis", "Physalis", CARDS + "physalis.png", "botanicals", { tags: "fruit, husk", rating: 4, added: "2026-09-15" }),
        make("pomegranate", "Pomegranate", CARDS + "pomegranate.png", "botanicals", { tags: "fruit", rating: 5, status: "ready", added: "2026-10-28", labelColor: "#D2553F" }),
        make("poppy", "Poppy", CARDS + "poppy.png", "botanicals", { tags: "flower", rating: 4, added: "2026-05-05", labelColor: "#D2553F" }),
        make("rosehip", "Rosehip", CARDS + "rosehip.png", "botanicals", { tags: "berry, autumn", rating: 3, added: "2026-10-02" }),
        make("saffron", "Saffron", CARDS + "saffron.png", "botanicals", { tags: "spice, flower", rating: 5, favorite: 1, added: "2026-11-08" }),

        make("cappuccino", "Cappuccino", DRINKS + "cappuccino.png", "drinks", { tags: "coffee, hot", rating: 4, status: "ready", added: "2026-02-10" }),
        make("chocolate", "Chocolate milk", DRINKS + "chocolate-milk.png", "drinks", { tags: "milk, sweet", rating: 3, added: "2026-03-01" }),
        make("coffee-cup", "Coffee cup", DRINKS + "coffee-cup.png", "drinks", { tags: "coffee, hot", rating: 3, added: "2026-03-22" }),
        make("coffee", "Coffee beans", DRINKS + "coffee.png", "drinks", { tags: "coffee", rating: 4, favorite: 1, added: "2026-04-04" }),
        make("frappe", "Frappé", DRINKS + "frappe.png", "drinks", { tags: "coffee, cold", rating: 3, added: "2026-07-14" }),
        make("iced-coffee", "Iced coffee", DRINKS + "iced-caffee.png", "drinks", { tags: "coffee, cold", rating: 4, added: "2026-07-19" }),
        make("milkshake", "Milkshake", DRINKS + "milkshake.png", "drinks", { tags: "milk, cold, sweet", rating: 2, added: "2026-08-02" }),
        make("orange-juice", "Orange juice", DRINKS + "orange-juice.png", "drinks", { tags: "juice, citrus", rating: 4, added: "2026-06-11", labelColor: "#E0913F" }),
        make("tea", "Tea", DRINKS + "tea.png", "drinks", { tags: "tea, hot", rating: 5, status: "ready", added: "2026-01-30" }),

        make("broccoli", "Broccoli", PRODUCE + "brokoli.png", "produce", { tags: "vegetable, green", rating: 3, added: "2026-09-03" }),
        make("strawberry", "Strawberry", PRODUCE + "cilek.png", "produce", { tags: "fruit, berry, red", rating: 5, favorite: 1, added: "2026-05-24", labelColor: "#D2553F" }),
        make("tomato", "Tomato", PRODUCE + "domates.png", "produce", { tags: "vegetable, red", rating: 3, added: "2026-08-17" }),
        make("apple", "Apple", PRODUCE + "elma.png", "produce", { tags: "fruit, red", rating: 4, added: "2026-09-26" }),
        make("carrot", "Carrot", PRODUCE + "havuc.png", "produce", { tags: "vegetable, orange", rating: 3, added: "2026-10-07" }),
        make("watermelon", "Watermelon", PRODUCE + "karpuz.png", "produce", { tags: "fruit, summer", rating: 4, added: "2026-07-28" }),
        make("lemon-2", "Lemon slice", PRODUCE + "limon.png", "produce", { tags: "citrus, fruit", rating: 2, added: "2026-06-30", labelColor: "#E0C04A" }),
        make("banana", "Banana", PRODUCE + "muz.png", "produce", { tags: "fruit, yellow", rating: 3, added: "2026-04-19", labelColor: "#E0C04A" }),
        make("pomegranate-2", "Pomegranate seeds", PRODUCE + "nar.png", "produce", { tags: "fruit, red", rating: 4, added: "2026-11-02" }),
        make("eggplant", "Eggplant", PRODUCE + "patlican.png", "produce", { tags: "vegetable, purple", rating: 3, added: "2026-08-25", labelColor: "#8A7FE0" }),
        make("blueberry", "Blueberry", PRODUCE + "yabanmersini.png", "produce", { tags: "fruit, berry, blue", rating: 4, added: "2026-07-07" }),
        make("green-pepper", "Green pepper", PRODUCE + "yesilbiber.png", "produce", { tags: "vegetable, green", rating: 2, status: "archived", added: "2026-02-14" }),
    ];
};
