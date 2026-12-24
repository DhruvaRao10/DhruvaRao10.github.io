// npm run new "My post title"
import fs from 'node:fs';
const title = process.argv.slice(2).join(' ').trim();
if (!title) { console.error('usage: npm run new "My post title"'); process.exit(1); }
const slug = title.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_-]+/g, '-');
const file = `src/content/posts/${slug || Date.now()}.md`;
if (fs.existsSync(file)) { console.error(`${file} already exists`); process.exit(1); }
const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
fs.writeFileSync(file, `---\ntitle: ${JSON.stringify(title)}\ndescription: ""\ndate: ${today}\ndraft: true\n---\n\n`);
console.log(`made ${file}, remove "draft: true" when its ready`);
