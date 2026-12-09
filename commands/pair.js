const axios = require("axios");
const PAIR_SITE = "https://vanguardmdpair.onrender.com";
const POLL_INTERVAL = 3000;
const POLL_TIMEOUT = 120000;
const FAQ_URL = "https://faq.whatsapp.com/1317564962315842/?helpref=uf_share";
module.exports = async _0x2a5aad => {
  const {
    sock: _0x899bf6,
    msg: _0x32682d,
    jid: _0x311668,
    args: _0x1ced81,
    prefix: _0x5e0fb2,
    reply: _0x34f1c0,
    botName: _0x3ed66b,
    config: _0x1874c2
  } = _0x2a5aad;
  const _0xae9ddc = _0x3ed66b || _0x1874c2 && _0x1874c2.botName || "DIFASI BOT";
  const _0x4dc8e4 = (_0x1ced81[0] || "").replace(/[^0-9]/g, "");
  if (!_0x4dc8e4 || _0x4dc8e4.length < 9) {
    return _0x34f1c0("❌ Please provide a phone number to pair, e.g. `" + _0x5e0fb2 + "pair 254712345678`");
  }
  const _0x2cd530 = await _0x899bf6.sendMessage(_0x311668, {
    text: "⏳ Requesting pair code for +" + _0x4dc8e4 + "..."
  }, {
    quoted: _0x32682d
  });
  const _0xeca8ee = _0x2cd530.key;
  try {
    const {
      data: _0x5ab816
    } = await axios.post(PAIR_SITE + "/generate", {
      phone: _0x4dc8e4
    }, {
      timeout: 10000
    });
    if (!_0x5ab816.success) {
      throw new Error("Failed to start pairing session");
    }
    const _0x4ad09e = _0x5ab816.sessionId;
    let _0x2bd827 = null;
    const _0x48e1fe = Date.now();
    while (!_0x2bd827 && Date.now() - _0x48e1fe < POLL_TIMEOUT) {
      await new Promise(_0x1b8cda => setTimeout(_0x1b8cda, POLL_INTERVAL));
      try {
        const {
          data: _0xd2f95d
        } = await axios.get(PAIR_SITE + "/getcode/" + _0x4ad09e, {
          timeout: 8000
        });
        if (_0xd2f95d?.code) {
          _0x2bd827 = _0xd2f95d.code;
          break;
        }
      } catch (_0x1203e2) {}
    }
    if (!_0x2bd827) {
      throw new Error("Timed out waiting for pairing code");
    }
    await _0x899bf6.sendMessage(_0x311668, {
      text: "🔑 Pair Code For +" + _0x4dc8e4 + " = " + _0x2bd827 + "\n\n📲 How To Link\n1. Open WhatsApp Settings\n2. Tap Linked Devices\n3. Tap \"Link with phone number\"\n4. Enter the pairing code\n⚠️ Code expires soon.",
      footer: _0xae9ddc + " | Pairing",
      nativeFlow: [{
        text: "📋 Copy Code",
        copy: _0x2bd827
      }, {
        text: "❓ WhatsApp FAQ",
        url: FAQ_URL,
        useWebview: true
      }]
    }, {
      quoted: _0x32682d
    });
    try {
      await _0x899bf6.sendMessage(_0x311668, {
        text: "",
        edit: _0xeca8ee
      });
    } catch (_0xb37e0c) {}
  } catch (_0x4da371) {
    console.error("pair error:", _0x4da371.message);
    try {
      await _0x899bf6.sendMessage(_0x311668, {
        text: "❌ " + (_0x4da371.message || "Pairing failed. Please try again."),
        edit: _0xeca8ee
      });
    } catch (_0x590870) {}
  }
};