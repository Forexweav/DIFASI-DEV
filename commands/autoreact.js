'use strict';

const reactEngine = require("../functions/reactEngine");
const SCOPE_ALIASES = {
  gc: "groups",
  group: "groups",
  groups: "groups",
  dm: "dms",
  dms: "dms",
  all: "all",
  off: "off"
};
module.exports = async _0x8b21b5 => {
  const {
    reply: _0x2194f6,
    args: _0x4aa622,
    jid: _0x526f00,
    isOwner: _0x27edd3,
    isSudo: _0x4add79
  } = _0x8b21b5;
  if (!_0x27edd3 && !_0x4add79) {
    return _0x2194f6("❌ *Owner/Sudo only*");
  }
  const _0x41a072 = (_0x4aa622[0] || "").toLowerCase();
  const _0x57a6e5 = _0x4aa622.slice(1);
  if (SCOPE_ALIASES[_0x41a072]) {
    const _0x4b3688 = SCOPE_ALIASES[_0x41a072];
    reactEngine.setMode(_0x4b3688);
    const _0x45f55b = {
      off: "Auto-react disabled",
      dms: "Reacting in DMs only",
      groups: "Reacting in groups only",
      all: "Reacting everywhere"
    };
    return _0x2194f6("✅ " + _0x45f55b[_0x4b3688]);
  }
  if (_0x41a072 === "custom") {
    const _0x2a3380 = _0x57a6e5.join(" ").trim();
    if (!_0x2a3380) {
      return _0x2194f6("❌ Provide emojis: .autoreact custom 😂 🔥 🗿");
    }
    const _0x324814 = reactEngine.extractEmojis(_0x2a3380);
    const {
      valid: _0x1656bc,
      invalid: _0x2eaf90
    } = reactEngine.validateEmojis(_0x324814);
    if (!_0x1656bc.length) {
      return _0x2194f6("❌ No valid emojis found in your input.");
    }
    if (_0x2eaf90.length) {
      return _0x2194f6("❌ Invalid emojis ignored: " + _0x2eaf90.join(" "));
    }
    reactEngine.setGlobalEmojis(_0x1656bc);
    return _0x2194f6("✅ Global pool set (" + _0x1656bc.length + " emojis)");
  }
  if (_0x41a072 === "add") {
    const _0x667df0 = _0x57a6e5[0] && _0x57a6e5[0].includes("@") ? _0x57a6e5[0] : _0x526f00;
    const _0x1a119a = reactEngine.addCustomChat(_0x667df0);
    if (!_0x1a119a) {
      return _0x2194f6("⚠️ Chat already in custom list");
    }
    return _0x2194f6("✅ Chat added to auto-react list");
  }
  if (_0x41a072 === "rem" || _0x41a072 === "remove") {
    const _0x46387b = _0x57a6e5[0] && _0x57a6e5[0].includes("@") ? _0x57a6e5[0] : _0x526f00;
    const _0x3a1841 = reactEngine.removeCustomChat(_0x46387b);
    if (!_0x3a1841) {
      return _0x2194f6("⚠️ Chat not in custom list");
    }
    return _0x2194f6("✅ Chat removed from auto-react list");
  }
  if (_0x41a072 === "list") {
    const _0x16d77 = reactEngine.listCustomChats();
    if (!_0x16d77.length) {
      return _0x2194f6("No custom chats");
    }
    return _0x2194f6(_0x16d77.map((_0x273de9, _0x33959a) => _0x33959a + 1 + ". " + _0x273de9).join("\n"));
  }
  if (_0x41a072 === "clear") {
    reactEngine.clearCustomChats();
    return _0x2194f6("✅ Custom chats cleared");
  }
  if (_0x41a072 === "on") {
    if (!reactEngine.listCustomChats().includes(_0x526f00)) {
      return _0x2194f6("❌ This chat is not in custom list. Use .autoreact add first.");
    }
    const _0x3b7687 = _0x57a6e5.join(" ").trim();
    if (!_0x3b7687) {
      return _0x2194f6("❌ Provide emojis: .autoreact on 😂 🔥");
    }
    const _0x4d87c7 = reactEngine.extractEmojis(_0x3b7687);
    const {
      valid: _0x2c58ae,
      invalid: _0x9b7777
    } = reactEngine.validateEmojis(_0x4d87c7);
    if (!_0x2c58ae.length) {
      return _0x2194f6("❌ No valid emojis found.");
    }
    if (_0x9b7777.length) {
      return _0x2194f6("❌ Invalid emojis ignored: " + _0x9b7777.join(" "));
    }
    const _0x23b719 = reactEngine.setChatEmojis(_0x526f00, _0x2c58ae);
    if (!_0x23b719) {
      return _0x2194f6("❌ Failed to set emojis for this chat");
    }
    return _0x2194f6("✅ Custom emojis set for this chat (" + _0x2c58ae.length + ")");
  }
  if (_0x41a072 === "reset") {
    reactEngine.resetChatEmojis();
    return _0x2194f6("✅ Custom chat emojis reset to default pool");
  }
  const _0x294528 = reactEngine.getState();
  return _0x2194f6("Mode: " + _0x294528.mode + "\n" + ("Custom chats: " + _0x294528.customChats.length + "\n") + ("Global emojis: " + (_0x294528.globalEmojis.length || "default blob") + "\n\n") + "Usage:\noff | dms | groups | all\ncustom 😂 🔥 🗿 → Set the global emoji pool\nadd [jid] → Add a chat to the custom list\nrem [jid] → Remove a chat from the custom list\nlist → Show custom chats\nclear → Clear all custom chats\non 😂 🔥 → Set emojis for this custom chat\nreset → Reset custom chat emojis to default pool");
};