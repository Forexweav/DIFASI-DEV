'use strict';

const axios = require("axios");
const API_BASE = "https://api.princetechn.com/api/tools/tinyurl";
const API_KEY = "prince";
const TIMEOUT = 15000;
module.exports = async _0x224d2e => {
  const {
    sock: _0x325faa,
    msg: _0x252c1a,
    jid: _0x4c8859,
    args: _0x48534a,
    reply: _0x16ebe4,
    react: _0x3d8e5d,
    prefix: _0x2e410a,
    command: _0x5175b4
  } = _0x224d2e;
  const _0x23b54c = _0x2e410a === "none" || _0x2e410a === "" || _0x2e410a == null ? "" : _0x2e410a;
  const _0x9e58fb = "" + _0x23b54c + _0x5175b4;
  const _0x5fc0f8 = _0x48534a.join(" ").trim();
  if (!_0x5fc0f8) {
    return _0x16ebe4("🔗 *TinyURL Shortener*\n\n" + ("Usage: `" + _0x9e58fb + " <url>`\n") + ("Example: `" + _0x9e58fb + " https://example.com/very/long/link`"));
  }
  if (!/^https?:\/\/.+/i.test(_0x5fc0f8)) {
    return _0x16ebe4("❌ Please provide a valid URL starting with `http://` or `https://`.");
  }
  await _0x3d8e5d("⏳");
  try {
    const {
      data: _0x43800a
    } = await axios.get(API_BASE, {
      params: {
        apikey: API_KEY,
        url: _0x5fc0f8
      },
      timeout: TIMEOUT,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "application/json, text/plain, */*"
      }
    });
    if (_0x43800a?.success && _0x43800a?.result) {
      await _0x3d8e5d("✅");
      setTimeout(() => {
        _0x325faa.sendMessage(_0x4c8859, {
          react: {
            text: "",
            key: _0x252c1a.key
          }
        }).catch(() => {});
      }, 3000);
      return _0x16ebe4("🔗 *TinyURL Created*\n\n" + ("*Original:* " + _0x5fc0f8 + "\n") + ("*Shortened:* " + _0x43800a.result));
    }
    throw new Error(_0x43800a?.message || "API returned an unexpected response");
  } catch (_0x39eefb) {
    console.error("[TINYURL]", _0x39eefb.message);
    await _0x3d8e5d("❌");
    let _0x49b909 = _0x39eefb.message;
    if (_0x39eefb.code === "ECONNABORTED") {
      _0x49b909 = "The API took too long to respond. Try again.";
    } else if (_0x39eefb.response?.status === 429) {
      _0x49b909 = "Rate limit hit. Wait a moment.";
    } else if (_0x39eefb.response?.status >= 500) {
      _0x49b909 = "The shortening service is currently down.";
    }
    return _0x16ebe4("❌ Failed to shorten URL.\n\n_" + _0x49b909 + "_");
  }
};