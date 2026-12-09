const https = require("https");
const config = require("../config");
const defaults = require("../defaults");
const OWNER = "Forexweav";
const REPO = "DIFASI-DEV";
module.exports = async _0x3e60a2 => {
  const {
    sock: _0x45b736,
    msg: _0x3293a2,
    jid: _0x5027cb,
    reply: _0x2e3d0c,
    isSudo: _0x57030e,
    isMaster: _0x27187c
  } = _0x3e60a2;
  if (!_0x27187c) {
    return _0x2e3d0c("❌ *Master Bot Only:* Update is restricted to the master bot.");
  }
  if (!_0x57030e) {
    return _0x2e3d0c("❌ Command restricted to Owner/Sudo only!");
  }
  const _0x312656 = config.botName || defaults.botName || "DIFASI BOT";
  const _0xb89251 = await _0x45b736.sendMessage(_0x5027cb, {
    text: "⏳ Checking for updates..."
  }, {
    quoted: _0x3293a2
  });
  try {
    const _0x1f15cc = await fetchJSON("https://api.github.com/repos/" + OWNER + "/" + REPO + "/commits");
    if (!Array.isArray(_0x1f15cc) || _0x1f15cc.length === 0) {
      throw new Error("No commits found");
    }
    const _0xb820d7 = new Date(_0x1f15cc[0].commit.author.date).getTime();
    const _0x235b6e = Date.now() - process.uptime() * 1000;
    if (_0x235b6e > _0xb820d7) {
      return _0x45b736.sendMessage(_0x5027cb, {
        text: "System is up to date ✅",
        edit: _0xb89251.key
      });
    }
    let _0xd53cad = 0;
    for (const _0x1a6688 of _0x1f15cc) {
      const _0x12c7d0 = new Date(_0x1a6688.commit.author.date).getTime();
      if (_0x12c7d0 > _0x235b6e) {
        _0xd53cad++;
      } else {
        break;
      }
    }
    await _0x45b736.sendMessage(_0x5027cb, {
      text: "⚠️ " + _0xd53cad + " update(s) found",
      edit: _0xb89251.key
    });
    await _0x2e3d0c("❇️ " + _0x312656 + " is restarting to apply updates...\n⏳ Please wait a few seconds.");
    setTimeout(() => process.exit(1), 5000);
  } catch (_0x3d4b52) {
    await _0x45b736.sendMessage(_0x5027cb, {
      text: "❌ Failed: " + _0x3d4b52.message,
      edit: _0xb89251.key
    });
  }
};
const fetchJSON = _0x255b2f => {
  return new Promise((_0x58c76b, _0x442663) => {
    https.get(_0x255b2f, {
      headers: {
        "User-Agent": "VanguardMD"
      }
    }, _0x17c286 => {
      if (_0x17c286.statusCode !== 200) {
        return _0x442663(new Error("HTTP " + _0x17c286.statusCode));
      }
      let _0x303e20 = "";
      _0x17c286.on("data", _0x701514 => _0x303e20 += _0x701514);
      _0x17c286.on("end", () => {
        try {
          _0x58c76b(JSON.parse(_0x303e20));
        } catch {
          _0x442663(new Error("Invalid JSON"));
        }
      });
    }).on("error", _0x442663);
  });
};