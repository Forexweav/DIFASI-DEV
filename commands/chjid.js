module.exports = async _0x4b0cfc => {
  const {
    reply: _0x14db18,
    args: _0x4311cb,
    isSudo: _0x4717f3,
    sock: _0xe01102
  } = _0x4b0cfc;
  if (!_0x4717f3) {
    return _0x14db18("❌ Owner/sudo only!");
  }
  const _0x28bdd2 = _0x4311cb[0]?.trim();
  if (!_0x28bdd2) {
    return _0x14db18("📢 Usage: .chjid <channel_url_or_code>");
  }
  await _0x4b0cfc.react("⏳");
  try {
    let _0x186532 = _0x28bdd2;
    if (_0x28bdd2.includes("whatsapp.com/channel/")) {
      _0x186532 = _0x28bdd2.split("whatsapp.com/channel/")[1].split(/[/?]/)[0];
    }
    const _0xc7031f = await _0xe01102.newsletterMetadata("invite", _0x186532);
    if (!_0xc7031f) {
      return _0x14db18("❌ Could not fetch channel information.");
    }
    const _0x480ac4 = _0xc7031f.subscribers_count || _0xc7031f.subscribersCount || _0xc7031f.thread_metadata?.subscribers_count || _0xc7031f.state?.subscribers_count || "N/A";
    const _0x204ecb = _0xc7031f.name?.text || _0xc7031f.thread_metadata?.name?.text || "Unknown Channel";
    const _0x540a95 = _0xc7031f.id || "N/A";
    const _0x360334 = _0xc7031f.verification === "VERIFIED" ? "✅ Verified" : "❌ Not Verified";
    const _0x207121 = _0xc7031f.state?.type || _0xc7031f.thread_metadata?.state?.type || "UNKNOWN";
    const _0x5513eb = _0xc7031f.thread_metadata?.description?.text || _0xc7031f.description?.text || "No description available";
    await _0x4b0cfc.react("✅");
    await _0x14db18("📢 *CHANNEL INFO*\n\n" + ("📛 *Name:* " + _0x204ecb + "\n") + ("🆔 *JID:* " + _0x540a95 + "\n") + ("👥 *Subscribers:* " + _0x480ac4 + "\n") + ("🔰 *Status:* " + _0x360334 + "\n") + ("📌 *State:* " + _0x207121 + "\n\n") + ("📝 *Description:*\n" + _0x5513eb));
  } catch (_0x305410) {
    console.error("chjid error:", _0x305410);
    await _0x4b0cfc.react("❌");
    await _0x14db18("❌ Failed: " + (_0x305410.message || "Unknown error"));
  }
};