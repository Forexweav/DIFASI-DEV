const fs = require("fs");
const path = require("path");
const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const {
  get
} = require("./configContext");
const COMMANDS_DIR = path.join(__dirname, "..", "commands");
function getBaseDir() {
  const _0x41d479 = get();
  return _0x41d479.baseDir || path.join(__dirname, "..");
}
function getStickerDir() {
  return path.join(getBaseDir(), "src", "stickers");
}
function getDbFile() {
  return path.join(getStickerDir(), "stickers.json");
}
function ensureStickerDir() {
  const _0x9c5495 = getStickerDir();
  fs.mkdirSync(_0x9c5495, {
    recursive: true
  });
  return _0x9c5495;
}
const loadMappings = () => {
  try {
    const _0x51ae30 = getDbFile();
    if (!fs.existsSync(_0x51ae30)) {
      return {};
    }
    return JSON.parse(fs.readFileSync(_0x51ae30, "utf8"));
  } catch (_0x2e7f41) {
    return {};
  }
};
const saveMappings = _0x568e1b => {
  ensureStickerDir();
  fs.writeFileSync(getDbFile(), JSON.stringify(_0x568e1b, null, 2));
};
const getStickerSha = _0xdb1f1d => {
  const _0x12e9bc = _0xdb1f1d?.message?.stickerMessage || _0xdb1f1d?.stickerMessage;
  if (!_0x12e9bc?.fileSha256) {
    return null;
  }
  const _0xd11f27 = _0x12e9bc.fileSha256;
  if (Buffer.isBuffer(_0xd11f27)) {
    return _0xd11f27.toString("base64");
  }
  return String(_0xd11f27);
};
const commandExists = _0x55a8e0 => {
  return fs.existsSync(path.join(COMMANDS_DIR, _0x55a8e0 + ".js"));
};
const registerSticker = async (_0x1902e2, _0x3698bf, _0x5340fa) => {
  const _0x44880e = loadMappings();
  if (!commandExists(_0x5340fa)) {
    return {
      error: "Command *" + _0x5340fa + "* does not exist."
    };
  }
  if (_0x44880e[_0x5340fa]) {
    return {
      error: "Command *" + _0x5340fa + "* is already mapped to another sticker."
    };
  }
  const _0xdbab3f = getStickerSha(_0x3698bf);
  if (!_0xdbab3f) {
    return {
      error: "Could not read sticker SHA. Is it a valid sticker?"
    };
  }
  const _0x119f58 = Object.entries(_0x44880e).find(([_0x448ddc, _0x4b403d]) => _0x4b403d.sha === _0xdbab3f);
  if (_0x119f58) {
    return {
      error: "This sticker is already mapped to *" + _0x119f58[0] + "*."
    };
  }
  let _0x4918d8;
  try {
    _0x4918d8 = await downloadMediaMessage(_0x3698bf, "buffer", {});
  } catch (_0x2dd12b) {
    return {
      error: "Failed to download sticker."
    };
  }
  ensureStickerDir();
  const _0x1e5cb9 = _0xdbab3f + ".webp";
  fs.writeFileSync(path.join(getStickerDir(), _0x1e5cb9), _0x4918d8);
  _0x44880e[_0x5340fa] = {
    sha: _0xdbab3f,
    file: _0x1e5cb9
  };
  saveMappings(_0x44880e);
  return {
    success: true,
    command: _0x5340fa
  };
};
const removeMapping = _0x1e2cb5 => {
  const _0x16254f = loadMappings();
  if (_0x16254f[_0x1e2cb5]) {
    const _0x333418 = _0x16254f[_0x1e2cb5];
    delete _0x16254f[_0x1e2cb5];
    try {
      fs.unlinkSync(path.join(getStickerDir(), _0x333418.file));
    } catch (_0x506fc3) {}
    saveMappings(_0x16254f);
    return true;
  }
  for (const [_0x299f9a, _0x43cad3] of Object.entries(_0x16254f)) {
    if (_0x43cad3.sha === _0x1e2cb5) {
      delete _0x16254f[_0x299f9a];
      try {
        fs.unlinkSync(path.join(getStickerDir(), _0x43cad3.file));
      } catch (_0x240ff2) {}
      saveMappings(_0x16254f);
      return true;
    }
  }
  return false;
};
const listMappings = () => {
  const _0x122b9c = loadMappings();
  return Object.entries(_0x122b9c).map(([_0x3159af, _0x212b89]) => ({
    command: _0x3159af,
    ..._0x212b89
  }));
};
const findCommandBySha = _0xa37a52 => {
  const _0xd795a7 = loadMappings();
  for (const [_0x266226, _0x1b279e] of Object.entries(_0xd795a7)) {
    if (_0x1b279e.sha === _0xa37a52) {
      return _0x266226;
    }
  }
  return null;
};
module.exports = {
  getStickerSha: getStickerSha,
  registerSticker: registerSticker,
  removeMapping: removeMapping,
  listMappings: listMappings,
  findCommandBySha: findCommandBySha,
  commandExists: commandExists,
  getStickerDir: getStickerDir
};