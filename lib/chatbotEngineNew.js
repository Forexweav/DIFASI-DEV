const axios = require("axios");
const fs = require("fs");
const path = require("path");
const {
  getDb,
  getEngine
} = require("./database");
const {
  get
} = require("./configContext");
const {
  matchIdentity,
  getRandomIdentityReply
} = require("./chatbotPatterns");
const localReplies = require("./chatbotLocal.json");
const config = require("../config");
const defaults = require("../defaults");
const {
  isBotAdmin,
  isSenderAdmin
} = require("./utils");
const PERSONA_PROMPT = "You are DIFASI BOT, a warm, witty WhatsApp assistant made by DIFASI.\nReply naturally – match the user's energy. No intro, no labels.\nIf you see @number, it means a person. You can refer to them using that.\nNever admit you're AI. Keep replies short and human.";
const CHAT_API_ENDPOINTS = [{
  url: "https://api-faa.my.id/faa/claude-ai",
  param: "text",
  parse: _0x200d0f => _0x200d0f.result
}, {
  url: "https://api.nexray.eu.cc/ai/claude",
  param: "text",
  parse: _0x280ae7 => _0x280ae7.result
}, {
  url: "https://api-faa.my.id/faa/deep-ai",
  param: "text",
  parse: _0x4ebebf => _0x4ebebf.result
}, {
  url: "https://api.nexray.eu.cc/ai/copilot",
  param: "text",
  parse: _0x4ee286 => _0x4ee286.result
}, {
  url: "https://api-faa.my.id/faa/feloai",
  param: "text",
  parse: _0x17b8c0 => _0x17b8c0.result
}, {
  url: "https://api.nexray.eu.cc/ai/deepsearch",
  param: "text",
  parse: _0x3891d3 => _0x3891d3.result
}, {
  url: "https://api-faa.my.id/faa/jeeves-ai",
  param: "text",
  parse: _0x5d5d61 => _0x5d5d61.result
}, {
  url: "https://api.nexray.eu.cc/ai/gpt-3.5-turbo",
  param: "text",
  parse: _0x36ec52 => _0x36ec52.result
}, {
  url: "https://api-faa.my.id/faa/powerbrain-ai",
  param: "text",
  parse: _0x8da47e => _0x8da47e.result
}, {
  url: "https://api.nexray.eu.cc/ai/jeeves",
  param: "text",
  parse: _0x186a99 => _0x186a99.result
}, {
  url: "https://api-faa.my.id/faa/quillbot",
  param: "text",
  parse: _0x314860 => _0x314860.result
}, {
  url: "https://api.nexray.eu.cc/ai/llamacoder",
  param: "text",
  parse: _0x368965 => _0x368965.result
}, {
  url: "https://api.nexray.eu.cc/ai/overchat",
  param: "text",
  parse: _0x5c6a1f => _0x5c6a1f.result
}, {
  url: "https://api.nexray.eu.cc/ai/powerbrain",
  param: "text",
  parse: _0xd76ba8 => _0xd76ba8.result
}, {
  url: "https://api.nexray.eu.cc/ai/quillbot",
  param: "text",
  parse: _0x323381 => _0x323381.result
}, {
  url: "https://api.nexray.eu.cc/ai/turboseek",
  param: "text",
  parse: _0x559a06 => _0x559a06.result
}];
const MAX_MEMORY = 6;
const MAX_AI_RETRIES = 5;
const AI_TIMEOUT = 20000;
const MAX_STORED_LENGTH = 500;
const instances = new Map();
function getBaseDir() {
  const _0x1689cd = get();
  return _0x1689cd.baseDir || path.join(__dirname, "..");
}
function getInstance() {
  const _0x5619e7 = getBaseDir();
  if (!instances.has(_0x5619e7)) {
    instances.set(_0x5619e7, new ChatbotEngine(_0x5619e7));
  }
  return instances.get(_0x5619e7);
}
class ChatbotEngine {
  constructor(_0x3e27c1) {
    this.baseDir = _0x3e27c1;
    this.chatApiIndex = 0;
    this.lastReply = new Map();
    this.mentionCache = new Map();
    this.stickerStreaks = new Map();
    this.memoryBase = path.join(_0x3e27c1, "database", "chatbot");
    this.stickerDir = path.join(__dirname, "..", "assets", "stickers");
    this.stickerFiles = [];
    try {
      if (fs.existsSync(this.stickerDir)) {
        this.stickerFiles = fs.readdirSync(this.stickerDir).filter(_0x2ee10b => _0x2ee10b.endsWith(".webp"));
      }
    } catch (_0x22ec83) {}
  }
  trimForStorage(_0x34ce6d) {
    if (!_0x34ce6d) {
      return _0x34ce6d;
    }
    if (_0x34ce6d.length <= MAX_STORED_LENGTH) {
      return _0x34ce6d;
    }
    return _0x34ce6d.slice(0, MAX_STORED_LENGTH) + "... (#🤖Trimmed)";
  }
  async isBotMentionedOrQuoted(_0x2eb315) {
    const {
      sock: _0x32530e,
      msg: _0x5bd7eb
    } = _0x2eb315;
    if (!_0x32530e?.user?.id) {
      return false;
    }
    const _0x3dcce6 = _0x32530e.user.id.split(":")[0] + "@s.whatsapp.net";
    const _0x13d8f2 = _0x3dcce6.split("@")[0];
    let _0xed5bc2 = null;
    try {
      if (_0x32530e.signalRepository?.lidMapping?.getLIDForPN) {
        _0xed5bc2 = await _0x32530e.signalRepository.lidMapping.getLIDForPN(_0x3dcce6);
      }
    } catch (_0x12817e) {}
    const _0xaec586 = _0xed5bc2 ? _0xed5bc2.split("@")[0] : null;
    const _0x4e7caf = _0x2edc77 => {
      if (!_0x2edc77) {
        return false;
      }
      const _0x55ebd6 = _0x2edc77.split("@")[0];
      return _0x55ebd6 === _0x13d8f2 || _0xaec586 && _0x55ebd6 === _0xaec586;
    };
    for (const _0x15cc82 of Object.keys(_0x5bd7eb.message || {})) {
      const _0x3da861 = _0x5bd7eb.message[_0x15cc82];
      const _0x1a1ea1 = _0x3da861?.contextInfo;
      if (!_0x1a1ea1) {
        continue;
      }
      const _0x25c79b = _0x1a1ea1.mentionedJid || [];
      if (_0x25c79b.some(_0x4e7caf)) {
        return true;
      }
      const _0x392006 = _0x1a1ea1.participant || _0x1a1ea1.remoteJid;
      if (_0x4e7caf(_0x392006)) {
        return true;
      }
    }
    return false;
  }
  preprocessMentions(_0xe571ed, _0x2005c2) {
    const _0x344fdc = [];
    for (const _0x43d2b7 of Object.keys(_0x2005c2.message || {})) {
      const _0x4867e6 = _0x2005c2.message[_0x43d2b7];
      if (_0x4867e6?.contextInfo?.mentionedJid?.length) {
        _0x344fdc.push(..._0x4867e6.contextInfo.mentionedJid);
      }
    }
    for (const _0x2d8401 of _0x344fdc) {
      const _0x3d90a6 = _0x2d8401.split("@")[0];
      this.mentionCache.set(_0x3d90a6, _0x2d8401);
    }
    return {
      processed: _0xe571ed
    };
  }
  postprocessReply(_0x12b5fd) {
    if (!_0x12b5fd) {
      return {
        clean: "",
        mentions: []
      };
    }
    let _0x5c0615 = String(_0x12b5fd).replace(/[*_~`]/g, "").trim();
    const _0x154e76 = _0x5c0615.match(/@(\d+)/g) || [];
    const _0x1c213c = new Set();
    for (const _0x1051dd of _0x154e76) {
      const _0x471209 = _0x1051dd.slice(1);
      const _0x1a06cf = this.mentionCache.get(_0x471209);
      if (_0x1a06cf) {
        _0x1c213c.add(_0x1a06cf);
      }
    }
    return {
      clean: _0x5c0615,
      mentions: Array.from(_0x1c213c)
    };
  }
  memoryFilePath(_0x10c378, _0x156e8f) {
    if (_0x10c378.endsWith("@g.us")) {
      const _0x310e8d = path.join(this.memoryBase, "group", _0x10c378);
      return {
        dir: _0x310e8d,
        file: path.join(_0x310e8d, _0x156e8f + ".json")
      };
    } else {
      const _0x37450f = path.join(this.memoryBase, "inbox");
      return {
        dir: _0x37450f,
        file: path.join(_0x37450f, _0x10c378 + ".json")
      };
    }
  }
  loadMemoryFile(_0x54cd58, _0x49cf21) {
    const {
      file: _0x64e0e2
    } = this.memoryFilePath(_0x54cd58, _0x49cf21);
    try {
      if (fs.existsSync(_0x64e0e2)) {
        return JSON.parse(fs.readFileSync(_0x64e0e2, "utf8"));
      }
    } catch (_0x3367a3) {
      console.error("[memory] loadMemoryFile error:", _0x3367a3.message);
    }
    return [];
  }
  saveMemoryFile(_0x4610b2, _0xe3f71d, _0x42ee0f) {
    const {
      dir: _0x879109,
      file: _0x126158
    } = this.memoryFilePath(_0x4610b2, _0xe3f71d);
    try {
      if (!fs.existsSync(_0x879109)) {
        fs.mkdirSync(_0x879109, {
          recursive: true
        });
      }
      fs.writeFileSync(_0x126158, JSON.stringify(_0x42ee0f, null, 2));
    } catch (_0x447735) {
      console.error("[memory] saveMemoryFile error:", _0x447735.message);
    }
  }
  saveToMemory(_0x2f88b6, _0xbcece1, _0x4bc010, _0x93b1d8) {
    const _0x1856f8 = _0x93b1d8.replace(/\$/g, "");
    const _0x39ec6f = getEngine();
    if (_0x39ec6f === "sqlite") {
      const _0x350027 = getDb();
      const _0x194208 = "mem_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
      _0x350027.prepare("\n        INSERT OR REPLACE INTO chat_memory (id, chat_jid, user_jid, sender, message, timestamp)\n        VALUES (?, ?, ?, ?, ?, ?)\n      ").run(_0x194208, _0x2f88b6, _0xbcece1, _0x4bc010, _0x1856f8, Date.now());
      const _0x1f3fcc = _0x350027.prepare("\n        SELECT id FROM chat_memory\n        WHERE chat_jid = ? AND user_jid = ?\n        ORDER BY timestamp ASC\n      ").all(_0x2f88b6, _0xbcece1);
      if (_0x1f3fcc.length > MAX_MEMORY) {
        const _0x38e564 = _0x1f3fcc.slice(0, _0x1f3fcc.length - MAX_MEMORY);
        const _0x39f4b8 = _0x350027.prepare("DELETE FROM chat_memory WHERE id = ?");
        for (const _0x1f16ca of _0x38e564) {
          _0x39f4b8.run(_0x1f16ca.id);
        }
      }
    } else {
      let _0x17c343 = this.loadMemoryFile(_0x2f88b6, _0xbcece1);
      _0x17c343.push({
        sender: _0x4bc010,
        message: _0x1856f8,
        timestamp: Date.now()
      });
      if (_0x17c343.length > MAX_MEMORY) {
        _0x17c343 = _0x17c343.slice(-MAX_MEMORY);
      }
      this.saveMemoryFile(_0x2f88b6, _0xbcece1, _0x17c343);
    }
  }
  getRecentContext(_0x550022, _0x236924, _0x2831dc = 10) {
    const _0x590004 = getEngine();
    if (_0x590004 === "sqlite") {
      const _0x1ae832 = getDb();
      return _0x1ae832.prepare("\n        SELECT sender, message FROM chat_memory\n        WHERE chat_jid = ? AND user_jid = ?\n        ORDER BY timestamp ASC LIMIT ?\n      ").all(_0x550022, _0x236924, _0x2831dc);
    } else {
      const _0x529b0b = this.loadMemoryFile(_0x550022, _0x236924);
      return _0x529b0b.slice(-_0x2831dc).map(_0x4e322f => ({
        sender: _0x4e322f.sender,
        message: _0x4e322f.message
      }));
    }
  }
  buildPrompt(_0x3341c4) {
    if (!_0x3341c4.length) {
      return "";
    }
    return _0x3341c4.map(_0x542840 => (_0x542840.sender === "user" ? "User" : "Bot") + ": " + _0x542840.message).join("\n");
  }
  async trySingleChatAPI(_0x44865e, _0x2dc823, _0x29acb4) {
    const _0x64a446 = this.chatApiIndex;
    let _0x23509f = 0;
    while (_0x23509f < MAX_AI_RETRIES) {
      const _0x1a018c = CHAT_API_ENDPOINTS[(_0x64a446 + _0x23509f) % CHAT_API_ENDPOINTS.length];
      const _0x191974 = this.getRecentContext(_0x44865e, _0x2dc823, 10);
      const _0x202c4c = this.buildPrompt(_0x191974);
      const _0x3c1730 = _0x202c4c ? PERSONA_PROMPT + "\n\n[Recent conversation]\n" + _0x202c4c + "\n\nUser: " + _0x29acb4 + "\nYou:" : PERSONA_PROMPT + "\n\nUser: " + _0x29acb4 + "\nYou:";
      try {
        const _0x396df3 = await axios.get(_0x1a018c.url, {
          params: {
            [_0x1a018c.param]: _0x3c1730
          },
          timeout: AI_TIMEOUT
        });
        if (_0x396df3?.data && _0x1a018c.parse(_0x396df3.data)) {
          let _0x56ccb4 = _0x1a018c.parse(_0x396df3.data);
          _0x56ccb4 = _0x56ccb4.replace(/^You:\s*/i, "").trim();
          if (_0x56ccb4) {
            this.chatApiIndex = (_0x64a446 + _0x23509f + 1) % CHAT_API_ENDPOINTS.length;
            return _0x56ccb4;
          }
        }
        _0x23509f++;
      } catch (_0x12a714) {
        console.log("[chatbot] API attempt " + (_0x23509f + 1) + " failed:", _0x12a714.message);
        _0x23509f++;
      }
    }
    console.log("[chatbot] All AI API attempts failed.");
    return null;
  }
  isRateLimited(_0x13171f) {
    const _0x5449d7 = Date.now();
    const _0x3bcb15 = this.lastReply.get(_0x13171f) || 0;
    if (_0x5449d7 - _0x3bcb15 < 2000) {
      return true;
    }
    this.lastReply.set(_0x13171f, _0x5449d7);
    return false;
  }
  getRandomSticker() {
    if (!this.stickerFiles.length) {
      return null;
    }
    const _0x1faa63 = this.stickerFiles[Math.floor(Math.random() * this.stickerFiles.length)];
    return fs.readFileSync(path.join(this.stickerDir, _0x1faa63));
  }
  async handleStickerReply(_0x5b51c2) {
    const {
      sock: _0x1cbd6f,
      msg: _0x35c9ee,
      jid: _0x5ed436,
      sender: _0x22a206
    } = _0x5b51c2;
    let _0x381501 = this.stickerStreaks.get(_0x5ed436);
    if (!_0x381501 || _0x381501.sender !== _0x22a206) {
      _0x381501 = {
        sender: _0x22a206,
        count: 0
      };
      this.stickerStreaks.set(_0x5ed436, _0x381501);
    }
    _0x381501.count++;
    if (_0x381501.count > 3) {
      const _0x1c3c7a = ["😂", "☺️", "🤣", "😒", "😩", "😌"][Math.floor(Math.random() * 6)];
      await _0x1cbd6f.sendMessage(_0x5ed436, {
        react: {
          text: _0x1c3c7a,
          key: _0x35c9ee.key
        }
      });
      _0x381501.count = 0;
      return;
    }
    const _0x234d24 = this.getRandomSticker();
    if (_0x234d24) {
      await _0x1cbd6f.sendMessage(_0x5ed436, {
        sticker: _0x234d24
      }, {
        quoted: _0x35c9ee
      });
      this.saveToMemory(_0x5ed436, _0x22a206, "bot", "[sticker]");
    }
  }
  async handleChatbot(_0x5b080e) {
    const {
      sock: _0x5b406b,
      msg: _0x28bfd4,
      jid: _0x540902,
      body: _0x19e363,
      sender: _0x460e44,
      fromMe: _0x2f9d72,
      fromGroup: _0x589f4d
    } = _0x5b080e;
    if (_0x2f9d72) {
      return false;
    }
    const _0x30247b = typeof config.chatbotMode === "string" && config.chatbotMode !== "" ? config.chatbotMode : config.chatbot ?? defaults.chatbot ? "dms" : "off";
    let _0x23947c = [];
    try {
      const {
        loadCustomChats: _0x5a1854
      } = require("./chatbotSettings");
      _0x23947c = _0x5a1854();
    } catch (_0x10b236) {}
    const _0x3a0a5f = _0x23947c.includes(_0x540902);
    let _0x566e3e = _0x3a0a5f;
    if (!_0x566e3e) {
      if (_0x30247b === "off") {
        _0x566e3e = false;
      } else if (_0x30247b === "dms" && _0x589f4d) {
        _0x566e3e = false;
      } else if (_0x30247b === "groups" && !_0x589f4d) {
        _0x566e3e = false;
      } else {
        _0x566e3e = true;
      }
    }
    if (!_0x566e3e) {
      return false;
    }
    if (_0x589f4d) {
      const _0x48a7b6 = await this.isBotMentionedOrQuoted(_0x5b080e);
      if (!_0x48a7b6) {
        return false;
      }
    }
    const _0x2f2139 = _0x19e363 && _0x19e363.trim().length > 0;
    if (!_0x2f2139) {
      await this.handleStickerReply(_0x5b080e);
      _0x5b406b.sendPresenceUpdate("paused", _0x540902);
      return true;
    }
    const _0x89411d = _0x5b080e.prefix;
    const _0x44a71f = _0x19e363.trim();
    if (_0x44a71f.startsWith(_0x89411d)) {
      return false;
    }
    if (this.isRateLimited(_0x540902)) {
      return false;
    }
    const {
      processed: _0x21074c
    } = this.preprocessMentions(_0x19e363, _0x28bfd4);
    const _0x47dc73 = this.trimForStorage(_0x21074c);
    const _0x2050ab = _0x47dc73;
    this.saveToMemory(_0x540902, _0x460e44, "user", _0x2050ab);
    const _0x3f712b = /^@\d+\s*$/i.test(_0x47dc73);
    if (_0x3f712b) {
      const _0x28d801 = ["yo? 👀", "yes bro what's up", "hm? you called?", "sup 😂", "yeah i'm here", "what's good"];
      const _0x163c37 = _0x28d801[Math.floor(Math.random() * _0x28d801.length)];
      await _0x5b406b.sendMessage(_0x540902, {
        text: _0x163c37
      }, {
        quoted: _0x28bfd4
      });
      this.saveToMemory(_0x540902, _0x460e44, "bot", _0x163c37);
      _0x5b406b.sendPresenceUpdate("paused", _0x540902);
      return true;
    }
    const _0x4aeb17 = _0x19e363.toLowerCase();
    if (localReplies[_0x4aeb17]) {
      const _0x12c901 = localReplies[_0x4aeb17];
      await _0x5b406b.sendMessage(_0x540902, {
        text: _0x12c901
      }, {
        quoted: _0x28bfd4
      });
      this.saveToMemory(_0x540902, _0x460e44, "bot", _0x12c901);
      _0x5b406b.sendPresenceUpdate("paused", _0x540902);
      return true;
    }
    if (matchIdentity(_0x19e363)) {
      const _0x2f2b84 = getRandomIdentityReply();
      await new Promise(_0x1e71f9 => setTimeout(_0x1e71f9, 2000));
      await _0x5b406b.sendMessage(_0x540902, {
        text: _0x2f2b84
      }, {
        quoted: _0x28bfd4
      });
      this.saveToMemory(_0x540902, _0x460e44, "bot", _0x2f2b84);
      _0x5b406b.sendPresenceUpdate("paused", _0x540902);
      return true;
    }
    _0x5b406b.sendPresenceUpdate("composing", _0x540902);
    const _0x2b98d2 = () => _0x5b406b.sendPresenceUpdate("paused", _0x540902);
    const _0x466806 = await this.trySingleChatAPI(_0x540902, _0x460e44, _0x47dc73);
    if (_0x466806) {
      const {
        clean: _0x31c8b7,
        mentions: _0x41b5d7
      } = this.postprocessReply(_0x466806);
      if (_0x31c8b7) {
        await _0x5b406b.sendMessage(_0x540902, {
          text: _0x31c8b7,
          mentions: _0x41b5d7.length ? _0x41b5d7 : undefined
        }, {
          quoted: _0x28bfd4
        });
        const _0xf12aa9 = this.trimForStorage(_0x31c8b7);
        this.saveToMemory(_0x540902, _0x460e44, "bot", _0xf12aa9);
      }
    } else {
      const _0x252256 = "Oops ! My bad something glitched on my end ";
      await _0x5b406b.sendMessage(_0x540902, {
        text: _0x252256
      }, {
        quoted: _0x28bfd4
      });
      this.saveToMemory(_0x540902, _0x460e44, "bot", _0x252256);
    }
    _0x2b98d2();
    return true;
  }
}
module.exports = {
  handleChatbot: _0x15c7d7 => getInstance().handleChatbot(_0x15c7d7)
};