const {
  get
} = require("./configContext");
const logger = require("./logger");
const antieditStore = require("./antieditStore");
const ALERT_GAP_MS = 2000;
const ALERT_QUEUE_MAX = 50;
const _queues = new Map();
function _getQueue(_0x439d97) {
  let _0x15aef3 = _queues.get(_0x439d97);
  if (!_0x15aef3) {
    _0x15aef3 = {
      items: [],
      draining: false
    };
    _queues.set(_0x439d97, _0x15aef3);
  }
  return _0x15aef3;
}
async function _drain(_0x2ce426, _0x5cd71f) {
  const _0x794e6 = _getQueue(_0x5cd71f);
  if (_0x794e6.draining) {
    return;
  }
  _0x794e6.draining = true;
  try {
    while (_0x794e6.items.length) {
      const _0x24423b = _0x794e6.items.shift();
      try {
        await _0x2ce426.sendMessage(_0x24423b.ownerJid, {
          text: _0x24423b.text,
          mentions: _0x24423b.mentions
        }, {
          quoted: _0x24423b.quoteRef
        });
      } catch (_0x18f6db) {
        logger.error("Anti-edit alert send failed: " + _0x18f6db.message);
      }
      if (_0x794e6.items.length) {
        await new Promise(_0x4fdf55 => setTimeout(_0x4fdf55, ALERT_GAP_MS));
      }
    }
  } finally {
    _0x794e6.draining = false;
  }
}
function enqueueAlert(_0x363db0, _0x245bf9, _0x7a30cd) {
  const _0x2c6c6a = _getQueue(_0x245bf9);
  if (_0x2c6c6a.items.length >= ALERT_QUEUE_MAX) {
    _0x2c6c6a.items.shift();
  }
  _0x2c6c6a.items.push(_0x7a30cd);
  _drain(_0x363db0, _0x245bf9).catch(() => {});
}
const extractBody = _0x33c58b => {
  if (!_0x33c58b) {
    return "";
  }
  const _0x50fdef = _0x33c58b.message || _0x33c58b;
  return _0x50fdef.conversation || _0x50fdef.extendedTextMessage && _0x50fdef.extendedTextMessage.text || _0x50fdef.imageMessage && _0x50fdef.imageMessage.caption || _0x50fdef.videoMessage && _0x50fdef.videoMessage.caption || _0x50fdef.documentMessage && _0x50fdef.documentMessage.caption || "";
};
const mentionFor = _0x3a0204 => {
  if (!_0x3a0204) {
    return {
      tag: "",
      jid: null
    };
  }
  const _0x490890 = String(_0x3a0204).replace(/:[0-9]+@/, "@");
  const _0x403845 = _0x490890.split("@")[0].split(":")[0].replace(/[^0-9]/g, "");
  if (!_0x403845) {
    return {
      tag: "",
      jid: null
    };
  }
  if (_0x490890.endsWith("@lid")) {
    return {
      tag: "@" + _0x403845,
      jid: _0x403845 + "@lid"
    };
  }
  if (_0x490890.endsWith("@s.whatsapp.net")) {
    return {
      tag: "@" + _0x403845,
      jid: _0x403845 + "@s.whatsapp.net"
    };
  }
  return {
    tag: "@" + _0x403845,
    jid: _0x490890
  };
};
const handleEdit = async (_0xe16522, _0x300484, _0x5bedb0, _0x596d39) => {
  if (_0x300484.key && _0x300484.key.fromMe) {
    return;
  }
  const _0x215853 = get();
  const _0x6ee64f = _0x215853.config || {};
  const _0x307f02 = _0x6ee64f.antiedit ?? _0x215853.defaults?.antiedit ?? false;
  if (!_0x307f02) {
    return;
  }
  const _0x436b32 = _0x215853.baseDir || __dirname;
  const _0xa2599 = _0x300484.message && _0x300484.message.protocolMessage;
  const _0x152edd = _0x300484.message && _0x300484.message.secretEncryptedMessage;
  let _0xdb3f5 = null;
  let _0x349627 = "";
  let _0x1321a6 = _0x300484.key.remoteJid;
  let _0x214dad = false;
  if (_0xa2599 && _0xa2599.type === 14) {
    _0xdb3f5 = _0xa2599.key && _0xa2599.key.id;
    if (!_0xdb3f5 || !_0xa2599.editedMessage) {
      return;
    }
    _0x349627 = extractBody(_0xa2599.editedMessage).trim();
    if (!_0x349627) {
      return;
    }
  } else if (_0x152edd && _0x152edd.secretEncType === "MESSAGE_EDIT") {
    const _0x40b950 = _0x152edd.targetMessageKey || {};
    _0xdb3f5 = _0x40b950.id;
    if (!_0xdb3f5) {
      return;
    }
    _0x214dad = true;
    if (_0x40b950.remoteJid) {
      _0x1321a6 = _0x40b950.remoteJid;
    }
  } else {
    return;
  }
  if (!_0x1321a6) {
    return;
  }
  let _0x29ba5d = null;
  try {
    _0x29ba5d = await antieditStore.get(_0xdb3f5);
  } catch (_0x576474) {
    logger.error("Antiedit cache read failed: " + _0x576474.message);
    return;
  }
  if (!_0x29ba5d || !_0x29ba5d.body) {
    return;
  }
  if (!_0x214dad) {
    if (_0x29ba5d.body === _0x349627) {
      return;
    }
    try {
      await antieditStore.logEdit({
        id: _0xdb3f5,
        remote_jid: _0x1321a6,
        sender: _0x29ba5d.sender,
        original_body: _0x29ba5d.body,
        new_body: _0x349627,
        original_timestamp: _0x29ba5d.timestamp,
        edit_timestamp: Date.now()
      });
    } catch (_0x2d1b1e) {
      logger.error("Antiedit audit log failed: " + _0x2d1b1e.message);
    }
  }
  try {
    const _0x5cc8c5 = _0x6ee64f.ownerNumber || _0x215853.defaults?.ownerNumber;
    if (!_0x5cc8c5) {
      return;
    }
    const _0x50d1c7 = _0x5cc8c5 + "@s.whatsapp.net";
    let _0x5ec40c = "DM";
    if (_0x596d39(_0x1321a6)) {
      try {
        _0x5ec40c = await _0x5bedb0(_0xe16522, _0x1321a6);
      } catch (_0x512f5a) {}
    }
    const _0x1c1f40 = mentionFor(_0x29ba5d.sender);
    const _0x14c174 = _0x214dad ? "🔒 _Encrypted_" : _0x349627;
    const _0x2b733a = "✏️ *MESSAGE EDITED*\n" + ("👤 *Sender:* " + (_0x1c1f40.tag || "unknown") + "\n") + ("💬 *Chat:* " + _0x5ec40c + "\n\n") + "🕵️‍♀️ *Original:*\n" + (_0x29ba5d.body + "\n\n") + "👨‍💻 *Edited to:*\n" + ("" + _0x14c174);
    const _0xeb2968 = {
      key: {
        remoteJid: _0x1321a6,
        id: _0xdb3f5,
        fromMe: false,
        participant: _0x29ba5d.sender || undefined
      },
      message: {
        conversation: _0x29ba5d.body || ""
      }
    };
    enqueueAlert(_0xe16522, _0x436b32, {
      ownerJid: _0x50d1c7,
      text: _0x2b733a,
      mentions: _0x1c1f40.jid ? [_0x1c1f40.jid] : [],
      quoteRef: _0xeb2968
    });
  } catch (_0x178845) {
    logger.error("Anti-edit alert failed: " + _0x178845.message);
  }
  if (!_0x214dad) {
    try {
      await antieditStore.store({
        id: _0xdb3f5,
        remote_jid: _0x1321a6,
        sender: _0x29ba5d.sender,
        push_name: _0x29ba5d.push_name,
        body: _0x349627,
        secret: _0x29ba5d.secret,
        timestamp: _0x29ba5d.timestamp
      });
    } catch (_0x149d31) {}
  }
};
module.exports = {
  handleEdit: handleEdit
};