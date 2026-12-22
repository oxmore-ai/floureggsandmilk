import { defineConfig } from 'astro/config';

// Set SITE_URL (e.g. https://example.com) in your host's build settings.
// It turns on canonical links, share images and the recipe image in search data.
export default defineConfig({ site: process.env.SITE_URL || undefined });
