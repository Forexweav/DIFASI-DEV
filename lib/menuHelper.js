const fs = require("fs");
const path = require("path");
const os = require("os");
const config = require("../config");
const defaults = require("../defaults");
const {
  formatUptime
} = require("./utils");
const {
  get
} = require("./configContext");
const pkg = require("../package.json");
let categories = require("./menu/categories.json");
categories = categories.map(_0x1994ab => ({
  ..._0x1994ab,
  commands: [..._0x1994ab.commands].sort((_0x6cb057, _0x1b60be) => _0x6cb057.toLowerCase().localeCompare(_0x1b60be.toLowerCase()))
}));
function getBaseDir() {
  const _0x3b6002 = get();
  return _0x3b6002.baseDir || path.join(__dirname, "..");
}
const getRandomQuote = () => {
  try {
    const _0x51daa7 = path.join(__dirname, "..", "data", "quotes.json");
    if (fs.existsSync(_0x51daa7)) {
      const _0x53d129 = fs.readFileSync(_0x51daa7, "utf8");
      const _0x18d83f = JSON.parse(_0x53d129);
      if (Array.isArray(_0x18d83f) && _0x18d83f.length) {
        const _0x2afad2 = _0x18d83f[Math.floor(Math.random() * _0x18d83f.length)];
        return "_\"" + _0x2afad2.quote + "\"_";
      }
    }
  } catch (_0x2fd733) {}
  return "_\"The best way to predict the future is to create it.\"_";
};
function formatBytes(_0x21ce42) {
  if (!_0x21ce42 || _0x21ce42 <= 0) {
    return "0 MB";
  }
  const _0x424338 = ["B", "KB", "MB", "GB", "TB"];
  const _0x35ddfe = Math.floor(Math.log(_0x21ce42) / Math.log(1024));
  return (_0x21ce42 / Math.pow(1024, _0x35ddfe)).toFixed(1) + " " + _0x424338[_0x35ddfe];
}
function getRealRam() {
  const _0x3c97ea = os.totalmem();
  const _0x2788db = os.freemem();
  const _0x44f650 = _0x3c97ea - _0x2788db;
  const _0x9a45af = _0x3c97ea > 0 ? Math.round(_0x44f650 / _0x3c97ea * 100) : 0;
  const _0x3001ee = "█".repeat(Math.floor(_0x9a45af / 10)) + "░".repeat(10 - Math.floor(_0x9a45af / 10));
  return {
    used: _0x44f650,
    total: _0x3c97ea,
    percent: _0x9a45af,
    bar: _0x3001ee,
    label: formatBytes(_0x44f650) + " of " + formatBytes(_0x3c97ea)
  };
}
function getMenuMediaPaths(_0x12e2b2) {
  const _0x38c522 = path.join(_0x12e2b2, "assets", "menuimage.jpg");
  const _0x30901d = path.join(_0x12e2b2, "assets", "menuvideo.mp4");
  const _0x46205e = path.join(__dirname, "..", "assets", "backup", "botimage.jpg");
  const _0x474a3a = path.join(__dirname, "..", "assets", "backup", "menuvideo.mp4");
  return {
    menuImagePath: fs.existsSync(_0x38c522) ? _0x38c522 : _0x46205e,
    menuVideoPath: fs.existsSync(_0x30901d) ? _0x30901d : _0x474a3a
  };
}
const getFakePing = () => {
  const _0x4e81ce = [[34, 100], [200, 299], [316, 466], [950, 1000]];
  const [_0x5aafa8, _0x32e548] = _0x4e81ce[Math.floor(Math.random() * _0x4e81ce.length)];
  return Math.floor(Math.random() * (_0x32e548 - _0x5aafa8 + 1)) + _0x5aafa8;
};
function resolveUserTimezone(_0x4b446a) {
  try {
    const _0x44263b = require("./timeZonesManager");
    return _0x44263b.getTzOrDefault(_0x4b446a);
  } catch (_0x3dc39b) {
    return config.defaultTimezone || defaults.defaultTimezone || "Africa/Nairobi";
  }
}
function buildBaseCtx(_0x2ed6cf, _0x531287 = {}) {
  const {
    sock: _0x299a4f,
    msg: _0x587da0,
    jid: _0x12c1c9,
    sender: _0x36b8c3,
    senderNum: _0x3d2038
  } = _0x2ed6cf;
  const _0x1f1358 = config.prefix || defaults.prefix || ".";
  const _0x49a17b = config.botName || defaults.botName || "DIFASI BOT";
  const _0x47a95e = config.mode || defaults.mode || "public";
  const _0x4319d5 = config.ownerNumber || defaults.ownerNumber || "";
  const _0x266b5a = config.developer || defaults.developer || "DIFASI";
  const _0x5804b5 = _0x4319d5 ? _0x4319d5 + "@s.whatsapp.net" : null;
  const _0x5a1e9e = formatUptime(process.uptime());
  const _0x1a98a7 = resolveUserTimezone(_0x3d2038);
  const _0x1e3bdd = new Date().toLocaleString("en-GB", {
    timeZone: _0x1a98a7,
    hour12: false,
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
  const _0x39a314 = getRealRam();
  const _0xb60f1e = _0x531287.ping ? _0x531287.ping + "ms" : getFakePing() + "ms";
  const _0x11d047 = _0x1f1358 === "none" || _0x1f1358 === "" ? "" : _0x1f1358;
  const _0x384cb7 = path.join(__dirname, "..", "commands");
  const _0x21bb22 = fs.readdirSync(_0x384cb7).filter(_0x1455d0 => _0x1455d0.endsWith(".js")).length;
  const _0x30d749 = getRandomQuote();
  const _0x25fae6 = getMenuMediaPaths(getBaseDir());
  return {
    sock: _0x299a4f,
    msg: _0x587da0,
    jid: _0x12c1c9,
    sender: _0x36b8c3,
    senderNum: _0x3d2038,
    prefix: _0x1f1358,
    botName: _0x49a17b,
    mode: _0x47a95e,
    owner: _0x4319d5,
    ownerJid: _0x5804b5,
    developer: _0x266b5a,
    uptime: _0x5a1e9e,
    time: _0x1e3bdd,
    timezone: _0x1a98a7,
    ping: _0xb60f1e,
    ramPercent: _0x39a314.percent,
    progressBar: _0x39a314.bar,
    ramLabel: _0x39a314.label,
    menuImagePath: _0x25fae6.menuImagePath,
    menuVideoPath: _0x25fae6.menuVideoPath,
    p: _0x11d047,
    cmdCount: _0x21bb22,
    quote: _0x30d749,
    categories: categories,
    version: pkg.version || "2.1.8",
    mentions: [_0x36b8c3, _0x5804b5].filter(Boolean)
  };
}
function buildMenuPayload(_0x3f03f1, _0x35edbc, _0x334755 = {}) {
  const _0x3a77ff = buildBaseCtx(_0x35edbc, _0x334755);
  const _0x2709e1 = path.join(__dirname, "menu", "style" + _0x3f03f1 + ".js");
  if (!fs.existsSync(_0x2709e1)) {
    return require("./menu/style1")(_0x3a77ff);
  }
  try {
    const _0x92fd80 = require(_0x2709e1);
    return _0x92fd80(_0x3a77ff);
  } catch (_0x5ab9a4) {
    console.error("[MENU] Style load error:", _0x5ab9a4.message);
    return require("./menu/style1")(_0x3a77ff);
  }
}
module.exports = {
  buildMenuPayload: buildMenuPayload
};