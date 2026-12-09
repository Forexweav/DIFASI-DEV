const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
const {
  getStoredMessages
} = require("../lib/messageStore");
const {
  generateWAMessageFromContent,
  proto
} = require("@whiskeysockets/baileys");
const config = require("../config");
const defaults = require("../defaults");
const MAX_BULK = 100;
async function revokeGroupStatus(_0x5e45db, _0x27dcb9, _0x2c10e7) {
  const _0x177864 = {
    protocolMessage: {
      key: _0x2c10e7,
      type: proto.Message.ProtocolMessage.Type.REVOKE
    }
  };
  const _0x7b955d = generateWAMessageFromContent(_0x27dcb9, _0x177864, {
    userJid: _0x5e45db.user?.id
  });
  await _0x5e45db.relayMessage(_0x27dcb9, _0x7b955d.message, {
    messageId: _0x7b955d.key.id,
    additionalAttributes: {
      edit: _0x2c10e7.fromMe ? "7" : "8"
    },
    additionalNodes: [{
      tag: "meta",
      attrs: {
        is_group_status: "true",
        origin: "group_status"
      }
    }]
  });
}
module.exports = async _0x501c44 => {
  const {
    sock: _0x2b1805,
    msg: _0x9241ae,
    jid: _0xeff848,
    reply: _0x4d8757,
    quoted: _0x12a20a,
    args: _0x78b685,
    fromGroup: _0x130a5e,
    fromMe: _0x1bbe47,
    isSudo: _0x58f2a2,
    senderNum: _0x2dcba1,
    sender: _0x12232b,
    mentions: _0x30eec1,
    prefix: _0x2a8ff7
  } = _0x501c44;
  const _0x1c1b08 = (config.mode || defaults.mode || "public").toLowerCase();
  let _0x413b0d = _0x58f2a2;
  if (!_0x413b0d && _0x130a5e && _0x1c1b08 === "public") {
    _0x413b0d = await isSenderAdmin(_0x2b1805, _0xeff848, _0x12232b);
  }
  if (!_0x413b0d) {
    return _0x4d8757("❌ Only sudo/owner can use this command!");
  }
  const _0x334583 = async () => {
    const _0x439666 = await isBotAdmin(_0x2b1805, _0xeff848);
    if (!_0x439666) {
      await _0x4d8757("❌ I need to be an admin to delete messages!");
      return false;
    }
    return true;
  };
  const _0x15d016 = _0x78b685[0];
  const _0x288440 = _0x15d016 && /^\d+$/.test(_0x15d016) ? parseInt(_0x15d016) : null;
  const _0x5ba7bf = async _0x16a75f => {
    try {
      await _0x2b1805.sendMessage(_0xeff848, {
        delete: _0x16a75f
      });
      return true;
    } catch (_0x1ab3b5) {
      return false;
    }
  };
  const _0x5868d2 = async () => {
    try {
      await _0x2b1805.sendMessage(_0xeff848, {
        delete: _0x9241ae.key
      });
    } catch (_0x9a21b4) {}
  };
  if (_0x12a20a && !_0x288440) {
    const _0x36dd83 = _0x2b1805.user?.id || "";
    const _0x225c31 = _0x36dd83.split(":")[0].split("@")[0];
    const _0x2becd0 = _0x12a20a.sender || "";
    const _0x5f00f1 = _0x2becd0.split(":")[0].split("@")[0];
    const _0x424625 = _0x5f00f1 === _0x225c31;
    const _0x2d9998 = !!_0x12a20a?.message?.groupStatusMessageV2?.message || _0x12a20a?.type === "groupStatusMessageV2" || _0x12a20a?.isGroupStatus === true;
    if (_0x2d9998) {
      if (_0x130a5e && !(await _0x334583())) {
        return;
      }
      try {
        const _0x51801b = {
          remoteJid: _0xeff848,
          id: _0x12a20a.stanzaId,
          fromMe: _0x424625,
          participant: _0x12a20a.sender
        };
        await revokeGroupStatus(_0x2b1805, _0xeff848, _0x51801b);
        await _0x5868d2();
      } catch (_0x11b176) {
        console.error("[DELETE GROUP STATUS ERROR]", _0x11b176);
        await _0x4d8757("❌ Failed to delete group status — bot may lack admin rights or the status is too old.");
      }
      return;
    }
    const _0x1300f6 = {
      remoteJid: _0xeff848,
      id: _0x12a20a.stanzaId,
      fromMe: _0x424625
    };
    if (_0x130a5e && !_0x424625) {
      _0x1300f6.participant = _0x12a20a.sender;
      if (!(await _0x334583())) {
        return;
      }
    }
    const _0x2cf28e = await _0x5ba7bf(_0x1300f6);
    if (_0x2cf28e) {
      await _0x5868d2();
    } else {
      await _0x4d8757("❌ Failed to delete — message may be too old or bot lacks admin permissions.");
    }
    return;
  }
  if (_0x288440) {
    if (_0x288440 > MAX_BULK) {
      return _0x4d8757("❌ Maximum bulk delete is *" + MAX_BULK + "* messages.");
    }
    if (_0x288440 < 1) {
      return _0x4d8757("❌ Please provide a valid number.");
    }
    if (_0x130a5e) {
      if (!(await _0x334583())) {
        return;
      }
    }
    let _0x5d439f = null;
    if (_0x30eec1?.length) {
      _0x5d439f = _0x30eec1[0];
    } else if (_0x12a20a?.sender) {
      _0x5d439f = _0x12a20a.sender;
    }
    const _0x10e176 = _0x5d439f ? _0x5d439f.split("@")[0].split(":")[0] : null;
    const _0x183c97 = getStoredMessages(_0xeff848) || [];
    if (!_0x183c97.length) {
      return _0x4d8757("⚠️ *NO MESSAGES IN MEMORY*\n_Messages sent before deployment cannot be recovered._");
    }
    const _0x3701b4 = _0x5d439f ? _0x183c97.filter(_0x49b3ac => {
      const _0x2be02a = _0x49b3ac.sender || "";
      return _0x2be02a.split("@")[0].split(":")[0] === _0x10e176;
    }) : _0x183c97;
    if (!_0x3701b4.length) {
      return _0x4d8757("⚠️ *No messages found for that user in memory.*");
    }
    const _0x493e15 = _0x3701b4.slice(-_0x288440);
    const _0x4aeb6b = _0x493e15.length;
    let _0x7d6f1d = 0;
    let _0x303317 = 0;
    for (const _0x576cb4 of _0x493e15) {
      try {
        await _0x2b1805.sendMessage(_0xeff848, {
          delete: {
            remoteJid: _0xeff848,
            id: _0x576cb4.id,
            fromMe: _0x576cb4.fromMe ?? false,
            participant: _0x576cb4.sender
          }
        });
        _0x7d6f1d++;
      } catch (_0xfb710b) {
        _0x303317++;
      }
      await new Promise(_0x354b16 => setTimeout(_0x354b16, 150));
    }
    await _0x5868d2();
    const _0x4e6f17 = _0x5d439f ? [_0x5d439f] : [];
    await _0x2b1805.sendMessage(_0xeff848, {
      text: "🗑️ *BULK DELETE COMPLETE*\n✅ *Deleted:* " + _0x7d6f1d + "/" + _0x4aeb6b + "\n" + (_0x10e176 ? "👤 *Target:* @" + _0x10e176 + "\n" : "") + (_0x303317 > 0 ? "⚠️ *Failed:* " + _0x303317 + " (too old for WhatsApp)\n" : ""),
      mentions: _0x4e6f17
    });
    return;
  }
  await _0x4d8757("🗑️ *DELETE*\n📌 Reply to a message → *" + _0x2a8ff7 + "delete*\n🗑️ Bulk delete last N → *" + _0x2a8ff7 + "delete 20*\n👤 Bulk by user → *" + _0x2a8ff7 + "delete 20 @user*\n_Max bulk: " + MAX_BULK + " messages_");
};