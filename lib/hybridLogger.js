'use strict';

const config = require("../config");
const defaults = require("../defaults");
const BOT_TZ = config.timezone || config.timeZone || defaults.timezone || defaults.timeZone || "Africa/Nairobi";
const RST = "[0m";
function rgb(_0x5a32ac, _0x199e89, _0x2a7f1b, _0x1642f5) {
  return "[38;2;" + _0x5a32ac + ";" + _0x199e89 + ";" + _0x2a7f1b + "m" + _0x1642f5 + RST;
}
function lolcat(_0x3b04f2, _0x211e3d = 0.1, _0x492e91 = 0) {
  let _0x5ba41b = "";
  for (let _0x28a0c8 = 0; _0x28a0c8 < _0x3b04f2.length; _0x28a0c8++) {
    const _0x30e39c = Math.floor(Math.sin(_0x211e3d * _0x28a0c8 + _0x492e91 + 0) * 127 + 128);
    const _0xecb710 = Math.floor(Math.sin(_0x211e3d * _0x28a0c8 + _0x492e91 + Math.PI * 2 / 3) * 127 + 128);
    const _0x57a920 = Math.floor(Math.sin(_0x211e3d * _0x28a0c8 + _0x492e91 + Math.PI * 4 / 3) * 127 + 128);
    _0x5ba41b += "[38;2;" + _0x30e39c + ";" + _0xecb710 + ";" + _0x57a920 + "m" + _0x3b04f2[_0x28a0c8];
  }
  return _0x5ba41b + RST;
}
function dimRainbow(_0x34bc55) {
  let _0x21e698 = "";
  for (let _0x3b48f8 = 0; _0x3b48f8 < _0x34bc55.length; _0x3b48f8++) {
    const _0x4e36c2 = Math.floor(Math.sin(_0x3b48f8 * 0.1) * 60 + 60);
    const _0x5e8434 = Math.floor(Math.sin(_0x3b48f8 * 0.1 + Math.PI * 2 / 3) * 60 + 60);
    const _0x4b87b6 = Math.floor(Math.sin(_0x3b48f8 * 0.1 + Math.PI * 4 / 3) * 60 + 60);
    _0x21e698 += "[38;2;" + _0x4e36c2 + ";" + _0x5e8434 + ";" + _0x4b87b6 + "m" + _0x34bc55[_0x3b48f8];
  }
  return _0x21e698 + RST;
}
const timestamp = () => {
  try {
    return new Date().toLocaleString("en-KE", {
      timeZone: BOT_TZ,
      hour12: true,
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }).replace(/,/g, "");
  } catch (_0x17657e) {
    return new Date().toISOString();
  }
};
const fullMessageTime = () => {
  try {
    const _0x1155e9 = new Date();
    const _0x56fce1 = _0x1155e9.toLocaleString("en-US", {
      weekday: "long",
      timeZone: BOT_TZ
    });
    const _0x3205db = _0x1155e9.toLocaleTimeString("en-KE", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: BOT_TZ
    });
    return _0x56fce1 + ", " + _0x3205db;
  } catch (_0x232510) {
    return new Date().toLocaleString();
  }
};
const typeEmojis = {
  text: "📝",
  photo: "📸",
  video: "🎥",
  audio: "🎵",
  sticker: "🎨",
  document: "📄",
  contact: "👤",
  location: "📍",
  poll: "📊",
  reaction: "👍",
  command: "⚡",
  unknown: "❓"
};
const printMessageBox = _0x528423 => {
  const _0x31020b = _0x528423.isCommand || _0x528423.type === "command";
  const _0x4f120c = _0x31020b ? "command" : _0x528423.type || "unknown";
  const _0x5f58bf = typeEmojis[_0x4f120c] || "💬";
  console.log("");
  console.log(lolcat(">>".repeat(8), 0.15, 0) + rgb(255, 215, 0, "『 " + _0x5f58bf + " DIFASI BOT 』") + lolcat("<<".repeat(8), 0.15, Math.PI));
  console.log(lolcat(">> Type:      ", 0.1, 0) + rgb(0, 191, 255, _0x4f120c.toUpperCase()) + (_0x31020b ? rgb(255, 0, 255, " ⚡") : ""));
  console.log(lolcat(">> Time:      ", 0.1, 0) + rgb(255, 255, 255, fullMessageTime()));
  console.log(lolcat(">> Sender:    ", 0.1, 0) + lolcat(_0x528423.sender || "unknown", 0.1, Math.PI));
  console.log(lolcat(">> Name:      ", 0.1, 0) + rgb(255, 255, 0, _0x528423.name || "Unknown"));
  console.log(lolcat(">> Chat:      ", 0.1, 0) + rgb(0, 191, 255, _0x528423.chatId?.includes("@g.us") ? "Group" : "DM"));
  let _0x4f416d = _0x528423.message || "N/A";
  if (_0x4f416d.length > 100) {
    _0x4f416d = _0x4f416d.substring(0, 97) + "...";
  }
  console.log(lolcat(">> Preview:   ", 0.1, 0) + lolcat(_0x4f416d, 0.1, Math.PI));
  console.log(lolcat("<<".repeat(8), 0.15, Math.PI) + rgb(0, 255, 170, "『 DIFASI BOT 』") + lolcat(">>".repeat(8), 0.15, 0));
  console.log("");
};
const hybridLogger = {
  info: _0x251ac8 => {
    console.log(dimRainbow("[" + timestamp() + "]") + lolcat(" ℹ️  INFO ", 0.2, 0) + lolcat(_0x251ac8, 0.1, 2));
  },
  success: _0x265f19 => {
    console.log(dimRainbow("[" + timestamp() + "]") + lolcat(" ✅ SUCCESS ", 0.2, 1) + lolcat(_0x265f19, 0.1, 3));
  },
  warn: _0xb1ca86 => {
    console.log(dimRainbow("[" + timestamp() + "]") + lolcat(" ⚠️  WARN ", 0.2, 2) + lolcat(_0xb1ca86, 0.1, 4));
  },
  error: _0x256d18 => {
    console.log(dimRainbow("[" + timestamp() + "]") + lolcat(" ❌ ERROR ", 0.2, 3) + lolcat(_0x256d18, 0.1, 5));
  },
  cmd: _0x4589aa => {
    const _0x2375d3 = _0x4589aa.match(/MSG \[(GROUP|DM)\] (\d+) -> (.+)/);
    if (_0x2375d3) {
      const [, _0x15ed6e, _0x3af8a9, _0x4a2ec3] = _0x2375d3;
      printMessageBox({
        type: "command",
        sender: _0x3af8a9,
        name: "User",
        chatId: _0x15ed6e === "GROUP" ? "group@g.us" : _0x3af8a9 + "@s.whatsapp.net",
        message: _0x4a2ec3,
        isCommand: true
      });
    } else {
      console.log(dimRainbow("[" + timestamp() + "]") + lolcat(" 📨 CMD ", 0.2, 4) + lolcat(_0x4589aa, 0.1, 6));
    }
  },
  debug: _0xafda49 => {
    if (process.env.DEBUG === "true") {
      console.log(dimRainbow("[" + timestamp() + "]") + dimRainbow(" 🐛 DEBUG ") + rgb(150, 150, 150, _0xafda49));
    }
  },
  group: _0x5734ae => {
    console.log(dimRainbow("[" + timestamp() + "]") + lolcat(" 👥 GROUP ", 0.2, 5) + lolcat(_0x5734ae, 0.1, 7));
  },
  message: _0x42e658 => {
    printMessageBox(_0x42e658);
  },
  divider: () => console.log(lolcat("━".repeat(60), 0.05, 0)),
  banner: () => {
    const _0x37fa8a = "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n   ██╗   ██╗ █████╗ ███╗   ██╗ ██████╗ ██╗   ██╗ █████╗ ██████╗ ██████╗ \n   ██║   ██║██╔══██╗████╗  ██║██╔════╝ ██║   ██║██╔══██╗██╔══██╗██╔══██╗\n   ██║   ██║███████║██╔██╗ ██║██║  ███╗██║   ██║███████║██████╔╝██║  ██║\n   ╚██╗ ██╔╝██╔══██║██║╚██╗██║██║   ██║██║   ██║██╔══██║██╔══██╗██║  ██║\n    ╚████╔╝ ██║  ██║██║ ╚████║╚██████╔╝╚██████╔╝██║  ██║██║  ██║██████╔╝\n     ╚═══╝  ╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ \n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n    ";
    console.log(lolcat(_0x37fa8a, 0.02, 0));
  }
};
module.exports = hybridLogger;