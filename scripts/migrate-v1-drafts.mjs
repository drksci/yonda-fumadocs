import fs from 'node:fs/promises';
import path from 'node:path';

const sourceRoot = '/Users/blake/Projects/yonda/docs/v1';
const targetRoot = path.resolve('content/docs');

const sections = [
  ['01-vision-and-strategy', 'overview'],
  ['02-spatial-and-narrative-engine', 'how-it-works'],
  ['03-mobile-and-carplay-app', 'how-it-works/mobile'],
  ['04-cms-and-data-governance', 'for-curators/cms'],
  ['05-api-and-cloud-infrastructure', 'developers/api-reference'],
  ['06-community-wiki-and-recipes', 'for-curators/community'],
  ['07-compliance-seo-and-legal', 'trust'],
  ['08-developer-and-design-system', 'developers/reference'],
];

const draftNotice = `> **Draft documentation.** This page consolidates the v1 working material into Yonda’s public draft knowledge base. It describes proposed architecture, policies or product direction unless it explicitly identifies a shipped capability. Statements about legal compliance, partners, performance, data handling or cultural approvals require confirmation before production use.\n\n`;

function titleOf(content, fallback) {
  const heading = content.match(/^#\s+(.+)$/m)?.[1];
  return (heading || fallback)
    .replace(/Yonda \(Wayfarer\)/gi, 'Yonda')
    .replace(/Wayfarer/gi, 'Yonda')
    .replace(/RadioLab/gi, 'documentary audio');
}

function descriptionOf(content) {
  const paragraphs = content
    .replace(/^---[\s\S]*?---\s*/m, '')
    .split(/\n\s*\n/)
    .map((item) => item.replace(/^#+\s+/, '').replace(/[*_`>#]/g, '').trim())
    .filter((item) => item.length > 60 && !item.startsWith('Draft documentation'));
  return (paragraphs[0] || 'Working documentation for the Yonda platform.').slice(0, 180);
}

function retarget(content) {
  return content
    .replace(/^---[\s\S]*?---\s*/m, '')
    .replace(/Yonda \(Wayfarer\)/gi, 'Yonda')
    .replace(/Wayfarer/gi, 'Yonda')
    .replace(/RadioLab/gi, 'documentary audio')
    .replace(/Google Labs Flat Editorial/gi, 'Yonda documentation')
    .replace(/Seaside Cinematic/gi, 'place-aware audio');
}

for (const [sourceSection, targetSection] of sections) {
  const sourceDir = path.join(sourceRoot, sourceSection);
  const targetDir = path.join(targetRoot, targetSection);
  await fs.mkdir(targetDir, { recursive: true });
  const files = (await fs.readdir(sourceDir)).filter((file) => file.endsWith('.md') && file !== 'README.md');
  for (const file of files) {
    const destination = path.join(targetDir, file.replace(/\.md$/, '.mdx'));
    try {
      await fs.access(destination);
      continue;
    } catch {}
    const original = await fs.readFile(path.join(sourceDir, file), 'utf8');
    const clean = retarget(original);
    const title = titleOf(clean, file.replace(/\.md$/, '').replace(/-/g, ' '));
    const description = descriptionOf(clean).replace(/"/g, "'");
    const output = `---\ntitle: "${title.replace(/"/g, "'")}"\ndescription: "${description}"\n---\n\n${draftNotice}${clean}`;
    await fs.writeFile(destination, output);
  }
}
