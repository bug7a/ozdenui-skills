"use strict";

// Prints the document of a component: the files it needs, its params, functions, style packages, notes and a usage.
//   node _basic/tools/api.js data-table                    one component (about 4 KB)
//   node _basic/tools/api.js data-table search-input       more of them
//   node _basic/tools/api.js                               the names
//
// The documents are in _basic/docs/api/, one file for each group of components. WHY this tool: a group is up to 80 KB,
// and a page needs a few of its components. It only reads and prints.

const fs = require("fs");
const path = require("path");

const FOLDER = path.resolve(__dirname, "..", "docs", "api");
const TITLE = /^# .+ \(([a-z0-9-]+)\)$/; // "# DataTable (data-table)"

const readDocuments = function () {
    const documents = new Map();
    fs.readdirSync(FOLDER).filter((name) => name.endsWith(".md")).forEach(function (fileName) {
        let lines = [];
        fs.readFileSync(path.join(FOLDER, fileName), "utf8").split(/\r?\n/).forEach(function (line) {
            const title = line.match(TITLE);
            if (title) {
                lines = [];
                documents.set(title[1], lines);
            }
            lines.push(line);
        });
    });
    return documents;
};

// "DataTable", "data-table.js", "data-table" -> "data-table"
const toName = (text) => path.basename(text).replace(/\.(js|md)$/, "").replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

const documents = readDocuments();
const names = Array.from(documents.keys()).sort();
const asked = process.argv.slice(2).map(toName);

if (!asked.length) {
    console.log(names.join("\n"));
} else {
    const missing = asked.filter((name) => !documents.has(name));
    asked.filter((name) => documents.has(name)).forEach((name) => console.log(documents.get(name).join("\n").trim() + "\n"));
    if (missing.length) {
        console.error("No document: " + missing.join(", ") + ". The names: " + names.join(", "));
        process.exitCode = 1;
    }
}
