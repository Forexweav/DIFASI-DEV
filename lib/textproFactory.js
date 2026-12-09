'use strict';

const {
  fetchTextPro
} = require("./textpro");
module.exports = function makeTextProCommand(_0x480060, _0x251372 = "🎨", _0x5638e9 = null, _0x2d6c0 = {}) {
  const _0x22db77 = _0x5638e9 || _0x480060.charAt(0).toUpperCase() + _0x480060.slice(1);
  const _0x165fba = _0x2d6c0.maxLength || 100;
  const _0x5bbe90 = _0x2d6c0.caption || ((_0x286ac1, _0x648117) => _0x648117 + " *" + _0x286ac1 + "*");
  return async function _0x46c077(_0x25128b) {
    const {
      sock: _0x3625cb,
      msg: _0x518ed6,
      jid: _0x5a56a6,
      reply: _0x2fc194,
      react: _0x20ab94,
      args = [],
      prefix: _0x37c461,
      command: _0x20513f
    } = _0x25128b;
    const _0x96cef2 = _0x37c461 === "none" || _0x37c461 === "" || _0x37c461 == null ? "" : _0x37c461;
    const _0x6538a3 = "" + _0x96cef2 + _0x20513f;
    const _0x2822e4 = args.join(" ").trim();
    if (!_0x2822e4) {
      return _0x2fc194(_0x251372 + " *" + _0x22db77 + "*\n\nUsage: `" + _0x6538a3 + " <text>`\nExample: `" + _0x6538a3 + " Mr Blue`");
    }
    if (_0x2822e4.length > _0x165fba) {
      return _0x2fc194("❌ Text is too long. Keep it under " + _0x165fba + " characters.");
    }
    await _0x20ab94("⏳");
    try {
      const _0x4fb68b = await fetchTextPro(_0x480060, _0x2822e4, {
        timeout: _0x2d6c0.timeout,
        params: _0x2d6c0.params
      });
      if (!_0x4fb68b || _0x4fb68b.length < 100) {
        throw new Error("Downloaded image is empty or too small");
      }
      await _0x3625cb.sendMessage(_0x5a56a6, {
        image: _0x4fb68b,
        caption: _0x5bbe90(_0x2822e4, _0x251372)
      }, {
        quoted: _0x518ed6
      });
      await _0x20ab94("✅");
      setTimeout(() => {
        _0x3625cb.sendMessage(_0x5a56a6, {
          react: {
            text: "",
            key: _0x518ed6.key
          }
        }).catch(() => {});
      }, 3000);
    } catch (_0x37c06d) {
      console.error("[TEXTPRO:" + _0x480060 + "]", _0x37c06d.message);
      await _0x20ab94("❌");
      let _0x130e0a = _0x37c06d.message;
      if (_0x37c06d.code === "ECONNABORTED" || /timeout/i.test(_0x37c06d.message)) {
        _0x130e0a = "The API took too long to respond.";
      } else if (_0x37c06d.response?.status === 429) {
        _0x130e0a = "Rate limit hit. Wait a minute.";
      } else if (_0x37c06d.response?.status >= 500) {
        _0x130e0a = "The image server is down.";
      }
      return _0x2fc194("❌ Failed to generate *" + _0x22db77 + "* image.\n\n_" + _0x130e0a + "_");
    }
  };
};