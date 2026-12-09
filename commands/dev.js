module.exports = async ctx => {
  const {
    sock,
    jid,
    msg,
    reply
  } = ctx;
  const config = require("../config");
  const defaults = require("../defaults");
  const num = String(config.ownerNumber || defaults.ownerNumber || "").replace(/\D/g, "");
  const name = config.developer || defaults.developer || "Owner";
  const botName = config.botName || defaults.botName || "DIFASI BOT";
  if (!num) {
    return reply("\u26A0\uFE0F Owner number is not set. Add OWNER_NUMBER to your .env file.");
  }
  const vcard = "BEGIN:VCARD\nVERSION:3.0\nFN:" + name + "\nORG:" + botName + ";\nTEL;type=CELL;type=VOICE;waid=" + num + ":+" + num + "\nEND:VCARD";
  await sock.sendMessage(jid, {
    contacts: {
      displayName: name,
      contacts: [{
        vcard
      }]
    }
  }, {
    quoted: msg
  });
  await reply("\uD83D\uDC51 *" + name + "*\n\uD83D\uDCF1 +" + num + "\n`  'The Developer Of " + botName + "'   `");
};
