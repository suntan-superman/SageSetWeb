import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://sagesetfitness.com';
const routes = [
  '/blog/how-many-days-a-week-should-you-work-out/',
  '/blog/4-week-beginner-home-workout-plan/',
  '/blog/track-macros-without-obsessing/',
  '/blog/how-many-push-ups-per-day/',
  '/blog/progress-from-10-to-50-push-ups/',
  '/blog/progressive-squat-workout-at-home/',
  '/blog/track-workout-progress-without-scale/',
  '/blog/stay-consistent-with-workouts-during-holidays/',
  '/faq/',
];

const sitemap = await readFile(path.join(root, 'dist', 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.ok(sitemapUrls.length > 0, 'The production sitemap must contain URLs.');
for (const url of sitemapUrls) {
  assert.ok(url === `${origin}/` || url.endsWith('/'), `Sitemap URL is not canonical: ${url}`);
}

for (const route of routes) {
  const expected = `${origin}${route}`;
  assert.ok(sitemapUrls.includes(expected), `Sitemap is missing ${expected}`);
  const html = await readFile(path.join(root, 'dist', route.slice(1), 'index.html'), 'utf8');
  assert.match(html, new RegExp(`<link rel="canonical" href="${expected}"\\s*/?>`));
  assert.match(html, new RegExp(`<meta property="og:url" content="${expected}"\\s*/?>`));
  assert.match(html, /<meta name="robots" content="index, follow"\s*\/?>/);
  assert.doesNotMatch(html, /noindex/i);
}

const netlifyConfig = await readFile(path.join(root, 'netlify.toml'), 'utf8');
assert.match(netlifyConfig, /\[build\.processing\.html\][\s\S]*?pretty_urls\s*=\s*true/);

const blogIndex = await readFile(path.join(root, 'src', 'pages', 'BlogIndexPage.jsx'), 'utf8');
assert.match(blogIndex, /`\/blog\/\$\{post\.slug\}\/`/);

console.log('SEO canonical verification passed.');
