const config = require("../config");
module.exports = async _0x1b4222 => {
  const {
    sock: _0x42b6bf,
    args: _0x458f98,
    isSudo: _0x37d811,
    reply: _0x2b1b81,
    command: _0x166396
  } = _0x1b4222;
  if (!_0x37d811) {
    return _0x2b1b81("❌ This command is only for Owner/Sudo users!");
  }
  const _0x541ac6 = _0x458f98.join(" ").trim();
  if (!_0x541ac6) {
    return _0x2b1b81("🚀 *Channel Reaction Bomb*\n\n" + ("Usage: *." + _0x166396 + "* <channel link> <emoji> <count>\n\n") + "Example:\n*.ch* https://whatsapp.com/channel/xxxxxx/123 🔥 50\n\n_Max limit: 500 reactions_");
  }
  const _0x31bd39 = _0x541ac6.split(/\s+/);
  if (_0x31bd39.length < 3) {
    return _0x2b1b81("❌ Missing arguments!\nUse: `.ch <link> <emoji> <count>`");
  }
  const _0x3b4bea = _0x31bd39[0];
  const _0x28ae18 = _0x31bd39[1];
  let _0xaacb17 = parseInt(_0x31bd39[2]);
  if (!_0x3b4bea.includes("whatsapp.com/channel/")) {
    return _0x2b1b81("❌ Please provide a valid WhatsApp Channel link.");
  }
  if (isNaN(_0xaacb17) || _0xaacb17 <= 0) {
    return _0x2b1b81("❌ Count must be a valid number greater than 0.");
  }
  if (_0xaacb17 > 500) {
    _0xaacb17 = 500;
    await _0x2b1b81("⚠️ Count too high. Limited to maximum 500 reactions to avoid ban.");
  }
  const _0x5c6530 = _0x3b4bea.split("/");
  const _0x41caaf = _0x5c6530[4];
  const _0x3022b3 = _0x5c6530[5];
  if (!_0x41caaf || !_0x3022b3) {
    return _0x2b1b81("❌ Invalid channel link. Could not extract IDs.");
  }
  try {
    const _0x505e0d = await _0x42b6bf.newsletterMetadata("invite", _0x41caaf);
    await _0x2b1b81("🚀 *Starting Reaction Bomb...*\n\n" + ("📺 Channel: *" + (_0x505e0d.name || "Unknown") + "*\n") + ("😀 Emoji: " + _0x28ae18 + "\n") + ("🔢 Count: " + _0xaacb17 + "\n\n") + "Please wait...");
    let _0x47a283 = 0;
    for (let _0x278905 = 1; _0x278905 <= _0xaacb17; _0x278905++) {
      try {
        await _0x42b6bf.newsletterReactMessage(_0x505e0d.id, _0x3022b3, _0x28ae18);
        _0x47a283++;
        await new Promise(_0x375731 => setTimeout(_0x375731, 350));
      } catch (_0x22027a) {
        console.error("Reaction " + _0x278905 + " failed:", _0x22027a.message);
      }
    }
    await _0x2b1b81("✅ *Reaction Bomb Completed!*\n\n" + ("📺 Channel: " + (_0x505e0d.name || _0x41caaf) + "\n") + ("😀 Emoji: " + _0x28ae18 + "\n") + ("✅ Sent: *" + _0x47a283 + "/" + _0xaacb17 + "* reactions"));
  } catch (_0x526b04) {
    console.error("[CH ERROR]", _0x526b04);
    await _0x2b1b81("❌ Operation failed: " + (_0x526b04.message || "Unknown error"));
  }
};