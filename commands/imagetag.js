const {
  downloadContentFromMessage,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
module.exports = async _0x2ef001 => {
  const {
    sock: _0x290524,
    msg: _0x37bb7b,
    jid: _0x494db3,
    fromGroup: _0xae811d,
    isSudo: _0x30977f,
    quoted: _0x16038b,
    reply: _0x4453b9,
    args: _0x54fb40,
    prefix: _0x360724,
    command: _0x1363bb
  } = _0x2ef001;
  if (!_0x30977f) {
    return _0x4453b9("❌ Only owner/sudo can use this command!");
  }
  const _0x561b57 = _0x360724 === "none" || _0x360724 === "" ? "" : _0x360724;
  let _0xc85da2 = _0xae811d ? _0x494db3 : null;
  let _0x2e6a4d = _0x54fb40.join(" ").trim();
  const _0x456bdf = _0x2e6a4d.match(/\d+@g\.us/);
  if (_0x456bdf) {
    _0xc85da2 = _0x456bdf[0];
    _0x2e6a4d = _0x2e6a4d.replace(_0xc85da2, "").trim();
  } else {
    const _0x18789a = _0x2e6a4d.match(/chat\.whatsapp\.com\/([\w\d]+)/);
    if (_0x18789a) {
      try {
        _0xc85da2 = await _0x290524.groupAcceptInvite(_0x18789a[1]);
        _0x2e6a4d = _0x2e6a4d.replace(_0x18789a[0], "").trim();
      } catch (_0x4f4474) {
        return _0x4453b9("❌ Invalid or expired group link!");
      }
    }
  }
  if (!_0xc85da2) {
    return _0x4453b9("❌ Provide a group link or JID.\n*Usage:* `" + _0x561b57 + _0x1363bb + " [link/jid] [caption]`");
  }
  if (!_0x16038b?.message) {
    return _0x4453b9("❌ Reply to an image to tag the group!");
  }
  const _0x26b215 = _0x16038b.message;
  const _0x1603f5 = Object.keys(_0x26b215)[0];
  if (_0x1603f5 !== "imageMessage") {
    return _0x4453b9("❌ The quoted message is not an image!");
  }
  try {
    const _0x3c4758 = /\+?\d[\d\s]{7,18}\d/g;
    const _0x25a023 = _0x2e6a4d.match(_0x3c4758) || [];
    let _0x1c55a7 = _0x2e6a4d;
    let _0x322201 = [];
    for (let _0x2f8ba1 of _0x25a023) {
      const _0x5df554 = _0x2f8ba1.replace(/\D/g, "");
      if (_0x5df554.length < 9 || _0x5df554.length > 15) {
        continue;
      }
      _0x322201.push(_0x5df554);
      _0x1c55a7 = _0x1c55a7.replace(_0x2f8ba1, "@" + _0x5df554);
    }
    _0x322201 = [...new Set(_0x322201)];
    const _0x26448f = await _0x290524.groupMetadata(_0xc85da2);
    const _0x8ce142 = _0x26448f.participants.map(_0x1ec34e => _0x1ec34e.id);
    const _0x4a3f2c = [..._0x8ce142, ..._0x322201.map(_0x4b6d7e => jidNormalizedUser(_0x4b6d7e + "@s.whatsapp.net"))];
    const _0x4437dc = await downloadContentFromMessage(_0x26b215.imageMessage, "image");
    const _0x474a5b = [];
    for await (const _0xf94026 of _0x4437dc) {
      _0x474a5b.push(_0xf94026);
    }
    const _0x1009c7 = Buffer.concat(_0x474a5b);
    if (!_0x1009c7 || _0x1009c7.length === 0) {
      return _0x4453b9("❌ Failed to download image.");
    }
    await _0x290524.sendMessage(_0xc85da2, {
      image: _0x1009c7,
      mimetype: "image/jpeg",
      caption: _0x1c55a7 || "‎",
      mentions: _0x4a3f2c
    });
    if (!_0xae811d) {
      await _0x4453b9("✅ Image sent to group!\n👥 Tagged: " + _0x8ce142.length + " members.");
    }
  } catch (_0x18a21b) {
    console.error("[IMAGETAG ERROR]", _0x18a21b);
    await _0x4453b9("❌ Failed: " + _0x18a21b.message);
  }
};