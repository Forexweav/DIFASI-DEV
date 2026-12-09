const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x38b04a => {
  const {
    reply: _0x107e89,
    args: _0x8cff4c,
    isSudo: _0x544be8
  } = _0x38b04a;
  if (!_0x544be8) {
    return _0x107e89("❌ Only sudo/owner can use this command!");
  }
  const _0x312fa6 = _0x8cff4c[0]?.toLowerCase();
  if (!_0x312fa6) {
    const _0x12f6fa = config.autoSaveStatus ?? defaults.autoSaveStatus ?? "off";
    const _0x4697fb = config.autoSaveStatusNumbers ?? [];
    return _0x107e89("📸 *AUTO SAVE STATUS*\n📍 *Current:* ✅ *Mode:* NUMBERS\n📱 *Tracking:* " + _0x12f6fa.toUpperCase() + "\n" + (_0x4697fb.length ? "📱 *Numbers:* " + _0x4697fb.join(", ") + "\n" : "") + "*Usage:*\n.autosavestatus off\n.autosavestatus all\n.autosavestatus contacts\n.autosavestatus group\n.autosavestatus 256787287967\n.autosavestatus 256787...,256745...\n");
  }
  if (/^[0-9,]+$/.test(_0x312fa6)) {
    const _0x594c74 = _0x312fa6.split(",").map(_0x2f2318 => _0x2f2318.replace(/[^0-9]/g, "").trim()).filter(Boolean);
    config.autoSaveStatus = "numbers";
    config.autoSaveStatusNumbers = _0x594c74;
    return _0x107e89("📸 *AUTO SAVE STATUS*\n📍 *Current:* ✅ *Mode:* NUMBERS\n📱 *Tracking:* " + _0x594c74.join(", ") + "\n_Statuses forwarded to owner inbox_\n");
  }
  const _0x2cfb79 = ["off", "all", "contacts", "group"];
  if (!_0x2cfb79.includes(_0x312fa6)) {
    return _0x107e89("❌ Invalid mode! Use: off / all / contacts / group / <number>");
  }
  config.autoSaveStatus = _0x312fa6;
  config.autoSaveStatusNumbers = [];
  const _0x39a741 = {
    off: "❌ *OFF* — No statuses saved",
    all: "✅ *ALL* — Every status forwarded to owner",
    contacts: "✅ *CONTACTS* — Only saved contacts forwarded",
    group: "✅ *GROUP* — Only group mentions forwarded"
  };
  await _0x107e89("📸 *AUTO SAVE STATUS*\n📍 *Current:* ✅ *Mode:* NUMBERS\n📱 *Tracking:* " + _0x39a741[_0x312fa6] + "\n");
};