const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0x16e4f0 => {
  const {
    sock: _0x5c887b,
    msg: _0x33da83,
    jid: _0x2bc704,
    reply: _0x2c806a,
    quoted: _0x4d1a20,
    fromGroup: _0x39071f,
    isSudo: _0x3dbb9b,
    sender: _0x263725
  } = _0x16e4f0;
  if (!_0x39071f) {
    return _0x2c806a("❌ This command only works inside a group.");
  }
  if (!_0x4d1a20?.message) {
    return _0x2c806a("❌ Reply to a Group Status message to delete it.");
  }
  const _0x2b7ed7 = _0x4d1a20.message.groupStatusMessageV2;
  if (!_0x2b7ed7?.message) {
    return _0x2c806a("❌ The replied message is not a Group Status.");
  }
  const _0x53d68d = await isBotAdmin(_0x5c887b, _0x2bc704);
  if (!_0x53d68d) {
    return _0x2c806a("❌ I must be an admin in this group to delete statuses.");
  }
  if (!_0x3dbb9b) {
    const _0x13d4a2 = await isSenderAdmin(_0x5c887b, _0x2bc704, _0x263725);
    if (!_0x13d4a2) {
      return _0x2c806a("❌ Only group admins or the bot owner can delete statuses.");
    }
  }
  let _0x28a43a = null;
  const _0x443437 = _0x2b7ed7.message;
  for (const _0x11158c of Object.keys(_0x443437)) {
    const _0x47000a = _0x443437[_0x11158c]?.contextInfo;
    if (_0x47000a?.statusAttributions?.length > 0) {
      _0x28a43a = _0x47000a.statusAttributions[0].groupStatus?.authorJid;
      if (_0x28a43a) {
        break;
      }
    }
  }
  const _0x4bd868 = _0x4d1a20.sender || _0x4d1a20.key?.participant;
  if (!_0x28a43a) {
    _0x28a43a = _0x4bd868;
  }
  if (!_0x28a43a) {
    return _0x2c806a("❌ Could not determine the author of this status.");
  }
  const _0x350131 = _0x4d1a20.stanzaId || _0x4d1a20.key?.id;
  if (!_0x350131) {
    return _0x2c806a("❌ Could not determine the message ID to delete.");
  }
  const _0x3a85aa = {
    remoteJid: _0x2bc704,
    fromMe: false,
    id: _0x350131,
    participant: _0x28a43a
  };
  try {
    await _0x5c887b.sendMessage(_0x2bc704, {
      delete: _0x3a85aa
    });
    await _0x2c806a("✅ Group status delete request sent. If it doesn't disappear, WhatsApp ignored it (too old or expired).");
    await _0x5c887b.sendMessage(_0x2bc704, {
      delete: _0x33da83.key
    }).catch(() => {});
  } catch (_0x4a72fd) {
    console.error("[DELGROUPSTATUS ERROR]", _0x4a72fd);
    await _0x2c806a("❌ Failed to delete status.");
  }
};