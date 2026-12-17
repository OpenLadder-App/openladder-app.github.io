import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { execSync } from 'child_process';

// Commit de origem, gravado em <meta name="openladder-build"> e conferido pela verificação pós-deploy
// do monorepo OpenLadder-App/openladder.
const buildSha = (): string => {
  const env = process.env.WORKERS_CI_COMMIT_SHA || process.env.GITHUB_SHA;
  if (env) return env;
  try { return execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return 'dev'; }
};
const buildMeta = () => ({
  name: 'openladder-build-meta',
  transformIndexHtml: (html: string) => html.replace('</head>', `  <meta name="openladder-build" content="${buildSha()}">\n  </head>`),
});

// O mesmo build é publicado em openladder.app (Cloudflare) e em openladder-app.github.io (GitHub Pages).
// Os dois servem o site na raiz do domínio, por isso `base` fica no padrão ("/").
export default defineConfig({
  plugins: [react(), tailwindcss(), buildMeta()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
