<p align="center"><img src="build/icon.png" width="96" alt=""></p>
<h1 align="center">Carnet</h1>
<p align="center">A notes app that keeps your notes in plain Markdown files, on your computer.<br>
<b>English</b> · <a href="README.fr.md">Français</a></p>

![Carnet with a note, its file tree and its backlinks](docs/images/main.png)

Carnet is free, open source (MIT) and local first: no account, no server, no
telemetry. Your notes are ordinary `.md` files in a folder you choose, readable by
any editor.

## What it does

- **Linked notes**: `[[wiki links]]`, backlinks, nested tags, full-text search, graph view.
- **Obsidian vaults open as they are.** The `.obsidian` folder is never modified.
- **Writing**: live preview and reading view, daily notes, templates, command palette, side-by-side panes.
- **History**: automatic local versions of your vault, note by note, when you turn it on.
- **Short and long memory**: jot things down fast, sort them later, keep what matters.
- **Claude, if you want it**: summaries, link suggestions, and answers that name the notes they come from.
- **Offline switch**: one click, and nothing can leave the app any more.
- **Import** from Obsidian, Notion and Evernote. **Export** to PDF, HTML and Markdown.
- **French and English**, light and dark, themes to share.

| Graph | Memory |
|---|---|
| ![Graph of linked notes](docs/images/graph.png) | ![Memory panel](docs/images/memory.png) |

Press `F1` in the app for a guide to every feature.

## Install

Download the file for your system from the [latest release](../../releases/latest):

| System | File |
|---|---|
| Windows 10 and 11 | `Carnet-Setup-<version>.exe` |
| macOS | `Carnet-Setup-<version>-mac-arm64.dmg` (Apple silicon) or `-x64.dmg` (Intel) |
| Linux | `Carnet-Setup-<version>-linux-x86_64.AppImage` |

Carnet is developed and tested on Windows. The macOS and Linux files are built
automatically and need testers: please [report](../../issues) what you see.

### "Unknown publisher" warning

The files are not signed: a certificate costs money every year, and this is a
volunteer project. Your system will warn you the first time. Only continue with a
file from the releases page of this repository, and check it if you can:
its SHA-256 must be the one in `SHA256SUMS.txt`, in the same release.

```powershell
Get-FileHash .\Carnet-Setup-<version>.exe   # Windows
shasum -a 256 Carnet-Setup-*                # macOS
sha256sum Carnet-Setup-*                    # Linux
```

- **Windows** ("Windows protected your PC"): *More info* → *Run anyway*.
- **macOS**: try to open Carnet once, then *System Settings → Privacy & Security →
  Open Anyway*. If macOS says the app is damaged, run
  `xattr -dr com.apple.quarantine /Applications/Carnet.app`.
- **Linux**: make the file executable: `chmod +x Carnet-Setup-*.AppImage`.

### Updates

Carnet can look for new versions, show what changed and install them after you
agree. It keeps the previous version and puts it back if the new one does not
open. See [docs/UPDATES.md](docs/UPDATES.md).

## Claude (optional)

Carnet works fully without it. There are two ways, independent from each other:

1. **Inside Carnet**, with your own API key: *Options → Claude & search*. Usage is
   billed by Anthropic to your account. The key is encrypted by your system and
   never stored in your notes.
2. **From Claude Code or the Claude desktop app**, without a key: *Options → Claude
   & search → Connect*. Claude can then look things up in your notes while you talk.

In both cases, Claude reads a vault only after you allow it for that vault, and it
never changes your notes by itself. What it reads is sent to Anthropic. Details:
[docs/CLAUDE_ACCESS.md](docs/CLAUDE_ACCESS.md).

Search by meaning is separate: it is an optional module that runs on your computer.
See [docs/SEARCH_MODULE.md](docs/SEARCH_MODULE.md).

## Offline mode

Click the connection state at the bottom of the window, then turn on *No external
connection*. Claude, updates and web links stop at once, and requests already
running are cut. The block is enforced where the app meets the network, not only in
the interface, and an automated test checks that nothing gets out.

With offline mode off, Carnet only connects to what you use: the Claude API, the
Claude share links you paste, and GitHub for updates and the search module.

## Themes

| Light | Forêt |
|---|---|
| ![Light theme](docs/images/theme-light.png) | ![Forêt theme](docs/images/theme-foret.png) |
| **Nuit polaire** | **Papier** |
| ![Nuit polaire theme](docs/images/theme-nuit-polaire.png) | ![Papier theme](docs/images/theme-papier.png) |

A theme is one CSS file. [Make yours](docs/THEMES.md) and share it here with a pull
request.

## Roadmap

- **Now**: feedback on macOS and Linux, more languages, more themes.
- **Next (V2)**: [plugins](docs/PLUGINS_V2.md) with explicit permissions, isolated from the app.
- **Ideas**: math and diagrams in notes, canvas files, signed installers.

## Build it yourself

You need [Node.js](https://nodejs.org) 22.18 or later.

```bash
npm ci
npm run build
npm start
```

`npm run dist` makes the installer for your system.

If you publish your own copy, set your repository once, in `GITHUB_REPO`
(`config/app.config.ts`). Until then, the *Update* button says that updates are
unavailable. See [docs/PUBLISHING.md](docs/PUBLISHING.md).

## Take part

Translations, themes, bug reports and code are welcome:
[CONTRIBUTING.md](CONTRIBUTING.md). Security problems:
[SECURITY.md](SECURITY.md), in private please.

## License

[MIT](LICENSE). The libraries used keep their own licenses, listed in
`THIRD_PARTY_LICENSES.txt` in the app.

Carnet is an independent project. It is not affiliated with Obsidian, Notion,
Evernote or Anthropic; their names only describe compatibility.
