import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://nick-long.com';
const base = process.env.BASE_PATH || '/';

function rewriteBaseHtml(basePath) {
  const basePrefix = basePath.replace(/\/$/, '');
  return {
    name: 'rewrite-base-html',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (!basePrefix) return;
        const outDir = fileURLToPath(dir);

        async function walk(currentDir) {
          const entries = await fs.readdir(currentDir, { withFileTypes: true });
          for (const entry of entries) {
            const fullPath = path.join(currentDir, entry.name);
            if (entry.isDirectory()) {
              await walk(fullPath);
            } else if (entry.name.endsWith('.html')) {
              const html = await fs.readFile(fullPath, 'utf8');
              const updated = html
                .replaceAll('src="/wp-content/', `src="${basePrefix}/wp-content/`)
                .replaceAll("src='/wp-content/", `src='${basePrefix}/wp-content/`)
                .replaceAll(
                  'href="/when-cheap-is-better-than-free/',
                  `href="${basePrefix}/when-cheap-is-better-than-free/`
                );
              if (updated !== html) {
                await fs.writeFile(fullPath, updated, 'utf8');
              }
            }
          }
        }

        await walk(outDir);
      },
    },
  };
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap(), rewriteBaseHtml(base)],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
