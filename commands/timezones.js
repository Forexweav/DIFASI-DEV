'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x359887) {
  if (_0x359887 === "none" || _0x359887 === "" || _0x359887 == null) {
    return "";
  } else {
    return _0x359887;
  }
}
module.exports = async _0x4ca714 => {
  const {
    sock: _0x1d78ab,
    msg: _0x9bb22c,
    jid: _0x39e4f3,
    args: _0x362fba,
    prefix: _0x4b9ed8,
    command: _0x3df16c,
    reply: _0x306dc3,
    react: _0x3b892f
  } = _0x4ca714;
  const _0xe5fc02 = displayPrefix(_0x4b9ed8);
  const _0x495293 = "" + _0xe5fc02 + _0x3df16c;
  const _0x430d75 = (_0x362fba[0] || "").trim().toLowerCase();
  let _0x5b00ef = tzMgr.MASTER;
  if (_0x430d75) {
    _0x5b00ef = _0x5b00ef.filter(_0x23f06c => String(_0x23f06c.group || "").toLowerCase().includes(_0x430d75));
  }
  if (!_0x5b00ef.length) {
    return _0x306dc3("❌ No zones matched region *" + _0x430d75 + "*\n\n" + ("• `" + _0x495293 + "` — full list\n") + ("• `" + _0x495293 + " Africa` — filter by region"));
  }
  await _0x3b892f("📤").catch(() => {});
  const _0x57ec61 = new Date().toISOString().slice(0, 10);
  const _0x39ecd7 = _0x430d75 ? "timezones-" + _0x430d75 + "-" + _0x57ec61 + ".txt" : "timezones-" + _0x57ec61 + ".txt";
  const _0x44600f = [];
  _0x44600f.push("═══════════════════════════════════════════════════");
  _0x44600f.push("  DIFASI BOT — TIMEZONE LIST");
  _0x44600f.push("═══════════════════════════════════════════════════");
  _0x44600f.push("");
  _0x44600f.push("Total zones : " + _0x5b00ef.length);
  if (_0x430d75) {
    _0x44600f.push("Region      : " + _0x430d75);
  }
  _0x44600f.push("Generated   : " + new Date().toISOString());
  _0x44600f.push("");
  _0x44600f.push("HOW TO USE");
  _0x44600f.push("──────────");
  _0x44600f.push("1. Find your city / country below");
  _0x44600f.push("2. Copy the exact value (e.g. Africa/Nairobi)");
  _0x44600f.push("3. Send: " + _0xe5fc02 + "settimezone <value>");
  _0x44600f.push("");
  _0x44600f.push("───────────────────────────────────────────────────");
  _0x44600f.push("");
  _0x44600f.push("FORMAT:");
  _0x44600f.push("  value           — IANA name (use this)");
  _0x44600f.push("  city            — friendly city name");
  _0x44600f.push("  group           — region");
  _0x44600f.push("  offset          — reference offset (DST may shift)");
  _0x44600f.push("");
  _0x44600f.push("───────────────────────────────────────────────────");
  _0x44600f.push("");
  for (const _0x568db6 of _0x5b00ef) {
    _0x44600f.push("• " + _0x568db6.value);
    if (_0x568db6.city && _0x568db6.city !== _0x568db6.value) {
      _0x44600f.push("    city   : " + _0x568db6.city);
    }
    if (_0x568db6.group) {
      _0x44600f.push("    group  : " + _0x568db6.group);
    }
    if (_0x568db6.offset) {
      _0x44600f.push("    offset : " + _0x568db6.offset);
    }
    _0x44600f.push("");
  }
  _0x44600f.push("═══════════════════════════════════════════════════");
  _0x44600f.push("  END OF LIST");
  _0x44600f.push("═══════════════════════════════════════════════════");
  const _0x41e924 = Buffer.from(_0x44600f.join("\n"), "utf8");
  try {
    await _0x1d78ab.sendMessage(_0x39e4f3, {
      document: _0x41e924,
      fileName: _0x39ecd7,
      mimetype: "text/plain",
      caption: "🌍 *Timezone Master List*\n\n" + (_0x430d75 ? "🔎 Region: `" + _0x430d75 + "`\n" : "📦 All regions\n") + ("📊 *" + _0x5b00ef.length + "* zones included\n\n") + "How to use:\n" + ("• Set: `" + _0xe5fc02 + "settimezone <value>`\n") + ("• Search: `" + _0xe5fc02 + "tzsearch <city>`\n") + ("• Verify: `" + _0xe5fc02 + "offset <zone>`\n\n") + "_Open the .txt, find your city, copy the IANA value (e.g. Africa/Nairobi), and paste after the settimezone command._"
    }, {
      quoted: _0x9bb22c
    });
    await _0x3b892f("✅").catch(() => {});
  } catch (_0x3a11c5) {
    await _0x3b892f("❌").catch(() => {});
    await _0x306dc3("❌ Failed to send file: " + _0x3a11c5.message);
  }
};