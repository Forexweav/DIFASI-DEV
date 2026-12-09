module.exports = async _0x17c813 => {
  const {
    sock: _0x43abcc,
    msg: _0x1df0c5,
    jid: _0xa10152,
    fromGroup: _0x1b5669,
    args: _0x330c9d,
    isSudo: _0x442731,
    quoted: _0x55172a
  } = _0x17c813;
  if (!_0x1b5669) {
    return async function () {
      await _0x43abcc.sendMessage(_0xa10152, {
        text: "❌ This command can only be used in groups!"
      }, {
        quoted: _0x1df0c5
      });
    }();
  }
  if (!_0x442731) {
    return async function () {
      await _0x43abcc.sendMessage(_0xa10152, {
        text: "❌ Only sudo/owner can use this command!"
      }, {
        quoted: _0x1df0c5
      });
    }();
  }
  try {
    const _0x5ba5db = await _0x43abcc.groupMetadata(_0xa10152);
    const _0x2199fc = _0x5ba5db.participants.map(_0x439dcf => _0x439dcf.id);
    const _0x5551c7 = _0x330c9d.join(" ").trim();
    if (_0x5551c7) {
      await _0x43abcc.sendMessage(_0xa10152, {
        text: _0x5551c7,
        mentions: _0x2199fc
      }, {
        quoted: _0x1df0c5
      });
      return;
    }
    if (_0x55172a?.message) {
      const _0x216762 = _0x55172a.message.conversation || _0x55172a.message.extendedTextMessage?.text || null;
      if (_0x216762) {
        await _0x43abcc.sendMessage(_0xa10152, {
          text: _0x216762,
          mentions: _0x2199fc
        }, {
          quoted: _0x1df0c5
        });
        return;
      }
    }
    await _0x43abcc.sendMessage(_0xa10152, {
      text: "No message provided",
      mentions: _0x2199fc
    }, {
      quoted: _0x1df0c5
    });
  } catch (_0x32df7c) {
    await _0x43abcc.sendMessage(_0xa10152, {
      text: "❌ Failed to send tag: " + _0x32df7c.message
    }, {
      quoted: _0x1df0c5
    });
  }
};