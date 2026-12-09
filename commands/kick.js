const {
  isBotAdmin,
  isSenderAdmin,
  jidToNum
} = require("../lib/utils");
const cleanId = _0x5cd884 => String(_0x5cd884 || "").replace(/@.*$/, "").replace(/:\d+$/, "");
module.exports = async _0x185367 => {
  const {
    reply: _0x1415ad,
    sock: _0x1f0d3a,
    jid: _0x1c0c8f,
    fromGroup: _0x433c36,
    sender: _0x1a89fc,
    mentions: _0x4240bc,
    quoted: _0x55b419,
    isSudo: _0x3cee1f,
    prefix: _0x4e49cb,
    command: _0x5293e6
  } = _0x185367;
  const _0x969678 = _0x4e49cb === "none" || _0x4e49cb === "" || _0x4e49cb == null ? "" : _0x4e49cb;
  const _0x31c63c = "" + _0x969678 + _0x5293e6;
  if (!_0x433c36) {
    return _0x1415ad("❌ This command can only be used in groups!");
  }
  if (!_0x3cee1f) {
    const _0x1c371a = await isSenderAdmin(_0x1f0d3a, _0x1c0c8f, _0x1a89fc);
    if (!_0x1c371a) {
      return _0x1415ad("❌ Only admins can use this command!");
    }
  }
  const _0x326224 = await isBotAdmin(_0x1f0d3a, _0x1c0c8f);
  if (!_0x326224) {
    return _0x1415ad("❌ I need to be an admin first!");
  }
  let _0x3dc1a4 = _0x4240bc ? _0x4240bc.slice(0, 10) : [];
  if (_0x55b419?.sender && !_0x3dc1a4.includes(_0x55b419.sender)) {
    _0x3dc1a4.push(_0x55b419.sender);
  }
  if (_0x3dc1a4.length === 0) {
    return _0x1415ad("❌ Mention or reply to someone!\n_Example: " + _0x31c63c + " @user_");
  }
  const _0x1c0fc3 = cleanId(_0x1f0d3a.user?.id);
  const _0x31d2c8 = cleanId(_0x1f0d3a.user?.lid);
  const _0x42e091 = cleanId(_0x1a89fc);
  let _0x29e30a = [];
  try {
    const _0x6038ed = await _0x1f0d3a.groupMetadata(_0x1c0c8f);
    const _0x53697 = _0x6038ed.participants.find(_0x30d45a => _0x30d45a.admin === "superadmin");
    const _0x5923f8 = _0x53697 ? cleanId(_0x53697.id) : null;
    for (const _0x1a3bed of _0x3dc1a4) {
      const _0x491369 = cleanId(_0x1a3bed);
      const _0x42c1d2 = _0x6038ed.participants.find(_0x3ad42c => cleanId(_0x3ad42c.id) === _0x491369 || cleanId(_0x3ad42c.lid) === _0x491369);
      const _0xe41bcb = _0x42c1d2 ? cleanId(_0x42c1d2.id) : _0x491369;
      const _0x11f1e9 = _0x42c1d2 ? cleanId(_0x42c1d2.lid) : "";
      const _0xca083e = _0x1c0fc3 && (_0xe41bcb === _0x1c0fc3 || _0x11f1e9 === _0x1c0fc3) || _0x31d2c8 && (_0xe41bcb === _0x31d2c8 || _0x11f1e9 === _0x31d2c8);
      const _0x3e6efe = _0x42e091 && (_0xe41bcb === _0x42e091 || _0x11f1e9 === _0x42e091);
      const _0x219b43 = _0x5923f8 && (_0xe41bcb === _0x5923f8 || _0x11f1e9 === _0x5923f8);
      if (!_0xca083e && !_0x3e6efe && !_0x219b43) {
        if (!_0x29e30a.some(_0x48ed6d => cleanId(_0x48ed6d) === _0xe41bcb)) {
          _0x29e30a.push(_0x42c1d2?.id || _0x1a3bed);
        }
      }
    }
  } catch (_0x180375) {
    return _0x1415ad("❌ Failed to fetch group info: " + _0x180375.message);
  }
  if (_0x29e30a.length === 0) {
    return _0x1415ad("❌ No valid targets to kick (cannot kick creator, bot, or yourself).");
  }
  try {
    await _0x1f0d3a.groupParticipantsUpdate(_0x1c0c8f, _0x29e30a, "remove");
    const _0x39a71a = _0x29e30a.map(_0x580921 => "@" + jidToNum(_0x580921)).join(", ");
    return _0x1415ad({
      text: "✅ Kicked: " + _0x39a71a,
      mentions: _0x29e30a
    });
  } catch (_0x55fb95) {
    return _0x1415ad("❌ Failed to kick: " + _0x55fb95.message);
  }
};