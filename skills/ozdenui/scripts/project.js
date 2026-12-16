"use strict";

// Makes an OzdenUI project from the kit in this skill (../kit). It needs only Node.js 18 or newer, and no internet.
//   node project.js new my-app      a new project in my-app/
//   node project.js new .           here: an empty folder, or one with only .git, .claude...
//   node project.js update .        in a project: replaces only its _basic/ with the one of this kit
//
// It never writes over a file of the user, and it removes nothing but the _basic/ that an update replaces.

const fs = require("fs");
const path = require("path");

const KIT = path.resolve(__dirname, "..", "kit");
const USAGE = "node project.js new <folder>\nnode project.js update <folder>";

const stop = function (text) {
    console.error(text);
    process.exit(1);
};

const versionOf = function (folder) {
    const file = path.join(folder, "_basic", "VERSION");
    return fs.existsSync(file) ? fs.readFileSync(file, "utf8").trim() : "0.0.0";
};

// "0.1.14" is newer than "0.1.9": the parts are compared as numbers
const isNewer = function (version, other) {
    const parts = version.split(".").map(Number);
    const otherParts = other.split(".").map(Number);
    const index = parts.findIndex((part, i) => part !== otherParts[i]);
    return index !== -1 && parts[index] > otherParts[index];
};

// WHY: the folders of a tool come before the project (.git, .claude); a file of the user is never replaced
const isFree = function (folder) {
    if (!fs.existsSync(folder)) return true;
    return fs.readdirSync(folder, { withFileTypes: true }).every(function (entry) {
        return entry.name.startsWith(".") && entry.isDirectory() || entry.name === ".DS_Store";
    });
};

const useProjectName = function (folder) {
    const name = path.basename(folder);
    ["README.md", "index.htm"].forEach(function (fileName) {
        const file = path.join(folder, fileName);
        fs.writeFileSync(file, fs.readFileSync(file, "utf8").split("My App").join(name));
    });
};

const makeNew = function (folder) {
    if (!isFree(folder)) stop("Nothing was changed: " + folder + " has files. Give a new folder.");
    fs.cpSync(KIT, folder, { recursive: true, force: false });
    fs.renameSync(path.join(folder, "gitignore"), path.join(folder, ".gitignore"));
    fs.mkdirSync(path.join(folder, "assets"), { recursive: true });
    useProjectName(folder);
    console.log("Ready: " + folder + " (kit " + versionOf(KIT) + ")");
    console.log("The rules: _basic/RULES.md. The code of the app: app/app.js. The check: node _basic/tools/check.js");
};

const update = function (folder) {
    const basicFolder = path.join(folder, "_basic");
    if (!fs.existsSync(path.join(basicFolder, "basic", "basic.js"))) stop("Nothing was changed: " + folder + " has no _basic/ of OzdenUI.");
    const oldVersion = versionOf(folder);
    if (!isNewer(versionOf(KIT), oldVersion)) {
        console.log("Nothing was changed: _basic/ is " + oldVersion + ", the kit of this skill is " + versionOf(KIT) + ".");
        return;
    }
    // WHY a copy first: a stop in the middle (a full disk) leaves the old _basic/ in its place
    const newFolder = basicFolder + "-new";
    fs.rmSync(newFolder, { recursive: true, force: true });
    fs.cpSync(path.join(KIT, "_basic"), newFolder, { recursive: true });
    fs.rmSync(basicFolder, { recursive: true, force: true });
    fs.renameSync(newFolder, basicFolder);
    console.log("_basic/ updated: " + oldVersion + " -> " + versionOf(KIT) + ". Check the app: node _basic/tools/check.js");
    if (fs.existsSync(path.join(folder, "AGENTS.md"))) console.log("The rules of this kit are in _basic/RULES.md: the AGENTS.md of the project is the one of the older kit.");
};

const [command, folderName] = process.argv.slice(2);
if (!folderName) stop(USAGE);
const folder = path.resolve(folderName);
if (command === "new") makeNew(folder);
else if (command === "update") update(folder);
else stop(USAGE);
