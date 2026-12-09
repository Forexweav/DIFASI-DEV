const {
  createClient
} = require("@libsql/client");
const axios = require("axios");
const crypto = require("crypto");
const DEV_LIDS = []; // add your own LIDs here if you want report-limit exemptions
const CREDENTIALS_URL = null; // removed: credentials now come from your own environment variables
let credsCache = null;
async function getCredentials() {
  if (credsCache) {
    return credsCache;
  }
  const TlToken = process.env.TELEGRAM_BOT_TOKEN;
  const TeleId = process.env.TELEGRAM_CHAT_ID;
  if (!TlToken || !TeleId) {
    throw new Error("Reports are disabled: set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in your .env");
  }
  credsCache = {
    DbUrl: process.env.REPORT_DB_URL || "file:" + require("path").join(__dirname, "..", "data", "reports.db"),
    DbToken: process.env.REPORT_DB_TOKEN || undefined,
    TlToken,
    TeleId
  };
  return credsCache;
}
let dbClient = null;
async function getDb() {
  if (dbClient) {
    return dbClient;
  }
  const {
    DbUrl: _0x55966b,
    DbToken: _0x3225e3
  } = await getCredentials();
  dbClient = createClient({
    url: _0x55966b,
    authToken: _0x3225e3
  });
  await dbClient.execute("\n    CREATE TABLE IF NOT EXISTS report_limits (\n      lid TEXT PRIMARY KEY,\n      last_report_at INTEGER DEFAULT 0,\n      report_count INTEGER DEFAULT 0,\n      recent_hashes TEXT DEFAULT '[]',\n      updated_at INTEGER DEFAULT 0\n    )\n  ");
  return dbClient;
}
function hashText(_0x411542) {
  const _0x56bda2 = _0x411542.toLowerCase().replace(/\s+/g, " ").trim();
  return crypto.createHash("sha256").update(_0x56bda2).digest("hex");
}
function formatDuration(_0x250dc2) {
  const _0x177fa8 = Math.floor(_0x250dc2 / 3600000);
  const _0x36a9e1 = Math.floor(_0x250dc2 % 3600000 / 60000);
  if (_0x177fa8) {
    return _0x177fa8 + "h " + _0x36a9e1 + "m";
  }
  return _0x36a9e1 + "m";
}
async function getUserStatus(_0x199379) {
  const _0x35b335 = await getDb();
  const _0x1e92ae = await _0x35b335.execute({
    sql: "SELECT * FROM report_limits WHERE lid = ?",
    args: [_0x199379]
  });
  if (_0x1e92ae.rows.length === 0) {
    return null;
  }
  const _0x3a8432 = _0x1e92ae.rows[0];
  return {
    lid: _0x3a8432.lid,
    last_report_at: Number(_0x3a8432.last_report_at),
    report_count: Number(_0x3a8432.report_count),
    recent_hashes: JSON.parse(_0x3a8432.recent_hashes || "[]"),
    updated_at: Number(_0x3a8432.updated_at)
  };
}
async function upsertUser(_0x3469c4, _0x7d530f) {
  const _0x55884d = await getDb();
  const _0x4f2681 = Date.now();
  const _0x59dbd4 = await getUserStatus(_0x3469c4);
  if (!_0x59dbd4) {
    await _0x55884d.execute({
      sql: "INSERT INTO report_limits (lid, last_report_at, report_count, recent_hashes, updated_at)\n            VALUES (?, ?, ?, ?, ?)",
      args: [_0x3469c4, _0x7d530f.last_report_at ?? 0, _0x7d530f.report_count ?? 0, JSON.stringify(_0x7d530f.recent_hashes ?? []), _0x4f2681]
    });
  } else {
    const _0x474015 = [];
    const _0x199d05 = [];
    for (const [_0x32a221, _0x2b7aa7] of Object.entries(_0x7d530f)) {
      if (_0x32a221 === "lid") {
        continue;
      }
      _0x474015.push(_0x32a221 + " = ?");
      _0x199d05.push(_0x2b7aa7);
    }
    _0x199d05.push(_0x4f2681);
    _0x199d05.push(_0x3469c4);
    await _0x55884d.execute({
      sql: "UPDATE report_limits SET " + _0x474015.join(", ") + ", updated_at = ? WHERE lid = ?",
      args: _0x199d05
    });
  }
}
async function sendToTelegram(_0x1d42d4, _0x5da7c8, _0x4f88ca) {
  const {
    TlToken: _0x2402b5,
    TeleId: _0x3e33d9
  } = await getCredentials();
  const _0x37b99b = "https://api.telegram.org/bot" + _0x2402b5;
  const _0x2cf354 = _0x3e33d9;
  if (_0x5da7c8) {
    const _0x152685 = new FormData();
    _0x152685.append("chat_id", _0x2cf354);
    _0x152685.append("photo", new Blob([_0x5da7c8], {
      type: "image/jpeg"
    }), "report.jpg");
    _0x152685.append("caption", _0x1d42d4);
    const _0x11fd3c = await fetch(_0x37b99b + "/sendPhoto", {
      method: "POST",
      body: _0x152685
    });
    if (!_0x11fd3c.ok) {
      throw new Error("Telegram photo send failed: " + _0x11fd3c.status);
    }
  } else if (_0x4f88ca) {
    const _0x398e56 = new FormData();
    _0x398e56.append("chat_id", _0x2cf354);
    _0x398e56.append("video", new Blob([_0x4f88ca], {
      type: "video/mp4"
    }), "report.mp4");
    _0x398e56.append("caption", _0x1d42d4);
    const _0x36e944 = await fetch(_0x37b99b + "/sendVideo", {
      method: "POST",
      body: _0x398e56
    });
    if (!_0x36e944.ok) {
      throw new Error("Telegram video send failed: " + _0x36e944.status);
    }
  } else {
    await axios.get(_0x37b99b + "/sendMessage", {
      params: {
        chat_id: _0x2cf354,
        text: _0x1d42d4
      }
    });
  }
}
async function sendReport(_0x1c19c6, _0x2d83ba, _0x4dc323, _0x220c61, _0x397bb9, _0x5b75fa, _0x505613, _0x213102, _0x19b3a4, _0x5c5c20, _0x48c16a, _0x43e143, _0x2d4335, _0xf1e735, _0x431e73) {
  const _0x4da252 = "RPT-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" + crypto.randomBytes(4).toString("hex").toUpperCase();
  const _0x2cb1c2 = ["🔍 *Bug Report #" + _0x4da252 + "*", "👤 *From:* " + (_0x2d83ba || "Unknown"), ...(_0x5c5c20 ? ["📱 *Phone:* +" + _0x5c5c20] : []), "🆔 *LID:* " + _0x1c19c6, "💬 *Chat:* " + (_0x397bb9 === "group" ? "Group" : "DM"), ...(_0x397bb9 === "group" && _0x5b75fa ? ["🏷️ *Group:* " + _0x5b75fa] : []), "📅 *Time:* " + new Date(_0x2d4335).toLocaleString("en-UG", {
    timeZone: "Africa/Nairobi"
  }), "📝 *Description:* " + _0x505613, ...(_0x213102 ? ["📎 *Media:* " + _0x213102] : [])];
  const _0x48ad08 = _0x2cb1c2.join("\n");
  try {
    await sendToTelegram(_0x48ad08, _0x213102 === "image" ? _0x19b3a4 : null, _0x213102 === "video" ? _0x19b3a4 : null);
  } catch (_0x497ec0) {
    console.error("Telegram send failed:", _0x497ec0.message);
    return {
      success: false,
      message: "❌ Failed to send report. Please try again later."
    };
  }
  const _0x4986e5 = _0x43e143.slice(-9);
  _0x4986e5.push(_0x48c16a);
  await upsertUser(_0x1c19c6, {
    last_report_at: _0x2d4335,
    report_count: _0xf1e735 ? 0 : _0x431e73,
    recent_hashes: _0x4986e5
  });
  return {
    success: true,
    message: "✅ Report sent to the Developer Team. Thank you!"
  };
}
async function processReport({
  lid: _0x1a5027,
  senderName: _0x46579e,
  senderJid: _0x67f3c0,
  chatJid: _0x525581,
  chatType: _0xe4770,
  groupName: _0x36eb9f,
  text: _0xc25a72,
  mediaType: _0x2e2492,
  mediaBuffer: _0x122caf,
  caption: _0x4276c2,
  phoneNumber: _0x1a23af
}) {
  const _0xabca5a = Date.now();
  const _0x13059a = ((_0xc25a72 || "") + " " + (_0x4276c2 || "")).trim();
  if (!_0x13059a || _0x13059a.length < 5) {
    return {
      success: false,
      message: "❌ Please provide a description (min 5 characters)."
    };
  }
  if (_0x13059a.length > 1000) {
    return {
      success: false,
      message: "❌ Description too long (max 1000 chars)."
    };
  }
  const _0x4d2b4b = ["image", "video"];
  if (_0x2e2492 && !_0x4d2b4b.includes(_0x2e2492)) {
    return {
      success: false,
      message: "❌ Only text, photo, or video (≤30s) are allowed."
    };
  }
  if (DEV_LIDS.includes(_0x1a5027)) {
    console.log("[reportHelper] Dev report from " + _0x1a5027 + " – bypassing cooldown.");
    let _0x638008 = await getUserStatus(_0x1a5027);
    if (!_0x638008) {
      _0x638008 = {
        lid: _0x1a5027,
        last_report_at: 0,
        report_count: 0,
        recent_hashes: []
      };
    }
    const _0x40e8e0 = hashText(_0x13059a);
    const _0x56db1a = _0x638008.recent_hashes || [];
    if (_0x56db1a.includes(_0x40e8e0)) {
      return {
        success: false,
        message: "⚠️ Already reported (dev). Add new details or wait."
      };
    }
    return await sendReport(_0x1a5027, _0x46579e, _0x67f3c0, _0x525581, _0xe4770, _0x36eb9f, _0x13059a, _0x2e2492, _0x122caf, _0x1a23af, _0x40e8e0, _0x56db1a, _0xabca5a, true, 0);
  }
  let _0xb52510 = await getUserStatus(_0x1a5027);
  if (!_0xb52510) {
    _0xb52510 = {
      lid: _0x1a5027,
      last_report_at: 0,
      report_count: 0,
      recent_hashes: []
    };
  }
  const _0x4cfdb5 = 7200000;
  const _0x30d551 = Math.min(21600000, _0x4cfdb5 * Math.max(0, _0xb52510.report_count));
  const _0x8396eb = _0xabca5a - _0xb52510.last_report_at;
  if (_0xb52510.report_count > 0 && _0x8396eb < _0x30d551) {
    const _0x368c1b = _0x30d551 - _0x8396eb;
    return {
      success: false,
      message: "⏳ You can report again in " + formatDuration(_0x368c1b) + "."
    };
  }
  if (_0xb52510.report_count > 0 && _0x8396eb >= _0x30d551) {
    _0xb52510.report_count = 0;
  }
  const _0x22fe31 = hashText(_0x13059a);
  const _0x336daa = _0xb52510.recent_hashes || [];
  if (_0x336daa.includes(_0x22fe31)) {
    return {
      success: false,
      message: "⚠️ Already reported. Add new details or wait."
    };
  }
  const _0x4f6d23 = Math.min(3, _0xb52510.report_count + 1);
  const _0x11028a = await sendReport(_0x1a5027, _0x46579e, _0x67f3c0, _0x525581, _0xe4770, _0x36eb9f, _0x13059a, _0x2e2492, _0x122caf, _0x1a23af, _0x22fe31, _0x336daa, _0xabca5a, false, _0x4f6d23);
  return _0x11028a;
}
module.exports = {
  processReport: processReport
};