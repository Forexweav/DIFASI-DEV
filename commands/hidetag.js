module.exports = async _0x4723a6 => {
  const {
    sock: _0x3d8838,
    msg: _0x36812d,
    jid: _0x54e27e,
    fromGroup: _0x3bc838,
    args: _0x1ef5ad,
    isSudo: _0x4b6a80,
    quoted: _0x55971b
  } = _0x4723a6;
  if (!_0x3bc838) {
    return async function () {
      await _0x3d8838.sendMessage(_0x54e27e, {
        text: "❌ This command can only be used in groups!"
      }, {
        quoted: _0x36812d
      });
    }();
  }
  if (!_0x4b6a80) {
    return async function () {
      await _0x3d8838.sendMessage(_0x54e27e, {
        text: "❌ Only sudo/owner can use this command!"
      }, {
        quoted: _0x36812d
      });
    }();
  }
  try {
    const _0x491017 = await _0x3d8838.groupMetadata(_0x54e27e);
    const _0x575674 = _0x491017.participants.map(_0x480244 => _0x480244.id);
    const _0x454e75 = _0x1ef5ad.join(" ").trim();
    if (_0x454e75) {
      await _0x3d8838.sendMessage(_0x54e27e, {
        text: _0x454e75,
        mentions: _0x575674
      }, {
        quoted: _0x36812d
      });
      return;
    }
    if (_0x55971b?.message) {
      const _0x3969f0 = _0x55971b.message.conversation || _0x55971b.message.extendedTextMessage?.text || null;
      if (_0x3969f0) {
        await _0x3d8838.sendMessage(_0x54e27e, {
          text: _0x3969f0,
          mentions: _0x575674
        }, {
          quoted: _0x36812d
        });
        return;
      }
    }
    await _0x3d8838.sendMessage(_0x54e27e, {
      text: "No provided Text",
      mentions: _0x575674
    }, {
      quoted: _0x36812d
    });
  } catch (_0x57f40c) {
    await _0x3d8838.sendMessage(_0x54e27e, {
      text: "❌ Failed to send hidetag: " + _0x57f40c.message
    }, {
      quoted: _0x36812d
    });
  }
};