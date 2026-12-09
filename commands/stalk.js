const fs = require("fs");
const path = require("path");
const NO_DP = path.join(__dirname, "..", "assets", "nodp.jpeg");
let groupCache = null;
let groupCacheTime = 0;
const CACHE_TTL = 15000;
const getGroups = async _0x3cccd0 => {
  const _0x1ffced = Date.now();
  if (groupCache && _0x1ffced - groupCacheTime < CACHE_TTL) {
    return groupCache;
  }
  groupCache = await _0x3cccd0.groupFetchAllParticipating();
  groupCacheTime = Date.now();
  setTimeout(() => {
    groupCache = null;
    groupCacheTime = 0;
  }, CACHE_TTL);
  return groupCache;
};
const resolveTarget = (_0x23cb11, _0x2bdb02, _0x448ca7) => {
  if (_0x23cb11[0]) {
    const _0x53b69a = _0x23cb11[0].replace(/[^0-9]/g, "").trim();
    if (_0x53b69a.length >= 7) {
      return _0x53b69a + "@s.whatsapp.net";
    }
  }
  if (_0x2bdb02?.sender) {
    const _0x4dd1dd = _0x2bdb02.sender.replace(/:[0-9]+@/, "@");
    if (_0x4dd1dd.endsWith("@s.whatsapp.net")) {
      return _0x4dd1dd;
    }
  }
  const _0x23bf0c = _0x448ca7.message;
  for (const _0x458c40 of Object.keys(_0x23bf0c || {})) {
    const _0x121ca0 = _0x23bf0c[_0x458c40]?.contextInfo?.mentionedJid;
    if (_0x121ca0?.length) {
      return _0x121ca0[0];
    }
  }
  return null;
};
module.exports = async _0xffcb6c => {
  const {
    sock: _0x5904d4,
    msg: _0x187d43,
    jid: _0xdd2249,
    reply: _0x5710f5,
    args: _0x375d7e,
    quoted: _0x53098b
  } = _0xffcb6c;
  const _0x2e3965 = resolveTarget(_0x375d7e, _0x53098b, _0x187d43);
  if (!_0x2e3965) {
    return _0x5710f5("┃ 📱 *Number:* +");
  }
  const _0x1e3a9f = _0x2e3965.replace("@s.whatsapp.net", "").replace(/:[0-9]+@/, "").trim();
  try {
    const _0x34ac2b = await _0x5904d4.onWhatsApp(_0x2e3965);
    if (!_0x34ac2b?.[0]?.exists) {
      return _0x5710f5("┃ 📱 *Number:* +" + _0x1e3a9f + "* is not on WhatsApp!\n");
    }
  } catch (_0x9a9a34) {}
  await _0x5710f5("┃ 📱 *Number:* +" + _0x1e3a9f + "_\n");
  const [_0xba6ddf, _0x2cf985, _0x567e84] = await Promise.allSettled([_0x5904d4.profilePictureUrl(_0x2e3965, "image").catch(() => null), _0x5904d4.fetchStatus(_0x2e3965).catch(() => null), Promise.race([getGroups(_0x5904d4), new Promise((_0x811e78, _0x49542c) => setTimeout(() => _0x49542c(new Error("timeout")), 15000))]).catch(() => null)]);
  const _0x141418 = _0xba6ddf.status === "fulfilled" ? _0xba6ddf.value : null;
  const _0x1209c9 = _0x2cf985.status === "fulfilled" ? _0x2cf985.value : null;
  const _0x35049e = _0x567e84.status === "fulfilled" ? _0x567e84.value : null;
  const _0x44adeb = _0x1209c9?.status || _0x1209c9?.text || null;
  const _0x219f04 = [];
  if (_0x35049e) {
    for (const [_0x5da7dc, _0x3e073d] of Object.entries(_0x35049e)) {
      const _0x16e8a9 = (_0x3e073d.participants || []).some(_0x2c9ea9 => {
        const _0x408eca = (_0x2c9ea9.id || "").replace(/:[0-9]+@/, "@");
        return _0x408eca === _0x2e3965 || _0x408eca.startsWith(_0x1e3a9f + "@");
      });
      if (_0x16e8a9) {
        const _0x3f4ea5 = (_0x3e073d.participants || []).find(_0x46303a => {
          const _0x54e54c = (_0x46303a.id || "").replace(/:[0-9]+@/, "@");
          return _0x54e54c === _0x2e3965 || _0x54e54c.startsWith(_0x1e3a9f + "@");
        });
        const _0x4568de = _0x3f4ea5?.admin === "admin" || _0x3f4ea5?.admin === "superadmin";
        _0x219f04.push({
          name: _0x3e073d.subject,
          isAdmin: _0x4568de,
          members: _0x3e073d.participants?.length || 0
        });
      }
    }
  }
  const _0x23a894 = _0x219f04.length ? _0x219f04.map(_0x4ecbf7 => "┃ " + (_0x4ecbf7.isAdmin ? "👑" : "👥") + " " + _0x4ecbf7.name + " _(" + _0x4ecbf7.members + " members)_").join("\n") : "┃ _No common groups_";
  const _0x574547 = "┃ 📱 *Number:* +" + _0x1e3a9f + "\n┃ 💬 *Bio:* " + (_0x44adeb || "_No bio set_") + "\n┃ 🖼️ *DP:* " + (_0x141418 ? "Found ✅" : "None ❌") + "\n┃\n┃ 👥 *Common Groups:* " + _0x219f04.length + "\n" + _0x23a894 + "\n";
  try {
    if (_0x141418) {
      await _0x5904d4.sendMessage(_0xdd2249, {
        image: {
          url: _0x141418
        },
        caption: _0x574547,
        mentions: [_0x2e3965]
      }, {
        quoted: _0x187d43
      });
    } else {
      const _0x35d623 = fs.existsSync(NO_DP) ? fs.readFileSync(NO_DP) : null;
      if (_0x35d623) {
        await _0x5904d4.sendMessage(_0xdd2249, {
          image: _0x35d623,
          caption: _0x574547,
          mentions: [_0x2e3965]
        }, {
          quoted: _0x187d43
        });
      } else {
        await _0x5904d4.sendMessage(_0xdd2249, {
          text: _0x574547,
          mentions: [_0x2e3965]
        }, {
          quoted: _0x187d43
        });
      }
    }
  } catch (_0x36db08) {
    await _0x5710f5(_0x574547);
  }
};