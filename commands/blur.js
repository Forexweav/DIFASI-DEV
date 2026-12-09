const apply = require("../lib/imageProcessor");
module.exports = async _0x4e57e8 => {
  const {
    args: _0x4dbc02
  } = _0x4e57e8;
  const _0x19ac60 = parseFloat(_0x4dbc02[0]) || 5;
  await apply(_0x4e57e8, async _0x471497 => _0x471497.blur(_0x19ac60));
};