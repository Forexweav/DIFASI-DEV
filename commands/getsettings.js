const config = require("../config");
const defaults = require("../defaults");
const {
  getGroupSettings,
  isBotAdmin
} = require("../lib/utils");
const tog = _0x51866d => {
  if (_0x51866d === "on" || _0x51866d === "true" || _0x51866d === true) {
    return "✅ ON";
  }
  if (_0x51866d === "off" || _0x51866d === "false" || _0x51866d === false || _0x51866d == null) {
    return "❌ OFF";
  }
  return String(_0x51866d).toUpperCase();
};
const scopeDisplay = _0x518fa5 => {
  if (!_0x518fa5 || _0x518fa5 === "off" || _0x518fa5 === false) {
    return "❌ OFF";
  }
  if (_0x518fa5 === true || _0x518fa5 === "all") {
    return "✅ ALL";
  }
  if (_0x518fa5 === "groups") {
    return "👥 GROUPS";
  }
  if (_0x518fa5 === "dms") {
    return "💬 DMS";
  }
  if (_0x518fa5 === "contacts") {
    return "📇 CONTACTS";
  }
  if (_0x518fa5 === "numbers") {
    return "🔢 NUMBERS";
  }
  if (_0x518fa5 === "group") {
    return "👥 GROUP";
  }
  if (_0x518fa5 === "chat") {
    return "💬 CHAT";
  }
  if (_0x518fa5 === "private") {
    return "🔒 PRIVATE";
  }
  return String(_0x518fa5).toUpperCase();
};
const presenceMode = () => {
  const _0x330d4f = config.autoRecordType ?? defaults.autoRecordType ?? "off";
  const _0x6bfa02 = config.autoRecord ?? defaults.autoRecord ?? "off";
  const _0x323f4f = config.autoType ?? defaults.autoType ?? "off";
  if (_0x330d4f && _0x330d4f !== "off" && _0x330d4f !== false) {
    return "🔀 RecordType — " + scopeDisplay(_0x330d4f);
  }
  if (_0x6bfa02 && _0x6bfa02 !== "off" && _0x6bfa02 !== false) {
    return "🎙️ Record — " + scopeDisplay(_0x6bfa02);
  }
  if (_0x323f4f && _0x323f4f !== "off" && _0x323f4f !== false) {
    return "⌨️ Type — " + scopeDisplay(_0x323f4f);
  }
  return "❌ OFF";
};
module.exports = async _0x3cc72a => {
  const {
    reply: _0x28a58c,
    sock: _0x517ac8,
    jid: _0x4ee9ba,
    fromGroup: _0x4323a3,
    isSudo: _0x5e07de
  } = _0x3cc72a;
  if (!_0x5e07de) {
    return _0x28a58c("❌ Only sudo/owner can use this command!");
  }
  const _0x1af423 = config.prefix || defaults.prefix;
  const _0x22543a = config.botName || defaults.botName;
  const _0x1c9630 = config.ownerNumber || defaults.ownerNumber || "unknown";
  const _0x5219f5 = config.autoReactCustom ?? defaults.autoReactCustom ?? [];
  const _0x25bc67 = config.autoSaveStatus ?? defaults.autoSaveStatus ?? "off";
  const _0x1e0aad = config.defaultTimezone ?? defaults.defaultTimezone ?? "Africa/Nairobi";
  const _0x37364a = config.antiViewOnce ?? defaults.antiViewOnce ?? "off";
  const _0x3a968d = config.groupevents ?? defaults.groupevents ?? "on";
  const _0x3bd86a = config.anticall ?? defaults.anticall ?? {};
  const _0x14cfe9 = _0x3bd86a.enabled === true;
  let _0x4be96f = "Not a group";
  if (_0x4323a3) {
    try {
      _0x4be96f = (await isBotAdmin(_0x517ac8, _0x4ee9ba)) ? "✅ Admin" : "❌ Not Admin";
    } catch (_0x520d78) {
      _0x4be96f = "❌ Not Admin";
    }
  }
  let _0x4b1eb9 = "_Use inside a group to see group settings_";
  if (_0x4323a3) {
    const _0xda4348 = getGroupSettings(_0x4ee9ba) || {};
    const _0x261d03 = [{
      name: "Anti Link",
      key: "antilink"
    }, {
      name: "Anti Spam",
      key: "antispam"
    }, {
      name: "Anti Sticker",
      key: "antisticker"
    }, {
      name: "Anti Photo",
      key: "antiphoto"
    }, {
      name: "Anti Video",
      key: "antivideo"
    }, {
      name: "Anti Document",
      key: "antidocument"
    }, {
      name: "Anti Location",
      key: "antilocation"
    }, {
      name: "Anti VoiceNote",
      key: "antivn"
    }, {
      name: "Anti GIF",
      key: "antigif"
    }, {
      name: "Anti Word",
      key: "antiword"
    }, {
      name: "Anti Media",
      key: "antimedia"
    }, {
      name: "Anti Badword",
      key: "antibadword"
    }, {
      name: "Anti Tag Admin",
      key: "antitagadmin"
    }, {
      name: "Anti Group Link",
      key: "antilinkgc"
    }, {
      name: "Anti Forward",
      key: "antiforward"
    }, {
      name: "Anti Contact",
      key: "anticontact"
    }, {
      name: "Anti Channel",
      key: "antichannel"
    }, {
      name: "Anti Tag Member",
      key: "antitagmem"
    }, {
      name: "Anti GroupStatus",
      key: "antigroupstatus"
    }, {
      name: "Anti GroupMention",
      key: "antigroupmention"
    }, {
      name: "Welcome",
      key: "welcome"
    }, {
      name: "Goodbye",
      key: "goodbye"
    }];
    const _0x1ec4d4 = [];
    for (const _0x103d6d of _0x261d03) {
      const _0x5b68d3 = _0xda4348[_0x103d6d.key];
      if (_0x5b68d3) {
        const _0xa38d41 = _0xda4348[_0x103d6d.key + "Action"];
        const _0x20c463 = _0xa38d41 ? " — " + _0xa38d41.toUpperCase() : "";
        _0x1ec4d4.push(("• " + _0x103d6d.name + ":").padEnd(22) + ("✅ ON" + _0x20c463));
      }
    }
    _0x4b1eb9 = _0x1ec4d4.length ? _0x1ec4d4.join("\n") : "_No enforcers active in this group_";
  }
  await _0x28a58c("⚙️ *GET SETTINGS*\n\n🤖 *Bot:* " + _0x22543a + "\n🔑 *Prefix:* " + _0x1af423 + "\n👑 *Owner:* +" + _0x1c9630 + "\n📡 *Mode:* " + (config.mode || defaults.mode).toUpperCase() + "\n🌐 *Online:* " + (config.alwaysOnline ?? defaults.alwaysOnline ? "✅ Always Online" : "⏱️ Real Last Seen") + "\n🕐 *Timezone:* " + _0x1e0aad + "\n\n📖 *Auto Read:*       " + scopeDisplay(config.autoRead ?? defaults.autoRead) + "\n❤️ *Auto React:*      " + scopeDisplay(config.autoReact ?? defaults.autoReact) + "\n" + (_0x5219f5.length ? "🎨 *React Custom:*    " + _0x5219f5.join(" ") + "\n" : "") + "🎭 *Presence Flex:*   " + presenceMode() + "\n👁️ *View Status:*     " + tog(config.autoViewStatus ?? defaults.autoViewStatus) + "\n❤️ *React Status:*    " + tog(config.autoReactStatus ?? defaults.autoReactStatus) + "\n💾 *Save Status:*     " + scopeDisplay(_0x25bc67) + "\n🤖 *Chatbot:*         " + tog(config.chatbot ?? defaults.chatbot) + " (" + (config.chatbotMode || defaults.chatbotMode || "off").toUpperCase() + ")\n📵 *Anti Call:*       " + tog(_0x14cfe9) + "\n\n🛡️ *Privacy*\n• Anti Delete:        " + scopeDisplay(config.antidelete ?? defaults.antidelete) + "\n• Anti Delete Status: " + tog(config.antideleteStatus ?? defaults.antideleteStatus) + "\n• Anti Edit:          " + tog(config.antiedit ?? defaults.antiedit) + "\n• Anti ViewOnce:      " + scopeDisplay(_0x37364a) + "\n\n⚙️ *Group Events:*    " + tog(_0x3a968d) + "\n🛡️ *Bot Admin (here):* " + _0x4be96f + "\n\n🏘️ *Active Group Enforcers:*\n" + _0x4b1eb9 + "\n\n> _DIFASI BOT_");
};