<p align="center">
  <img src="docs/images/banner.png" alt="Yuklagich — faylni sahifaga tashlang, u Telegram botingizga keladi" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/litsenziya-MIT-4fa56b" alt="MIT"></a>
  <img src="https://img.shields.io/badge/deploy-Vercel-33423a" alt="Vercel">
  <img src="https://img.shields.io/badge/Telegram-Bot%20API-7cc795" alt="Telegram Bot API">
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A518-7d8a80" alt="Node.js 18+">
</p>

<p align="center">
  <a href="#nima-bu">Nima bu</a> ·
  <a href="#imkoniyatlari">Imkoniyatlari</a> ·
  <a href="#korinishi">Ko'rinishi</a> ·
  <a href="#qanday-ishlaydi">Qanday ishlaydi</a> ·
  <a href="#ornatish-vercel">O'rnatish</a> ·
  <a href="#ishlatish">Ishlatish</a> ·
  <a href="#lokal-sinash-va-testlar">Sinash</a> ·
  <a href="#loyiha-tuzilmasi">Tuzilma</a> ·
  <a href="#xavfsizlik">Xavfsizlik</a> ·
  <a href="#muammolar">Muammolar</a> ·
  <a href="#litsenziya">Litsenziya</a>
</p>

---

## Nima bu

**Yuklagich** — minimalistik veb-sayt: faylni sahifaga tashlaysiz (yoki **Upload** tugmasini bosasiz), u sizning Telegram botingizga keladi. Kompyuterdan telefonga (yoki aksincha) fayl o'tkazishning tez yo'li. Hech qanday ro'yxatdan o'tish, ilova yoki kabel kerak emas.

## Imkoniyatlari

- Faylni sahifaning **istalgan joyiga** tashlash (drag & drop), **Upload** tugmasi yoki **Ctrl+V** (buferdagi fayl yoki skrinshot)
- Bir vaqtda **bir nechta fayl**; yuklanayotgan fayl nomi va tartib raqami (`2/3 · hisobot.pdf`) ko'rinib turadi
- Har bir fayl **50 MB** gacha; kattasi, bo'sh fayllar va papkalar xabar bilan o'tkazib yuboriladi
- Bitta fayl xato bersa, **qolganlari baribir yuboriladi**; oxirida nechta yuborilgani va qaysi biri xato bo'lgani ko'rsatiladi
- Markazda progress bar; zarrachalar yig'iladi, **100%** da galochka shaklini oladi, 5 soniyadan keyin butun ekranga sochilib ketadi
- Dither animatsiyali WebGL fon (oq, qaymoq, och yashil), sichqoncha atrofida yorug'lik
- Telefonga moslangan: kichik ekranda zarrachalar kamroq, matn sensorli ekranga mos
- Fayllar serverda qolmaydi: Telegram'ga yuborilgach (yoki xato bo'lsa ham) Vercel Blob'dan o'chiriladi

## Ko'rinishi

| Bo'sh holat | Fayl ustida turganda |
|---|---|
| ![Bo'sh holat](docs/images/idle.png) | ![Drag holati](docs/images/drag.png) |
| **Yuklanmoqda** | **Tayyor** |
| ![Yuklash](docs/images/upload.png) | ![Tayyor](docs/images/done.png) |

<table>
  <tr>
    <td width="68%"><img src="docs/images/partial.png" alt="Bitta fayl xato bergan holat"><br><sub>Bitta fayl yuborilmaganda (test: Telegram javobi soxta qilib berilgan)</sub></td>
    <td width="32%"><img src="docs/images/mobile.png" alt="Telefonda"><br><sub>Telefonda (390×800)</sub></td>
  </tr>
</table>

> Rasmlar haqiqiy `index.html` dan headless Chromium'da olingan. Yuklash/yuborish rasmlarida tarmoq soxta (mock) qilingan, fayllar hech qayerga yuborilmagan.

## Qanday ishlaydi

```
Brauzer ──► Vercel Blob (vaqtinchalik) ──► /api/send ──► Telegram bot ──► sizning chat
```

Vercel funksiyalari katta so'rovni qabul qilmaydi (~4.5 MB), shuning uchun fayl avval **Vercel Blob**'ga yuklanadi. Har bir fayl yuklanishi bilan `/api/send` uni Telegram'ga uzatadi va Blob'dan **o'chiradi**. Bot tokeni faqat serverda turadi, brauzerga tushmaydi.

## O'rnatish (Vercel)

### 1. Bot tayyorlash
1. Telegram'da **@BotFather** → `/newbot` → token oling.
2. O'zingiz botga **`/start`** yozing.

### 2. Vercel'ga deploy
1. Loyihani Vercel'ga yuklang (GitHub orqali yoki `vercel` buyrug'i bilan).
2. Loyiha ichida **Storage → Create → Blob** ni yarating va loyihaga ulang. `BLOB_READ_WRITE_TOKEN` o'zi qo'shiladi.
3. **Settings → Environment Variables** (namuna: [`.env.example`](.env.example)):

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
2. Faylni sahifaga tashlang, tepadagi **Upload** tugmasini bosing yoki **Ctrl+V** bilan qo'ying.
3. Progress 100% ga yetib galochka chiqqach, fayl Telegram botdagi chatingizda paydo bo'ladi.

