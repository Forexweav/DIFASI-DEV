'use strict';

const map = {
  a: "ɐ",
  b: "q",
  c: "ɔ",
  d: "p",
  e: "ǝ",
  f: "ɟ",
  g: "ƃ",
  h: "ɥ",
  i: "ᴉ",
  j: "ɾ",
  k: "ʞ",
  l: "l",
  m: "ɯ",
  n: "u",
  o: "o",
  p: "d",
  q: "b",
  r: "ɹ",
  s: "s",
  t: "ʇ",
  u: "n",
  v: "ʌ",
  w: "ʍ",
  x: "x",
  y: "ʎ",
  z: "z",
  A: "∀",
  B: "𐐒",
  C: "Ɔ",
  D: "◖",
  E: "Ǝ",
  F: "Ⅎ",
  G: "⅁",
  H: "H",
  I: "I",
  J: "ſ",
  K: "ʞ",
  L: "˥",
  M: "W",
  N: "N",
  O: "O",
  P: "Ԁ",
  Q: "Ό",
  R: "ᴚ",
  S: "S",
  T: "⊥",
  U: "∩",
  V: "Λ",
  W: "M",
  X: "X",
  Y: "⅄",
  Z: "Z",
  ".": "˙",
  ",": "'",
  "?": "¿",
  "!": "¡",
  "\"": "„",
  "'": ",",
  "(": ")",
  ")": "(",
  "[": "]",
  "]": "[",
  "{": "}",
  "}": "{"
};
module.exports = async _0xaaa6e3 => {
  const {
    args: _0x3c7b6d,
    reply: _0x2f3247,
    prefix: _0x40660c,
    command: _0x4c5bb8
  } = _0xaaa6e3;
  const _0x290abf = _0x3c7b6d.join(" ");
  if (!_0x290abf) {
    return _0x2f3247("Usage: " + _0x40660c + _0x4c5bb8 + " <text>");
  }
  const _0x5469db = _0x290abf.split("").reverse().map(_0x536a91 => map[_0x536a91] || _0x536a91).join("");
  return _0x2f3247(_0x5469db);
};