const {
  create,
  all
} = require("mathjs");
const math = create(all);
module.exports = async _0x54bdc7 => {
  const {
    reply: _0x2ee0c4,
    args: _0xb02d44,
    msg: _0x17b8b5,
    command: _0xa2d5c2
  } = _0x54bdc7;
  let _0x2f915c = "";
  if (_0x17b8b5?.message) {
    _0x2f915c = _0x17b8b5.message.conversation || _0x17b8b5.message.extendedTextMessage?.text || "";
  }
  if (_0x2f915c) {
    const _0x2b384e = new RegExp("^.*?" + _0xa2d5c2 + "\\s*", "i");
    _0x2f915c = _0x2f915c.replace(_0x2b384e, "").trim();
  }
  if (!_0x2f915c) {
    _0x2f915c = _0xb02d44.join("\n");
  }
  if (!_0x2f915c) {
    return _0x2ee0c4("❌ Provide a math expression!\n\n*Example:*\n`.calculate`\n`1+1`\n`2x2`\n`$16X1.5-20%`");
  }
  const _0x2fe0da = _0x2f915c.split("\n").map(_0x56f110 => _0x56f110.trim()).filter(_0x36ecb8 => _0x36ecb8.length > 0);
  const _0x190881 = [];
  for (const _0xaa8aef of _0x2fe0da) {
    try {
      const _0x3f2f14 = ["import", "require", "process", "eval", "Function", "__", "prototype"];
      if (_0x3f2f14.some(_0x344b19 => _0xaa8aef.includes(_0x344b19))) {
        _0x190881.push("- " + _0xaa8aef + " = ❌ Invalid");
        continue;
      }
      const _0x28251a = _0xaa8aef.includes("$");
      let _0x5d293c = _0xaa8aef.replace(/\$/g, "").replace(/,/g, "").replace(/[xX×]/g, "*").replace(/÷/g, "/");
      _0x5d293c = _0x5d293c.replace(/([+\-])\s*([0-9.]+)\s*%/g, (_0x586846, _0x54d3e1, _0x2029fe) => {
        const _0x136ca6 = _0x54d3e1 === "-" ? "1 - " + _0x2029fe + "/100" : "1 + " + _0x2029fe + "/100";
        return "* (" + _0x136ca6 + ")";
      });
      const _0x58a03b = math.evaluate(_0x5d293c);
      let _0x35703e = _0x58a03b;
      if (typeof _0x58a03b === "number" && !Number.isInteger(_0x58a03b)) {
        _0x35703e = Number(_0x58a03b.toFixed(4));
      }
      if (_0x28251a) {
        _0x35703e = "$" + _0x35703e;
      }
      _0x190881.push("- " + _0xaa8aef + " = " + _0x35703e);
    } catch (_0x582721) {
      _0x190881.push("- " + _0xaa8aef + " = ❌ Error");
    }
  }
  await _0x2ee0c4("🧮 *CALCULATOR*\n✅ *Result:*\n" + _0x190881.join("\n"));
};