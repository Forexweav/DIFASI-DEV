module.exports = async _0x307efc => {
  const {
    reply: _0xd5a1b6
  } = _0x307efc;
  const _0x30d902 = ["sand", "summerbeach", "1917style", "advancedglow", "blackpinklogo", "blackpinkstyle", "cartoonstyle", "deletingtext", "dragonball", "effectclouds", "flag3dtext", "flagtext", "galaxystyle", "glitchtext", "glowingtext", "gradienttext", "graffiti", "incandescent", "lighteffects", "luxurygold", "makingneon", "matrix", "multicoloredneon", "neonglitch", "papercutstyle", "pixelglitch", "royaltext", "topography", "typography", "watercolortext", "writetext"];
  let _0x104822 = "🎨 *Available Text Effects* (" + _0x30d902.length + ")\n\n";
  _0x30d902.forEach((_0x25aa96, _0x48f347) => {
    _0x104822 += "• `" + _0x25aa96 + "`\n";
    if ((_0x48f347 + 1) % 3 === 0) {
      _0x104822 += "\n";
    }
  });
  _0x104822 += "\nUsage: .sand Your Text";
  await _0xd5a1b6(_0x104822);
};