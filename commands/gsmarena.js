'use strict';

const https = require("https");
const fetchJson = _0x1a485d => {
  return new Promise((_0x2639d1, _0x4126bf) => {
    https.get(_0x1a485d, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    }, _0x551f69 => {
      let _0x32cecd = "";
      _0x551f69.on("data", _0xc34547 => {
        _0x32cecd += _0xc34547;
      });
      _0x551f69.on("end", () => {
        try {
          _0x2639d1(JSON.parse(_0x32cecd));
        } catch (_0x4e0778) {
          _0x4126bf(_0x4e0778);
        }
      });
    }).on("error", _0x4126bf);
  });
};
const getSectionEmoji = _0x157925 => {
  const _0x584b96 = {
    Display: "📱",
    Platform: "🧠",
    Memory: "💾",
    "Main Camera": "📷",
    Battery: "🔋",
    Sound: "🔊",
    Comms: "🌐",
    Features: "✨",
    Selfie: "🤳",
    Body: "🪶",
    Network: "📡"
  };
  return _0x584b96[_0x157925] || "📌";
};
const formatQuickSpecs = (_0x4c6a8e = []) => {
  if (!Array.isArray(_0x4c6a8e) || !_0x4c6a8e.length) {
    return "";
  }
  return _0x4c6a8e.slice(0, 5).map(_0x2bc025 => "• " + _0x2bc025).join("\n");
};
const formatSpecs = (_0x15d284 = []) => {
  const _0x13cfdf = [];
  for (const _0xb74dfd of _0x15d284) {
    if (!_0xb74dfd?.category || !Array.isArray(_0xb74dfd.items)) {
      continue;
    }
    const _0x18f602 = getSectionEmoji(_0xb74dfd.category);
    _0x13cfdf.push(_0x18f602 + " " + _0xb74dfd.category);
    for (const _0x544967 of _0xb74dfd.items) {
      if (!_0x544967?.label || !_0x544967?.value) {
        continue;
      }
      _0x13cfdf.push("• " + _0x544967.label + ": " + _0x544967.value);
    }
    _0x13cfdf.push("");
  }
  return _0x13cfdf.join("\n").trim();
};
module.exports = async _0x2a0042 => {
  const {
    sock: _0x5afa94,
    jid: _0x496915,
    msg: _0x2da189,
    args: _0x5045f4,
    reply: _0xaeb812
  } = _0x2a0042;
  const _0x19dbe1 = _0x5045f4.join(" ").trim();
  if (!_0x19dbe1) {
    return _0xaeb812("📱 GSMarena Command\n\nUsage:\n.gsmarena <phone name>\n\nExample:\n.gsmarena iPhone 15 Pro Max");
  }
  const _0x2ea614 = "https://eliteprotech-apis.zone.id/gsmarena?q=" + encodeURIComponent(_0x19dbe1);
  let _0x3db7d0;
  try {
    _0x3db7d0 = await fetchJson(_0x2ea614);
  } catch (_0x54ab39) {
    console.error("[GSM] API Error:", _0x54ab39);
    return _0xaeb812("❌ Failed to fetch GSM data");
  }
  if (!_0x3db7d0?.status || !_0x3db7d0?.result) {
    return _0xaeb812("❌ Device not found");
  }
  const _0x4113be = _0x3db7d0.result;
  const _0x3e2e4c = _0x4113be.name || _0x19dbe1;
  const _0x5d7d93 = _0x4113be.image;
  const _0x5df43f = _0x4113be.url || _0x2ea614;
  const _0x3651c9 = formatQuickSpecs(_0x4113be.quickSpecs);
  const _0x515a55 = formatSpecs(_0x4113be.specs);
  const _0x419f7a = "📱 " + _0x3e2e4c + "\n\n" + (_0x3651c9 || "• No quick specs available");
  try {
    if (_0x5d7d93) {
      await _0x5afa94.sendMessage(_0x496915, {
        image: {
          url: _0x5d7d93
        },
        caption: _0x419f7a
      }, {
        quoted: _0x2da189
      });
    }
  } catch (_0x315f56) {
    console.error("[GSM] Image Send Error:", _0x315f56);
  }
  const _0x230aec = "📱 " + _0x3e2e4c + "\n\n" + ("🔗 Source:\n" + _0x5df43f + "\n\n") + (_0x3651c9 ? "⚡ Quick Specs\n" + _0x3651c9 + "\n\n" : "") + (_0x515a55 ? "📋 Full Specs\n\n" + _0x515a55 + "\n\n" : "") + "✅ Done";
  return _0x5afa94.sendMessage(_0x496915, {
    text: _0x230aec
  }, {
    quoted: _0x2da189
  });
};