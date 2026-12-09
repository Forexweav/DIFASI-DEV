module.exports = async _0x26b8b1 => {
  const {
    reply: _0x446736,
    args: _0x144567,
    isSudo: _0x400251,
    sock: _0x5968c8
  } = _0x26b8b1;
  if (!_0x400251) {
    return _0x446736("❌ Owner/sudo only!");
  }
  const _0x54c29e = _0x144567[0]?.trim();
  if (!_0x54c29e) {
    return _0x446736("📢 Usage: .chjid <channel_url_or_code>");
  }
  await _0x26b8b1.react("⏳");
  try {
    let _0x2a107f = _0x54c29e;
    if (_0x54c29e.includes("whatsapp.com/channel/")) {
      _0x2a107f = _0x54c29e.split("whatsapp.com/channel/")[1].split(/[/?]/)[0];
    }
    const _0x505024 = await _0x5968c8.newsletterMetadata("invite", _0x2a107f);
    const _0x368f1c = _0x505024?.newsletter || _0x505024 || {};
    const _0x5efcf0 = _0x368f1c.id || "N/A";
    const _0xbbf2e9 = _0x368f1c.name?.text || _0x368f1c.subject?.text || _0x368f1c.name || "Unknown";
    const _0x589356 = _0x368f1c.description?.text || _0x368f1c.description || "No description available";
    const _0x1c4e6b = _0x368f1c.subscribers_count || _0x368f1c.subscriberCount || "N/A";
    const _0x11af77 = _0x368f1c.verification === "VERIFIED" ? "✅ Verified" : "❌ Not Verified";
    const _0x344209 = _0x368f1c.state?.type || _0x368f1c.state || "Unknown";
    await _0x26b8b1.react("✅");
    await _0x446736("📢 *CHANNEL INFO*\n\n" + ("📛 *Name:* " + _0xbbf2e9 + "\n") + ("🆔 *JID:* " + _0x5efcf0 + "\n") + ("👥 *Subscribers:* " + _0x1c4e6b + "\n") + ("🔰 *Status:* " + _0x11af77 + "\n") + ("📌 *State:* " + _0x344209 + "\n\n") + ("📝 *Description:*\n" + _0x589356));
  } catch (_0x3b72fa) {
    console.error(_0x3b72fa);
    await _0x26b8b1.react("❌");
    await _0x446736("❌ Failed: " + (_0x3b72fa.message || _0x3b72fa));
  }
};