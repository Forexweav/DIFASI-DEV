const axios = require("axios");
const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const logger = require("../lib/logger");
const PAIR_SITE = "https://vanguardmdpair.onrender.com";
const POLL_INTERVAL = 4000;
const POLL_TIMEOUT = 180000;
const FAQ_URL = "https://faq.whatsapp.com/1317564962315842/?helpref=uf_share";
const generateBotId = () => {
  const _0x5d0284 = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789";
  let _0x935598 = "VANG";
  for (let _0x541a32 = 0; _0x541a32 < 4; _0x541a32++) {
    _0x935598 += _0x5d0284[Math.floor(Math.random() * _0x5d0284.length)];
  }
  return _0x935598;
};
const validateBotId = _0x186acf => /^[A-Za-z0-9]{3,15}$/.test(_0x186acf);
function decodeSessionId(_0x2d5f54) {
  if (_0x2d5f54.startsWith("VANGUARD-MD;;;")) {
    const _0x3115e9 = _0x2d5f54.replace("VANGUARD-MD;;;", "");
    const _0x2f397f = Buffer.from(_0x3115e9, "base64");
    return JSON.parse(_0x2f397f.toString("utf8"));
  }
  return JSON.parse(_0x2d5f54);
}
function parseInput(_0x50248a, _0xec8605) {
  const _0x5e5286 = _0x50248a.join(" ").trim();
  let _0x3aa007 = null;
  const _0x363a6f = _0x5e5286.match(/VANGUARD-MD;;;\S+/);
  if (_0x363a6f) {
    _0x3aa007 = _0x363a6f[0];
  }
  const _0x13f180 = _0x3aa007 ? _0x5e5286.replace(_0x3aa007, "").trim() : _0x5e5286;
  let _0x1c7918 = null;
  let _0x340faf = null;
  const _0x556e74 = _0x13f180.split(/\s+/).filter(Boolean);
  for (const _0x17794c of _0x556e74) {
    const _0x2acf8f = _0x17794c.replace(/[^\d]/g, "");
    const _0x4aad03 = /^[\d\s\-\(\)\+]+$/.test(_0x17794c) && _0x2acf8f.length > 0;
    if (_0x4aad03) {
      _0x1c7918 = (_0x1c7918 || "") + _0x2acf8f;
    } else if (/^[A-Za-z0-9]{3,15}$/.test(_0x17794c) && !_0x340faf) {
      _0x340faf = _0x17794c;
    }
  }
  const _0x58236e = !!_0xec8605?.message?.documentMessage || !!_0xec8605?.message?.audioMessage;
  return {
    sessionId: _0x3aa007,
    phone: _0x1c7918,
    botId: _0x340faf,
    hasQuotedCreds: _0x58236e
  };
}
async function startBotWithCreds(_0x479edd, _0xb93658, _0x94eb8a) {
  const {
    manager: _0x34ea8e,
    reply: _0x53e884
  } = _0x479edd;
  if (!_0x94eb8a || !_0x94eb8a.me?.id) {
    return _0x53e884("❌ Invalid creds.json: missing `me.id`.");
  }
  const _0x2b26fb = _0x94eb8a.me.id.split(":")[0].split("@")[0];
  const _0x10a48f = _0x34ea8e.getBotByOwner(_0x2b26fb);
  if (_0x10a48f) {
    return _0x53e884("❌ This account is already connected as " + _0x10a48f.botId + ".");
  }
  try {
    _0x34ea8e.createSession(_0xb93658, _0x94eb8a);
    await _0x53e884("✅ Bot connection initiated!\n" + ("🤖 ID: " + _0xb93658 + "\n") + ("👤 Owner: " + _0x2b26fb + "\n") + "🔄 Starting...");
    await new Promise(_0x31b822 => setTimeout(_0x31b822, 1000));
    await _0x34ea8e.startExistingBot(_0xb93658);
    logger.info("Master started bot: " + _0xb93658);
  } catch (_0x1eeaf0) {
    await _0x53e884("❌ Failed to create session: " + _0x1eeaf0.message);
  }
}
async function handleQuotedCreds(_0x5dfa6b, _0x3d3e5c) {
  const {
    msg: _0x160641,
    reply: _0x159062,
    quoted: _0x39b6b5
  } = _0x5dfa6b;
  let _0x59c77a;
  try {
    _0x59c77a = await downloadMediaMessage({
      message: _0x39b6b5.message,
      key: _0x160641.key
    }, "buffer", {}, {
      logger: {
        info: () => {},
        error: () => {},
        warn: () => {},
        debug: () => {}
      }
    });
  } catch (_0xceff7d) {
    return _0x159062("❌ Failed to read creds.json from document: " + _0xceff7d.message);
  }
  let _0x2d1588;
  try {
    _0x2d1588 = JSON.parse(_0x59c77a.toString("utf8"));
  } catch (_0x8cff60) {
    return _0x159062("❌ Document is not valid JSON.");
  }
  return startBotWithCreds(_0x5dfa6b, _0x3d3e5c, _0x2d1588);
}
async function handleSessionId(_0x270c82, _0x4b7aa6, _0x2bbfe8) {
  const {
    reply: _0x11d987
  } = _0x270c82;
  let _0x1ec241;
  try {
    _0x1ec241 = decodeSessionId(_0x2bbfe8);
  } catch (_0x3b4f01) {
    return _0x11d987("❌ Invalid session ID: " + _0x3b4f01.message);
  }
  return startBotWithCreds(_0x270c82, _0x4b7aa6, _0x1ec241);
}
async function handlePhonePair(_0x381015, _0x1c0e44, _0x5e7694) {
  const {
    sock: _0x188fd2,
    msg: _0x3e1309,
    jid: _0x4f29e0,
    reply: _0x5933f9
  } = _0x381015;
  const _0x31b63c = await _0x188fd2.sendMessage(_0x4f29e0, {
    text: "⏳ Requesting pair code for +" + _0x5e7694 + "..."
  }, {
    quoted: _0x3e1309
  });
  const _0x2d8f35 = _0x31b63c.key;
  let _0x37b00c;
  try {
    const {
      data: _0x431713
    } = await axios.post(PAIR_SITE + "/generate-max", {
      phone: _0x5e7694
    }, {
      timeout: 10000
    });
    if (!_0x431713.success) {
      throw new Error("Failed to start pairing session");
    }
    _0x37b00c = _0x431713.sessionId;
  } catch (_0x4e8f11) {
    try {
      await _0x188fd2.sendMessage(_0x4f29e0, {
        text: "",
        edit: _0x2d8f35
      });
    } catch (_0x4b2b24) {}
    return _0x5933f9("❌ " + (_0x4e8f11.message || "Cannot reach pairing site."));
  }
  let _0x2f2d8a = null;
  const _0x4c7d41 = Date.now();
  while (!_0x2f2d8a && Date.now() - _0x4c7d41 < POLL_TIMEOUT) {
    await new Promise(_0x5f139d => setTimeout(_0x5f139d, POLL_INTERVAL));
    try {
      const {
        data: _0x29e2a9
      } = await axios.get(PAIR_SITE + "/getcode/" + _0x37b00c, {
        timeout: 8000
      });
      if (_0x29e2a9?.code) {
        _0x2f2d8a = _0x29e2a9.code;
        break;
      }
      if (_0x29e2a9?.status === "already_paired") {
        break;
      }
    } catch (_0x35bcdf) {}
  }
  if (!_0x2f2d8a) {
    try {
      await _0x188fd2.sendMessage(_0x4f29e0, {
        text: "",
        edit: _0x2d8f35
      });
    } catch (_0x171131) {}
    return _0x5933f9("❌ Timed out waiting for pairing code.");
  }
  await _0x188fd2.sendMessage(_0x4f29e0, {
    text: "✅ Pair Code For +" + _0x5e7694 + " = " + _0x2f2d8a + "\n\n" + ("🤖 Bot ID: " + _0x1c0e44 + "\n\n") + "📲 How To Link\n1. Open WhatsApp Settings\n2. Tap Linked Devices\n3. Tap \"Link with phone number\"\n4. Enter the pairing code\n⚠️ Code expires soon.",
    footer: "DIFASI BOT | Sub-Bot Pairing",
    nativeFlow: [{
      text: "📋 Copy Code",
      copy: _0x2f2d8a
    }, {
      text: "❓ WhatsApp FAQ",
      url: FAQ_URL,
      useWebview: true
    }]
  }, {
    quoted: _0x3e1309
  });
  try {
    await _0x188fd2.sendMessage(_0x4f29e0, {
      text: "",
      edit: _0x2d8f35
    });
  } catch (_0x3b9f41) {}
  let _0x1b54bc = null;
  const _0x3f8225 = Date.now();
  while (!_0x1b54bc && Date.now() - _0x3f8225 < POLL_TIMEOUT) {
    await new Promise(_0x54d775 => setTimeout(_0x54d775, POLL_INTERVAL));
    try {
      const {
        data: _0x49bc8f
      } = await axios.get(PAIR_SITE + "/getcreds/" + _0x37b00c, {
        timeout: 8000
      });
      if (_0x49bc8f?.success && _0x49bc8f.creds) {
        _0x1b54bc = Buffer.from(_0x49bc8f.creds, "base64");
        break;
      }
    } catch (_0x3f6ec4) {}
  }
  if (!_0x1b54bc) {
    return _0x5933f9("❌ Credentials not received within time limit.");
  }
  let _0x201d5e;
  try {
    _0x201d5e = JSON.parse(_0x1b54bc.toString("utf8"));
  } catch (_0x89b935) {
    return _0x5933f9("❌ Failed to parse creds.json.");
  }
  return startBotWithCreds(_0x381015, _0x1c0e44, _0x201d5e);
}
module.exports = async _0x4f940e => {
  const {
    reply: _0x2c879f,
    isMaster: _0x13da0a,
    manager: _0x4a0279,
    isOwner: _0x197dc6
  } = _0x4f940e;
  if (!_0x13da0a || !_0x4a0279) {
    return _0x2c879f("❌ Only the master bot can use this command.");
  }
  const _0x30c5e6 = _0x4a0279.getMode();
  if (_0x30c5e6 === "self" && !_0x197dc6) {
    return _0x2c879f("❌ Multi-session mode is *SELF*. Only the master owner can add bots.");
  }
  const _0xd2cc9e = parseInput(_0x4f940e.args, _0x4f940e.quoted);
  const _0x5504d9 = _0xd2cc9e.botId && validateBotId(_0xd2cc9e.botId) ? _0xd2cc9e.botId : generateBotId();
  if (_0xd2cc9e.sessionId) {
    return handleSessionId(_0x4f940e, _0x5504d9, _0xd2cc9e.sessionId);
  }
  if (_0xd2cc9e.hasQuotedCreds) {
    return handleQuotedCreds(_0x4f940e, _0x5504d9);
  }
  if (_0xd2cc9e.phone && _0xd2cc9e.phone.length >= 9) {
    return handlePhonePair(_0x4f940e, _0x5504d9, _0xd2cc9e.phone);
  }
  return _0x2c879f("❌ Usage:\n• Reply to a creds.json document with `.connect [botID]`\n• `.connect [botID] VANGUARD-MD;;;...`  (session ID)\n• `.connect 254 110 442 027 [botID]`  (pair by phone)\n• If botID is omitted, one is auto-generated.");
};