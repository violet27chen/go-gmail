// This script is used instead of `vite build` CLI.
// Root cause of CLI crash: when dist/ contains files with Chinese-character
// filenames (copied from public/), Vite's emptyOutDir silently crashes during
// the Rollup writeBundle phase on Windows. We manually clean dist/ first to avoid this.
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { rmSync, existsSync } from 'fs';

// Manually delete dist/ to avoid Vite's emptyOutDir crash with Chinese filenames
if (existsSync('./dist')) {
    console.log('Cleaning dist/...');
    rmSync('./dist', { recursive: true, force: true });
}

await build({
    configFile: false,
    plugins: [react()],
    base: './',
    server: {
        host: '127.0.0.1',
        port: 5173,
        strictPort: true
    },
    build: {
        outDir: 'dist',
        emptyOutDir: false, // We already cleaned it above
        rollupOptions: {
            output: {
                manualChunks: undefined
            }
        }
    }
});
