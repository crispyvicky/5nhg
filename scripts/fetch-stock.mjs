// Downloads the Unsplash photos listed in stock-picks.json into public/images.
// Usage: node scripts/fetch-stock.mjs [filter]
import { readFile, writeFile } from 'node:fs/promises';

const picks = JSON.parse(await readFile(new URL('./stock-picks.json', import.meta.url), 'utf8'));
const only = process.argv[2];

for (const [file, id] of picks) {
  if (only && !file.includes(only)) continue;
  const url = `https://images.unsplash.com/photo-${id}?w=2400&q=80&fm=jpg&fit=max`;
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`FAIL ${file} ${res.status}`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(new URL(`../public/images/${file}`, import.meta.url), buf);
  console.log(`ok ${file} ${(buf.length / 1024).toFixed(0)}kB`);
}
