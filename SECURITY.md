# Security

## Report a vulnerability

Please do **not** open a public issue. On this repository, go to the **Security** tab →
**Report a vulnerability**: only the maintainers see it.

Useful details: version, system, steps, and what an attacker could get. Do not include
your real notes or your API key. This is a volunteer project: expect a first answer
within about a week. We will tell you when a fix is published and credit you if you
wish.

Only the latest version receives fixes.

## What is protected, and how

| Risk | Protection |
|---|---|
| A note with malicious content | HTML of notes shown as text, output sanitized, strict CSP, sandboxed window without Node.js |
| The interface asking for too much | small preload bridge; every call checks its sender and its arguments; paths limited to the vault |
| Unwanted connections | one network exit with a list of allowed hosts; everything cancelled in offline mode; no port opened |
| Links | web links open in your browser, after a confirmation |
| API key | encrypted by the system, never in the vault, never sent back to the interface |
| Claude reading notes | one permission per vault, read-only, recognized secrets masked |
| Altered update | SHA-256 checked at download and again before running; nothing installed without it |
| Themes | `@import` and remote addresses removed |

## Known limits

- The installers are not signed. The published checksums detect a damaged or altered
  file, not a takeover of the project's GitHub account.
- Notes are not encrypted: anyone with access to your session can read them.
- Masking secrets is a safety net. Do not rely on it to share passwords.
- What you let Claude read is sent to Anthropic.
- On Linux without a keyring, the app refuses to store the API key.
- The tools that build the installers (not shipped in the app) may have known
  vulnerabilities of moderate severity waiting for an update from their authors.
  Continuous integration refuses any in the app itself, and severe ones in the tools.
