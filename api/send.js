// Blob'dagi faylni Telegram botga yuboradi, so'ng Blob'dan o'chiradi.
import { del } from '@vercel/blob';

const MAX = 50 * 1024 * 1024;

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

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return res.status(500).json({ error: 'Server sozlanmagan (TELEGRAM_BOT_TOKEN)' });
  const chatId = process.env.TELEGRAM_CHAT_ID || await findChatId(token);
  if (!chatId) return res.status(500).json({ error: 'Chat topilmadi. Telegramda botga /start yozing' });

  const { url, name } = req.body || {};
  let host = '';
  try { host = new URL(url).hostname; } catch { /* noto'g'ri url */ }
  // Faqat o'zimizning Blob xotiramizdan olamiz (SSRF himoyasi)
  if (!host.endsWith('.public.blob.vercel-storage.com')) return res.status(400).json({ error: 'Noto\'g\'ri manba' });

  const filename = String(name || 'file').replace(/[\/\r\n]/g, '_').slice(0, 200);

  try {
    const src = await fetch(url);
    if (!src.ok) throw new Error('Fayl topilmadi');
    const buf = await src.arrayBuffer();
    if (buf.byteLength > MAX) throw new Error('Fayl 50 MB dan katta');

    const form = new FormData();
    form.append('chat_id', chatId);
    form.append('document', new Blob([buf]), filename);

    const tg = await fetch(`https://api.telegram.org/bot${token}/sendDocument`, { method: 'POST', body: form });
    const data = await tg.json().catch(() => ({}));
    if (!tg.ok || !data.ok) throw new Error(data.description || 'Telegram xatosi');

    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(502).json({ error: e.message });
  } finally {
    try { await del(url); } catch { /* o'chmasa ham muhim emas */ }
  }
}
