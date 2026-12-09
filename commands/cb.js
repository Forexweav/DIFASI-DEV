const fs = require("fs");
const path = require("path");
const CLIPBOARD_DIR = path.join(__dirname, "..", "data", "clipboard");
const PIN_FILE = path.join(CLIPBOARD_DIR, "pin.json");
if (!fs.existsSync(CLIPBOARD_DIR)) {
  fs.mkdirSync(CLIPBOARD_DIR, {
    recursive: true
  });
}
const getNextId = () => {
  try {
    const _0x41adc4 = fs.readdirSync(CLIPBOARD_DIR).filter(_0x53203e => _0x53203e.endsWith(".json") && !_0x53203e.includes("pin")).map(_0x5bbf3f => parseInt(_0x5bbf3f.replace(".json", ""))).filter(_0x486515 => !isNaN(_0x486515));
    if (_0x41adc4.length > 0) {
      return Math.max(..._0x41adc4) + 1;
    } else {
      return 1;
    }
  } catch {
    return 1;
  }
};
const getAllClips = () => {
  try {
    return fs.readdirSync(CLIPBOARD_DIR).filter(_0x2c7142 => _0x2c7142.endsWith(".json") && !_0x2c7142.includes("pin")).map(_0x521302 => {
      const _0x1c7364 = parseInt(_0x521302.replace(".json", ""));
      const _0x463e96 = JSON.parse(fs.readFileSync(path.join(CLIPBOARD_DIR, _0x521302), "utf8"));
      return {
        num: _0x1c7364,
        content: _0x463e96.text || _0x463e96
      };
    }).sort((_0x57187b, _0x1d8f6d) => _0x57187b.num - _0x1d8f6d.num);
  } catch {
    return [];
  }
};
module.exports = async _0x1686fb => {
  const {
    sock: _0x31c8de,
    msg: _0x59a6e5,
    jid: _0x3bb45f,
    reply: _0x411797,
    args: _0x3e291e,
    isOwner: _0x5e3f08,
    isSudo: _0x702a80
  } = _0x1686fb;
  if (!_0x5e3f08 && !_0x702a80) {
    return _0x411797("❌ This command is reserved for Owner and Sudo users only.");
  }
  const _0x9c032 = _0x3e291e[0]?.toLowerCase();
  if (!_0x9c032) {
    return _0x411797("*📋 CB Commands (Clipboard Alias)*\n`cb add <text>` - Save text (auto-numbered)\n`cb del <num>` - Delete specific clip\n`cb view <num>` - Show clip content (copy-friendly)\n`cb list` - Show all clips (first 15 chars)\n`cb pin <num>` - Pin a clip for quick access\n`cb pv` - View pinned clip\n`cb clear` - Delete all clips\n_Example: `cb add Meeting at 5pm`_");
  }
  if (_0x9c032 === "add") {
    const _0x3a3b01 = _0x3e291e.slice(1).join(" ");
    if (!_0x3a3b01) {
      return _0x411797("❌ Provide text to save.\nExample: `cb add Hello World`");
    }
    const _0x7c92e0 = getNextId();
    const _0x34c77e = path.join(CLIPBOARD_DIR, _0x7c92e0 + ".json");
    fs.writeFileSync(_0x34c77e, JSON.stringify({
      text: _0x3a3b01,
      savedAt: new Date().toISOString()
    }));
    return _0x411797("✅ Added: Successfully \nCode Number is " + _0x7c92e0);
  }
  if (_0x9c032 === "del" || _0x9c032 === "delete") {
    const _0xc60ef4 = parseInt(_0x3e291e[1]);
    if (!_0xc60ef4 || isNaN(_0xc60ef4)) {
      return _0x411797("❌ Provide a valid number.\nExample: `cb del 3`");
    }
    const _0x416c49 = path.join(CLIPBOARD_DIR, _0xc60ef4 + ".json");
    if (!fs.existsSync(_0x416c49)) {
      return _0x411797("❌ No clip found with number " + _0xc60ef4);
    }
    fs.unlinkSync(_0x416c49);
    return _0x411797("✅ Deleted clip " + _0xc60ef4);
  }
  if (_0x9c032 === "view" || _0x9c032 === "show") {
    const _0xec94c9 = parseInt(_0x3e291e[1]);
    if (!_0xec94c9 || isNaN(_0xec94c9)) {
      return _0x411797("❌ Provide a valid number.\nExample: `cb view 3`");
    }
    const _0x533536 = path.join(CLIPBOARD_DIR, _0xec94c9 + ".json");
    if (!fs.existsSync(_0x533536)) {
      return _0x411797("❌ No clip found with number " + _0xec94c9);
    }
    const _0x1e520b = JSON.parse(fs.readFileSync(_0x533536, "utf8"));
    await _0x411797(_0x1e520b.text || _0x1e520b);
    return _0x411797("✅ Delivered");
  }
  if (_0x9c032 === "list" || _0x9c032 === "ls") {
    const _0x48e978 = getAllClips();
    if (_0x48e978.length === 0) {
      return _0x411797("📋 Clipboard is empty.\nAdd something with `cb add <text>`");
    }
    let _0x3c0cbb = _0x48e978.map(_0x4e2d7a => {
      const _0x5ad42e = _0x4e2d7a.content.length > 15 ? _0x4e2d7a.content.substring(0, 15) + "..." : _0x4e2d7a.content;
      return _0x4e2d7a.num + ". " + _0x5ad42e;
    });
    const _0x3d6c76 = _0x3c0cbb.join("\n");
    if (_0x3d6c76.length > 3500) {
      const _0x4b9bd0 = [];
      let _0x587185 = "";
      for (const _0x9b114 of _0x3c0cbb) {
        if ((_0x587185 + _0x9b114 + "\n").length > 3500) {
          _0x4b9bd0.push(_0x587185);
          _0x587185 = _0x9b114 + "\n";
        } else {
          _0x587185 += _0x9b114 + "\n";
        }
      }
      if (_0x587185) {
        _0x4b9bd0.push(_0x587185);
      }
      for (let _0x42e97c = 0; _0x42e97c < _0x4b9bd0.length; _0x42e97c++) {
        await _0x411797("📋 Clipboard (" + (_0x42e97c + 1) + "/" + _0x4b9bd0.length + "):\n" + _0x4b9bd0[_0x42e97c]);
      }
      return;
    }
    return _0x411797("📋 Saved Clips:\n" + _0x3d6c76 + "\n_View with: cb view <number>_");
  }
  if (_0x9c032 === "pin") {
    const _0x4dcb31 = parseInt(_0x3e291e[1]);
    if (!_0x4dcb31 || isNaN(_0x4dcb31)) {
      return _0x411797("❌ Provide a valid number to pin.\nExample: `cb pin 3`");
    }
    const _0x3e8a61 = path.join(CLIPBOARD_DIR, _0x4dcb31 + ".json");
    if (!fs.existsSync(_0x3e8a61)) {
      return _0x411797("❌ No clip found with number " + _0x4dcb31);
    }
    fs.writeFileSync(PIN_FILE, JSON.stringify({
      pinned: _0x4dcb31
    }));
    return _0x411797("📌 Pinned clip " + _0x4dcb31 + ". Use `cb pv` to view it anytime.");
  }
  if (_0x9c032 === "pv" || _0x9c032 === "pinview") {
    if (!fs.existsSync(PIN_FILE)) {
      return _0x411797("❌ No clip pinned yet.\nPin one with `cb pin <num>`");
    }
    const _0x459121 = JSON.parse(fs.readFileSync(PIN_FILE, "utf8"));
    const _0x4792ec = path.join(CLIPBOARD_DIR, _0x459121.pinned + ".json");
    if (!fs.existsSync(_0x4792ec)) {
      return _0x411797("❌ Pinned clip " + _0x459121.pinned + " no longer exists.");
    }
    const _0x4ecebf = JSON.parse(fs.readFileSync(_0x4792ec, "utf8"));
    await _0x411797(_0x4ecebf.text || _0x4ecebf);
    return _0x411797("✅ Delivered");
  }
  if (_0x9c032 === "clear" || _0x9c032 === "clr") {
    try {
      const _0x27ad41 = fs.readdirSync(CLIPBOARD_DIR).filter(_0x19b102 => _0x19b102.endsWith(".json"));
      if (_0x27ad41.length === 0) {
        return _0x411797("📋 Clipboard is already empty.");
      }
      for (const _0x4a6ead of _0x27ad41) {
        fs.unlinkSync(path.join(CLIPBOARD_DIR, _0x4a6ead));
      }
      return _0x411797("🗑️ Clipboard cleared. All clips deleted.");
    } catch (_0x1ca991) {
      return _0x411797("❌ Error clearing clipboard: " + _0x1ca991.message);
    }
  }
  return _0x411797("❌ Unknown action. Use `cb` alone to see available commands.");
};