<p align="center"><img src="build/icon.png" width="96" alt=""></p>
<h1 align="center">Carnet</h1>
<p align="center">Une appli de notes qui garde vos notes en simples fichiers Markdown, sur votre ordinateur.<br>
<a href="README.md">English</a> · <b>Français</b></p>

![Carnet avec une note, l'arbre des fichiers et les rétroliens](docs/images/main.png)

Carnet est gratuit, open source (MIT) et local : pas de compte, pas de serveur,
aucune statistique envoyée. Vos notes sont des fichiers `.md` ordinaires, dans le
dossier de votre choix, lisibles par n'importe quel éditeur.

## Ce qu'il fait

- **Notes reliées** : `[[liens]]`, rétroliens, tags à plusieurs niveaux, recherche, graphe.
- **Les vaults Obsidian s'ouvrent tels quels.** Le dossier `.obsidian` n'est jamais modifié.
- **Écriture** : aperçu en direct et mode lecture, notes du jour, modèles, palette de commandes, panneaux côte à côte.
- **Historique** : versions locales automatiques, note par note, si vous l'activez.
- **Mémoire courte et longue** : notez vite, triez plus tard, gardez l'important.
- **Claude, si vous voulez** : résumés, suggestions de liens, et réponses qui citent les notes utilisées.
- **Mode hors ligne** : un clic, et plus rien ne peut sortir de l'appli.
- **Import** depuis Obsidian, Notion et Evernote. **Export** en PDF, HTML et Markdown.
- **Français et anglais**, clair et sombre, thèmes à partager.

| Graphe | Mémoire |
|---|---|
| ![Graphe des notes reliées](docs/images/graph.png) | ![Panneau de la mémoire](docs/images/memory.png) |

Dans l'appli, `F1` ouvre un guide de toutes les fonctions.

## Installer

Téléchargez le fichier de votre système depuis la [dernière version](../../releases/latest) :

| Système | Fichier |
|---|---|
| Windows 10 et 11 | `Carnet-Setup-<version>.exe` |
| macOS | `Carnet-Setup-<version>-mac-arm64.dmg` (puce Apple) ou `-x64.dmg` (Intel) |
| Linux | `Carnet-Setup-<version>-linux-x86_64.AppImage` |

Carnet est développé et testé sous Windows. Les fichiers macOS et Linux sont
fabriqués automatiquement et ont besoin de testeurs :
[dites-nous](../../issues) ce que vous voyez.

### L'avertissement « éditeur inconnu »

Les fichiers ne sont pas signés : un certificat se paie chaque année, et le projet
est bénévole. Votre système vous avertira la première fois. Ne continuez qu'avec un
fichier venant de la page des versions de ce dépôt et, si possible, vérifiez-le :
son SHA-256 doit être celui indiqué dans `SHA256SUMS.txt`, dans la même version.

```powershell
Get-FileHash .\Carnet-Setup-<version>.exe   # Windows
shasum -a 256 Carnet-Setup-*                # macOS
sha256sum Carnet-Setup-*                    # Linux
```

- **Windows** (« Windows a protégé votre ordinateur ») : *Informations
  complémentaires* → *Exécuter quand même*.
- **macOS** : essayez d'ouvrir Carnet une fois, puis *Réglages Système →
  Confidentialité et sécurité → Ouvrir quand même*. Si macOS dit que l'appli est
  endommagée : `xattr -dr com.apple.quarantine /Applications/Carnet.app`.
- **Linux** : rendez le fichier exécutable : `chmod +x Carnet-Setup-*.AppImage`.

### Mises à jour

Carnet peut chercher une nouvelle version, montrer ce qui change et l'installer avec
votre accord. Il garde la version précédente et la remet si la nouvelle ne s'ouvre
pas. Voir [docs/UPDATES.md](docs/UPDATES.md) (en anglais).

## Claude (facultatif)

Carnet marche entièrement sans lui. Il y a deux façons, indépendantes :

1. **Dans Carnet**, avec votre propre clé API : *Options → Claude et recherche*.
   L'utilisation est facturée par Anthropic sur votre compte. La clé est chiffrée
   par votre système et n'est jamais rangée dans vos notes.
2. **Depuis Claude Code ou l'appli Claude**, sans clé : *Options → Claude et
   recherche → Relier*. Claude peut alors consulter vos notes pendant que vous lui
   parlez.

Dans les deux cas, Claude ne lit un vault qu'après votre accord pour ce vault, et ne
modifie jamais vos notes de lui-même. Ce qu'il lit est envoyé à Anthropic. Détails :
[docs/CLAUDE_ACCESS.md](docs/CLAUDE_ACCESS.md) (en anglais).

La recherche par le sens est à part : c'est un module facultatif qui tourne sur votre
ordinateur. Voir [docs/SEARCH_MODULE.md](docs/SEARCH_MODULE.md) (en anglais).

## Mode hors ligne

Cliquez sur l'état de connexion en bas de la fenêtre, puis activez *Aucune connexion
externe*. Claude, les mises à jour et les liens web s'arrêtent aussitôt, et les
demandes en cours sont coupées. Le blocage est fait à la sortie réseau de l'appli,
pas seulement dans l'interface, et un test automatique vérifie que rien ne sort.

Hors de ce mode, Carnet ne contacte que ce que vous utilisez : l'API Claude, les
liens de partage Claude que vous collez, et GitHub pour les mises à jour et le module
de recherche.

## Thèmes

| Clair | Forêt |
|---|---|
| ![Thème clair](docs/images/theme-light.png) | ![Thème Forêt](docs/images/theme-foret.png) |
| **Nuit polaire** | **Papier** |
| ![Thème Nuit polaire](docs/images/theme-nuit-polaire.png) | ![Thème Papier](docs/images/theme-papier.png) |

Un thème est un seul fichier CSS. [Créez le vôtre](docs/THEMES.md) et partagez-le ici
avec une pull request.

## Suite prévue

- **Maintenant** : retours sur macOS et Linux, autres langues, autres thèmes.
- **Ensuite (V2)** : des [plugins](docs/PLUGINS_V2.md) isolés, avec des permissions claires.
- **Idées** : formules et diagrammes dans les notes, fichiers canvas, installateurs signés.

## Le fabriquer soi-même

Il faut [Node.js](https://nodejs.org) 22.18 ou plus récent.

```bash
npm ci
npm run build
npm start
```

`npm run dist` fabrique l'installateur de votre système.

Si vous publiez votre propre copie, indiquez votre dépôt une seule fois, dans
`GITHUB_REPO` (`config/app.config.ts`). En attendant, le bouton *Mettre à jour*
répond que les mises à jour sont indisponibles. Voir
[docs/PUBLISHING.md](docs/PUBLISHING.md) (en anglais).

## Participer

Traductions, thèmes, signalements et code sont les bienvenus :
[CONTRIBUTING.md](CONTRIBUTING.md). Pour un problème de sécurité :
[SECURITY.md](SECURITY.md), en privé s'il vous plaît.

## Licence

[MIT](LICENSE). Les bibliothèques utilisées gardent leurs propres licences, listées
dans `THIRD_PARTY_LICENSES.txt` dans l'appli.

Carnet est un projet indépendant, sans lien avec Obsidian, Notion, Evernote ni
Anthropic ; leurs noms servent seulement à indiquer la compatibilité.
