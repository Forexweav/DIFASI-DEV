'use strict';

const axios = require("axios");
const config = require("../config");
const defaults = require("../defaults");
const API_URL = "https://apix.wolvarex.com/api/ai/gemini";
const API_KEY = "wxa_f_2a17b79830";
const AI_MAP = {
  deepseek: {
    name: "DeepSeek AI",
    emoji: "🐋"
  },
  mistral: {
    name: "Mistral AI",
    emoji: "🌪️"
  },
  blackbox: {
    name: "Blackbox AI",
    emoji: "⬛"
  },
  copilot: {
    name: "GitHub Copilot",
    emoji: "🚁"
  },
  qwen: {
    name: "Qwen AI",
    emoji: "🧠"
  },
  perplexity: {
    name: "Perplexity AI",
    emoji: "🔍"
  },
  bard: {
    name: "Google Bard",
    emoji: "🎭"
  },
  vinci: {
    name: "DaVinci AI",
    emoji: "🎨"
  },
  cincinnati: {
    name: "Cincinnati AI",
    emoji: "🌰"
  }
};
module.exports = async _0xb069c1 => {
  const {
    sock: _0x1f01da,
    msg: _0x38294a,
    jid: _0x4ccbb1,
    args: _0x1960bb,
    reply: _0x3215f4,
    react: _0x19d66e,
    prefix: _0x539955,
    command: _0x21e4c3
  } = _0xb069c1;
  const _0x661058 = _0x539955 === "none" || _0x539955 === "" || _0x539955 == null ? "" : _0x539955;
  const _0x4ccd45 = "" + _0x661058 + _0x21e4c3;
  const _0x499907 = _0x1960bb.join(" ").trim();
  const _0x50ef90 = AI_MAP[_0x21e4c3.toLowerCase()] || AI_MAP.deepseek;
  if (!_0x499907) {
    return _0x3215f4(_0x50ef90.emoji + " *" + _0x50ef90.name + "*\n\n" + ("Usage: `" + _0x4ccd45 + " <your question>`\n") + ("Example: `" + _0x4ccd45 + " What is the capital of France?`"));
  }
  await _0x19d66e("🧠");
  await _0x1f01da.sendPresenceUpdate("composing", _0x4ccbb1);
  try {
    const {
      data: _0x5eb963
    } = await axios.get(API_URL, {
      params: {
        q: _0x499907,
        key: API_KEY
      },
      timeout: 30000,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      }
    });
    await _0x1f01da.sendPresenceUpdate("paused", _0x4ccbb1);
    if (!_0x5eb963 || !_0x5eb963.status || !_0x5eb963.result) {
      throw new Error("The AI returned an empty response.");
    }
    const _0x20659a = config.botName || defaults.botName || "DIFASI BOT";
    const _0x4f1cf6 = "\n\n> *Powered By " + _0x20659a + "* 🤖";
    await _0x19d66e("✅");
    setTimeout(() => {
      _0x1f01da.sendMessage(_0x4ccbb1, {
        react: {
          text: "",
          key: _0x38294a.key
        }
      }).catch(() => {});
    }, 3000);
    return _0x3215f4(_0x50ef90.emoji + " *" + _0x50ef90.name + "*:\n\n" + _0x5eb963.result + _0x4f1cf6);
  } catch (_0x2c392e) {
    await _0x1f01da.sendPresenceUpdate("paused", _0x4ccbb1);
    console.error("[AI_" + _0x21e4c3.toUpperCase() + "]", _0x2c392e.message);
    await _0x19d66e("❌");
    return _0x3215f4("❌ *" + _0x50ef90.name + " Error*\n_" + _0x2c392e.message + "_");
  }
};