const fs = require("fs").promises;
const path = require("path");
const exists = async _0x9e868d => {
  try {
    await fs.access(_0x9e868d);
    return true;
  } catch {
    return false;
  }
};
const isDirectory = async _0xdbef51 => {
  try {
    return (await fs.stat(_0xdbef51)).isDirectory();
  } catch {
    return false;
  }
};
async function findFileRecursively(_0x5e2c20, _0x3bef78) {
  const _0x217690 = await fs.readdir(_0x5e2c20, {
    withFileTypes: true
  });
  for (const _0x1f04f3 of _0x217690) {
    const _0xf0f375 = path.join(_0x5e2c20, _0x1f04f3.name);
    if (_0x1f04f3.isDirectory()) {
      if (["node_modules", ".git", "temp", ".npm"].includes(_0x1f04f3.name)) {
        continue;
      }
      const _0x46a37a = await findFileRecursively(_0xf0f375, _0x3bef78);
      if (_0x46a37a) {
        return _0x46a37a;
      }
    } else if (_0x1f04f3.name.toLowerCase() === _0x3bef78.toLowerCase()) {
      return _0xf0f375;
    }
  }
  return null;
}
async function findFilesByBaseName(_0x53851e, _0x5c2189, _0x2ce785 = ["js", "json", "txt"]) {
  const _0xcd6bdf = [];
  const _0x41f224 = async _0x4109f5 => {
    let _0x17f8c9;
    try {
      _0x17f8c9 = await fs.readdir(_0x4109f5, {
        withFileTypes: true
      });
    } catch {
      return;
    }
    for (const _0x425a23 of _0x17f8c9) {
      const _0x882f88 = path.join(_0x4109f5, _0x425a23.name);
      if (_0x425a23.isDirectory()) {
        if (["node_modules", ".git", "temp", ".npm"].includes(_0x425a23.name)) {
          continue;
        }
        await _0x41f224(_0x882f88);
      } else {
        const _0x43592e = path.parse(_0x425a23.name);
        if (_0x43592e.name.toLowerCase() === _0x5c2189.toLowerCase() && _0x2ce785.includes(_0x43592e.ext.replace(".", "").toLowerCase())) {
          _0xcd6bdf.push(_0x882f88);
        }
      }
    }
  };
  await _0x41f224(_0x53851e);
  return _0xcd6bdf;
}
module.exports = async _0x178be8 => {
  const {
    sock: _0x3fb80a,
    jid: _0x548033,
    msg: _0xc15008,
    args: _0x74c2c5,
    isOwner: _0x58fd99,
    isSudo: _0x35e714,
    reply: _0x2d1d29,
    prefix: _0x1a7856,
    command: _0xb85468,
    isMaster: _0x55ab6b
  } = _0x178be8;
  if (!_0x55ab6b) {
    return _0x2d1d29("❌ *Master Bot Only:* This command is restricted to the master bot.");
  }
  if (!_0x58fd99 && !_0x35e714) {
    return _0x2d1d29("❌ *Access Denied:* Unauthorised File Access.");
  }
  const _0x54955c = _0x74c2c5[0]?.trim();
  if (!_0x54955c) {
    return _0x2d1d29("*📂 DIFASI FILE EXTRACTOR*\n" + ("Usage: `" + _0x1a7856 + _0xb85468 + " <filename|path>`\n") + "Examples:\n" + ("  `" + _0x1a7856 + _0xb85468 + " config`   (tries config.js, config.json, config.txt)\n") + ("  `" + _0x1a7856 + _0xb85468 + " data/config`   (same, with path)"));
  }
  await _0x2d1d29("⚡ *Locating and extracting* `" + _0x54955c + "`...");
  try {
    const _0x29ce91 = Date.now();
    let _0x2047f8 = [];
    if (_0x54955c.includes("/")) {
      const _0x279422 = path.resolve(process.cwd(), _0x54955c);
      if ((await exists(_0x279422)) && !(await isDirectory(_0x279422))) {
        _0x2047f8.push(_0x279422);
      } else {
        for (const _0x52e46a of ["js", "json", "txt"]) {
          const _0x2a1b02 = _0x279422 + "." + _0x52e46a;
          if ((await exists(_0x2a1b02)) && !(await isDirectory(_0x2a1b02))) {
            _0x2047f8.push(_0x2a1b02);
          }
        }
      }
    } else {
      const _0x5815b1 = await findFileRecursively(process.cwd(), _0x54955c);
      if (_0x5815b1) {
        _0x2047f8.push(_0x5815b1);
      }
      if (_0x2047f8.length === 0) {
        _0x2047f8 = await findFilesByBaseName(process.cwd(), _0x54955c, ["js", "json", "txt"]);
      }
    }
    const _0x22cecd = ((Date.now() - _0x29ce91) / 1000).toFixed(2);
    if (_0x2047f8.length === 0) {
      return _0x2d1d29("❌ *Search Failed:* File `" + _0x54955c + "` not found (tried .js, .json, .txt).");
    }
    if (_0x2047f8.length > 2) {
      const _0x4af432 = _0x2047f8.map(_0x436de1 => path.relative(process.cwd(), _0x436de1)).join("\n  ");
      return _0x2d1d29("📂 *Multiple files found for* `" + _0x54955c + "`:\n\n" + ("  " + _0x4af432 + "\n\n") + "_Use a more specific name or path to extract just one._");
    }
    for (const _0x2a47ca of _0x2047f8) {
      const _0x5d34ac = await fs.stat(_0x2a47ca);
      const _0x57115c = (_0x5d34ac.size / 1024).toFixed(2);
      const _0x183173 = path.relative(process.cwd(), _0x2a47ca);
      const _0x25d201 = path.extname(_0x2a47ca).toLowerCase();
      let _0x44ed64 = "application/octet-stream";
      if (_0x25d201 === ".js") {
        _0x44ed64 = "application/javascript";
      } else if (_0x25d201 === ".json") {
        _0x44ed64 = "application/json";
      } else if (_0x25d201 === ".txt") {
        _0x44ed64 = "text/plain";
      }
      const _0x506886 = "\n🚀 *DIFASI FILE DISPATCH*\n\n" + ("📍 *Path:* " + _0x183173 + "\n") + ("⚡ *Scan:* " + _0x22cecd + "s\n") + ("📊 *Size:* " + _0x57115c + " KB\n\n") + "> _Source: DIFASI BOT Core_";
      await _0x3fb80a.sendMessage(_0x548033, {
        document: {
          url: _0x2a47ca
        },
        fileName: path.basename(_0x2a47ca),
        mimetype: _0x44ed64,
        caption: _0x506886
      }, {
        quoted: _0xc15008
      });
    }
  } catch (_0x39fb93) {
    console.error("GFile Error:", _0x39fb93);
    await _0x2d1d29("❌ *Extraction Error:* " + _0x39fb93.message);
  }
};