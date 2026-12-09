const fs = require("fs");
const path = require("path");
const {
  get
} = require("./configContext");
const FORBIDDEN = ["phrasecommand", "dev", "pcommand"];
const VALID_PHRASE = /^[A-Za-z]{1,10}$/;
function getBaseDir() {
  const _0x223c7e = get();
  return _0x223c7e.baseDir || path.join(__dirname, "..");
}
function getDbDir() {
  return path.join(getBaseDir(), "src", "phrases");
}
function getDbFile() {
  return path.join(getDbDir(), "phraseDb.json");
}
function isValidPhrase(_0xd1d326) {
  return typeof _0xd1d326 === "string" && VALID_PHRASE.test(_0xd1d326);
}
function loadDb() {
  try {
    const _0x54b76b = getDbFile();
    if (!fs.existsSync(_0x54b76b)) {
      return {};
    }
    return JSON.parse(fs.readFileSync(_0x54b76b, "utf8"));
  } catch (_0x2a677b) {
    return {};
  }
}
function saveDb(_0x56b0c3) {
  try {
    const _0x367b84 = getDbDir();
    fs.mkdirSync(_0x367b84, {
      recursive: true
    });
    fs.writeFileSync(getDbFile(), JSON.stringify(_0x56b0c3, null, 2));
  } catch (_0x1f6399) {
    console.error("[PHRASE_CMD] save error:", _0x1f6399.message);
  }
}
function addPhrase(_0x5504c7, _0x4796ed) {
  if (!isValidPhrase(_0x5504c7)) {
    return {
      error: "Phrase must be 1‑10 letters (A‑Z, a‑z) only. No numbers, symbols, or fancy fonts."
    };
  }
  const _0x4df8ac = _0x5504c7.toLowerCase();
  const _0x190af1 = loadDb();
  if (_0x190af1[_0x4df8ac]) {
    return {
      error: "Phrase already mapped (" + _0x190af1[_0x4df8ac].original + " → " + _0x190af1[_0x4df8ac].command + ")."
    };
  }
  if (Object.values(_0x190af1).some(_0x32b664 => _0x32b664.command === _0x4796ed)) {
    return {
      error: "Command already taken by another phrase."
    };
  }
  _0x190af1[_0x4df8ac] = {
    original: _0x5504c7,
    command: _0x4796ed
  };
  saveDb(_0x190af1);
  return {
    success: true,
    original: _0x5504c7,
    command: _0x4796ed
  };
}
function delPhrase(_0x13ee9b) {
  const _0x18daeb = loadDb();
  const _0x458f25 = _0x13ee9b.toLowerCase();
  if (_0x18daeb[_0x458f25]) {
    delete _0x18daeb[_0x458f25];
    saveDb(_0x18daeb);
    return true;
  }
  return false;
}
function listPhrases() {
  const _0x482dd6 = loadDb();
  return Object.entries(_0x482dd6).map(([_0x5b2aae, _0x22dc03]) => ({
    original: _0x22dc03.original,
    command: _0x22dc03.command,
    norm: _0x5b2aae
  }));
}
function clearPhrases() {
  saveDb({});
  return true;
}
function getPhraseCommand(_0x49a63e) {
  const _0x1ffe8e = loadDb();
  return _0x1ffe8e[_0x49a63e]?.command || null;
}
module.exports = {
  isValidPhrase: isValidPhrase,
  addPhrase: addPhrase,
  delPhrase: delPhrase,
  listPhrases: listPhrases,
  clearPhrases: clearPhrases,
  getPhraseCommand: getPhraseCommand,
  FORBIDDEN: FORBIDDEN
};