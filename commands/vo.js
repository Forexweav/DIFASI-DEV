const fs = require("fs");
const path = require("path");
const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const {
  jidToNum
} = require("../lib/utils");
const getConfig = () => {
  try {
    const _0x543e09 = path.join(__dirname, "..", "data", "config.json");
    const _0x423c25 = fs.readFileSync(_0x543e09, "utf8");
    return JSON.parse(_0x423c25);
  } catch {
    return {};
  }
};
const getBotName = () => {
  const _0x578c2c = getConfig();
  return _0x578c2c.botName && String(_0x578c2c.botName).trim() || "DIFASI BOT";
};
const getOwner = () => {
  const _0x5a19f5 = getConfig();
  return _0x5a19f5.ownerNumber && String(_0x5a19f5.ownerNumber).trim() || "";
};
const downloadVO = async (_0x185ade, _0x4eb472) => {
  const _0x1d53ed = await downloadContentFromMessage(_0x185ade, _0x4eb472);
  let _0x380656 = Buffer.from([]);
  for await (const _0x40af9a of _0x1d53ed) {
    _0x380656 = Buffer.concat([_0x380656, _0x40af9a]);
  }
  return _0x380656;
};
module.exports = async _0x2f7d39 => {
  const {
    reply: _0x48acd8,
    sock: _0x25b044,
    jid: _0x1a8a9a,
    msg: _0x2a294f,
    quoted: _0x7b93ed,
    command: _0x317bac,
    isSudo: _0x8023db,
    sender: _0x8958c6
  } = _0x2f7d39;
  if (!_0x8023db) {
    return _0x48acd8("❌ Only owner/sudo can use this command!");
  }
  if (!_0x7b93ed) {
    return _0x48acd8(_0x317bac === "vv2" ? "❌ Reply to a view-once message!\nUsage: .vv2 (reply to view-once)" : "❌ Reply to a view-once message!\nUsage: .vv (reply to view-once)");
  }
  const _0xdf29ee = _0x7b93ed.message;
  const _0xc6c6c5 = _0xdf29ee?.viewOnceMessage?.message || _0xdf29ee?.viewOnceMessageV2?.message || _0xdf29ee?.viewOnceMessageV2Extension?.message || _0xdf29ee;
  const _0x44fa74 = _0xc6c6c5?.imageMessage;
  const _0x1df738 = _0xc6c6c5?.videoMessage;
  const _0x3cb0a1 = _0xdf29ee?.viewOnceMessage || _0xdf29ee?.viewOnceMessageV2 || _0xdf29ee?.viewOnceMessageV2Extension || _0x44fa74?.viewOnce || _0x1df738?.viewOnce;
  if (!_0x3cb0a1) {
    return _0x48acd8("❌ The replied message is not a view-once message!");
  }
  if (_0x317bac === "vv") {
    await _0x48acd8("⏳ Revealing view-once...");
  }
  const _0x2c7c3c = getBotName();
  const _0x101d95 = getOwner() + "@s.whatsapp.net";
  const _0x1ddfb1 = _0x317bac === "vv2" ? _0x101d95 : _0x1a8a9a;
  try {
    if (_0x44fa74) {
      const _0x3aa731 = await downloadVO(_0x44fa74, "image");
      if (_0x317bac === "vv2") {
        await _0x25b044.sendMessage(_0x1ddfb1, {
          text: "VIEW ONCE FORWARDED\nFrom: +" + jidToNum(_0x8958c6) + "\nChat: " + _0x1a8a9a
        });
      }
      await _0x25b044.sendMessage(_0x1ddfb1, {
        image: _0x3aa731,
        caption: _0x44fa74.caption || "Powered by " + _0x2c7c3c + " 🔥",
        mimetype: "image/jpeg"
      }, {
        quoted: _0x317bac === "vv" ? _0x2a294f : undefined
      });
    } else if (_0x1df738) {
      const _0x4afed3 = await downloadVO(_0x1df738, "video");
      if (_0x317bac === "vv2") {
        await _0x25b044.sendMessage(_0x1ddfb1, {
          text: "VIEW ONCE FORWARDED\nFrom: +" + jidToNum(_0x8958c6) + "\n" + _0x1a8a9a
        });
      }
      await _0x25b044.sendMessage(_0x1ddfb1, {
        video: _0x4afed3,
        caption: _0x1df738.caption || "Powered by " + _0x2c7c3c + " 🔥",
        mimetype: "video/mp4"
      }, {
        quoted: _0x317bac === "vv" ? _0x2a294f : undefined
      });
    } else {
      await _0x48acd8("❌ Could not extract media from view-once message!");
    }
  } catch (_0x4f071f) {
    await _0x48acd8("❌ Failed to reveal: " + _0x4f071f.message);
  }
};