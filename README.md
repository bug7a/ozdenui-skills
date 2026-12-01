# OzdenUI Agent Skills

A skill that teaches your AI coding tool to build interfaces with [OzdenUI](https://bug7a.github.io/js-components/):
ready components on [basic.js](https://bug7a.github.io/basic.js/), the whole interface in plain JavaScript, with no HTML
markup, no CSS and no build step. For a web page or app, a desktop window from Python, Go or Ruby, an app under a
Jupyter cell, or a desktop app with Tauri.

```sh
npx skills add bug7a/ozdenui-skills --skill ozdenui
```

Pick your tool when it asks (Claude Code, Codex, Cursor...). The skill goes into this project; add `-g` for all of
your projects. `npx skills` needs Node.js 22.20 or newer; with an older one, copy the folder by hand
([Without npx](#without-npx)).

In Claude Code, no Node.js needed: type this in a session (Claude Code 2.1.275 or newer).

```
/plugin install ozdenui --marketplace bug7a/ozdenui-skills
```

## Then ask

> Build an image archive with OzdenUI: collections on the left, the images in the middle, the editable properties of
> the selected image on the right.

[![An image archive: collections on the left, a grid of pictures in the middle, the editable properties of the selected picture on the right](images/archive.jpg)](https://bug7a.github.io/ozdenui-skills/archive/)

**[Open it](https://bug7a.github.io/ozdenui-skills/archive/)**: made by Claude Code (Opus 5.5) from that one request,
in 7.5 minutes, in an empty folder. Then a second request:

> Make it work on a phone: the images full width, the collections in a menu, and the properties of an image opening
> from the bottom when you tap it.

[![The same archive at phone width: the grid, the collections menu, the properties opened from the bottom](images/archive-phone.jpg)](https://bug7a.github.io/ozdenui-skills/archive-2/)

**[Open it](https://bug7a.github.io/ozdenui-skills/archive-2/)** on a phone, or in a narrow window (4.7 minutes).

More requests that work, and what each one gives: **[PROMPTS.md](PROMPTS.md)**. A new project starts with a few
questions in one round (a template, the look, the screen); the last one lets you turn them off.

## What the skill does

1. **Picks the kit by where the interface runs:**

   | The interface runs... | Kit |
   |---|---|
   | in a browser: a site, a web app, an admin panel | `npm create basicjs@latest` |
   | in a desktop window of a Python program | [`pip install ozdenui`](https://bug7a.github.io/ozdenui-python/) |
   | in a desktop window of a Go program | [`go get github.com/bug7a/ozdenui-go`](https://bug7a.github.io/ozdenui-go/) |
   | in a desktop window of a Ruby program | [`gem install ozdenui`](https://bug7a.github.io/ozdenui-ruby/) |
   | under a cell of a Jupyter notebook | [`pip install ozdenui-jupyter`](https://bug7a.github.io/ozdenui-jupyter/) |
   | as a desktop app with an installer | [`npm create basicjs@latest -- --template tauri`](https://bug7a.github.io/ozdenui-tauri-template/) |

2. **Asks first, for a new project:** up to four questions in one round, only what the request leaves open.
3. **Starts the project** with the kit's own starter, in a new folder when the current one is not empty.
4. **Sends the AI to the rules of the installed version** (`AGENTS.md` of the project, or the kit's `agents --print`).
   The skill holds no copy of them, so it stays right when the kit changes.
5. **Has it check the result:** the pages at 390 px and 1200 px, or a picture of the window, before it says "done".

## Does it help?

The same request (the image archive above), each time in an empty folder, in a clean Claude Code session (Opus 5.5,
no other instructions), on 2026-11-30:

| | Time | Steps | API cost |
|---|---|---|---|
| Without the skill | 12.9 min | 112 | $4.11 |
| With the skill (two runs) | 7.5 min and 8.4 min | 74 and 93 | $2.73 and $2.88 |
| With the skill, after two fixes (one run) | 4.8 min | 63 | $2.17 |

The last run came after two fixes the first ones showed (create-basicjs 0.1.7): the project now goes into the folder
that holds the skill, and the page check of the kit no longer flags a search box that is not cut. All four built a
working archive. Without the skill the AI first had to find OzdenUI, and a web search for the name
leads to older basic.js packages on npm: it found the current kit only because its search also had the author's name
in it. One request each: a small test, not a benchmark.

## Without npx

Claude Code: the plugin above, or in an older version `/plugin marketplace add bug7a/ozdenui-skills`, then
`/plugin install ozdenui@ozdenui-skills`. Or copy `skills/ozdenui/` into `.claude/skills/` of your project, or into
`~/.claude/skills/` for all of them. For the other tools, `npx skills add` knows where each one looks.

A Python, Go, Ruby or Jupyter project needs no skill and no Node.js: the kit writes its rules for your AI tool into
`AGENTS.md` of the project, which is what the skill would send it to.

```sh
pip install ozdenui && python -m ozdenui agents                    # Python
pip install ozdenui-jupyter && python -m ozdenui_jupyter agents    # Jupyter
go get github.com/bug7a/ozdenui-go && go run github.com/bug7a/ozdenui-go/cmd/ozdenui agents   # Go
gem install ozdenui && ozdenui agents                              # Ruby
```

## License

[Apache 2.0](LICENSE). Made by Buğra Özden. Developed with the help of Claude Code (Anthropic).
