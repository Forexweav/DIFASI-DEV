const fs = require("fs");
const path = require("path");
const {
  get
} = require("../lib/configContext");
const config = require("../config");
function getBaseDir() {
  const _0xb120ac = get();
  return _0xb120ac.baseDir || path.join(__dirname, "..");
}
module.exports = async _0x19b13f => {
  const {
    sock: _0x471aed,
    jid: _0x23c27b,
    msg: _0x32ad3e
  } = _0x19b13f;
  let _0x349b9f = config.MyName || config.ownerName || "";
  let _0x4c57bc = config.ownerNumber || "";
  const _0x279529 = path.join(getBaseDir(), "data", "config.json");
  try {
    const _0x3a2879 = JSON.parse(fs.readFileSync(_0x279529, "utf8"));
    if (!_0x349b9f) {
      _0x349b9f = _0x3a2879.MyName || _0x3a2879.ownerName || "";
    }
    if (!_0x4c57bc) {
      _0x4c57bc = _0x3a2879.MyNum || _0x3a2879.ownerNumber || "";
    }
  } catch (_0x592998) {}
  if (!_0x349b9f) {
    _0x349b9f = "Not Set";
  }
  if (!_0x4c57bc) {
    _0x4c57bc = process.env.OWNER_NUMBER || "";
  }
  const _0x5ce82d = _0x4c57bc.replace(/[^0-9]/g, "");
  const _0x494605 = _0x4c57bc.startsWith("+") ? _0x4c57bc : "+" + _0x4c57bc;
  const _0x520581 = "BEGIN:VCARD\nVERSION:3.0\n" + ("N:;" + _0x349b9f + ";;;\n") + ("FN:" + _0x349b9f + "\n") + ("TEL;type=CELL;type=VOICE;waid=" + _0x5ce82d + ":" + _0x494605 + "\n") + "END:VCARD";
  await _0x471aed.sendMessage(_0x23c27b, {
    contacts: {
      displayName: _0x349b9f,
      contacts: [{
        vcard: _0x520581
      }]
    }
  }, {
    quoted: _0x32ad3e
  });
};