'use strict';

module.exports = async _0x5cb707 => {
  const {
    sock: _0x2d9643,
    msg: _0x2ac019,
    jid: _0x3bcc5e,
    reply: _0xc90f30
  } = _0x5cb707;
  if (!_0x3bcc5e.endsWith("@g.us")) {
    return _0xc90f30("❌ This command only works in a group.");
  }
  const _0x5af425 = await _0x2d9643.sendMessage(_0x3bcc5e, {
    text: "⏳ *Scanning group members...*"
  }, {
    quoted: _0x2ac019
  });
  try {
    const _0x4715be = await _0x2d9643.groupMetadata(_0x3bcc5e);
    const _0x46ff83 = _0x4715be.participants || [];
    if (!_0x46ff83.length) {
      return _0xc90f30("❌ No participants found in this group.");
    }
    const _0x5a0dad = _0x4715be.subject || "Unknown Group";
    const _0x40bb3c = [];
    for (const _0x2d2c0f of _0x46ff83) {
      let _0x3c8343 = null;
      let _0x8282f = _0x2d2c0f.name || _0x2d2c0f.notify || "";
      if (_0x2d2c0f.id && _0x2d2c0f.id.endsWith("@s.whatsapp.net")) {
        _0x3c8343 = _0x2d2c0f.id.split("@")[0].split(":")[0];
      }
      if (!_0x3c8343 && _0x2d2c0f.participantAlt && _0x2d2c0f.participantAlt.endsWith("@s.whatsapp.net")) {
        _0x3c8343 = _0x2d2c0f.participantAlt.split("@")[0].split(":")[0];
      }
      if (!_0x3c8343 && _0x2d2c0f.phoneNumber) {
        _0x3c8343 = String(_0x2d2c0f.phoneNumber).replace(/[^0-9]/g, "");
      }
      if (!_0x3c8343 && _0x2d2c0f.id && !_0x2d2c0f.id.includes("@lid")) {
        const _0x294e10 = _0x2d2c0f.id.split("@")[0].split(":")[0];
        if (/^\d{7,}$/.test(_0x294e10)) {
          _0x3c8343 = _0x294e10;
        }
      }
      if (!_0x3c8343) {
        continue;
      }
      const _0x4af9fe = _0x8282f && _0x8282f.trim().length > 0 ? _0x8282f.trim() : "Contact " + _0x3c8343.slice(-4);
      _0x40bb3c.push({
        name: _0x4af9fe,
        phone: _0x3c8343,
        admin: _0x2d2c0f.admin || "member"
      });
    }
    if (!_0x40bb3c.length) {
      return _0xc90f30("❌ Could not resolve any phone numbers from this group.");
    }
    let _0x2591db = "";
    for (const _0x2de7fe of _0x40bb3c) {
      _0x2591db += "BEGIN:VCARD\r\n";
      _0x2591db += "VERSION:3.0\r\n";
      _0x2591db += "FN:" + _0x2de7fe.name + "\r\n";
      _0x2591db += "N:" + _0x2de7fe.name + ";;;;\r\n";
      _0x2591db += "TEL;type=CELL;type=VOICE;waid=" + _0x2de7fe.phone + ":+" + _0x2de7fe.phone + "\r\n";
      if (_0x2de7fe.admin !== "member") {
        _0x2591db += "NOTE:Group Admin\r\n";
      }
      _0x2591db += "END:VCARD\r\n";
    }
    const _0x237824 = "contacts_" + _0x5a0dad.replace(/[^a-zA-Z0-9]/g, "_").slice(0, 30) + "_" + Date.now() + ".vcf";
    await _0x2d9643.sendMessage(_0x3bcc5e, {
      document: Buffer.from(_0x2591db, "utf8"),
      mimetype: "text/vcard",
      fileName: _0x237824,
      caption: "📇 *Group Contacts Exported*\n\n👥 *Group:* " + _0x5a0dad + "\n📊 *Contacts:* " + _0x40bb3c.length + "/" + _0x46ff83.length + "\n📁 *File:* " + _0x237824
    }, {
      quoted: _0x2ac019
    });
    try {
      await _0x2d9643.sendMessage(_0x3bcc5e, {
        delete: _0x5af425.key
      });
    } catch (_0x21e06e) {}
  } catch (_0x3c4ab7) {
    console.error("[VCF] Error:", _0x3c4ab7.message);
    await _0x2d9643.sendMessage(_0x3bcc5e, {
      text: "❌ Failed to generate VCF: " + _0x3c4ab7.message,
      edit: _0x5af425.key
    }).catch(() => {});
  }
};