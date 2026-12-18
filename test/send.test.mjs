// api/send.js uchun testlar: Vercel Blob va Telegram soxta (mock) qilinadi, tarmoqqa chiqilmaydi.
// Ishga tushirish: npm test  (Node 22.3+ kerak: --experimental-test-module-mocks)
import { test, mock, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

const OWN = 'https://abc123.public.blob.vercel-storage.com/uploads/hisobot-x1.pdf';
const FOREIGN = 'https://other.public.blob.vercel-storage.com/uploads/a.pdf';
const deleted = [];
const sizes = new Map([[OWN, 1234]]);

mock.module('@vercel/blob', {
  namedExports: {
    head: async (url) => { if (!sizes.has(url)) throw new Error('not found'); return { size: sizes.get(url) }; },
    del: async (url) => { deleted.push(url); },
  },
});

let tgReply, tgCalls;
globalThis.fetch = async (url, opts = {}) => {
  url = String(url);
  if (url.startsWith('https://abc123.')) return new Response(new Uint8Array(sizes.get(url) ?? 0));
  if (url.includes('/sendDocument')) { tgCalls.push(opts.body); return new Response(JSON.stringify(tgReply)); }
  throw new Error('kutilmagan so\'rov: ' + url);
};

const { default: handler, cleanName } = await import('../api/send.js');

function call(method, body) {
  return new Promise((resolve) => {
    const res = {
      headers: {}, code: 200,
      setHeader(k, v) { this.headers[k] = v; },
      status(c) { this.code = c; return this; },
      json(d) { resolve({ code: this.code, data: d, headers: this.headers }); },
    };
    handler({ method, body }, res);
  });
}

beforeEach(() => {
  process.env.TELEGRAM_BOT_TOKEN = '123:test';
  process.env.TELEGRAM_CHAT_ID = '42';
  tgReply = { ok: true }; tgCalls = []; deleted.length = 0;
});

test('faqat POST qabul qilinadi', async () => {
  const r = await call('GET');
  assert.equal(r.code, 405);
  assert.equal(r.headers.Allow, 'POST');
});

test('token bo\'lmasa 500', async () => {
  delete process.env.TELEGRAM_BOT_TOKEN;
  const r = await call('POST', { url: OWN, name: 'a.pdf' });
  assert.equal(r.code, 500);
});

test('Blob bo\'lmagan manzil rad etiladi (SSRF)', async () => {
  const r = await call('POST', { url: 'http://169.254.169.254/latest', name: 'x' });
  assert.equal(r.code, 400);
  assert.equal(tgCalls.length, 0);
});

test('boshqa store\'dagi fayl rad etiladi', async () => {
  const r = await call('POST', { url: FOREIGN, name: 'a.pdf' });
  assert.equal(r.code, 400);
  assert.equal(tgCalls.length, 0);
});

test('fayl botga yuboriladi va Blob\'dan o\'chiriladi', async () => {
  const r = await call('POST', { url: OWN, name: 'hisobot.pdf' });
  assert.equal(r.code, 200);
  assert.equal(tgCalls.length, 1);
  assert.equal(tgCalls[0].get('chat_id'), '42');
  assert.equal(tgCalls[0].get('document').name, 'hisobot.pdf');
  assert.equal(tgCalls[0].get('document').size, 1234);
  assert.deepEqual(deleted, [OWN]);
});

test('Telegram xatosi foydalanuvchiga qaytadi, fayl baribir o\'chiriladi', async () => {
  tgReply = { ok: false, description: 'Bad Request: chat not found' };
  const r = await call('POST', { url: OWN, name: 'a.pdf' });
  assert.equal(r.code, 502);
  assert.match(r.data.error, /chat not found/);
  assert.deepEqual(deleted, [OWN]);
});

test('chat ID topilmasa ham fayl Blob\'da qolib ketmaydi', async () => {
  delete process.env.TELEGRAM_CHAT_ID;
  globalThis.fetch = (orig => async (url, o) => String(url).includes('/getUpdates')
    ? new Response(JSON.stringify({ ok: true, result: [] })) : orig(url, o))(globalThis.fetch);
  const r = await call('POST', { url: OWN, name: 'a.pdf' });
  assert.equal(r.code, 500);
  assert.deepEqual(deleted, [OWN]);
});

test('fayl nomi tozalanadi', () => {
  assert.equal(cleanName('../../etc\\passwd'), '.._.._etc_passwd');
  assert.equal(cleanName(''), 'file');
  assert.equal(cleanName('a\nb.txt'), 'a_b.txt');
});
