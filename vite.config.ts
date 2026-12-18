// Renderer build (React UI). No dev server is used: the app always loads the
// built files through the custom app:// protocol, so no port is ever opened.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Ships the WebAssembly runtime of the local search module with the app: by
 * default transformers.js would download it from a public CDN.
 */
const ortRuntime = () => ({
  name: 'carnet-ort-runtime',
  // The worker build also emits its own copy of the runtime: keep only one.
  generateBundle(_options: unknown, bundle: Record<string, unknown>) {
    for (const file of Object.keys(bundle)) if (/ort-wasm.*\.wasm$/.test(file)) delete bundle[file];
  },
  closeBundle() {
    const from = resolve(import.meta.dirname, 'node_modules/onnxruntime-web/dist');
    const to = resolve(import.meta.dirname, 'dist/renderer/ort');
    mkdirSync(to, { recursive: true });
    for (const ext of ['mjs', 'wasm']) {
      const name = `ort-wasm-simd-threaded.asyncify.${ext}`;
      copyFileSync(resolve(from, name), resolve(to, name));
    }
  },
});

export default defineConfig({
  root: resolve(import.meta.dirname, 'src/renderer'),
  base: './',
  plugins: [react(), ortRuntime()],
  worker: { format: 'es' },
  build: {
    outDir: resolve(import.meta.dirname, 'dist/renderer'),
    emptyOutDir: true,
    target: 'chrome140',
    sourcemap: false,
    modulePreload: { polyfill: false },
    chunkSizeWarningLimit: 2000,
  },
});
