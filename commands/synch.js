const {
  countContacts
} = require("../lib/contactsDatabase");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x376b96 => {
  const {
    sock: _0x40fa13,
    jid: _0x2ab264,
    msg: _0x2cc449,
    reply: _0x1e366b
  } = _0x376b96;
  const _0x32a0ba = config.botName || defaults.botName || "DIFASI BOT";
  const _0x4e404e = await _0x40fa13.sendMessage(_0x2ab264, {
    text: "🔍 *Scanning contact list…*"
  }, {
    quoted: _0x2cc449
  });
  await new Promise(_0x163855 => setTimeout(_0x163855, 1500));
  const _0x145b93 = countContacts();
  await _0x40fa13.sendMessage(_0x2ab264, {
    text: "✅ *Scan Populated* (" + _0x145b93 + ") Valid Contacts For Recent *" + _0x32a0ba + "* Interactions 📇",
    edit: _0x4e404e.key
  });
};