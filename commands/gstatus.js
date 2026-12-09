'use strict';

const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const STATUS_BG = "#1E90FF";
module.exports = async _0xcbc4 => {
  const {
    sock: _0x45b358,
    msg: _0x46f013,
    jid: _0x4c0e14,
    fromGroup: _0x5d913e,
    reply: _0x4b5083,
    args: _0x9855cf,
    react: _0x379b42,
    isSudo: _0x176738
  } = _0xcbc4;
  if (!_0x176738) {
    return _0x4b5083("❌ Only sudo/owner can use this command.");
  }
  let _0x567ba7 = _0x5d913e ? _0x4c0e14 : null;
  let _0x2cad7f = [..._0x9855cf];
  if (_0x9855cf.length > 0 && /^\d{10,}@g\.us$/.test(_0x9855cf[0])) {
    _0x567ba7 = _0x9855cf[0];
    _0x2cad7f = _0x9855cf.slice(1);
  }
  if (!_0x567ba7 || !_0x567ba7.endsWith("@g.us")) {
    if (_0x5d913e) {
      return _0x4b5083("📢 *GStatus*\n\nTarget a group with `.gstatus [groupJid] [caption]`\nExample: `.gstatus 120363…@g.us Hello`\n\n_Cross‑group status scoping is supported._Reply to media or provide text to post a status scoped to this group.\n\n• `.gstatus [caption]` — scoped text status\n• Reply to image/video/audio/sticker + `.gstatus [caption]`\n• `.gstatus [groupJid] [caption]` — target another group\n\n_Visible only to members of the target group._Provide a valid group JID + reply to media or provide text to post a scoped status.\n\n• `.gstatus [groupJid] [caption]` — scoped text status\n_Get group JIDs with `.alljid`_");
    } else {
      return _0x4b5083("❌ A valid group JID is required to post a scoped status.\n\n• `.gstatus [groupJid] [caption]` — post scoped text status\n• Reply to media + `.gstatus [groupJid] [caption]`\n\n💡 Get your group JIDs with `.alljid`");
    }
  }
  const _0x326ffa = _0x2cad7f.join(" ").trim();
  console.log("[GSTATUS] Target group: " + _0x567ba7);
  let _0x5bf652 = [];
  try {
    const _0x599fb9 = await _0x45b358.groupMetadata(_0x567ba7);
    _0x5bf652 = (_0x599fb9.participants || []).map(_0x5e5952 => _0x5e5952.id).filter(_0x401727 => _0x401727 !== _0x45b358.user?.id);
    if (_0x5bf652.length === 0) {
      throw new Error("No other members in group");
    }
    console.log("[GSTATUS] Scoping to " + _0x5bf652.length + " members");
  } catch (_0x2d0205) {
    return _0x4b5083("❌ Failed to fetch group: " + _0x2d0205.message);
  }
  const _0x2ce297 = _0x46f013.message?.extendedTextMessage?.contextInfo || _0x46f013.message?.imageMessage?.contextInfo || _0x46f013.message?.videoMessage?.contextInfo || _0x46f013.message?.audioMessage?.contextInfo || _0x46f013.message?.stickerMessage?.contextInfo || _0x46f013.message?.documentMessage?.contextInfo;
  const _0x354f78 = _0x2ce297?.quotedMessage;
  const _0x390de2 = !!_0x354f78;
  if (!_0x390de2 && !_0x326ffa) {
    if (_0x5d913e) {
      return _0x4b5083("📢 *GStatus*\n\nTarget a group with `.gstatus [groupJid] [caption]`\nExample: `.gstatus 120363…@g.us Hello`\n\n_Cross‑group status scoping is supported._Reply to media or provide text to post a status scoped to this group.\n\n• `.gstatus [caption]` — scoped text status\n• Reply to image/video/audio/sticker + `.gstatus [caption]`\n• `.gstatus [groupJid] [caption]` — target another group\n\n_Visible only to members of the target group._Provide a valid group JID + reply to media or provide text to post a scoped status.\n\n• `.gstatus [groupJid] [caption]` — scoped text status\n_Get group JIDs with `.alljid`_");
    } else {
      return _0x4b5083("📢 *GStatus*\n\nTarget a group with `.gstatus [groupJid] [caption]`\nExample: `.gstatus 120363…@g.us Hello`\n\n_Cross‑group status scoping is supported._Reply to media or provide text to post a status scoped to this group.\n\n• `.gstatus [caption]` — scoped text status\n• Reply to image/video/audio/sticker + `.gstatus [caption]`\n• `.gstatus [groupJid] [caption]` — target another group\n\n_Visible only to members of the target group._Provide a valid group JID + reply to media or provide text to post a scoped status.\n\n• `.gstatus [groupJid] [caption]` — scoped text status\n_Get group JIDs with `.alljid`_");
    }
  }
  await _0x379b42("⏳");
  if (!_0x390de2 && _0x326ffa) {
    try {
      await _0x45b358.sendMessage("status@broadcast", {
        text: _0x326ffa,
        backgroundColor: STATUS_BG,
        font: 2,
        statusJidList: _0x5bf652,
        broadcast: true
      });
    } catch (_0x546664) {
      await _0x379b42("❌");
      return _0x4b5083("❌ Failed to post scoped status: " + _0x546664.message);
    }
    await _0x379b42("✅");
    setTimeout(() => _0x45b358.sendMessage(_0x4c0e14, {
      react: {
        text: "",
        key: _0x46f013.key
      }
    }).catch(() => {}), 3000);
    return _0x4b5083("✅ Scoped status posted successfully.");
  }
  const _0x1f16a2 = Object.keys(_0x354f78)[0] || "";
  console.log("[GSTATUS] Quoted type: " + _0x1f16a2);
  let _0x921307;
  try {
    _0x921307 = await downloadMediaMessage({
      key: {
        remoteJid: _0x2ce297.participant || _0x4c0e14,
        id: _0x2ce297.stanzaId,
        fromMe: false
      },
      message: _0x354f78
    }, "buffer", {}, {
      logger: _0x45b358.logger || console,
      reuploadRequest: _0x45b358.updateMediaMessage
    });
  } catch (_0x56c3b5) {
    console.error("[GSTATUS] Download failed:", _0x56c3b5.message);
    await _0x379b42("❌");
    return _0x4b5083("❌ Failed to download quoted media: " + _0x56c3b5.message);
  }
  if (!_0x921307 || _0x921307.length === 0) {
    await _0x379b42("❌");
    return _0x4b5083("❌ Downloaded media buffer is empty.");
  }
  console.log("[GSTATUS] Buffer: " + _0x921307.length + " bytes, type: " + _0x1f16a2);
  try {
    const _0x3b2a20 = _0x326ffa || "_DIFASI BOT is On Fire 🔥_";
    if (/image/i.test(_0x1f16a2)) {
      await _0x45b358.sendMessage("status@broadcast", {
        image: _0x921307,
        caption: _0x3b2a20,
        statusJidList: _0x5bf652,
        broadcast: true
      });
    } else if (/video/i.test(_0x1f16a2)) {
      await _0x45b358.sendMessage("status@broadcast", {
        video: _0x921307,
        caption: _0x3b2a20,
        statusJidList: _0x5bf652,
        broadcast: true
      });
    } else if (/audio/i.test(_0x1f16a2)) {
      await _0x45b358.sendMessage("status@broadcast", {
        audio: _0x921307,
        ptt: true,
        statusJidList: _0x5bf652,
        broadcast: true
      });
    } else if (/sticker/i.test(_0x1f16a2)) {
      await _0x45b358.sendMessage("status@broadcast", {
        sticker: _0x921307,
        statusJidList: _0x5bf652,
        broadcast: true
      });
    } else if (/document/i.test(_0x1f16a2)) {
      await _0x45b358.sendMessage("status@broadcast", {
        document: _0x921307,
        mimetype: _0x354f78.documentMessage?.mimetype || "application/octet-stream",
        fileName: _0x354f78.documentMessage?.fileName || "file",
        caption: _0x3b2a20,
        statusJidList: _0x5bf652,
        broadcast: true
      });
    } else {
      await _0x379b42("❌");
      return _0x4b5083("❌ Unsupported media type: `" + _0x1f16a2 + "`");
    }
  } catch (_0xd25af) {
    console.error("[GSTATUS] Send failed for " + _0x567ba7 + ":", _0xd25af.message);
    await _0x379b42("❌");
    return _0x4b5083("❌ Scoped status push failed: " + _0xd25af.message);
  }
  await _0x379b42("✅");
  setTimeout(() => _0x45b358.sendMessage(_0x4c0e14, {
    react: {
      text: "",
      key: _0x46f013.key
    }
  }).catch(() => {}), 3000);
  return _0x4b5083("✅ Scoped status posted successfully.");
};