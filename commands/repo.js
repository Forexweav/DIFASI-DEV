const axios = require("axios");
const path = require("path");
const fs = require("fs");
const tzMgr = require("../lib/timeZonesManager");
const formatDateInTz = (_0x54b74d, _0x49d78a) => {
  const _0x4e4fcd = new Date(_0x54b74d);
  const _0x3a806a = _0x49d78a || tzMgr.defaultTz();
  const _0x2c97ff = new Intl.DateTimeFormat("en-GB", {
    timeZone: _0x3a806a,
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).formatToParts(_0x4e4fcd);
  const _0x39f37a = _0x32cff7 => _0x2c97ff.find(_0x551e9c => _0x551e9c.type === _0x32cff7)?.value || "00";
  return _0x39f37a("day") + "/" + _0x39f37a("month") + "/" + _0x39f37a("year") + " - " + _0x39f37a("hour") + ":" + _0x39f37a("minute") + ":" + _0x39f37a("second");
};
module.exports = async _0x22f23f => {
  const {
    sock: _0x1758c9,
    msg: _0x2191e0,
    jid: _0x247edf,
    senderNum: _0x5f1352,
    reply: _0x51d9c8
  } = _0x22f23f;
  try {
    const _0x197cad = tzMgr.getTzOrDefault(_0x5f1352);
    const {
      data: _0x405ddb
    } = await axios.get("https://api.github.com/repos/Forexweav/DIFASI-DEV", {
      headers: {
        "User-Agent": "VanguardBot/2.0"
      },
      timeout: 10000
    });
    const _0x40c52f = _0x405ddb.size;
    const _0xc9b13b = _0x405ddb.html_url + "/fork";
    const _0x10c9ef = formatDateInTz(_0x405ddb.updated_at, _0x197cad);
    let _0x55bf2e = "┃ _Repository data temporarily unavailable_\n┃ _Please try again later_\n╰───────────────━⊷";
    _0x55bf2e += "┃ 🤖 *DIFASI BOT*\n";
    _0x55bf2e += "";
    _0x55bf2e += "┃ _Repository data temporarily unavailable_\n┃ _Please try again later_\n╰───────────────━⊷";
    _0x55bf2e += "┃ ✩ *Name*     : " + _0x405ddb.name + "\n";
    _0x55bf2e += "┃ ✩ *Watchers* : " + (_0x405ddb.subscribers_count || 0) + "\n";
    _0x55bf2e += "┃ ✩ *Size*     : " + _0x40c52f + " KB\n";
    _0x55bf2e += "┃ ✩ *Updated*  : " + _0x10c9ef + "\n";
    _0x55bf2e += "┃ ✩ *Timezone* : " + _0x197cad + "\n";
    _0x55bf2e += "┃ ✩ *Forks*    : " + _0x405ddb.forks_count + "\n";
    _0x55bf2e += "┃ ✩ *Stars*    : " + _0x405ddb.stargazers_count + "\n";
    _0x55bf2e += "";
    _0x55bf2e += "┃ _Repository data temporarily unavailable_\n┃ _Please try again later_\n╰───────────────━⊷";
    _0x55bf2e += "┃ 🔗 *Fork and Star The Repo*\n";
    _0x55bf2e += "┃ 🖇️ *Repo:* " + _0xc9b13b + "\n";
    _0x55bf2e += "";
    _0x55bf2e += "💥 *DIFASI BOT* 💥 ";
    try {
      const _0x4cb363 = path.join(__dirname, "..", "assets", "backup", "botimage.jpg");
      if (fs.existsSync(_0x4cb363)) {
        const _0x4eb3b4 = fs.readFileSync(_0x4cb363);
        await _0x1758c9.sendMessage(_0x247edf, {
          image: _0x4eb3b4,
          caption: _0x55bf2e
        }, {
          quoted: _0x2191e0
        });
      } else {
        await _0x51d9c8(_0x55bf2e);
      }
    } catch (_0x58f949) {
      await _0x51d9c8(_0x55bf2e);
    }
  } catch (_0x1dcc2b) {
    await _0x51d9c8("┃ _Repository data temporarily unavailable_\n┃ _Please try again later_\n╰───────────────━⊷");
  }
};