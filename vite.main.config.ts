// Main, preload and MCP server builds (Node side), bundled as single CommonJS files.
// They are built separately (--mode main / preload / mcp / updater) so the sandboxed
// preload never needs to require() a shared chunk.
import { defineConfig } from 'vite';
import { builtinModules } from 'node:module';
import { resolve } from 'node:path';

const external = ['electron', 'original-fs', ...builtinModules, ...builtinModules.map((m) => `node:${m}`)];

export default defineConfig(({ mode }) => {
  const name = mode === 'preload' || mode === 'mcp' || mode === 'updater' ? mode : 'main';
  const entry = { main: 'src/main/main.ts', preload: 'src/preload/preload.ts', mcp: 'src/mcp/main.ts', updater: 'src/updater/main.ts' }[name];
  return {
    build: {
      ssr: resolve(import.meta.dirname, entry),
      outDir: resolve(import.meta.dirname, 'dist', name),
      emptyOutDir: true,
      target: 'node22',
      sourcemap: false,
      minify: false,
      rollupOptions: {
        external,
        output: { format: 'cjs', entryFileNames: `${name}.cjs`, codeSplitting: false },
      },
    },
    ssr: { noExternal: true, target: 'node' },
  };
});
