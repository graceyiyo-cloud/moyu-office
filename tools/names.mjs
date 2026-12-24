// 把 roster.local.js 的名單用密語加密成 src/names.js，一起打包進線上版。沒有 roster.local.js 時保留原本的 names.js。
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { ROUNDS, random, tidy, toKey, open, seal } from '../src/lock.js';
const src = new URL('../roster.local.js', import.meta.url), out = new URL('../src/names.js', import.meta.url);
if (existsSync(src)) {
  const window = {}; new Function('window', readFileSync(src, 'utf8'))(window); const list = window.MOYU_ROSTER, pass = tidy(window.MOYU_PASS || '');
  if (pass.length < 2 || /^\d+$/.test(pass) || pass.includes('摸魚')) { console.error('已停止打包：roster.local.js 的 MOYU_PASS 沒有設定，或太好猜（至少 2 個字，不要全是數字，不要用「摸魚」）'); process.exit(1); }
  // 密語沒換就沿用同一組鹽，已經輸入過的裝置不用重新輸入
  const old = existsSync(out) ? (await import(out.href)).LOCKED : null; let box = old?.n === ROUNDS ? old : null, key = box && await toKey(pass, box); const had = key && await open(key, box);
  if (JSON.stringify(had) !== JSON.stringify(list)) {
    if (!had) { box = { n: ROUNDS, s: random(16) }; key = await toKey(pass, box); }
    writeFileSync(out, `// 由 tools/names.mjs 從 roster.local.js 產生，不要手改。內容已加密，要有密語才解得開。\nexport const LOCKED = ${JSON.stringify(await seal(key, box, list))};\n`);
  }
  console.log(`名單 ${Object.keys(list).filter((k) => k !== 'boss').length} 位，已加密${had ? '' : '（新的密語，大家要重新輸入）'}`);
}
