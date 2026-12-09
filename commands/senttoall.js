'use strict';

module.exports = async _0x2714a5 => {
  const {
    sock: _0x162eea,
    msg: _0x8cf963,
    jid: _0x4660ee,
    args: _0x67113b,
    reply: _0x1f4e65,
    react: _0x30a962,
    command: _0x2d70ae,
    isSudo: _0x40c665,
    isOwner: _0x296184
  } = _0x2714a5;
  if (!_0x40c665 && !_0x296184) {
    return _0x1f4e65("❌ Only Owner or Sudo can use this command!");
  }
  let _0x5c5000 = _0x4660ee;
  let _0x75008c = [..._0x67113b];
  if (_0x67113b.length > 0 && _0x67113b[0].endsWith("@g.us")) {
    _0x5c5000 = _0x67113b[0];
    _0x75008c = _0x67113b.slice(1);
  }
  if (!_0x5c5000.endsWith("@g.us")) {
    return _0x1f4e65("❌ This command must be used in a group or with a valid Group JID.");
  }
  const _0x5961c4 = _0x75008c.join(" ").trim();
  if (!_0x5961c4) {
    return _0x1f4e65("⚠️ *GROUP BROADCASTER* ⚠️\n\n" + ("Usage: `" + _0x2d70ae + " [groupJid] <text>`\n") + ("Example: `" + _0x2d70ae + " Hello everyone!`\n\n") + "🚨 *WARNING:* Do NOT use this for ads, spam, or promotions. Mass messaging frequently will get your number BANNED by WhatsApp. Use responsibly!");
  }
  if (_0x5961c4.length > 200) {
    return _0x1f4e65("❌ Message is too long (" + _0x5961c4.length + "/200 chars). Keep it short to avoid spam filters.");
  }
  await _0x30a962("⏳");
  try {
    const _0x2a3e20 = await _0x162eea.groupMetadata(_0x5c5000);
    let _0x5c7f87 = _0x2a3e20.participants || [];
    if (_0x2d70ae === "senttoadmin") {
      _0x5c7f87 = _0x5c7f87.filter(_0x5c2988 => _0x5c2988.admin === "admin" || _0x5c2988.admin === "superadmin");
    } else if (_0x2d70ae === "senttonotadmin") {
      _0x5c7f87 = _0x5c7f87.filter(_0x1c0916 => !_0x1c0916.admin);
    }
    const _0x4b3bde = _0x162eea.user?.lid || _0x162eea.user?.id;
    _0x5c7f87 = _0x5c7f87.filter(_0x7c88c9 => _0x7c88c9.id !== _0x4b3bde && _0x7c88c9.id !== _0x162eea.user?.id);
    if (_0x5c7f87.length === 0) {
      await _0x30a962("❌");
      return _0x1f4e65("❌ No participants found matching that criteria.");
    }
    await _0x1f4e65("⚠️ *BROADCAST STARTED*\n\n" + ("🎯 Target: " + _0x5c5000 + "\n") + ("👥 Recipients: " + _0x5c7f87.length + " members\n\n") + "⏳ Sending...\n*Do not turn off or Restart the bot.*");
    let _0x4fbbe1 = 0;
    let _0x37610c = 0;
    for (const _0xbfb122 of _0x5c7f87) {
      try {
        await _0x162eea.sendMessage(_0xbfb122.id, {
          text: _0x5961c4
        });
        _0x4fbbe1++;
      } catch (_0x315420) {
        _0x37610c++;
        console.error("[BROADCAST_FAIL] Could not send to " + _0xbfb122.id + ":", _0x315420.message);
      }
      await new Promise(_0x541f49 => setTimeout(_0x541f49, 4000));
    }
    await _0x30a962("✅");
    return _0x1f4e65("✅ *BROADCAST COMPLETE*\n\n" + ("📬 *Successfully Sent:* " + _0x4fbbe1 + "\n") + ("❌ *Failed:* " + _0x37610c + "\n\n") + "_Remember: Spamming groups members can lead to a ban._");
  } catch (_0x4944c9) {
    console.error("[BROADCAST_CMD]", _0x4944c9.message);
    await _0x30a962("❌");
    return _0x1f4e65("❌ Failed to fetch group info or send messages.\n_" + _0x4944c9.message + "_");
  }
};