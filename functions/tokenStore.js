const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const os = require("os");
const {
  execSync
} = require("child_process");
const STORE_FILE = require("./storagePaths").TOKEN_STORE_FILE;
const PANEL_ID = (process.env.P_SERVER_UUID || os.hostname() || "unknown").trim();
const PANEL_SUFFIX = PANEL_ID.replace(/[^a-zA-Z0-9]/g, "").slice(-6) || "zzzzzz";
let cachedUrl = null;
function getPublicUrl() {
  if (cachedUrl) {
    return cachedUrl;
  }
  const _pub = (process.env.PUBLIC_URL || process.env.RAILWAY_PUBLIC_DOMAIN || "").trim();
  if (_pub) {
    cachedUrl = (/^https?:\/\//.test(_pub) ? _pub : "https://" + _pub).replace(/\/*$/, "/");
    return cachedUrl;
  }
  const _0x2630cb = process.env.SERVER_PORT || process.env.PORT || 3000;
  let _0x298d44 = "127.0.0.1";
  try {
    const _0x1fe195 = execSync("curl -4 -s --max-time 4 ifconfig.me", {
      timeout: 6000
    }).toString().trim();
    if (_0x1fe195) {
      _0x298d44 = _0x1fe195;
    }
  } catch (_0x5b2d93) {}
  cachedUrl = "http://" + _0x298d44 + ":" + _0x2630cb + "/";
  return cachedUrl;
}
function emptyStore() {
  return {
    panel_id: PANEL_ID,
    public_url: getPublicUrl(),
    tokens: {},
    phones: {}
  };
}
function load() {
  try {
    if (!fs.existsSync(STORE_FILE)) {
      return emptyStore();
    }
    const _0x481099 = JSON.parse(fs.readFileSync(STORE_FILE, "utf8"));
    if (!_0x481099.tokens) {
      _0x481099.tokens = {};
    }
    if (!_0x481099.phones) {
      _0x481099.phones = {};
    }
    _0x481099.panel_id = PANEL_ID;
    _0x481099.public_url = getPublicUrl();
    return _0x481099;
  } catch (_0xcca801) {
    return emptyStore();
  }
}
function save(_0x5a31b9) {
  const _0x106b7c = STORE_FILE + ".tmp";
  fs.writeFileSync(_0x106b7c, JSON.stringify(_0x5a31b9, null, 2));
  fs.renameSync(_0x106b7c, STORE_FILE);
}
function generateToken() {
  const _0x4e4ba6 = crypto.randomBytes(8).toString("hex");
  return "vg_" + _0x4e4ba6 + "_" + PANEL_SUFFIX;
}
function ensureTokenForBot(_0x25b3f5, _0x2cb076) {
  const _0x4b41e6 = load();
  for (const [_0x455d7b, _0x4078b4] of Object.entries(_0x4b41e6.tokens)) {
    if (_0x4078b4.botId === _0x25b3f5) {
      if (_0x2cb076 && _0x4078b4.phone !== _0x2cb076) {
        if (_0x4078b4.phone && _0x4b41e6.phones[_0x4078b4.phone] === _0x455d7b) {
          delete _0x4b41e6.phones[_0x4078b4.phone];
        }
        _0x4078b4.phone = _0x2cb076;
        _0x4b41e6.phones[_0x2cb076] = _0x455d7b;
        save(_0x4b41e6);
      }
      return _0x455d7b;
    }
  }
  const _0x57dceb = generateToken();
  _0x4b41e6.tokens[_0x57dceb] = {
    phone: _0x2cb076 || null,
    botId: _0x25b3f5,
    status: "LOGGEDOUT",
    createdAt: new Date().toISOString(),
    pairedAt: null
  };
  if (_0x2cb076) {
    _0x4b41e6.phones[_0x2cb076] = _0x57dceb;
  }
  save(_0x4b41e6);
  return _0x57dceb;
}
function createTokenForNewBot(_0x3f5f2d, _0x2d9823 = null) {
  const _0xb0118e = load();
  if (Object.values(_0xb0118e.tokens).some(_0x2f39df => _0x2f39df.botId === _0x3f5f2d)) {
    return {
      error: "BOTID_EXISTS"
    };
  }
  const _0x37dce7 = generateToken();
  _0xb0118e.tokens[_0x37dce7] = {
    phone: _0x2d9823 || null,
    botId: _0x3f5f2d,
    status: "LOGGEDOUT",
    createdAt: new Date().toISOString(),
    pairedAt: null
  };
  if (_0x2d9823) {
    _0xb0118e.phones[_0x2d9823] = _0x37dce7;
  }
  save(_0xb0118e);
  return {
    token: _0x37dce7,
    botId: _0x3f5f2d
  };
}
function createTicketToken(_0x30667f = null) {
  const _0x58faf9 = load();
  if (!_0x30667f) {
    const _0x9bc66d = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789";
    _0x30667f = "VANG";
    for (let _0x565039 = 0; _0x565039 < 4; _0x565039++) {
      _0x30667f += _0x9bc66d[Math.floor(Math.random() * _0x9bc66d.length)];
    }
  }
  if (!/^[A-Za-z0-9]{3,15}$/.test(_0x30667f)) {
    return {
      error: "INVALID_BOTID"
    };
  }
  if (Object.values(_0x58faf9.tokens).some(_0x1bfd16 => _0x1bfd16.botId === _0x30667f)) {
    return {
      error: "BOTID_EXISTS"
    };
  }
  const _0x59febb = generateToken();
  _0x58faf9.tokens[_0x59febb] = {
    phone: null,
    botId: _0x30667f,
    status: "LOGGEDOUT",
    createdAt: new Date().toISOString(),
    pairedAt: null
  };
  save(_0x58faf9);
  return {
    token: _0x59febb,
    botId: _0x30667f
  };
}
function getToken(_0x48cc8a) {
  const _0x7ff65f = load();
  return _0x7ff65f.tokens[_0x48cc8a] || null;
}
function getTokenForPhone(_0x12b2d0) {
  const _0x3efd5a = load();
  return _0x3efd5a.phones[_0x12b2d0] || null;
}
function setStatus(_0x3823f5, _0x9e2f4b) {
  const _0x266d27 = load();
  if (!_0x266d27.tokens[_0x3823f5]) {
    return false;
  }
  _0x266d27.tokens[_0x3823f5].status = _0x9e2f4b;
  if (_0x9e2f4b === "LIVE") {
    _0x266d27.tokens[_0x3823f5].pairedAt = new Date().toISOString();
  }
  save(_0x266d27);
  return true;
}
function linkPhone(_0x50bc03, _0x3314fa) {
  const _0x377edd = load();
  if (!_0x377edd.tokens[_0x50bc03]) {
    return {
      error: "TOKEN_NOT_FOUND"
    };
  }
  const _0x338d33 = _0x377edd.phones[_0x3314fa];
  if (_0x338d33 && _0x338d33 !== _0x50bc03) {
    const _0x225124 = _0x377edd.tokens[_0x338d33]?.phone;
    if (_0x225124 && _0x377edd.phones[_0x225124] === _0x338d33) {
      delete _0x377edd.phones[_0x225124];
    }
    delete _0x377edd.tokens[_0x338d33];
  }
  const _0x2e68ff = _0x377edd.tokens[_0x50bc03].phone;
  if (_0x2e68ff && _0x2e68ff !== _0x3314fa) {
    delete _0x377edd.phones[_0x2e68ff];
  }
  _0x377edd.tokens[_0x50bc03].phone = _0x3314fa;
  _0x377edd.tokens[_0x50bc03].status = "LIVE";
  _0x377edd.tokens[_0x50bc03].pairedAt = new Date().toISOString();
  _0x377edd.phones[_0x3314fa] = _0x50bc03;
  save(_0x377edd);
  return {
    ok: true
  };
}
function restoreTokenState(token, previousRecord) {
  const store = load();
  const current = store.tokens[token];
  if (!current || !previousRecord || typeof previousRecord !== "object") {
    return false;
  }

  const restored = { ...previousRecord };
  if (restored.phone) {
    const assignedToken = store.phones[restored.phone];
    if (assignedToken && assignedToken !== token) {
      return false;
    }
  }

  if (current.phone && store.phones[current.phone] === token) {
    delete store.phones[current.phone];
  }
  if (restored.phone) {
    store.phones[restored.phone] = token;
  }
  store.tokens[token] = restored;
  save(store);
  return true;
}
function deleteToken(_0x1b0a0c) {
  const _0x5a7993 = load();
  if (!_0x5a7993.tokens[_0x1b0a0c]) {
    return false;
  }
  const _0x11bfc8 = _0x5a7993.tokens[_0x1b0a0c].phone;
  if (_0x11bfc8 && _0x5a7993.phones[_0x11bfc8] === _0x1b0a0c) {
    delete _0x5a7993.phones[_0x11bfc8];
  }
  delete _0x5a7993.tokens[_0x1b0a0c];
  save(_0x5a7993);
  return true;
}
function listTokens() {
  const _0x4bccc2 = load();
  return Object.entries(_0x4bccc2.tokens).map(([_0x27bd8c, _0x3a71d0]) => ({
    token: _0x27bd8c,
    masked: _0x27bd8c.slice(0, 5) + "***" + _0x27bd8c.slice(-3),
    phone: _0x3a71d0.phone,
    botId: _0x3a71d0.botId,
    status: _0x3a71d0.status
  }));
}
module.exports = {
  getPanelId: () => PANEL_ID,
  getPanelSuffix: () => PANEL_SUFFIX,
  getPublicUrl: getPublicUrl,
  ensureTokenForBot: ensureTokenForBot,
  createTokenForNewBot: createTokenForNewBot,
  createTicketToken: createTicketToken,
  getToken: getToken,
  getTokenForPhone: getTokenForPhone,
  setStatus: setStatus,
  linkPhone: linkPhone,
  restoreTokenState: restoreTokenState,
  deleteToken: deleteToken,
  listTokens: listTokens,
  load: load,
  save: save
};