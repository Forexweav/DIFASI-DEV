const fs = require("fs");
const path = require("path");
module.exports = async _0x5c617b => {
  const {
    reply: _0x19237d,
    sock: _0x148391,
    jid: _0x32f322,
    msg: _0x28d87b
  } = _0x5c617b;
  await _0x148391.sendPresenceUpdate("composing", _0x32f322);
  try {
    const _0x12857f = path.join(__dirname, "..", "data", "jokes.json");
    if (!fs.existsSync(_0x12857f)) {
      await _0x148391.sendPresenceUpdate("paused", _0x32f322);
      return _0x19237d("❌ Error` jokes not found.");
    }
    const _0x12fa33 = fs.readFileSync(_0x12857f, "utf8");
    const _0x79a692 = JSON.parse(_0x12fa33);
    if (!Array.isArray(_0x79a692) || _0x79a692.length === 0) {
      await _0x148391.sendPresenceUpdate("paused", _0x32f322);
      return _0x19237d("❌ No jokes found in the database.");
    }
    const _0x15afcc = Math.floor(Math.random() * _0x79a692.length);
    const _0x30aec5 = _0x79a692[_0x15afcc].joke;
    if (!_0x30aec5) {
      throw new Error("Invalid JSON format inside jokes.json");
    }
    const _0x5fa2b8 = "😂 *Joke of the moment*\n\n" + _0x30aec5;
    await _0x148391.sendPresenceUpdate("paused", _0x32f322);
    await _0x19237d(_0x5fa2b8, {
      quoted: _0x28d87b
    });
  } catch (_0x42e5e7) {
    console.error("[JOKE_CMD]", _0x42e5e7.message);
    await _0x148391.sendPresenceUpdate("paused", _0x32f322);
    return _0x19237d("❌ Failed to read jokes. Ensure the JSON format is correct.");
  }
};