const config = require("../config");
const FONT_MAPS = require("../lib/fonts.json");
module.exports = async _0x2a7ea8 => {
  const {
    args: _0x56336a,
    isSudo: _0x409ebf,
    reply: _0x36a06
  } = _0x2a7ea8;
  if (!_0x409ebf) {
    return _0x36a06("❌ Only sudo/owner can change the font style.");
  }
  const _0xfa10ad = _0x56336a[0]?.toLowerCase();
  if (!_0xfa10ad) {
    const _0x41aa9d = config.fontStyle || "default";
    return _0x36a06("🎨 *Font Styler*\n\n" + ("Current style: *" + _0x41aa9d + "*\n") + "Usage: .setfont <style>\n" + ("Styles: " + Object.keys(FONT_MAPS).join(", ") + "\n") + ".setfont off — disable styling");
  }
  if (_0xfa10ad === "off" || _0xfa10ad === "default") {
    config.fontStyle = "default";
    return _0x36a06("✅ Font styling disabled (default text).");
  }
  if (!FONT_MAPS[_0xfa10ad]) {
    return _0x36a06("❌ Unknown style. Available: " + Object.keys(FONT_MAPS).join(", "));
  }
  config.fontStyle = _0xfa10ad;
  return _0x36a06("✅ Font style changed to *" + _0xfa10ad + "*");
};