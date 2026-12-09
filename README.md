<div align="center">

<img src="assets/banner.gif" alt="╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖" width="100%">

# ╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖

**A multi-device WhatsApp bot built on Baileys**

<p>
  <img src="https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js 18+">
  <img src="https://img.shields.io/badge/Baileys-WhatsApp%20Multi--Device-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Baileys">
  <img src="https://img.shields.io/badge/License-MIT-FFC43C?style=for-the-badge" alt="MIT License">
  <img src="https://img.shields.io/badge/Status-Setup%20Required-288CFF?style=for-the-badge" alt="Status">
</p>

<p>
  <a href="https://github.com/Forexweav/DIFASI-DEV">
    <img src="https://img.shields.io/badge/GitHub-Forexweav%2FDIFASI--DEV-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub repository">
  </a>
</p>

</div>

---

## 📖 About

╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖 is a WhatsApp bot that runs on Node.js and connects to WhatsApp through the Baileys library. It supports session-ID, phone-number pairing and manual `creds.json` connection, and ships with deployment files for Docker, Heroku, Render and Railway.

> ⚠️ **Verification note:** the bot's runtime code lives in a single obfuscated file (`index.js`). Its commands, dashboard and permission system could not be inspected, so this README deliberately does not list a command reference. Features are documented only once they are confirmed by running the bot with your own account.

---

## 🚀 Quick Start

```bash
git clone https://github.com/Forexweav/DIFASI-DEV.git
cd DIFASI-DEV

npm install --legacy-peer-deps

cp .env.example .env
# edit .env and fill in YOUR OWN values (see below)

node index.js
```

Keep it running with PM2 on a VPS:

```bash
npm install -g pm2
pm2 start index.js --name difasi-bot
pm2 save
pm2 startup
```

---

## 🔗 Connecting Your WhatsApp

Use **your own** WhatsApp account. Never reuse someone else's session.

| Method | How |
|:--|:--|
| 🔑 **Session ID** | Put your session ID in `SESSION_ID` in `.env` |
| 📱 **Phone number (pairing code)** | Set `PHONE_NUMBER` (digits only, with country code). On first start the bot prints a pairing code in the terminal. In WhatsApp go to **Linked Devices → Link a Device → Link with phone number** and enter it |
| 📁 **Manual creds** | Place a `creds.json` from a Baileys pairing tool in the `session/` folder, then start the bot |

> QR-code pairing is **not confirmed** in this project. It has not been tested.

---

## ⚙️ Configuration

Copy `.env.example` to `.env`. Do not use quotes or spaces, and never commit `.env`.

| Variable | Required | Description |
|:--|:--:|:--|
| `SESSION_ID` | One of these | Your session ID, if you connect that way |
| `PHONE_NUMBER` | One of these | Your WhatsApp number, digits only, with country code, no `+` |
| `NODE_ENV` | No | Set to `production` on hosts (done in the deploy files) |

### 👑 Owner settings

The previous owner's number and details are not included. The bot's owner and sudo settings are set inside the obfuscated code, so they could not be located or replaced. The first account that connects is treated as the master by the original project's documentation, so **pair your own account first**.

---

## ☁️ Deployment

| Platform | File |
|:--|:--|
| 🐳 Docker | `Dockerfile` |
| 🟣 Heroku | `heroku.yml`, `app.json`, `Procfile` |
| 🎨 Render | `render.yaml` |
| 🚆 Railway | `railway.json` |

Set `SESSION_ID` (or `PHONE_NUMBER`) as an environment variable on the platform. Start command: `node index.js`.

---

## 🛠️ Troubleshooting

| Problem | What to try |
|:--|:--|
| `npm install` fails on peer dependencies | Use `npm install --legacy-peer-deps` |
| No pairing code appears | Make sure `PHONE_NUMBER` has digits only, and no session exists in `session/` |
| Bot logs out repeatedly | Delete the `session/` folder and pair again with your own account |

---

## ⚖️ Responsible Use & License

This project is for educational and personal use. Do not use it for spam, harassment or anything that breaks WhatsApp's Terms of Service, which can get accounts banned.

Released under the **MIT License**. The original copyright notice is kept in [`LICENSE`](LICENSE) as the license requires. The bot code is derived from the open-source project at `mradminblue/vanguardmd`.

<div align="center">

<sub>╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖 · maintained by Forexweav</sub>

</div>
