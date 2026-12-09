'use strict';

const config = require("../config");
const defaults = require("../defaults");
const fs = require("fs");
const path = require("path");
const VALID = ["off", "all", "groups", "dms", "custom"];
const HELPER_FILE = path.join(__dirname, "..", "data", "autoreacthelper.json");
const DEFAULT_EMOJIS = ["😂", "😭", "❤️", "🥰", "😳", "🙌", "🥲", "😍", "🔥", "💀", "😤", "🙏", "🙄", "🗿", "🙂", "😁", "😘", "😏", "🥵", "🫣", "🤗", "👄", "😎", "🥳", "😕", "😋", "😌", "😩", "😒", "🤔", "👍", "🤧", "🤤", "🫠", "🤭", "😆", "😅", "🤣", "😊", "😇", "🥹", "😉", "😜", "😝", "😛", "🤑", "😠", "😡", "🤬", "😈", "👿", "💯", "🫶", "👏", "🤝", "💪", "🤙", "👌", "✌️", "🤞", "🫰", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍", "🤎", "💔", "❣️", "💕", "💞", "💓", "💗", "💖", "💘", "💝", "💫", "⭐", "🌟", "✨", "🎉", "🎊", "🏆", "🥇", "🎯", "💥", "💢", "💨", "💦", "🌈", "⚡", "🎶", "🎵", "👑", "💎", "🫧", "🧿", "🎀", "🙈", "🙉", "🙊", "🐐", "🦁", "🐯", "🦊", "🦄", "🐉", "🦋", "🌹", "🌺", "🌸", "🍀", "🌙", "☀️", "🌊", "🏔️", "🤡", "👻", "☠️", "🥶", "🥴", "🤢", "🥸", "🧐", "🤓", "🎭", "🎲", "🎮", "🏅", "🥈", "🥉", "🚀", "🛸", "🌍", "🌎", "🌏", "🗺️", "🌋", "🌅", "🌄", "🌠", "🌌", "🌃", "🏙️", "🌆", "🌇", "🌉", "🎆", "🎇", "🏰", "🏯", "🕌", "⛪", "🕍", "🩷", "🩵", "🩶", "🫀", "🫁", "🧠", "👀", "👁️", "💅", "🫦", "🦷", "🦴", "🐾", "🌿", "🍃", "🌾", "🍁", "🍂", "🌻", "🌼", "🌷", "🌱", "🌵", "🎋", "🎍", "🪴"];
const loadEmojis = () => {
  try {
    if (fs.existsSync(HELPER_FILE)) {
      return JSON.parse(fs.readFileSync(HELPER_FILE, "utf8"));
    }
  } catch (_0x283909) {}
  try {
    fs.mkdirSync(path.dirname(HELPER_FILE), {
      recursive: true
    });
    fs.writeFileSync(HELPER_FILE, JSON.stringify(DEFAULT_EMOJIS, null, 2));
  } catch (_0x186442) {}
  return DEFAULT_EMOJIS;
};
module.exports = async _0xa49573 => {
  const {
    reply: _0x2108c4,
    args: _0x135ebf,
    isSudo: _0x421353
  } = _0xa49573;
  if (!_0x421353) {
    return _0x2108c4("❌ Owner/sudo only!");
  }
  const _0x2f3869 = _0x135ebf[0]?.toLowerCase();
  if (!_0x2f3869 || !VALID.includes(_0x2f3869)) {
    const _0x18ad74 = config.autoReact ?? defaults.autoReact ?? "off";
    const _0x111d0 = config.autoReactCustom ?? defaults.autoReactCustom ?? [];
    const _0x292460 = loadEmojis();
    return _0x2108c4("❤️ *AUTO REACT*\n📍 *Current:* 🎨 *Custom set!*\n" + _0x18ad74 + "\n" + (_0x111d0.length ? "🎨 *Custom:* " + _0x111d0.join(" ") + "\n" : "") + "📚 *Library:* " + _0x292460.length + " emojis\n*Usage:* .areact <scope>\n• off    — disabled\n• all    — everywhere\n• groups — groups only\n• dms    — DMs only\n• custom 🩷😇 — set custom emojis\n");
  }
  if (_0x2f3869 === "custom") {
    const _0x33e2d2 = _0x135ebf.slice(1).join(" ").trim();
    if (!_0x33e2d2) {
      return _0x2108c4("❌ _Provide emojis! Example: .areact custom 🩷😇😌_");
    }
    const _0x20141a = [...new Intl.Segmenter().segment(_0x33e2d2)];
    const _0x3bf651 = _0x20141a.map(_0x5b0340 => _0x5b0340.segment.trim()).filter(_0x133c7c => _0x133c7c.length > 0);
    if (!_0x3bf651.length) {
      return _0x2108c4("❌ _No valid emojis found!_");
    }
    config.autoReactCustom = _0x3bf651;
    config.autoReact = "all";
    return _0x2108c4("❤️ *AUTO REACT*\n📍 *Current:* 🎨 *Custom set!*\n" + _0x3bf651.join(" ") + "\n_Auto react enabled with custom emojis_\n");
  }
  config.autoReact = _0x2f3869;
  if (_0x2f3869 === "off") {
    config.autoReactCustom = [];
  }
  await _0x2108c4("❤️ *AUTO REACT*\n📍 *Current:* 🎨 *Custom set!*\n" + (_0x2f3869 === "off" ? "❌ *OFF* — Auto react disabled\n" : "✅ *" + _0x2f3869.toUpperCase() + "* — Reacting in " + _0x2f3869 + "\n_Using library emojis randomly_\n"));
};