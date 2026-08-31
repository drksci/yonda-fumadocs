import type { MetadataRoute } from 'next';

const routes = ['', '/docs', '/docs/overview', '/docs/overview/vision', '/docs/overview/manifesto', '/docs/overview/product', '/docs/overview/roadmap', '/docs/how-it-works', '/docs/how-it-works/spatial-intelligence', '/docs/how-it-works/story-loom', '/docs/how-it-works/soundscapes', '/docs/how-it-works/mobile', '/docs/for-curators', '/docs/for-curators/governance', '/docs/for-curators/editorial-standards', '/docs/for-curators/contribute', '/docs/developers', '/docs/developers/architecture', '/docs/developers/api', '/docs/trust', '/docs/trust/privacy', '/docs/trust/licensing', '/docs/reference', '/docs/reference/ontology'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({ url: `https://yonda.wiki${path}`, lastModified: new Date() }));
}
