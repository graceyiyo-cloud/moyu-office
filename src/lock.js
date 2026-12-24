// 名單加密：密語 → PBKDF2 → 金鑰 → AES-GCM。網頁和 tools/names.mjs 共用，沒有密語就解不開。
const S = () => globalThis.crypto.subtle, B = (u) => btoa(String.fromCharCode(...new Uint8Array(u))), U = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
export const ROUNDS = 1e6; // 故意算久一點（約半秒），讓人沒辦法大量亂猜
export const random = (n) => B(crypto.getRandomValues(new Uint8Array(n)));
// 空白、標點、大小寫、全形半形都不影響
export const tidy = (p) => String(p).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
// box：{ n 計算次數, s 鹽, v 每次加密的隨機值, d 密文 }
export async function toKey(pass, { n, s }) {
  const k = await S().importKey('raw', new TextEncoder().encode(tidy(pass)), 'PBKDF2', false, ['deriveBits']);
  return B(await S().deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: U(s), iterations: n }, k, 256));
}
const aes = (key, use) => S().importKey('raw', U(key), 'AES-GCM', false, [use]);
export async function seal(key, { n, s }, data) { const v = random(12); return { n, s, v, d: B(await S().encrypt({ name: 'AES-GCM', iv: U(v) }, await aes(key, 'encrypt'), new TextEncoder().encode(JSON.stringify(data)))) }; }
// 金鑰不對時傳回 null
export async function open(key, { v, d }) { try { return JSON.parse(new TextDecoder().decode(await S().decrypt({ name: 'AES-GCM', iv: U(v) }, await aes(key, 'decrypt'), U(d)))); } catch { return null; } }
