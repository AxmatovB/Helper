# Yuklagich — fayllarni Telegram botga yuborish

Minimalistik veb-sayt: faylni sahifaga tashlaysiz (yoki **Upload** tugmasini bosasiz), u sizning Telegram botingizga keladi. Kompyuterdan telefonga (yoki aksincha) fayl o'tkazishning tez yo'li.

## Imkoniyatlari

- Faylni sahifaning **istalgan joyiga** tashlash (drag & drop) yoki **Upload** tugmasi
- Bir vaqtda **bir nechta fayl**
- Har bir fayl **50 MB** gacha (kattasi o'tkazib yuboriladi)
- Markazda progress bar; zarrachalar yig'iladi, **100%** da galochka shaklini oladi, 5 soniyadan keyin butun ekranga sochilib ketadi
- Dither animatsiyali fon (oq, qaymoq, och yashil)

## Qanday ishlaydi

```
Brauzer ──► Vercel Blob (vaqtinchalik) ──► /api/send ──► Telegram bot ──► sizning chat
```

Vercel funksiyalari katta so'rovni qabul qilmaydi (~4.5 MB), shuning uchun fayl avval **Vercel Blob**'ga yuklanadi. `/api/send` uni Telegram'ga uzatadi va Blob'dan **o'chiradi**. Bot tokeni faqat serverda turadi, brauzerga tushmaydi.

| Fayl | Vazifasi |
|---|---|
| `index.html` | Sayt (dizayn, animatsiya, yuklash mantiqi) |
| `api/blob.js` | Brauzerga Blob'ga yuklash uchun qisqa muddatli ruxsat beradi (max 50 MB) |
| `api/send.js` | Faylni botga yuboradi, so'ng Blob'dan o'chiradi |
| `vercel.json` | `send` funksiyasiga 60 soniya vaqt beradi |
| `.env.example` | Kerakli environment o'zgaruvchilari namunasi |

## O'rnatish (Vercel)

### 1. Bot tayyorlash
1. Telegram'da **@BotFather** → `/newbot` → token oling.
2. O'zingiz botga **`/start`** yozing.

### 2. Vercel'ga deploy
1. Loyihani Vercel'ga yuklang (GitHub orqali yoki `vercel` buyrug'i bilan).
2. Loyiha ichida **Storage → Create → Blob** ni yarating va loyihaga ulang. `BLOB_READ_WRITE_TOKEN` o'zi qo'shiladi.
3. **Settings → Environment Variables**:

| Nomi | Qiymati |
|---|---|
| `TELEGRAM_BOT_TOKEN` | BotFather bergan token |
| `TELEGRAM_CHAT_ID` | Sizning chat ID (tavsiya etiladi, pastga qarang) |

4. **Redeploy** qiling (env o'zgarishlari faqat yangi deploy'dan keyin ishlaydi).

### Chat ID qanday topiladi
Botga `/start` yozganingizdan keyin brauzerda oching (`<TOKEN>` o'rniga o'z tokeningiz):

```
https://api.telegram.org/bot<TOKEN>/getUpdates
```

Javobdagi `"chat":{"id": ...}` — sizning chat ID'ingiz.

`TELEGRAM_CHAT_ID` ni bo'sh qoldirsangiz, server oxirgi `/start` bosgan chatni o'zi topadi. Lekin Telegram yangilanishlarni ~24 soat saqlaydi, shuning uchun bu usul beqaror. Ishonchli ishlashi uchun ID'ni yozib qo'ying.

## Ishlatish

1. Saytni oching.
2. Faylni sahifaga tashlang yoki tepadagi **Upload** tugmasini bosing.
3. Progress 100% ga yetib galochka chiqqach, fayl Telegram botdagi chatingizda paydo bo'ladi.

## Lokal sinash

- `index.html` ni to'g'ridan-to'g'ri ochsangiz (`file://`), **simulyatsiya** rejimi ishlaydi: animatsiyalarni ko'rasiz, lekin fayl hech qayerga yuborilmaydi.
- Haqiqiy yuklashni sinash uchun: `npm i -g vercel`, `vercel link`, `vercel env pull`, so'ng `vercel dev`.

## Xavfsizlik

- **Tokenni hech qachon** kodga yoki gitga yozmang; faqat Vercel Environment Variables'da saqlang. `.gitignore` `.env` fayllarini o'tkazib yuboradi.
- Token biror joyda oshkor bo'lsa, @BotFather → `/revoke` bilan yangisini oling va Vercel'da almashtiring.
- **Sayt manzilini bilgan har kim** fayl yuklab sizning Telegram'ingizga yuborishi mumkin. Himoya uchun Vercel'da **Deployment Protection** (parol) yoqing.
- `api/send.js` faqat o'zingizning Vercel Blob xotirangizdagi fayllarni oladi (boshqa manzillarni rad etadi).

## Muammolar

| Belgi | Sabab / yechim |
|---|---|
| "Chat topilmadi" | `TELEGRAM_CHAT_ID` yozing yoki botga qayta `/start` yuboring |
| "Server sozlanmagan" | `TELEGRAM_BOT_TOKEN` qo'shilmagan yoki Redeploy qilinmagan |
| Yuklash boshlanmaydi / xato | Blob store loyihaga ulanganini tekshiring |
| Fayl "50 MB dan katta" | Telegram bot chegarasi 50 MB; faylni bo'lib yuboring |
| Katta fayl yuborishda uzilish | `vercel.json` da `maxDuration` 60 s; sekin ulanishda fayl hajmi muammo bo'lishi mumkin |

## Sozlash

`index.html` boshidagi `MAX_SIZE` (fayl chegarasi) va `RESET_MS` (galochka necha ms turadi, hozir 5000) qiymatlarini o'zgartirish mumkin.
