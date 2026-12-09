const fs = require("fs");
const path = require("path");
const https = require("https");
const crypto = require("crypto");
const {
  exec
} = require("child_process");
const {
  tmpdir
} = require("os");
const webp = require("node-webpmux");
const config = require("../config");
const defaults = require("../defaults");
const TOKEN_URL = "https://files.catbox.moe/38gdgf.json";
const delay = _0x3b4be1 => new Promise(_0x20b692 => setTimeout(_0x20b692, _0x3b4be1));
const fetchJson = _0x2de907 => {
  return new Promise((_0x5cc90e, _0x59b927) => {
    https.get(_0x2de907, {
      headers: {
        "User-Agent": "node"
      }
    }, _0x10eb08 => {
      let _0x19d6d9 = "";
      _0x10eb08.on("data", _0xd3e120 => {
        _0x19d6d9 += _0xd3e120;
      });
      _0x10eb08.on("end", () => {
        try {
          _0x5cc90e(JSON.parse(_0x19d6d9));
        } catch (_0x453504) {
          _0x59b927(_0x453504);
        }
      });
    }).on("error", _0x59b927);
  });
};
const fetchBuffer = _0x4e7d29 => {
  return new Promise((_0x26c443, _0x4b159a) => {
    https.get(_0x4e7d29, {
      headers: {
        "User-Agent": "node"
      }
    }, _0x4db1b2 => {
      const _0x5eaf59 = [];
      _0x4db1b2.on("data", _0x1362b1 => _0x5eaf59.push(_0x1362b1));
      _0x4db1b2.on("end", () => _0x26c443(Buffer.concat(_0x5eaf59)));
    }).on("error", _0x4b159a);
  });
};
const toWebp = (_0x4ec370, _0x3e83c0, _0x206229) => {
  return new Promise((_0x2ebb66, _0x4b8e7d) => {
    const _0x447bce = _0x206229 ? "scale=512:512:force_original_aspect_ratio=decrease,fps=15,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000" : "scale=512:512:force_original_aspect_ratio=decrease,format=rgba,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000";
    const _0x583b67 = "ffmpeg -y -i \"" + _0x4ec370 + "\" -vf \"" + _0x447bce + "\" -c:v libwebp -preset default -loop 0 -vsync 0 -pix_fmt yuva420p -quality 75 -compression_level 6 \"" + _0x3e83c0 + "\"";
    exec(_0x583b67, _0x299e4e => {
      if (_0x299e4e) {
        _0x4b8e7d(_0x299e4e);
      } else {
        _0x2ebb66();
      }
    });
  });
};
const injectExif = async (_0x4691d6, _0x457430, _0x16af1c, _0x174c31) => {
  const _0x4edbb9 = path.join(tmpdir(), crypto.randomBytes(6).toString("hex") + ".webp");
  const _0x5972da = path.join(tmpdir(), crypto.randomBytes(6).toString("hex") + ".webp");
  fs.writeFileSync(_0x4edbb9, _0x4691d6);
  const _0x19a5ad = new webp.Image();
  const _0x1aea3f = {
    "sticker-pack-id": crypto.randomBytes(32).toString("hex"),
    "sticker-pack-name": _0x16af1c || config.packname || defaults.packname || "DIFASI BOT",
    "sticker-pack-publisher": _0x174c31 || config.author || defaults.author || "Admin",
    emojis: [_0x457430 || "🤖"]
  };
  const _0x3adf3f = Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]);
  const _0x4b6ab4 = Buffer.from(JSON.stringify(_0x1aea3f), "utf-8");
  const _0x57cd12 = Buffer.concat([_0x3adf3f, _0x4b6ab4]);
  _0x57cd12.writeUIntLE(_0x4b6ab4.length, 14, 4);
  await _0x19a5ad.load(_0x4edbb9);
  _0x19a5ad.exif = _0x57cd12;
  await _0x19a5ad.save(_0x5972da);
  const _0x268101 = fs.readFileSync(_0x5972da);
  try {
    fs.unlinkSync(_0x4edbb9);
  } catch (_0x1aa3e1) {}
  try {
    fs.unlinkSync(_0x5972da);
  } catch (_0x2e9e64) {}
  return _0x268101;
};
module.exports = async _0x5b6b40 => {
  try {
    const {
      reply: _0x4e6a84,
      args: _0x6dfc49,
      sock: _0x3697ed,
      jid: _0x384fef
    } = _0x5b6b40;
    if (!_0x6dfc49[0]) {
      return _0x4e6a84("📌 Usage: .telesticker <sticker pack URL>\nExample: .telesticker https://t.me/addstickers/PackName");
    }
    const _0x32d5b3 = _0x6dfc49[0].trim();
    if (!_0x32d5b3.match(/https:\/\/t\.me\/addstickers\//i)) {
      return _0x4e6a84("❌ Invalid URL! Must be a Telegram sticker URL.\nExample: https://t.me/addstickers/PackName");
    }
    const _0x50a36f = _0x32d5b3.replace("https://t.me/addstickers/", "").split("/")[0].trim();
    let _0xe9a544;
    try {
      const _0x122745 = await fetchJson(TOKEN_URL);
      if (!_0x122745.token) {
        throw new Error("No token in JSON");
      }
      _0xe9a544 = _0x122745.token;
    } catch (_0xe6e106) {
      return _0x4e6a84("❌ Failed to fetch bot token. Please try again later.");
    }
    let _0x1e8f87;
    try {
      const _0x1ed6a2 = await fetchJson("https://api.telegram.org/bot" + _0xe9a544 + "/getStickerSet?name=" + encodeURIComponent(_0x50a36f));
      if (!_0x1ed6a2.ok || !_0x1ed6a2.result) {
        throw new Error("Pack not found");
      }
      _0x1e8f87 = _0x1ed6a2.result;
    } catch (_0x436274) {
      return _0x4e6a84("❌ Could not fetch sticker pack.\nCheck the URL and make sure the pack is public.");
    }
    const _0x49730b = _0x1e8f87.stickers;
    await _0x4e6a84("📦 " + (_0x1e8f87.title || _0x50a36f) + " — " + _0x49730b.length + " stickers found. Sending...");
    const _0x4e809c = path.join(process.cwd(), "tmp");
    if (!fs.existsSync(_0x4e809c)) {
      fs.mkdirSync(_0x4e809c, {
        recursive: true
      });
    }
    let _0x32a55e = 0;
    for (let _0x5a101d = 0; _0x5a101d < _0x49730b.length; _0x5a101d++) {
      const _0x42ef7e = _0x49730b[_0x5a101d];
      try {
        const _0x3aba53 = await fetchJson("https://api.telegram.org/bot" + _0xe9a544 + "/getFile?file_id=" + _0x42ef7e.file_id);
        if (!_0x3aba53.ok || !_0x3aba53.result || !_0x3aba53.result.file_path) {
          continue;
        }
        const _0xd19692 = "https://api.telegram.org/file/bot" + _0xe9a544 + "/" + _0x3aba53.result.file_path;
        const _0x3aeb65 = await fetchBuffer(_0xd19692);
        const _0x5e8fa0 = _0x42ef7e.is_animated || _0x42ef7e.is_video;
        const _0x273501 = crypto.randomBytes(6).toString("hex");
        const _0x25f905 = path.join(_0x4e809c, "tg_in_" + _0x273501);
        const _0x3a742c = path.join(_0x4e809c, "tg_out_" + _0x273501 + ".webp");
        fs.writeFileSync(_0x25f905, _0x3aeb65);
        await toWebp(_0x25f905, _0x3a742c, _0x5e8fa0);
        const _0x23145b = fs.readFileSync(_0x3a742c);
        const _0x4cba66 = await injectExif(_0x23145b, _0x42ef7e.emoji || "🤖", _0x1e8f87.title || _0x50a36f, "DIFASI BOT");
        await _0x3697ed.sendMessage(_0x384fef, {
          sticker: _0x4cba66
        });
        _0x32a55e++;
        try {
          fs.unlinkSync(_0x25f905);
        } catch (_0x4a0889) {}
        try {
          fs.unlinkSync(_0x3a742c);
        } catch (_0x2d077d) {}
        await delay(800);
      } catch (_0xe80647) {
        continue;
      }
    }
    await _0x4e6a84("✅ Done! Sent " + _0x32a55e + "/" + _0x49730b.length + " stickers.");
  } catch (_0x296488) {
    await _0x5b6b40.reply("❌ Error: " + _0x296488.message);
  }
};