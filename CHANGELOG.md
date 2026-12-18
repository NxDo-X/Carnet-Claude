# Changelog

All notable changes are listed here. Format: [Keep a Changelog](https://keepachangelog.com/), versions follow [SemVer](https://semver.org/).

## [Unreleased]

## [0.1.0]

First public version.

### Notes
- Secure Electron shell (context isolation, sandbox, validated IPC, `app://` protocol, strict CSP, all remote requests blocked).
- Vault of Markdown files: create, edit, rename (links updated), move, delete to system trash.
- `[[Wiki links]]` with aliases, headings and embeds; creation of missing notes; backlinks; tags with nested tags; full-text search; graph view.
- Live-preview editor (CodeMirror 6) and sanitized reading view.
- Obsidian vault compatibility (the `.obsidian` folder is never modified).
- French and English interface.

### Daily notes, templates, themes and history
- Daily notes (`YYYY-MM-DD`), configurable folder and template; reads Obsidian's daily-notes settings without modifying them.
- Templates folder with built-in Meeting / Idea / Project templates, variables `{{title}}`, `{{date}}`, `{{time}}`, `{{date:FORMAT}}`; insert into a note or create a note from a template.
- Shareable themes: CSS files in the user themes folder, selectable in Options (format in `docs/THEMES.md`); three example themes.
- Local git version history of the vault (opt-in): automatic commits after a quiet delay, per-note history, preview and non-destructive restore.
- New commands in the palette and shortcuts (Ctrl+Shift+D daily note, Ctrl+Shift+T insert template).

### Memory
- Short-term memory (`memoire/courte/`) with quick capture (Ctrl+Shift+M) and long-term memory (`memoire/longue/`), as Markdown files with versioned YAML metadata (`schema_version`, `date`, `source`, `tags`, `statut`).
- Sorting one by one or in batch, with rule-based suggestions and a summary to confirm; nothing is applied without the user's decision.
- Automatic sorting question after a configurable delay (default 7 days), "Later" postpones it by 24 hours.
- Recoverable memory trash (default 30 days), decision journal (`memoire/journal.md`), git version right after each sort when history is on.
- Long-term memory is locked against automatic changes: read-only until the user confirms, confirmation to rename, move or delete, no automatic link rewrites.
- Format documented in `docs/MEMORY_FORMAT.md`.

### Claude and search by meaning (optional)
- Claude can look through the notes and the memory by itself, with one permission per vault and read-only: new "Ask Claude" tab (Ctrl+Shift+A) that shows what it reads and names its sources, and one-click connection of Claude Code and of the Claude desktop app through a local MCP server (no port, works while Carnet is closed). Withdrawing the permission or going offline takes effect at once. See `docs/CLAUDE_ACCESS.md`.
- Claude, with the user's own Anthropic API key: note summary, link and tag suggestions, advice when sorting short-term memory. Everything is a suggestion to review.
- The key is encrypted by the OS, kept out of the vault and never sent back to the UI. "Test connection" sends no note and lists the available models.
- Before sending, the app shows which notes are concerned and asks; the answer can be remembered per vault and reset in Options.
- Every exchange with Claude is saved automatically (`source: claude`) and sorted by Claude: important ones go to long-term memory, the others to short-term memory. Filing only adds entries, is recorded in the journal with its reason, and can be turned off per vault.
- On first launch, asks for permission, then searches (with a progress bar) and adds to long-term memory what Claude already knows on this computer (`CLAUDE.md`, Claude Code memories, `projet.md`, `fiche_technique.md`), with secrets masked. Also available from the Memory panel.
- Memory is filed in separate folders (Claude Chat by month, Claude Code by project, quick notes, exchanges), with readable file names, a readable line of context in each conversation, a generated summary page and grouped lists in the panel. Loose entries are filed at launch.
- "How does it work?" guide (F1, ribbon, palette): every feature with steps, tips, a search box, "try it" buttons and the list of shortcuts, in French and English.
- Share links stay connected: they are read again at each launch, when offline mode is turned off and every 3 hours, and only the new part is added. Each link shows its state and can be disconnected. The tab explains how it works.
- Link reader in the Claude Chat tab: paste share links (`claude.ai/share/…`) and the conversations are read and filed. The page opens in an isolated window limited to claude.ai, never signed in, nothing kept.
- Claude Chat (claude.ai export) and Claude Code (local sessions, after consent) conversations are read into memory, in two separate categories with their own goal, folder, tab and sorting rules. Sorting can be handed over to Claude (off by default).
- Search by meaning, computed locally, as an optional module downloaded from the project's GitHub release and verified (SHA-256), or installed from a folder. Only new and changed notes are indexed. See `docs/SEARCH_MODULE.md`.

### Import and export
- Import from Obsidian (folder), Notion ("Markdown & CSV", zip or folder) and Evernote (`.enex`), with attachments, links, tags and properties. Original files are only read. Everything goes to a new folder in one move, so a failed or cancelled import leaves the vault untouched.
- Import report, shown at the end and saved as a note: what could not be converted, note by note.
- Export of a note to PDF, HTML (images included) or Markdown, and of the whole vault as an HTML site with a table of contents or as Markdown files. The memory is left out unless asked. Exported pages hold no script and load nothing from the network.
- Images written with a relative path (`../images/a.png`) are now displayed.
- See `docs/IMPORT_EXPORT.md`.

### Offline mode
- "No external connection" switch (Options, command palette, welcome screen) with a status bar indicator. Enforced in the main process: sockets, DNS and UDP are refused, running requests are cut, links are not opened.
- Single network gate for future online features, limited to the Claude API and GitHub hosts over https.
- Manual update files can be verified (SHA-256) without network.
- Automated proof: unit tests against a local server, and `npm run smoke`, which fails on any Chromium network activity.

### Updates
- "Update" button in Options: looks for a new version in the GitHub releases, shows what changed, then downloads and installs it, each step after a click. While no repository is configured or nothing is published, it says that updates are unavailable.
- Every file is compared with the SHA-256 published in the release, and once more right before it runs. Without a matching checksum, nothing is installed.
- The current version is saved before an update and put back by itself when the new one does not open. Going back by hand is also possible.
- "Check at startup" option, inactive in offline mode. No identifier is sent.
- A file downloaded by hand can be installed once verified, without network.
- Windows installer (`npm run dist`) with its checksum file.
- See `docs/UPDATES.md`.

### Privacy
- Chromium's proxy discovery and background requests are switched off; the spellchecker is only used on macOS, because it downloads dictionaries elsewhere.

### For contributors
- Contributor guide, code of conduct, security policy, issue forms, continuous integration and automatic releases.
- Plugin format and permissions fixed for V2 (`docs/PLUGINS_V2.md`); plugins are not loaded yet.
