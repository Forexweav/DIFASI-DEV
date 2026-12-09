const {
  randInt,
  jidToNum
} = require("../lib/utils");
module.exports = async _0x4b0dae => {
  const {
    reply: _0x560975,
    mentions: _0x50fabc,
    sender: _0x18f28d
  } = _0x4b0dae;
  let _0x3d9ef3 = _0x50fabc?.[0] || null;
  let _0x50c326 = _0x50fabc?.[1] || null;
  if (_0x3d9ef3 && !_0x50c326) {
    _0x50c326 = _0x3d9ef3;
    _0x3d9ef3 = _0x18f28d;
  }
  if (!_0x3d9ef3 || !_0x50c326) {
    return _0x560975("❌ Mention two users to ship!\n_Example: .ship @user1 @user2_");
  }
  const _0x54d1ee = randInt(1, 100);
  const _0x4be9ba = jidToNum(_0x3d9ef3);
  const _0x1ee5a1 = jidToNum(_0x50c326);
  const _0x1e0843 = _0x4be9ba.slice(0, Math.ceil(_0x4be9ba.length / 2));
  const _0x419fe3 = _0x1ee5a1.slice(Math.floor(_0x1ee5a1.length / 2));
  const _0x4186e0 = _0x1e0843 + _0x419fe3;
  const _0x58fc39 = Math.round(_0x54d1ee / 10);
  const _0x543f40 = 10 - _0x58fc39;
  const _0x42dfc2 = "❤️".repeat(_0x58fc39) + "🖤".repeat(_0x543f40);
  let _0x99c66b = "";
  if (_0x54d1ee >= 90) {
    _0x99c66b = "💍 Soulmates! Perfect match!";
  } else if (_0x54d1ee >= 70) {
    _0x99c66b = "😍 Strong connection!";
  } else if (_0x54d1ee >= 50) {
    _0x99c66b = "😊 Good potential!";
  } else if (_0x54d1ee >= 30) {
    _0x99c66b = "🤔 It could work...";
  } else if (_0x54d1ee >= 10) {
    _0x99c66b = "😬 Needs a lot of work...";
  } else {
    _0x99c66b = "💔 Not meant to be!";
  }
  await _0x560975({
    text: "┃ 👤 @" + _0x4be9ba + "\n┃ 💕 +\n" + _0x1ee5a1 + "\n┃\n┃ 💑 *Ship Name:* " + _0x4186e0 + "\n┃ ❤️ *Compatibility:* " + _0x54d1ee + "%\n┃ " + _0x42dfc2 + "\n┃\n┃ 💬 " + _0x99c66b + "\n╰───────────────━⊷",
    mentions: [_0x3d9ef3, _0x50c326]
  });
};