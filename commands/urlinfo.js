'use strict';

const {
  getLinkPreview
} = require("link-preview-js");
module.exports = async _0x5132cb => {
  const {
    args: _0x4e30c5,
    reply: _0x27ab28,
    react: _0x218fae,
    prefix: _0x432501,
    command: _0x1d8929,
    sock: _0x2b117d,
    jid: _0x43349b,
    msg: _0x240934
  } = _0x5132cb;
  const _0x4dee83 = _0x432501 === "none" || _0x432501 === "" || _0x432501 == null ? "" : _0x432501;
  const _0x532edc = "" + _0x4dee83 + _0x1d8929;
  const _0x5dad3a = _0x4e30c5[0];
  if (!_0x5dad3a || !_0x5dad3a.startsWith("http")) {
    return _0x27ab28("🔗 *URL Info*\n\nUsage: `" + _0x532edc + " <url>`\nExample: `" + _0x532edc + " https://github.com`");
  }
  await _0x218fae("🌐");
  try {
    const _0x56327b = await getLinkPreview(_0x5dad3a, {
      timeout: 10000,
      headers: {
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
      }
    });
    let _0x597279 = "🔗 *Link Preview*\n\n";
    if (_0x56327b.title) {
      _0x597279 += "📌 *Title:* " + _0x56327b.title + "\n";
    }
    if (_0x56327b.siteName) {
      _0x597279 += "🌐 *Site:* " + _0x56327b.siteName + "\n";
    }
    if (_0x56327b.description) {
      _0x597279 += "📝 *Description:* " + _0x56327b.description.slice(0, 200) + (_0x56327b.description.length > 200 ? "..." : "") + "\n";
    }
    if (_0x56327b.url) {
      _0x597279 += "🔗 *URL:* " + _0x56327b.url + "\n";
    }
    if (_0x56327b.images && _0x56327b.images.length > 0) {
      try {
        await _0x2b117d.sendMessage(_0x43349b, {
          image: {
            url: _0x56327b.images[0]
          },
          caption: _0x597279
        }, {
          quoted: _0x240934
        });
      } catch (_0x16dedc) {
        await _0x2b117d.sendMessage(_0x43349b, {
          text: _0x597279
        }, {
          quoted: _0x240934
        });
      }
    } else {
      await _0x2b117d.sendMessage(_0x43349b, {
        text: _0x597279
      }, {
        quoted: _0x240934
      });
    }
    await _0x218fae("✅");
  } catch (_0x28edf7) {
    console.error("[URLINFO]", _0x28edf7.message);
    await _0x218fae("❌");
    return _0x27ab28("❌ Could not fetch info for that link. It might be blocked or invalid.");
  }
};