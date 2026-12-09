'use strict';

const fs = require("fs");
const path = require("path");
const {
  get
} = require("./configContext");
const DEFAULT_POOL = ["😂", "😭", "❤️", "🥰", "😳", "🙌", "🥲", "😍", "🔥", "💀", "😤", "🙏", "🙄", "🗿", "🙂", "😁", "😘", "😏", "🥵", "🫣", "🤗", "👄", "😎", "🥳", "😕", "😋", "😌", "😩", "😒", "🤔", "👍", "🤧", "🤤", "🫠", "🤭", "😆", "😅", "🤣", "😊", "😇", "🥹", "😉", "😜", "😝", "😛", "🤑", "😠", "😡", "🤬", "😈", "👿", "💯", "🫶", "👏", "🤝", "💪", "🤙", "👌", "✌️", "🤞", "🫰", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍", "🤎", "💔", "❣️", "💕", "💞", "💓", "💗", "💖", "💘", "💝", "💫", "⭐", "🌟", "✨", "🎉", "🎊", "🏆", "🥇", "🎯", "💥", "💢", "💨", "💦", "🌈", "⚡", "🎶", "🎵", "👑", "💎", "🫧", "🧿", "🎀", "🙈", "🙉", "🙊", "🐐", "🦁", "🐯", "🦊", "🦄", "🐉", "🦋", "🌹", "🌺", "🌸", "🍀", "🌙", "☀️", "🌊", "🏔️", "🤡", "👻", "☠️", "🥶", "🥴", "🤢", "🥸", "🧐", "🤓", "🎭", "🎲", "🎮", "🏅", "🚀", "🛸", "🌍", "🌅", "🌌", "🌃", "🏙️", "🎆", "🎇", "🩷", "🩵", "🩶", "🫀", "🧠", "👀", "💅", "🫦", "🌿", "🍃", "🌾", "🍁", "🌻", "🌼", "🌷", "🌱", "🌵", "🎋", "🪴", "🫐", "🍇", "🍓", "🍑", "🥭", "🍍", "🥥", "🍒", "🍌"];
function getHelperFile() {
  const _0x224ddf = get().baseDir || path.join(__dirname, "..");
  return path.join(_0x224ddf, "data", "autoreacthelper.json");
}
const getPool = () => {
  try {
    const _0x3b5586 = getHelperFile();
    if (!fs.existsSync(_0x3b5586)) {
      return DEFAULT_POOL;
    }
    const _0x1c73f1 = JSON.parse(fs.readFileSync(_0x3b5586, "utf8"));
    if (Array.isArray(_0x1c73f1) && _0x1c73f1.length) {
      return _0x1c73f1;
    } else {
      return DEFAULT_POOL;
    }
  } catch {
    return DEFAULT_POOL;
  }
};
const savePool = _0x239372 => {
  try {
    const _0x155417 = getHelperFile();
    const _0x487364 = path.dirname(_0x155417);
    if (!fs.existsSync(_0x487364)) {
      fs.mkdirSync(_0x487364, {
        recursive: true
      });
    }
    fs.writeFileSync(_0x155417, JSON.stringify(_0x239372, null, 2));
    return true;
  } catch {
    return false;
  }
};
const resetPool = () => savePool(DEFAULT_POOL);
const inScope = (_0xcc204d, _0x259140) => {
  if (!_0xcc204d || _0xcc204d === "off" || _0xcc204d === false) {
    return false;
  }
  if (_0xcc204d === true || _0xcc204d === "all") {
    return true;
  }
  if (_0xcc204d === "groups") {
    return _0x259140;
  }
  if (_0xcc204d === "dms") {
    return !_0x259140;
  }
  return false;
};
const enforce = (_0x29ff26, _0x448613, _0x574120, _0x178531, _0x593be1) => {
  if (!inScope(_0x593be1, _0x178531)) {
    return;
  }
  const _0x48d15e = getPool();
  const _0x964712 = _0x48d15e[Math.floor(Math.random() * _0x48d15e.length)];
  setImmediate(async () => {
    try {
      await _0x29ff26.sendMessage(_0x574120, {
        react: {
          text: _0x964712,
          key: _0x448613.key
        }
      });
    } catch (_0x5abd11) {}
  });
};
module.exports = {
  enforce: enforce,
  getPool: getPool,
  savePool: savePool,
  resetPool: resetPool,
  DEFAULT_POOL: DEFAULT_POOL
};