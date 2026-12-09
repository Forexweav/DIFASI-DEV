const {
  downloadContentFromMessage,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
module.exports = async _0x3e2f8d => {
  const {
    sock: _0x343a90,
    msg: _0x58579c,
    jid: _0x1e3d2b,
    fromGroup: _0x414656,
    isSudo: _0x288f72,
    quoted: _0x33c847,
    reply: _0x202eaa,
    args: _0x1933bf,
    prefix: _0x1f87b3,
    command: _0xb800bb
  } = _0x3e2f8d;
  if (!_0x288f72) {
    return _0x202eaa("❌ Only owner/sudo can use this command!");
  }
  const _0x3b0677 = _0x1f87b3 === "none" || _0x1f87b3 === "" ? "" : _0x1f87b3;
  let _0x478ccd = _0x414656 ? _0x1e3d2b : null;
  let _0x3c9e2d = _0x1933bf.join(" ").trim();
  const _0x56a6f2 = _0x3c9e2d.match(/\d+@g\.us/);
  if (_0x56a6f2) {
    _0x478ccd = _0x56a6f2[0];
    _0x3c9e2d = _0x3c9e2d.replace(_0x478ccd, "").trim();
  } else {
    const _0x43ce6c = _0x3c9e2d.match(/chat\.whatsapp\.com\/([\w\d]+)/);
    if (_0x43ce6c) {
      try {
        _0x478ccd = await _0x343a90.groupAcceptInvite(_0x43ce6c[1]);
        _0x3c9e2d = _0x3c9e2d.replace(_0x43ce6c[0], "").trim();
      } catch (_0x5c7b27) {
        return _0x202eaa("❌ Invalid or expired group link!");
      }
    }
  }
  if (!_0x478ccd) {
    return _0x202eaa("❌ Provide a group link or JID.\n*Usage:* `" + _0x3b0677 + _0xb800bb + " [link/jid] [caption]`");
  }
  if (!_0x33c847?.message) {
    return _0x202eaa("❌ Reply to a video to tag the group!");
  }
  const _0x21dce8 = _0x33c847.message;
  const _0x5f13d2 = Object.keys(_0x21dce8)[0];
  if (_0x5f13d2 !== "videoMessage") {
    return _0x202eaa("❌ The quoted message is not a video!");
  }
  try {
    const _0xa204de = /\+?\d[\d\s]{7,18}\d/g;
    const _0x56e961 = _0x3c9e2d.match(_0xa204de) || [];
    let _0x167930 = _0x3c9e2d;
    let _0x3f18cd = [];
    for (let _0x167598 of _0x56e961) {
      const _0x1ece71 = _0x167598.replace(/\D/g, "");
      if (_0x1ece71.length < 9 || _0x1ece71.length > 15) {
        continue;
      }
      _0x3f18cd.push(_0x1ece71);
      _0x167930 = _0x167930.replace(_0x167598, "@" + _0x1ece71);
    }
    _0x3f18cd = [...new Set(_0x3f18cd)];
    const _0x30a027 = await _0x343a90.groupMetadata(_0x478ccd);
    const _0x4c2138 = _0x30a027.participants.map(_0x569c2c => _0x569c2c.id);
    const _0x1fc184 = [..._0x4c2138, ..._0x3f18cd.map(_0x584c97 => jidNormalizedUser(_0x584c97 + "@s.whatsapp.net"))];
    const _0x12f0a1 = await downloadContentFromMessage(_0x21dce8.videoMessage, "video");
    const _0x304c9b = [];
    for await (const _0x12405c of _0x12f0a1) {
      _0x304c9b.push(_0x12405c);
    }
    const _0x2afe47 = Buffer.concat(_0x304c9b);
    if (!_0x2afe47 || _0x2afe47.length === 0) {
      return _0x202eaa("❌ Failed to download video.");
    }
    await _0x343a90.sendMessage(_0x478ccd, {
      video: _0x2afe47,
      mimetype: "video/mp4",
      caption: _0x167930 || "‎",
      mentions: _0x1fc184
    });
    if (!_0x414656) {
      await _0x202eaa("✅ Video sent to group!\n👥 Tagged: " + _0x4c2138.length + " members.");
    }
  } catch (_0x472b14) {
    console.error("[VIDEOTAG ERROR]", _0x472b14);
    await _0x202eaa("❌ Failed: " + _0x472b14.message);
  }
};