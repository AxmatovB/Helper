// Blob'dagi faylni Telegram botga yuboradi, so'ng Blob'dan o'chiradi.
import { del, head } from '@vercel/blob';

const MAX = 50 * 1024 * 1024;
const BLOB_HOST = '.public.blob.vercel-storage.com';

let cachedChat = null;
// TELEGRAM_CHAT_ID berilmasa: botga oxirgi marta yozgan (/start) shaxsiy chatni topadi.
// Eslatma: Telegram yangilanishlarni ~24 soat saqlaydi, shuning uchun bu usul beqaror; ishonchli yo'li - TELEGRAM_CHAT_ID.
async function findChatId(token) {
  if (cachedChat) return cachedChat;
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
    const d = await r.json();
    const msgs = (d.result || []).map(u => u.message).filter(m => m && m.chat && m.chat.type === 'private');
    if (msgs.length) cachedChat = String(msgs[msgs.length - 1].chat.id);
  } catch { /* e'tiborsiz */ }
  return cachedChat;
}

// Fayl nomini Telegram uchun xavfsiz holatga keltiradi
export function cleanName(name) {
  const s = String(name || '').replace(/[\\/\r\n\t\0]/g, '_').trim().slice(0, 200);
  return s || 'file';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Faqat POST' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return res.status(500).json({ error: 'Server sozlanmagan (TELEGRAM_BOT_TOKEN)' });

  const { url, name } = req.body || {};
  let host = '';
  try { host = new URL(url).hostname; } catch { /* noto'g'ri url */ }
  // 1-tekshiruv: faqat Vercel Blob manzillari (SSRF himoyasi)
  if (!host.endsWith(BLOB_HOST)) return res.status(400).json({ error: 'Noto\'g\'ri manba' });

  // 2-tekshiruv: fayl aynan shu loyihaning Blob xotirasida bormi (boshqa store'dagi fayllar rad etiladi)
  let meta;
  try { meta = await head(url); } catch { return res.status(400).json({ error: 'Noto\'g\'ri manba' }); }

  try {
    // Xato bo'lsa ham fayl pastdagi finally'da Blob'dan o'chiriladi
    const chatId = process.env.TELEGRAM_CHAT_ID || await findChatId(token);
    if (!chatId) throw Object.assign(new Error('Chat topilmadi. Telegramda botga /start yozing'), { status: 500 });
    if (meta.size > MAX) throw new Error('Fayl 50 MB dan katta');
    if (meta.size === 0) throw new Error('Fayl bo\'sh');

    const src = await fetch(url);
    if (!src.ok) throw new Error('Fayl topilmadi');
    const buf = await src.arrayBuffer();
    if (buf.byteLength > MAX) throw new Error('Fayl 50 MB dan katta');

    const form = new FormData();
    form.append('chat_id', chatId);
    form.append('document', new Blob([buf]), cleanName(name));

    const tg = await fetch(`https://api.telegram.org/bot${token}/sendDocument`, { method: 'POST', body: form });
    const data = await tg.json().catch(() => ({}));
    if (!tg.ok || !data.ok) throw new Error(data.description || 'Telegram xatosi');

    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(e.status || 502).json({ error: e.message });
  } finally {
    try { await del(url); } catch { /* o'chmasa ham muhim emas */ }
  }
}
