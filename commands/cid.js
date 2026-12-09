module.exports = async _0x5d6772 => {
  const {
    reply: _0x1efc3b,
    args: _0x46636c,
    isSudo: _0x361b3a,
    sock: _0x32f8df
  } = _0x5d6772;
  if (!_0x361b3a) {
    return _0x1efc3b("❌ Owner/sudo only!");
  }
  const _0x512965 = _0x46636c[0]?.trim();
  if (!_0x512965) {
    return _0x1efc3b("📢 Usage: .cid <channel_url_or_code>");
  }
  await _0x5d6772.react("⏳");
  try {
    let _0x119da6 = _0x512965;
    if (_0x512965.includes("whatsapp.com/channel/")) {
      _0x119da6 = _0x512965.split("whatsapp.com/channel/")[1].split(/[/?]/)[0];
    }
    const _0x2b4b7b = await _0x32f8df.newsletterMetadata("invite", _0x119da6);
    if (!_0x2b4b7b) {
      return _0x1efc3b("❌ Could not fetch channel metadata.");
    }
    const _0x3ddde1 = _0x2b4b7b.id ? _0x2b4b7b : _0x2b4b7b.newsletter || _0x2b4b7b;
    const _0x28de0e = _0x3ddde1.id || "N/A";
    const _0x15573b = _0x3ddde1.name || _0x3ddde1.subject || _0x3ddde1.title || "Unknown";
    const _0x76c30d = _0x3ddde1.description || _0x3ddde1.desc || "No description available";
    const _0x50c275 = _0x3ddde1.subscriberCount || _0x3ddde1.count || _0x3ddde1.followers || "N/A";
    const _0x183f78 = _0x3ddde1.verification === "VERIFIED" || _0x3ddde1.isVerified ? "✅ Verified" : "❌ Not Verified";
    const _0x1920b9 = _0x3ddde1.state || "Unknown";
    await _0x5d6772.react("✅");
    await _0x1efc3b("📢 *CHANNEL INFO*\n\n" + ("📛 *Name:* " + _0x15573b + "\n") + ("🆔 *JID:* " + _0x28de0e + "\n") + ("👥 *Subscribers:* " + _0x50c275 + "\n") + ("🔰 *Status:* " + _0x183f78 + "\n") + ("📌 *State:* " + _0x1920b9 + "\n\n") + ("📝 *Description:*\n" + _0x76c30d));
  } catch (_0x3a285e) {
    console.error(_0x3a285e);
    await _0x5d6772.react("❌");
    await _0x1efc3b("❌ Failed: " + (_0x3a285e.message || _0x3a285e));
  }
};