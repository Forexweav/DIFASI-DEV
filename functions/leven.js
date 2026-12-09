'use strict';

function levenshteinDistance(_0x4b140d, _0x46847c) {
  if (_0x4b140d === _0x46847c) {
    return 0;
  }
  if (!_0x4b140d.length) {
    return _0x46847c.length;
  }
  if (!_0x46847c.length) {
    return _0x4b140d.length;
  }
  const _0x40ed7f = Array.from({
    length: _0x4b140d.length + 1
  }, () => []);
  for (let _0x38e0ff = 0; _0x38e0ff <= _0x4b140d.length; _0x38e0ff++) {
    _0x40ed7f[_0x38e0ff][0] = _0x38e0ff;
  }
  for (let _0x4d3f2d = 0; _0x4d3f2d <= _0x46847c.length; _0x4d3f2d++) {
    _0x40ed7f[0][_0x4d3f2d] = _0x4d3f2d;
  }
  for (let _0x5c97d5 = 1; _0x5c97d5 <= _0x4b140d.length; _0x5c97d5++) {
    for (let _0x363423 = 1; _0x363423 <= _0x46847c.length; _0x363423++) {
      const _0x5615e3 = _0x4b140d[_0x5c97d5 - 1] === _0x46847c[_0x363423 - 1] ? 0 : 1;
      _0x40ed7f[_0x5c97d5][_0x363423] = Math.min(_0x40ed7f[_0x5c97d5 - 1][_0x363423] + 1, _0x40ed7f[_0x5c97d5][_0x363423 - 1] + 1, _0x40ed7f[_0x5c97d5 - 1][_0x363423 - 1] + _0x5615e3);
    }
  }
  return _0x40ed7f[_0x4b140d.length][_0x46847c.length];
}
module.exports = levenshteinDistance;