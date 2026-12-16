# CodeEditor

A text editor for code: line numbers, colors for Python, JavaScript, Go, Ruby, JSON, HTML, CSS, SQL and Bash, indent keys, code completion (your items, the columns of a table after a dot, the keywords), and a file of 100000 lines stays fast. Light, dark and minimal themes.

- file: `_basic/comp/code-editor.js`
- examples: `_basic/examples/code-editor.htm`, `_basic/examples/code-editor-2.htm`, `_basic/examples/code-editor-3-sql-completion.htm`, `_basic/examples/minimal-theme.htm`, `_basic/examples/gallery-styled.htm`

## CodeEditor

`_basic/comp/code-editor.js` v26.12

Params:

- `key: "0"`: Your name for this object: read it in a callback (self.key)
- `left: 0`
- `top: 0`
- `width: "100%"`
- `height: 320`
- `value: ""`: The text
- `language: "text"`: A name of CodeEditor.languages
- `tabSize: 4`: The spaces of one level
- `readOnly: 0`
- `showLineNumbers: 1`
- `placeholder: ""`
- `changeDelay: 0`: ms: onChange waits for the typing to rest
- `ariaLabel: "Code"`
- `completionItems: []`: Code completion: [{ text, kind, description, parent }] (Ex: the tables and the columns of a database)
- `completeKeywords: 1`: The keywords of the language are in the list too, after the items
- `completeWhileTyping: 1`: The list opens by itself while typing. 0: only with Ctrl + Space
- `minCompletionLetters: 2`: The letters of a word that open it while typing
- `onChange: function (self)`: self.value changed. (Not at create time, not with silent: 1)
- `onCursorChange: function (self)`: self.cursorLine, self.cursorColumn (from 1)
- `styleName: "light"`: "light", "dark", "minimal", "minimalDark" or a name added to CodeEditor.styles
- `style: { box, text, gutter, activeLine, selection, placeholder, scrollBar, completionList, completionRow, completionActive, completionMatch, completionNote, kinds }`: Light style package (default)

Functions: `setValue(value, silent = 0)`, `getValue()`, `insertText(text)`, `getSelectedText()`, `setLanguage(language)`, `setReadOnly(value)`, `setShowLineNumbers(value)`, `setTabSize(size)`, `goToLine(lineNumber)`, `focusEditor()`, `setTheme(styleName)`, `setCompletionItems(items)`, `openCompletion()`, `closeCompletion()`, `isCompletionOpen()`

Style packages: `light`, `dark`, `minimal`, `minimalDark`

Of the component: `CodeEditor.colorHtml(text, language = "text", styleName = "light")`

## Notes of its source

```text
CodeEditor - v26.12

UI COMPONENT
- A text editor for code: line numbers, colors by language, the line of the cursor. A long line does not wrap: the
  view scrolls sideways.
- Languages: "python", "javascript", "go", "ruby", "json", "html", "css", "sql", "bash", "text". CodeEditor.languages
  takes your own.
- The typing is the <textarea> of the browser: selection, copy, paste, undo and the input of every language work as
  they do everywhere. The colors are drawn behind it, only for the lines that are seen, so a file of 100000 lines stays
  fast.
- Keys: Tab and Shift + Tab indent (also many lines), Enter keeps the indent of its line (one more after ":" in Python,
  after "{", "[" or "(" in the others), Backspace in the indent goes back one level, Ctrl (or Cmd) + / comments the
  lines out. Undo takes all of them back. Escape, then Tab leaves the editor (for a keyboard user).
- changeDelay (ms): onChange waits for the typing to rest (for a big text sent to another place).
- Code completion (v26.12): a list under the line of the caret (over it when there is no room under it).
  completionItems: [{ text, kind, description, parent }]: text goes in place of the word; kind ("table", "column",
  "function"...) and description are faint at its side; an item with a parent is offered only right after "parent."
  (the columns of a table), never for a plain word. The keywords of the language come after the items
  (completeKeywords: 0: not them). It opens by itself after minCompletionLetters letters of a word and right after a
  "." (completeWhileTyping: 0: only with Ctrl + Space); Ctrl + Space opens it any time (no letters: all of the place).
  The typed letters narrow it: the items that start with them first, then the ones that hold them. Up and Down choose,
  Enter or Tab put the item in place of the whole word, in the case of the item (one step of undo); Escape, a click
  outside, the caret out of the word, the wheel or setValue close it. An item that is already the word as it is leaves
  Enter and Tab their own work. In a language that ignores case (sql), a keyword takes the case of the typed letters:
  "SEL" gives "SELECT". A read only editor has no list. The focus stays in the editor (aria-activedescendant).
  The list is made on the page the first time it opens (over a Dialog that holds the editor) and goes with the editor.
  Its look: the keys completionList, completionRow, completionActive, completionMatch, completionNote of the style.
- Style packages: "light" (default), "dark", "minimal", "minimalDark" (the minimal theme, _designs/minimal-theme.htm).
  Select with styleName (CodeEditor.styles), or later with setTheme().
- CodeEditor.colorHtml(text, language, styleName): the same colors without an editor, as HTML for a Label (its parts
  escaped): a short code that is only read and must wrap (an editor keeps a long line on one line and has a height of
  its own). The text without a kind takes the color of the Label.

USAGE:
const editor = CodeEditor({
    width: 600, height: 400,
    language: "python",
    value: "def hello():\n    print('Hello')\n",
    onChange: function (self) { println(self.value.length); },
    onCursorChange: function (self) { println(self.cursorLine + ":" + self.cursorColumn); },
});
editor.setValue("x = 1\n");        // onChange is called; setValue(text, 1): silent. Undo starts again.
editor.getValue();                 // the text now (self.value too)
editor.insertText("print(x)");     // at the cursor; undo takes it back
editor.getSelectedText();
editor.setLanguage("javascript");
editor.setReadOnly(1);
editor.setShowLineNumbers(0);
editor.setTabSize(2);
editor.goToLine(120);
editor.focusEditor();
editor.setTheme("dark");
CodeEditor({ styleName: "dark", placeholder: "Write here", changeDelay: 150 });

CODE COMPLETION:
const sqlEditor = CodeEditor({ language: "sql", completionItems: [
    { text: "customers", kind: "table" },
    { text: "email", kind: "column", description: "varchar(120)", parent: "customers" }, // after "customers."
    { text: "COUNT", kind: "function" },
] });
sqlEditor.setCompletionItems(items);  // a new list (the open list follows it)
sqlEditor.openCompletion();           // as Ctrl + Space. closeCompletion(), isCompletionOpen()

A NEW LANGUAGE:
CodeEditor.languages.toml = { lineComment: "#", strings: ['"""', '"', "'"], multiLineStrings: ['"""'], keywords: ["true", "false"], propertyWords: 1 };
Its keys: lineComment, blockComment: [start, end], strings (the longest first), multiLineStrings, keywords, builtins,
ignoreCase: 1, callWords: 1 (a word before "(" is a function), propertyWords: 1 (a word before ":" is a property),
propertyStrings: 1 (a string before ":" is a property), decorators: "@", variables: "$", indentAfter: ":" (the letters
at the end of a line that open one more level). tokenize: function (text, state): your own, instead of all of them:
returns { parts: [[kind, text], ...], state }. kind: "keyword", "string", "number", "comment", "builtin", "function",
"property", "tag", "attribute", "variable", "" (plain). state goes to the next line.
```
