import { defineConfig } from 'astro/config';

// Set SITE_URL (e.g. https://example.com) in your host's build settings.
// It turns on canonical links, share images and the recipe image in search data.
if (!process.env.SITE_URL && process.argv.includes('build')) {
  console.warn('\nSITE_URL is not set, so canonical links, share images and the sitemap address are missing.\n');
}

export default defineConfig({ site: process.env.SITE_URL || undefined });
