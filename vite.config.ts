import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

function exportStandaloneHtmlPlugin(): Plugin {
  return {
    name: 'export-standalone-html',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html;
      return html
        .replace(/<!--\s*dev-file-redirect\s*-->[\s\S]*?<!--\s*\/dev-file-redirect\s*-->\s*/g, '')
        .replace(/href="\/favicon\.ico"/g, 'href="./favicon.ico"')
        .replace(/\.\/favicon-[a-zA-Z0-9_-]+\.ico/g, './favicon.ico')
        .replace(/<script type="module" crossorigin>/g, '<script type="module">');
    },
    closeBundle() {
      const distIndex = path.resolve(__dirname, 'dist', 'index.html');
      const rootStandalone = path.resolve(__dirname, 'dayscore.html');
      if (fs.existsSync(distIndex)) {
        const html = fs
          .readFileSync(distIndex, 'utf8')
          .replace(/<script type="module" crossorigin>/g, '<script type="module">');
        fs.writeFileSync(distIndex, html, 'utf8');
        fs.writeFileSync(rootStandalone, html, 'utf8');
      }
    },
  };
}

export default defineConfig(() => {
  return {
    base: './',
    plugins: [react(), tailwindcss(), viteSingleFile(), exportStandaloneHtmlPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
