// Packaging configuration. The repository name comes from config/app.config.ts
// (GITHUB_REPO) so it is defined in one place only. Node >= 22.18 loads .ts files.
import { APP_ID, APP_NAME, GITHUB_REPO } from './config/app.config.ts';

const [owner, repo] = GITHUB_REPO.split('/');

export default {
  appId: APP_ID,
  productName: APP_NAME,
  directories: { output: 'release' },
  // Everything is bundled in dist: node_modules would only add hundreds of MB.
  files: ['dist/**/*', '!dist/THIRD_PARTY_LICENSES.txt', 'package.json', '!node_modules/**/*'],
  extraResources: [
    { from: 'examples', to: 'examples' },
    { from: 'themes', to: 'themes' },
    { from: 'LICENSE', to: 'LICENSE.txt' },
    { from: 'dist/THIRD_PARTY_LICENSES.txt', to: 'THIRD_PARTY_LICENSES.txt' },
  ],
  // Nothing native is shipped, so nothing has to be rebuilt.
  npmRebuild: false,
  asar: true,
  // No spaces: GitHub renames files that have some, and the checksums would not match.
  artifactName: '${productName}-Setup-${version}-${os}-${arch}.${ext}',
  win: { target: ['nsis'] },
  nsis: { include: 'build/installer.nsh', artifactName: '${productName}-Setup-${version}.${ext}' },
  // "-": signed without a certificate. Apple silicon refuses to run unsigned code at all.
  mac: { target: [{ target: 'dmg', arch: ['arm64', 'x64'] }], category: 'public.app-category.productivity', identity: '-', hardenedRuntime: false },
  linux: { target: ['AppImage'], category: 'Office' },
  publish: [{ provider: 'github', owner, repo }],
};
