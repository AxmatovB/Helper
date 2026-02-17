<div align="center">

```
████████╗███████╗██╗     ███████╗ ██████╗ ██████╗  █████╗ ███╗   ███╗
╚══██╔══╝██╔════╝██║     ██╔════╝██╔════╝ ██╔══██╗██╔══██╗████╗ ████║
   ██║   █████╗  ██║     █████╗  ██║  ███╗██████╔╝███████║██╔████╔██║
   ██║   ██╔══╝  ██║     ██╔══╝  ██║   ██║██╔══██╗██╔══██║██║╚██╔╝██║
   ██║   ███████╗███████╗███████╗╚██████╔╝██║  ██║██║  ██║██║ ╚═╝ ██║
   ╚═╝   ╚══════╝╚══════╝╚══════╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝
                  FILE  UPLOADER  →  TELEGRAM
```

<br/>

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Telegram](https://img.shields.io/badge/Telegram_API-2CA5E0?style=for-the-badge&logo=telegram&logoColor=white)](https://core.telegram.org/bots/api)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)](https://pages.github.com/)

<br/>

**🌐 Dunyoning istalgan nuqtasidan fayllarni to'g'ridan-to'g'ri Telegramingizga yuboring**

<br/>

---

</div>

## 🎯 &nbsp; Loyiha nima uchun?

Ba'zan telefoningizda yoki boshqa qurilmangizda muhim fayl bor, lekin uni o'zingizga yuborishning qulay yo'li yo'q. **Telegram File Uploader** shu muammoni hal qiladi:

> Saytni bir marta GitHub Pages'ga joylashtirasiz — va endi **istalgan qurilmadan**, **istalgan joydan** brauzer orqali fayllarni bevosita o'z Telegramingizga yuborishingiz mumkin. Hech qanday dastur o'rnatish shart emas.

<br/>

## ✨ &nbsp; Imkoniyatlar

<table>
<tr>
<td width="50%">

### 🖱️ &nbsp; Foydalanish usullari
- **Drag & Drop** — faylni tortib tashlang
- **Tugma orqali** — qurilmangizdan tanlang
- **Bir vaqtda ko'p fayl** yuborish

</td>
<td width="50%">

### ⚡ &nbsp; Texnik afzalliklar
- **Server kerak emas** — to'liq frontend
- **Tez ishlaydi** — minimal kod
- **Har qanday qurilma** — mobil & desktop

</td>
</tr>
</table>

<br/>

## 🚀 &nbsp; O'rnatish — 3 qadam

<br/>

### &nbsp; `1` &nbsp; — &nbsp; Telegram Bot yarating

[@BotFather](https://t.me/BotFather) ga o'ting va quyidagilarni yuboring:

```
/newbot
```

Javobida **BOT TOKEN** olasiz. Uni saqlang:
```
79447897856:AAF9sA1jg5UYFZ1wEvNcU6bqJQX3nMBbxB4   ← shunday ko'rinadi
```

Keyin **Chat ID** olish uchun [@userinfobot](https://t.me/userinfobot) ga `/start` yuboring.

<br/>

### &nbsp; `2` &nbsp; — &nbsp; Kodni sozlang

`index.html` faylini oching va shu ikki qatorni o'zgartiring:

```javascript
// ✏️  Mana shu ikki qiymatni o'zingiznikiga almashtiring:

const BOT_TOKEN = 'SIZNING_BOT_TOKENINGIZ';
const CHAT_ID   = 'SIZNING_CHAT_ID_RAQAMINGIZ';
```

<br/>

### &nbsp; `3` &nbsp; — &nbsp; GitHub Pages'ga joylashtiring

```bash
# 1. Yangi public repozitoriya oching
# 2. index.html faylini yuklang
# 3. Settings → Pages → Branch: main → Save
```

Bir necha daqiqadan so'ng saytingiz tayyor:

```
🌍  https://YOUR_USERNAME.github.io/REPO_NAME/
```

<br/>

## 📋 &nbsp; Foydalanish

```
1.  Saytni oching
         ↓
2.  Faylni olib tashlang  yoki  "Fayl tanlash" tugmasini bosing
         ↓
3.  ✅  Fayl Telegramingizga yuborildi!
```

<br/>

## ⚠️ &nbsp; Cheklovlar va xavfsizlik

| 📌 | Ma'lumot |
|---|----------|
| 📦 **Maksimal fayl hajmi** | 50 MB (Telegram API cheklovi) |
| 👁️ **Repozitoriya turi** | `Public` bo'lishi shart (GitHub Pages uchun) |
| 🔑 **Token xavfsizligi** | Token HTML kodda ochiq ko'rinadi |

> **🔐 Muhim:** Bu ilova **shaxsiy foydalanish** uchun mo'ljallangan. Repozitoriya manzilini begonalar bilan ulashmang — aks holda ular ham sizning Telegramingizga fayl yuborib qo'yishi mumkin.

<br/>

## 🛠️ &nbsp; Texnologiyalar

```
📄  HTML5          →  Sahifa tuzilmasi
🎨  CSS3           →  Dizayn va animatsiyalar
⚙️  Vanilla JS     →  Fayl yuborish logikasi
🤖  Telegram API   →  /sendDocument endpoint
🌐  GitHub Pages   →  Bepul hosting
```

<br/>

---

<div align="center">

**Savollar yoki takliflar bo'lsa — Issues bo'limida yozing!**

<br/>

⭐ &nbsp; **Foydali bo'lsa, yulduzcha qo'yishni unutmang!** &nbsp; ⭐

<br/>

*Made with ❤️ for personal use*

</div>
