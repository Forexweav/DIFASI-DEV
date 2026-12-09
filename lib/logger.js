'use strict';

const config = require("../config");
const defaults = require("../defaults");
const BOT_TZ = config.timezone || config.timeZone || defaults.timezone || defaults.timeZone || "Africa/Nairobi";
const BOT_NAME = (config.botName || defaults.botName || "DIFASI BOT").toUpperCase();
const RST = "[0m";
const flat = {
  red: _0x30df39 => "[31m" + _0x30df39 + RST,
  green: _0x4eb072 => "[32m" + _0x4eb072 + RST,
  yellow: _0x4539d6 => "[33m" + _0x4539d6 + RST,
  blue: _0x1af0c9 => "[34m" + _0x1af0c9 + RST,
  magenta: _0x2db650 => "[35m" + _0x2db650 + RST,
  cyan: _0x37c389 => "[36m" + _0x37c389 + RST,
  white: _0x37c5ac => "[37m" + _0x37c5ac + RST,
  gray: _0x3e7cfb => "[90m" + _0x3e7cfb + RST,
  bold: _0x49b55e => "[1m" + _0x49b55e + RST
};
function rgb(_0x1d953e, _0x481733, _0x3b0dee, _0x2d2c5b) {
  return "[38;2;" + _0x1d953e + ";" + _0x481733 + ";" + _0x3b0dee + "m" + _0x2d2c5b + RST;
}
function boldBorder(_0x486ca6, _0x1dbc69 = 0) {
  let _0xd40e02 = "[1m";
  for (let _0x21bfe6 = 0; _0x21bfe6 < _0x486ca6.length; _0x21bfe6++) {
    const _0x41e338 = Math.floor(Math.sin(_0x21bfe6 * 0.08 + _0x1dbc69 + 0) * 127 + 128);
    const _0x58aa2d = Math.floor(Math.sin(_0x21bfe6 * 0.08 + _0x1dbc69 + Math.PI * 2 / 3) * 127 + 128);
    const _0x4432a6 = Math.floor(Math.sin(_0x21bfe6 * 0.08 + _0x1dbc69 + Math.PI * 4 / 3) * 127 + 128);
    _0xd40e02 += "[38;2;" + _0x41e338 + ";" + _0x58aa2d + ";" + _0x4432a6 + "m" + _0x486ca6[_0x21bfe6];
  }
  return _0xd40e02 + RST;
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
  } catch (_0x4e2895) {
    return new Date().toISOString();
  }
};
const fullMessageTime = () => {
  try {
    const _0x2d501d = new Date();
    const _0x1a336e = _0x2d501d.toLocaleString("en-US", {
      weekday: "long",
      timeZone: BOT_TZ
    });
    const _0x54be8c = _0x2d501d.toLocaleTimeString("en-KE", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: BOT_TZ
    });
    return _0x1a336e + ", " + _0x54be8c;
  } catch (_0x3b56a1) {
    return new Date().toLocaleString();
  }
};
const printMessageBox = _0x28f22c => {
  const _0x11bfcf = _0x28f22c.isCommand || _0x28f22c.type === "command";
  const _0x5743ff = _0x11bfcf ? "command" : _0x28f22c.type || "unknown";
  const _0x15d52d = 52;
  const _0x4b1c7c = _0x15d52d - 2;
  const _0x1b9ade = " " + BOT_NAME + " ";
  const _0x2bf5cb = Math.max(0, Math.floor((_0x4b1c7c - _0x1b9ade.length) / 2));
  const _0x27f0cd = Math.max(0, _0x4b1c7c - _0x1b9ade.length - _0x2bf5cb);
  const _0x2c562 = boldBorder("┏" + "━".repeat(_0x2bf5cb) + _0x1b9ade + "━".repeat(_0x27f0cd) + "┓", 0);
  const _0x241f10 = boldBorder("┗" + "━".repeat(_0x4b1c7c) + "┛", Math.PI);
  const _0x353ed5 = (_0x56c0ba, _0x4bea04, _0x27fbfa) => {
    const _0xe7b982 = _0x56c0ba.padEnd(9) + " ";
    let _0x5ceda4 = String(_0x4bea04).replace(/\n/g, " ");
    const _0x4fd1ae = _0x4b1c7c - _0xe7b982.length - 2;
    if (_0x5ceda4.length > _0x4fd1ae) {
      _0x5ceda4 = _0x5ceda4.substring(0, _0x4fd1ae - 3) + "...";
    }
    return " " + rgb(0, 191, 255, _0xe7b982) + _0x27fbfa(_0x5ceda4);
  };
  console.log("");
  console.log(_0x2c562);
  console.log(_0x353ed5("Type:", _0x5743ff.toUpperCase() + (_0x11bfcf ? " ⚡" : ""), _0x3043e9 => rgb(0, 255, 170, _0x3043e9)));
  console.log(_0x353ed5("Time:", fullMessageTime(), _0x31547f => rgb(255, 255, 255, _0x31547f)));
  console.log(_0x353ed5("Sender:", _0x28f22c.sender || "unknown", _0x160939 => rgb(255, 255, 255, _0x160939)));
  console.log(_0x353ed5("Name:", _0x28f22c.name || "Unknown", _0x314972 => rgb(255, 255, 0, _0x314972)));
  console.log(_0x353ed5("Chat:", _0x28f22c.chatId?.includes("@g.us") ? "Group" : "DM", _0x5bd56f => rgb(0, 191, 255, _0x5bd56f)));
  console.log(_0x353ed5("Preview:", _0x28f22c.message || "N/A", _0x39a0d8 => rgb(200, 200, 200, _0x39a0d8)));
  console.log(_0x241f10);
  console.log("");
};
const hybridLogger = {
  info: _0x777968 => {
    console.log(flat.cyan("[" + timestamp() + "]") + flat.blue(" ℹ️  INFO ") + flat.white(_0x777968));
  },
  success: _0x2705a5 => {
    console.log(flat.cyan("[" + timestamp() + "]") + flat.green(" ✅ SUCCESS ") + flat.green(_0x2705a5));
  },
  warn: _0x36f7c4 => {
    console.log(flat.cyan("[" + timestamp() + "]") + flat.yellow(" ⚠️  WARN ") + flat.yellow(_0x36f7c4));
  },
  error: _0x21cab0 => {
    console.log(flat.cyan("[" + timestamp() + "]") + flat.bold(flat.red(" ❌ ERROR ")) + flat.red(_0x21cab0));
  },
  debug: _0x2f8df5 => {
    if (process.env.DEBUG === "true") {
      console.log(flat.cyan("[" + timestamp() + "]") + flat.gray(" 🐛 DEBUG ") + flat.gray(_0x2f8df5));
    }
  },
  group: _0x57dcc6 => {
    console.log(flat.cyan("[" + timestamp() + "]") + flat.blue(" 👥 GROUP ") + flat.white(_0x57dcc6));
  },
  divider: () => console.log(flat.gray("━".repeat(60))),
  message: _0x1aa4e4 => {
    printMessageBox(_0x1aa4e4);
  },
  cmd: _0x47d937 => {
    const _0x199f94 = _0x47d937.match(/MSG \[(GROUP|DM)\] (\d+) -> (.+)/);
    if (_0x199f94) {
      const [, _0x44b257, _0x7a1a94, _0xd37d40] = _0x199f94;
      printMessageBox({
        type: "command",
        sender: _0x7a1a94,
        name: "User",
        chatId: _0x44b257 === "GROUP" ? "group@g.us" : _0x7a1a94 + "@s.whatsapp.net",
        message: _0xd37d40,
        isCommand: true
      });
    } else {
      console.log(flat.cyan("[" + timestamp() + "]") + flat.magenta(" 📨 CMD ") + flat.white(_0x47d937));
    }
  },
  banner: () => {
    const _0x669743 = "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n   ██╗   ██╗ █████╗ ███╗   ██╗ ██████╗ ██╗   ██╗ █████╗ ██████╗ ██████╗ \n   ██║   ██║██╔══██╗████╗  ██║██╔════╝ ██║   ██║██╔══██╗██╔══██╗██╔══██╗\n   ██║   ██║███████║██╔██╗ ██║██║  ███╗██║   ██║███████║██████╔╝██║  ██║\n   ╚██╗ ██╔╝██╔══██║██║╚██╗██║██║   ██║██║   ██║██╔══██║██╔══██╗██║  ██║\n    ╚████╔╝ ██║  ██║██║ ╚████║╚██████╔╝╚██████╔╝██║  ██║██║  ██║██████╔╝\n     ╚═══╝  ╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝  ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ \n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n    ";
    let _0x44fe22 = "";
    for (let _0xdec61 = 0; _0xdec61 < _0x669743.length; _0xdec61++) {
      const _0x4a1eef = Math.floor(Math.sin(_0xdec61 * 0.02) * 127 + 128);
      const _0x366a9f = Math.floor(Math.sin(_0xdec61 * 0.02 + Math.PI * 2 / 3) * 127 + 128);
      const _0x4fd752 = Math.floor(Math.sin(_0xdec61 * 0.02 + Math.PI * 4 / 3) * 127 + 128);
      _0x44fe22 += "[38;2;" + _0x4a1eef + ";" + _0x366a9f + ";" + _0x4fd752 + "m" + _0x669743[_0xdec61];
    }
    console.log(_0x44fe22 + RST);
  }
};
module.exports = hybridLogger;