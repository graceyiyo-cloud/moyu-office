// 把 roster.local.js 的名單編碼成 src/names.js，一起打包進線上版。沒有 roster.local.js 時保留原本的 names.js。
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const src = new URL('../roster.local.js', import.meta.url), out = new URL('../src/names.js', import.meta.url);
if (existsSync(src)) {
  const window = {}; new Function('window', readFileSync(src, 'utf8'))(window);
  const text = `// 由 tools/names.mjs 從 roster.local.js 產生，不要手改。\n// 編碼只是讓搜尋引擎、GitHub 搜尋不會直接找到姓名，不是加密。\nexport const BUILTIN = '${Buffer.from(JSON.stringify(window.MOYU_ROSTER)).toString('base64')}';\n`;
  if (!existsSync(out) || readFileSync(out, 'utf8') !== text) writeFileSync(out, text); console.log(`名單 ${Object.keys(window.MOYU_ROSTER).length} 位`);
}
