const axios = require("axios");
module.exports = async _0x4f81cf => {
  const {
    sock: _0x3162db,
    msg: _0x2e9009,
    jid: _0x2a7dcd,
    sender: _0x2d385a,
    senderNum: _0x5bbcd5,
    mentions: _0x7c5f09,
    quoted: _0x32a1a,
    reply: _0x10efbe
  } = _0x4f81cf;
  let _0x4fc794 = null;
  if (_0x7c5f09?.length > 0) {
    _0x4fc794 = _0x7c5f09[0];
  } else if (_0x32a1a?.sender) {
    _0x4fc794 = _0x32a1a.sender;
  }
  const _0x3b4bb3 = !_0x4fc794;
  if (_0x3b4bb3) {
    _0x4fc794 = _0x2d385a;
  }
  const _0x2bca7a = _0x4fc794.replace(/:[0-9]+@/, "@").replace("@s.whatsapp.net", "").replace("@g.us", "").trim();
  let _0x405220;
  try {
    _0x405220 = await _0x3162db.profilePictureUrl(_0x4fc794, "image");
  } catch (_0x1dcc60) {
    _0x405220 = "https://i.imgur.com/2wzGhpF.jpeg";
  }
  try {
    const {
      data: _0x2905ca
    } = await axios.get("https://some-random-api.com/canvas/overlay/wasted?avatar=" + encodeURIComponent(_0x405220), {
      responseType: "arraybuffer",
      timeout: 15000
    });
    await _0x3162db.sendMessage(_0x2a7dcd, {
      image: Buffer.from(_0x2905ca),
      caption: _0x3b4bb3 ? "👀🗿 @" + _0x2bca7a + " wasted their own self Bruh 🫩😂\n_reply or tag a victim next time_" : "⚰️ *WASTED* — @" + _0x2bca7a + " 💀\n_Rest in pieces_ 🪦",
      mentions: [_0x4fc794]
    }, {
      quoted: _0x2e9009
    });
  } catch (_0x1b305b) {
    await _0x10efbe("❌ Failed to create wasted image: " + _0x1b305b.message);
  }
};