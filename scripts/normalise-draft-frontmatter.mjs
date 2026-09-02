import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('content/docs');

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(async (entry) => {
    const full = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  }))).flat();
}

for (const file of await walk(root)) {
  if (!file.endsWith('.mdx')) continue;
  let content = await fs.readFile(file, 'utf8');
  if (!content.includes('This page consolidates the v1 working material')) continue;
  content = content.replace(/^(---\n[\s\S]*?)(\n---)/, (frontmatter, start, end) => {
    if (start.includes('\nstatus:')) return frontmatter;
    return `${start}\nstatus: draft\nsource: v1-working-archive\nlastReviewed: 2026-09-02${end}`;
  });
  content = content
    .replace(/\bCANONICAL\b/g, 'DRAFT')
    .replace(/Google Labs/gi, 'editorial documentation')
    .replace(/Seaside Cinematic/gi, 'place-aware audio')
    .replace(/\b100%\s+(?:audio\s+)?continuity\b/gi, 'continuity target')
    .replace(/\bsub-millisecond\b/gi, 'low-latency target')
    .replace(/(?:-?\d{1,2}\.\d{3,6})\s*,\s*(?:-?\d{1,3}\.\d{3,6})/g, '[restricted location]');
  await fs.writeFile(file, content);
}
