'use strict';

const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const BATCH_SIZE = 30;
function normalizeNumber(_0x28d1ec) {
  let _0x5a46dc = String(_0x28d1ec || "").replace(/^tel:/i, "").replace(/^[^:]*:/, "").replace(/[^\d+]/g, "").replace(/\D/g, "");
  if (_0x5a46dc.startsWith("00")) {
    _0x5a46dc = _0x5a46dc.slice(2);
  }
  return _0x5a46dc;
}
function unfoldVcf(_0x1a3201) {
  return _0x1a3201.replace(/^\uFEFF/, "").replace(/\r?\n[ \t]/g, "");
}
function extractContacts(_0x4617bb) {
  const _0x1db6b1 = unfoldVcf(_0x4617bb);
  return _0x1db6b1.match(/BEGIN:VCARD[\s\S]*?END:VCARD/gi) || [];
}
function getContactNumbers(_0x46367b) {
  const _0x95dbd7 = _0x46367b.split(/\r?\n/);
  return _0x95dbd7.filter(_0x1bc3f6 => /^TEL(?:;[^:]*)?:/i.test(_0x1bc3f6)).map(_0x480187 => normalizeNumber(_0x480187.substring(_0x480187.indexOf(":") + 1))).filter(_0x9a7ae7 => _0x9a7ae7.length >= 7);
}
async function downloadVcf(_0x1a6d1f) {
  const _0x1320ad = await downloadContentFromMessage(_0x1a6d1f, "document");
  const _0x36f6c5 = [];
  for await (const _0x4fc17a of _0x1320ad) {
    _0x36f6c5.push(_0x4fc17a);
  }
  return Buffer.concat(_0x36f6c5);
}
async function checkWhatsApp(_0x4576c7, _0x148b8e) {
  const _0x443c93 = new Set();
  for (let _0x30f75b = 0; _0x30f75b < _0x148b8e.length; _0x30f75b += BATCH_SIZE) {
    const _0x42871f = _0x148b8e.slice(_0x30f75b, _0x30f75b + BATCH_SIZE);
    const _0x3283ac = await _0x4576c7.onWhatsApp(..._0x42871f);
    if (!Array.isArray(_0x3283ac)) {
      throw new Error("Invalid WhatsApp lookup response.");
    }
    for (const _0x53048a of _0x3283ac) {
      if (_0x53048a?.exists && _0x53048a.jid) {
        const _0x2e6c7f = _0x53048a.jid.split("@")[0].split(":")[0];
        _0x443c93.add(normalizeNumber(_0x2e6c7f));
      }
    }
    if (_0x30f75b + BATCH_SIZE < _0x148b8e.length) {
      await new Promise(_0x2b208e => setTimeout(_0x2b208e, 1500));
    }
  }
  return _0x443c93;
}
module.exports = async _0x322499 => {
  const {
    sock: _0x564178,
    msg: _0x56ea2a,
    jid: _0x4496ac,
    quoted: _0x21690b,
    reply: _0x5230f0,
    react: _0x505228,
    prefix: _0x4c1a98,
    command: _0x582b2e
  } = _0x322499;
  const _0x23ddb7 = _0x4c1a98 === "none" || _0x4c1a98 === "" || _0x4c1a98 == null ? "" : _0x4c1a98;
  const _0x33d98d = "" + _0x23ddb7 + _0x582b2e;
  const _0x1d0456 = _0x21690b?.message?.documentMessage;
  if (!_0x1d0456) {
    return _0x5230f0("❌ Reply to a .vcf document with `" + _0x33d98d + "`");
  }
  const _0x3e8fb0 = _0x1d0456.fileName || "";
  if (!_0x3e8fb0.toLowerCase().endsWith(".vcf")) {
    return _0x5230f0("❌ The replied file must be a .vcf file.");
  }
  await _0x505228("⏳");
  await _0x5230f0("🔍 Reading VCF and checking WhatsApp registration...");
  try {
    const _0x4825ba = await downloadVcf(_0x1d0456);
    const _0x5df6d6 = _0x4825ba.toString("utf8");
    const _0x176d3c = extractContacts(_0x5df6d6);
    if (!_0x176d3c.length) {
      throw new Error("No valid vCard contacts found.");
    }
    const _0x518ca2 = [...new Set(_0x176d3c.flatMap(getContactNumbers))];
    if (!_0x518ca2.length) {
      throw new Error("No valid phone numbers found.");
    }
    const _0x352bc8 = await checkWhatsApp(_0x564178, _0x518ca2);
    const _0x2dcd76 = _0x176d3c.filter(_0x258590 => {
      const _0x23ee09 = getContactNumbers(_0x258590);
      return _0x23ee09.some(_0x29b4e9 => _0x352bc8.has(_0x29b4e9));
    });
    const _0x5e9803 = _0x176d3c.length - _0x2dcd76.length;
    if (!_0x2dcd76.length) {
      await _0x505228("❌");
      return _0x5230f0("❌ No registered WhatsApp contacts found in this file.");
    }
    const _0x10804f = _0x2dcd76.join("\r\n");
    const _0x4edf6e = Buffer.from(_0x10804f + "\r\n", "utf8");
    await _0x564178.sendMessage(_0x4496ac, {
      document: _0x4edf6e,
      mimetype: "text/vcard",
      fileName: "FILTERED_CONTACTS.vcf",
      caption: "✅ *VCF FILTER COMPLETED*\n\n" + ("📇 Total Contacts : " + _0x176d3c.length + "\n") + ("🔢 Unique Numbers : " + _0x518ca2.length + "\n") + ("✅ Registered     : " + _0x2dcd76.length + "\n") + ("🗑️ Removed        : " + _0x5e9803 + "\n\n") + "_Only contacts with registered WhatsApp numbers are included._"
    }, {
      quoted: _0x56ea2a
    });
    await _0x505228("✅");
  } catch (_0x215612) {
    console.error("[FILTERVCF ERROR]", _0x215612);
    await _0x505228("❌");
    return _0x5230f0("❌ VCF filtering failed.\n\n_Reason: " + (_0x215612.message || "Unknown error") + "_");
  }
};