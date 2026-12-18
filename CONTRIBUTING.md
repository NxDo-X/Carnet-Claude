# Contributing

Thank you for helping. Issues and pull requests can be written in English or French.

Good places to start: issues labelled **good first issue**, **translation** or
**theme**. For a larger change, open an issue first so we agree on the idea.

## Set up

You need [Node.js](https://nodejs.org) 22.18 or later.

```bash
npm ci
npm run dev        # app with live reload of the interface
```

To try the built app: `npm run build`, then `npm start`.

| Command | What it does |
|---|---|
| `npm test` | unit tests (Vitest) |
| `npm run typecheck` | TypeScript |
| `npm run check:i18n` | same keys in every language, no missing text |
| `npm run smoke` | runs the real app through a script in a throwaway profile, and fails if anything reaches the network |
| `npm run dist` | installer for your system, in `release/` |

The first four must pass before a pull request. On Linux without a screen, run
`smoke` with `xvfb-run`.

## Where things are

```
config/            app name, repository, search model
locales/           texts, one JSON file per language
src/core/          logic without Electron, easy to test (links, search, memory, import...)
src/main/          main process: windows, files, network, IPC
src/preload/       the only bridge between the interface and the main process
src/renderer/      interface (React)
src/mcp/           reader used by Claude Code and the Claude app
src/updater/       guard that installs updates
themes/            example themes
fixtures/          test data, including a vault in Obsidian's format
```

## Rules

- **Notes belong to the user.** Never modify `.obsidian`, never write to a vault
  without a user action, never overwrite a file silently.
- **Network**: only through `networkGate` (`src/main/network.ts`). Offline mode must
  keep blocking everything, and a test must prove it.
- **Security settings** (`contextIsolation`, `sandbox`, CSP, checked IPC) are not
  negotiable. The interface never receives a path outside the vault, nor the API key.
- **Text**: nothing written directly in the code; add a key to every file in
  `locales/`. A new feature gets a section in the guide (`help.*`).
- **Dependencies**: few, with exact versions and a license allowed in
  `scripts/licenses.mjs`.
- Comments in English, about *why* rather than *what*.
- Add a line to `CHANGELOG.md` under *Unreleased*.

## Add a language

1. Copy `locales/en.json` to `locales/<code>.json` (for example `es.json`) and
   translate the values. Keep the keys and the `{variables}`.
2. Register the code: `Language` in `src/shared/types.ts`, then `LOCALES` and
   `LANGUAGES` in `src/core/i18n/i18n.ts`.
3. Add the key `language.<code>`, the name of the language, to every file.
4. Run `npm run check:i18n` and `npm test`.

## Add a theme

1. Write one CSS file as described in [docs/THEMES.md](docs/THEMES.md). Start from a
   file in `themes/`.
2. Try it: put it in your themes folder (*Options → Appearance*).
3. Open a pull request that adds it to `themes/`, with a screenshot of a note
   1280 pixels wide in `docs/images/theme-<name>.png`, and a line in the gallery of
   both READMEs.

Check that small text stays readable, and that links, tags and the active tab stand
out. Themes cannot load anything from the network.

## Set the repository (`GITHUB_REPO`)

Updates and the search module are downloaded from one GitHub repository, set in **one
place only**: `GITHUB_REPO` in `config/app.config.ts`, as `"owner/name"`. Do not
repeat it elsewhere: a test checks it. While it holds its placeholder, or while nothing
is published, the app says that updates are unavailable and works normally.

Publishing a version: [docs/PUBLISHING.md](docs/PUBLISHING.md).

## Behaviour

Everyone here follows the [code of conduct](CODE_OF_CONDUCT.md). By contributing, you
agree that your work is published under the [MIT license](LICENSE).
