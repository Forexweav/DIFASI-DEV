module.exports = async _0x570b7e => {
  const {
    sock: _0x1113d1,
    msg: _0x22fa17,
    jid: _0x323476,
    isSudo: _0x44a4a7,
    reply: _0x4e0484,
    config: _0x49e57e,
    defaults: _0x209cd1,
    prefix: _0x2d9c72
  } = _0x570b7e;
  if (!_0x44a4a7) {
    return _0x4e0484("❌ Only owner/sudo can use this command!");
  }
  const _0x32f387 = _0x53213b => {
    const _0x111d6e = _0x53213b.message;
    if (!_0x111d6e) {
      return null;
    }
    const _0x4efc1b = _0x111d6e.extendedTextMessage;
    if (_0x4efc1b?.contextInfo?.quotedMessage) {
      return {
        message: _0x4efc1b.contextInfo.quotedMessage,
        sender: _0x4efc1b.contextInfo.participant || _0x4efc1b.contextInfo.remoteJid,
        stanzaId: _0x4efc1b.contextInfo.stanzaId
      };
    }
    for (const _0x98d637 of Object.keys(_0x111d6e)) {
      const _0x558c4c = _0x111d6e[_0x98d637];
      if (_0x558c4c?.contextInfo?.quotedMessage) {
        return {
          message: _0x558c4c.contextInfo.quotedMessage,
          sender: _0x558c4c.contextInfo.participant || _0x558c4c.contextInfo.remoteJid,
          stanzaId: _0x558c4c.contextInfo.stanzaId
        };
      }
    }
    return null;
  };
  const _0x44b9b0 = _0x32f387(_0x22fa17);
  if (!_0x44b9b0?.message) {
    return _0x4e0484("📌 *Usage:* Reply to a message with `" + _0x2d9c72 + "dump`\n_The full JSON of that message (and its quoted chain) will be shown._");
  }
  const _0x15a10c = (_0x1f9054, _0x4a5ada = 0) => {
    if (!_0x1f9054 || _0x4a5ada > 5) {
      return null;
    }
    const _0x5d839c = {
      ..._0x1f9054
    };
    const _0xb254e0 = _0x5d839c.extendedTextMessage?.contextInfo || _0x5d839c.imageMessage?.contextInfo || _0x5d839c.videoMessage?.contextInfo || _0x5d839c.audioMessage?.contextInfo || _0x5d839c.documentMessage?.contextInfo || _0x5d839c.stickerMessage?.contextInfo;
    if (_0xb254e0?.quotedMessage) {
      _0x5d839c.__quotedMessage = _0x15a10c(_0xb254e0.quotedMessage, _0x4a5ada + 1);
    }
    return _0x5d839c;
  };
  try {
    const _0x3c9862 = {
      _meta: {
        quotedSender: _0x44b9b0.sender || null,
        quotedStanzaId: _0x44b9b0.stanzaId || null,
        chatJid: _0x323476,
        originalMessageKey: _0x22fa17.key
      },
      message: _0x15a10c(_0x44b9b0.message)
    };
    const _0x5f5d48 = JSON.stringify(_0x3c9862, null, 2);
    const _0x42e3ea = Buffer.byteLength(_0x5f5d48, "utf8");
    if (_0x42e3ea > 3000) {
      const _0x54de60 = Buffer.from(_0x5f5d48, "utf8");
      await _0x1113d1.sendMessage(_0x323476, {
        document: _0x54de60,
        fileName: "message_dump.json",
        mimetype: "application/json",
        caption: "📄 *Deep Message Dump*"
      }, {
        quoted: _0x22fa17
      });
    } else {
      await _0x4e0484("```json\n" + _0x5f5d48 + "\n```");
    }
  } catch (_0x1e008c) {
    console.error("[dump] error:", _0x1e008c);
    await _0x4e0484("❌ Failed to stringify the message. It may contain non‑JSON data.");
  }
};