import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` genera dist/index.html: un solo archivo que se abre con doble clic, sin servidor.
export default defineConfig({ base: './', plugins: [react(), viteSingleFile()], build: { assetsInlineLimit: 100_000_000 } });
