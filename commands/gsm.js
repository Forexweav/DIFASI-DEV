'use strict';

const https = require("https");
const fetchJson = _0x531410 => {
  return new Promise((_0x2ea4f5, _0x32abe0) => {
    https.get(_0x531410, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    }, _0x1f0eec => {
      let _0x436c59 = "";
      _0x1f0eec.on("data", _0x21b377 => {
        _0x436c59 += _0x21b377;
      });
      _0x1f0eec.on("end", () => {
        try {
          _0x2ea4f5(JSON.parse(_0x436c59));
        } catch (_0xd16658) {
          _0x32abe0(_0xd16658);
        }
      });
    }).on("error", _0x32abe0);
  });
};
const getSectionEmoji = _0x12e4f5 => {
  const _0x5b5e5d = {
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
  return _0x5b5e5d[_0x12e4f5] || "📌";
};
const formatQuickSpecs = (_0x4ee458 = []) => {
  if (!Array.isArray(_0x4ee458) || !_0x4ee458.length) {
    return "";
  }
  return _0x4ee458.slice(0, 5).map(_0x2c8eec => "• " + _0x2c8eec).join("\n");
};
const formatSpecs = (_0x4a0808 = []) => {
  const _0x162cdb = [];
  for (const _0x3f875e of _0x4a0808) {
    if (!_0x3f875e?.category || !Array.isArray(_0x3f875e.items)) {
      continue;
    }
    const _0x17afde = getSectionEmoji(_0x3f875e.category);
    _0x162cdb.push(_0x17afde + " " + _0x3f875e.category);
    for (const _0x4eaf2e of _0x3f875e.items) {
      if (!_0x4eaf2e?.label || !_0x4eaf2e?.value) {
        continue;
      }
      _0x162cdb.push("• " + _0x4eaf2e.label + ": " + _0x4eaf2e.value);
    }
    _0x162cdb.push("");
  }
  return _0x162cdb.join("\n").trim();
};
module.exports = async _0x4ece34 => {
  const {
    sock: _0x3c96f4,
    jid: _0x79feda,
    msg: _0x31c9ef,
    args: _0x5b1701,
    reply: _0xd0e399
  } = _0x4ece34;
  const _0x58da85 = _0x5b1701.join(" ").trim();
  if (!_0x58da85) {
    return _0xd0e399("📱 GSM Command\n\nUsage:\n.gsm <phone name>\n\nExample:\n.gsm iPhone 15 Pro Max");
  }
  const _0x1a404e = "https://eliteprotech-apis.zone.id/gsmarena?q=" + encodeURIComponent(_0x58da85);
  let _0x59f7f9;
  try {
    _0x59f7f9 = await fetchJson(_0x1a404e);
  } catch (_0x55275a) {
    console.error("[GSM] API Error:", _0x55275a);
    return _0xd0e399("❌ Failed to fetch GSM data");
  }
  if (!_0x59f7f9?.status || !_0x59f7f9?.result) {
    return _0xd0e399("❌ Device not found");
  }
  const _0x5dba4b = _0x59f7f9.result;
  const _0x435c72 = _0x5dba4b.name || _0x58da85;
  const _0x21308a = _0x5dba4b.image;
  const _0x1e15f6 = _0x5dba4b.url || _0x1a404e;
  const _0x241da9 = formatQuickSpecs(_0x5dba4b.quickSpecs);
  const _0xdf981 = formatSpecs(_0x5dba4b.specs);
  const _0x395e5d = "📱 " + _0x435c72 + "\n\n" + (_0x241da9 || "• No quick specs available");
  try {
    if (_0x21308a) {
      await _0x3c96f4.sendMessage(_0x79feda, {
        image: {
          url: _0x21308a
        },
        caption: _0x395e5d
      }, {
        quoted: _0x31c9ef
      });
    }
  } catch (_0x2ce3bc) {
    console.error("[GSM] Image Send Error:", _0x2ce3bc);
  }
  const _0x9eb734 = "📱 " + _0x435c72 + "\n\n" + ("🔗 Source:\n" + _0x1e15f6 + "\n\n") + (_0x241da9 ? "⚡ Quick Specs\n" + _0x241da9 + "\n\n" : "") + (_0xdf981 ? "📋 Full Specs\n\n" + _0xdf981 + "\n\n" : "") + "✅ Done";
  return _0x3c96f4.sendMessage(_0x79feda, {
    text: _0x9eb734
  }, {
    quoted: _0x31c9ef
  });
};