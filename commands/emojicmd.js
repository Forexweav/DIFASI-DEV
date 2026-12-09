'use strict';

const fs = require("fs");
const path = require("path");
const config = require("../config");
const {
  loadDb,
  saveDb,
  FORBIDDEN
} = require("../lib/emojiCommand");
const emojiBlob = require("../lib/emojiBlob.json");
const validEmojis = new Set(emojiBlob);
const SKIN_TONES = ["🏻", "🏼", "🏽", "🏾", "🏿"];
const stripSkinTone = _0x5d8a86 => {
  let _0x2a97fb = _0x5d8a86;
  for (const _0x2a4dfe of SKIN_TONES) {
    _0x2a97fb = _0x2a97fb.split(_0x2a4dfe).join("");
  }
  return _0x2a97fb;
};
const COMMANDS_DIR = path.join(__dirname, "..", "commands");
const commandExists = _0x42a455 => {
  return fs.existsSync(path.join(COMMANDS_DIR, _0x42a455 + ".js"));
};
module.exports = async _0x411869 => {
  const {
    reply: _0x4a3225,
    isSudo: _0x2d8e78,
    args: _0x2d510c
  } = _0x411869;
  if (!_0x2d8e78) {
    return _0x4a3225("❌ Only owner/sudo can use this command !");
  }
  const _0x591656 = (_0x2d510c[0] || "").toLowerCase();
  const _0x74503e = _0x2d510c[1];
  const _0x1e29eb = _0x2d510c[2];
  if (!_0x591656 || !["set", "del"].includes(_0x591656)) {
    return _0x4a3225("Usage: *.emojicmd <action>*\n\n*Actions:*\n• `set <emoji> <command>` — Map emoji to command\n• `del <emoji>`           — Remove mapping\n\nExample: `.emojicmd set 😂 tag`");
  }
  const _0x5ec84a = loadDb();
  if (_0x591656 === "set") {
    if (!_0x74503e || !_0x1e29eb) {
      return _0x4a3225("❌ Usage: `.emojicmd set <emoji> <command>`");
    }
    const _0xbd66b9 = _0x1e29eb.toLowerCase();
    const _0x13f49a = stripSkinTone(_0x74503e);
    if (!validEmojis.has(_0x74503e) && !validEmojis.has(_0x13f49a)) {
      return _0x4a3225("❌ Rejected!\n\nOnly *one emoji* is allowed.\nNo words, numbers, abbreviations, or symbols.\n\n");
    }
    const _0x3a9366 = config.prefix || ".";
    if (_0x74503e === _0x3a9366) {
      return _0x4a3225("❌ Collision detected!\n" + (_0x74503e + " is currently the bot prefix.\n") + "Change prefix first: .setprefix <new>");
    }
    if (_0x5ec84a[_0x74503e]) {
      return _0x4a3225("❌ Emoji is Already mapped!\n\n" + (_0x74503e + " → *" + _0x5ec84a[_0x74503e] + "*\n\n") + ("Remove it first: .emojicmd del " + _0x74503e));
    }
    const _0x430f37 = Object.keys(_0x5ec84a).find(_0x130ed5 => _0x5ec84a[_0x130ed5] === _0xbd66b9);
    if (_0x430f37) {
      return _0x4a3225("❌ Command already taken!\n\n" + ("*" + _0xbd66b9 + "* is already mapped to " + _0x430f37 + "\n\n") + "One command = one emoji. No duplicates.");
    }
    if (FORBIDDEN.includes(_0xbd66b9)) {
      return _0x4a3225("❌ Cannot map to setter commands!");
    }
    if (!commandExists(_0xbd66b9)) {
      return _0x4a3225("❌ Command *" + _0xbd66b9 + "* does not exist in the system!");
    }
    _0x5ec84a[_0x74503e] = _0xbd66b9;
    saveDb(_0x5ec84a);
    return _0x4a3225("✅ " + _0x74503e + " now works as → *" + _0xbd66b9 + "*");
  }
  if (_0x591656 === "del") {
    if (!_0x74503e) {
      return _0x4a3225("❌ Usage: `.emojicmd del <emoji>`");
    }
    if (!_0x5ec84a[_0x74503e]) {
      return _0x4a3225("❌ " + _0x74503e + " is not mapped!");
    }
    delete _0x5ec84a[_0x74503e];
    saveDb(_0x5ec84a);
    return _0x4a3225("✅ EmojiCmd Removed " + _0x74503e);
  }
};