## Lokal sinash va testlar

- `index.html` ni to'g'ridan-to'g'ri ochsangiz (`file://`) yoki manzil oxiriga `?demo` qo'shsangiz (`https://sayt.vercel.app/?demo`), **simulyatsiya** rejimi ishlaydi: animatsiyalarni ko'rasiz, lekin fayl hech qayerga yuborilmaydi.
- Haqiqiy yuklashni sinash uchun: `npm i -g vercel`, `vercel link`, `vercel env pull`, so'ng `vercel dev`.
- Server qismi testlari (Telegram va Blob soxta qilinadi, tarmoqqa chiqilmaydi):

```bash
npm install
npm test        # Node.js 22.3+ kerak (module mocking)
```

Sinalgan versiyalar: Node.js 22.23, `@vercel/blob` 1.1.1 (`package-lock.json` da qayd etilgan), Chromium 158.

## Sozlash

`index.html` boshidagi `MAX_SIZE` (fayl chegarasi) va `RESET_MS` (galochka necha ms turadi, hozir 5000) qiymatlarini o'zgartirish mumkin. Server tomondagi chegara `api/blob.js` va `api/send.js` dagi `MAX` da.

## Loyiha tuzilmasi

```
.
├── index.html            # sayt: dizayn, WebGL fon, zarrachalar, yuklash mantiqi
├── api/
│   ├── blob.js           # brauzerga Blob'ga yuklash uchun qisqa muddatli ruxsat (max 50 MB, faqat uploads/)
│   └── send.js           # faylni botga yuboradi, so'ng Blob'dan o'chiradi
├── test/
│   └── send.test.mjs     # api/send.js testlari (node --test)
├── docs/
│   ├── make_banner.py    # README sarlavha rasmini chizadi (Pillow)
│   └── images/           # banner va skrinshotlar
├── vercel.json           # send funksiyasiga 60 soniya vaqt beradi
├── package.json
├── package-lock.json     # aniq kutubxona versiyalari
├── .env.example          # kerakli environment o'zgaruvchilari namunasi
└── LICENSE
```

## Xavfsizlik

- **Tokenni hech qachon** kodga yoki gitga yozmang; faqat Vercel Environment Variables'da saqlang. `.gitignore` `.env` fayllarini o'tkazib yuboradi.
- Token biror joyda oshkor bo'lsa, @BotFather → `/revoke` bilan yangisini oling va Vercel'da almashtiring.
- **Sayt manzilini bilgan har kim** fayl yuklab sizning Telegram'ingizga yuborishi mumkin. Himoya uchun Vercel'da **Deployment Protection** (parol) yoqing.
- `api/send.js` faqat Vercel Blob manzillarini qabul qiladi va faylning aynan **sizning** Blob xotirangizda borligini tekshiradi (boshqa manzillar va boshqa store'lar rad etiladi).

## Muammolar

| Belgi | Sabab / yechim |
|---|---|
| "Chat topilmadi" | `TELEGRAM_CHAT_ID` yozing yoki botga qayta `/start` yuboring |
| "Server sozlanmagan" | `TELEGRAM_BOT_TOKEN` qo'shilmagan yoki Redeploy qilinmagan |
| "Noto'g'ri manba" | Blob store loyihaga ulanmagan yoki `BLOB_READ_WRITE_TOKEN` yo'q |
| Yuklash boshlanmaydi / xato | Blob store loyihaga ulanganini tekshiring |
| "yuklash moduli ochilmadi" | Brauzer `esm.sh` ga ulana olmadi; internet yoki bloklovchi kengaytmani tekshiring |
| Fayl "50 MB dan katta" | Telegram bot chegarasi 50 MB; faylni bo'lib yuboring |
| "papkani yuborib bo'lmaydi" | Papkani zip qilib, arxivni yuboring |
| Katta fayl yuborishda uzilish | `vercel.json` da `maxDuration` 60 s; sekin ulanishda fayl hajmi muammo bo'lishi mumkin |

## Litsenziya

[MIT](LICENSE) © 2026 Axmatov Boburjon
