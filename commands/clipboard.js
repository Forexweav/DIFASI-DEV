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
    const _0x21fd61 = fs.readdirSync(CLIPBOARD_DIR).filter(_0x83ef38 => _0x83ef38.endsWith(".json") && !_0x83ef38.includes("pin")).map(_0x5c368f => parseInt(_0x5c368f.replace(".json", ""))).filter(_0x4be084 => !isNaN(_0x4be084));
    if (_0x21fd61.length > 0) {
      return Math.max(..._0x21fd61) + 1;
    } else {
      return 1;
    }
  } catch {
    return 1;
  }
};
const getAllClips = () => {
  try {
    return fs.readdirSync(CLIPBOARD_DIR).filter(_0x171311 => _0x171311.endsWith(".json") && !_0x171311.includes("pin")).map(_0x5baa07 => {
      const _0x118b4c = parseInt(_0x5baa07.replace(".json", ""));
      const _0x101201 = JSON.parse(fs.readFileSync(path.join(CLIPBOARD_DIR, _0x5baa07), "utf8"));
      return {
        num: _0x118b4c,
        content: _0x101201.text || _0x101201
      };
    }).sort((_0x522ea7, _0x2b031a) => _0x522ea7.num - _0x2b031a.num);
  } catch {
    return [];
  }
};
module.exports = async _0x485d02 => {
  const {
    sock: _0x2f2eb4,
    msg: _0x494807,
    jid: _0x23d9e5,
    reply: _0x3a07e7,
    args: _0x5bb26f,
    isOwner: _0x5810fa,
    isSudo: _0x216c3e
  } = _0x485d02;
  if (!_0x5810fa && !_0x216c3e) {
    return _0x3a07e7("❌ This command is reserved for Owner and Sudo users only.");
  }
  const _0x4374d8 = _0x5bb26f[0]?.toLowerCase();
  if (!_0x4374d8) {
    return _0x3a07e7("*📋 Clipboard Commands*\n`clipboard add <text>` - Save text (auto-numbered)\n`clipboard del <num>` - Delete specific clip\n`clipboard view <num>` - Show clip content (copy-friendly)\n`clipboard list` - Show all clips (first 15 chars)\n`clipboard pin <num>` - Pin a clip for quick access\n`clipboard pv` - View pinned clip\n`clipboard clear` - Delete all clips\n_Example: `clipboard add Meeting at 5pm`_");
  }
  if (_0x4374d8 === "add") {
    const _0x226819 = _0x5bb26f.slice(1).join(" ");
    if (!_0x226819) {
      return _0x3a07e7("❌ Provide text to save.\nExample: `clipboard add Hello World`");
    }
    const _0x52b20b = getNextId();
    const _0x5e9d0a = path.join(CLIPBOARD_DIR, _0x52b20b + ".json");
    fs.writeFileSync(_0x5e9d0a, JSON.stringify({
      text: _0x226819,
      savedAt: new Date().toISOString()
    }));
    return _0x3a07e7("✅ Added: Successfully \nCode Number is " + _0x52b20b);
  }
  if (_0x4374d8 === "del" || _0x4374d8 === "delete") {
    const _0x5ce3c4 = parseInt(_0x5bb26f[1]);
    if (!_0x5ce3c4 || isNaN(_0x5ce3c4)) {
      return _0x3a07e7("❌ Provide a valid number.\nExample: `clipboard del 3`");
    }
    const _0x4f9e2f = path.join(CLIPBOARD_DIR, _0x5ce3c4 + ".json");
    if (!fs.existsSync(_0x4f9e2f)) {
      return _0x3a07e7("❌ No clip found with number " + _0x5ce3c4);
    }
    fs.unlinkSync(_0x4f9e2f);
    return _0x3a07e7("✅ Deleted clip " + _0x5ce3c4);
  }
  if (_0x4374d8 === "view" || _0x4374d8 === "show") {
    const _0x4e9aa3 = parseInt(_0x5bb26f[1]);
    if (!_0x4e9aa3 || isNaN(_0x4e9aa3)) {
      return _0x3a07e7("❌ Provide a valid number.\nExample: `clipboard view 3`");
    }
    const _0x7a8c33 = path.join(CLIPBOARD_DIR, _0x4e9aa3 + ".json");
    if (!fs.existsSync(_0x7a8c33)) {
      return _0x3a07e7("❌ No clip found with number " + _0x4e9aa3);
    }
    const _0x3aa247 = JSON.parse(fs.readFileSync(_0x7a8c33, "utf8"));
    await _0x3a07e7(_0x3aa247.text || _0x3aa247);
    return _0x3a07e7("✅ Delivered");
  }
  if (_0x4374d8 === "list" || _0x4374d8 === "ls") {
    const _0x1f8dde = getAllClips();
    if (_0x1f8dde.length === 0) {
      return _0x3a07e7("📋 Clipboard is empty.\nAdd something with `clipboard add <text>`");
    }
    let _0x12b163 = _0x1f8dde.map(_0x595881 => {
      const _0x206117 = _0x595881.content.length > 15 ? _0x595881.content.substring(0, 15) + "..." : _0x595881.content;
      return _0x595881.num + ". " + _0x206117;
    });
    const _0x57f181 = _0x12b163.join("\n");
    if (_0x57f181.length > 3500) {
      const _0x1d0546 = [];
      let _0x5b92f5 = "";
      for (const _0x1727c7 of _0x12b163) {
        if ((_0x5b92f5 + _0x1727c7 + "\n").length > 3500) {
          _0x1d0546.push(_0x5b92f5);
          _0x5b92f5 = _0x1727c7 + "\n";
        } else {
          _0x5b92f5 += _0x1727c7 + "\n";
        }
      }
      if (_0x5b92f5) {
        _0x1d0546.push(_0x5b92f5);
      }
      for (let _0x4a0541 = 0; _0x4a0541 < _0x1d0546.length; _0x4a0541++) {
        await _0x3a07e7("📋 Clipboard (" + (_0x4a0541 + 1) + "/" + _0x1d0546.length + "):\n" + _0x1d0546[_0x4a0541]);
      }
      return;
    }
    return _0x3a07e7("📋 Saved Clips:\n" + _0x57f181 + "\n_View with: clipboard view <number>_");
  }
  if (_0x4374d8 === "pin") {
    const _0x21431f = parseInt(_0x5bb26f[1]);
    if (!_0x21431f || isNaN(_0x21431f)) {
      return _0x3a07e7("❌ Provide a valid number to pin.\nExample: `clipboard pin 3`");
    }
    const _0x1fa023 = path.join(CLIPBOARD_DIR, _0x21431f + ".json");
    if (!fs.existsSync(_0x1fa023)) {
      return _0x3a07e7("❌ No clip found with number " + _0x21431f);
    }
    fs.writeFileSync(PIN_FILE, JSON.stringify({
      pinned: _0x21431f
    }));
    return _0x3a07e7("📌 Pinned clip " + _0x21431f + ". Use `clipboard pv` to view it anytime.");
  }
  if (_0x4374d8 === "pv" || _0x4374d8 === "pinview") {
    if (!fs.existsSync(PIN_FILE)) {
      return _0x3a07e7("❌ No clip pinned yet.\nPin one with `clipboard pin <num>`");
    }
    const _0x486f32 = JSON.parse(fs.readFileSync(PIN_FILE, "utf8"));
    const _0x5a252d = path.join(CLIPBOARD_DIR, _0x486f32.pinned + ".json");
    if (!fs.existsSync(_0x5a252d)) {
      return _0x3a07e7("❌ Pinned clip " + _0x486f32.pinned + " no longer exists.");
    }
    const _0x4e9113 = JSON.parse(fs.readFileSync(_0x5a252d, "utf8"));
    await _0x3a07e7(_0x4e9113.text || _0x4e9113);
    return _0x3a07e7("✅ Delivered");
  }
  if (_0x4374d8 === "clear" || _0x4374d8 === "clr") {
    try {
      const _0x303c86 = fs.readdirSync(CLIPBOARD_DIR).filter(_0x2d2b15 => _0x2d2b15.endsWith(".json"));
      if (_0x303c86.length === 0) {
        return _0x3a07e7("📋 Clipboard is already empty.");
      }
      for (const _0xb17ba5 of _0x303c86) {
        fs.unlinkSync(path.join(CLIPBOARD_DIR, _0xb17ba5));
      }
      return _0x3a07e7("🗑️ Clipboard cleared. All clips deleted.");
    } catch (_0x5290a8) {
      return _0x3a07e7("❌ Error clearing clipboard: " + _0x5290a8.message);
    }
  }
  return _0x3a07e7("❌ Unknown action. Use `clipboard` alone to see available commands.");
};