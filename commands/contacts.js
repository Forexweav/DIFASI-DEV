const {
  getContactsDb
} = require("../lib/contactsDatabase");
const fs = require("fs");
const path = require("path");
const os = require("os");
module.exports = async _0x1a1d71 => {
  const {
    sock: _0xd3d8e9,
    jid: _0x5731e0,
    msg: _0x5692d1,
    reply: _0x2506af,
    react: _0x1e98b5
  } = _0x1a1d71;
  const _0x13b245 = "DIFASI BOT";
  await _0x1e98b5("⏳");
  await _0x2506af("📇 *Exporting " + _0x13b245 + " contacts...*");
  try {
    const _0x23733f = getContactsDb();
    let _0x1788a7 = [];
    if (_0x23733f.prepare) {
      const _0x33d1ad = _0x23733f.prepare("SELECT * FROM contacts ORDER BY last_updated DESC");
      _0x1788a7 = _0x33d1ad.all ? _0x33d1ad.all() : [];
      if (_0x1788a7.length === 0 && _0x23733f.transaction) {
        _0x1788a7 = _0x23733f.prepare("SELECT * FROM contacts").getAll?.() || [];
      }
    }
    if (_0x1788a7.length === 0) {
      const _0x452888 = path.join(__dirname, "..", "contacts", "contacts.json");
      if (fs.existsSync(_0x452888)) {
        const _0x133cb8 = fs.readFileSync(_0x452888, "utf8");
        const _0x381bbd = JSON.parse(_0x133cb8);
        _0x1788a7 = _0x381bbd.contacts || [];
      }
    }
    if (_0x1788a7.length === 0) {
      await _0x1e98b5("❌");
      return _0x2506af("❌ No contacts found in database");
    }
    const _0x2d65fc = {
      exported_at: new Date().toISOString(),
      total_contacts: _0x1788a7.length,
      bot: _0x13b245,
      contacts: _0x1788a7
    };
    const _0x4e4741 = path.join(os.tmpdir(), "contacts_" + Date.now() + ".json");
    fs.writeFileSync(_0x4e4741, JSON.stringify(_0x2d65fc, null, 2));
    await _0xd3d8e9.sendMessage(_0x5731e0, {
      document: fs.readFileSync(_0x4e4741),
      fileName: "phina_contacts_" + _0x1788a7.length + ".json",
      mimetype: "application/json",
      caption: "✅ *Contacts Export Complete*\n\n📊 *Total:* " + _0x1788a7.length + "\n📅 *Exported:* " + new Date().toLocaleString()
    }, {
      quoted: _0x5692d1
    });
    fs.unlinkSync(_0x4e4741);
    await _0x1e98b5("✅");
  } catch (_0x5a017b) {
    console.error("[contactsdump]", _0x5a017b);
    await _0x1e98b5("❌");
    _0x2506af("❌ Error exporting contacts: " + _0x5a017b.message);
  }
};