'use strict';

const TTL = 300000;
const selections = new Map();
function key(_0x11e32a, _0x289dda) {
  return (_0x11e32a || "") + ":" + (_0x289dda || "");
}
function setSelection(_0x5cfd07, _0x221346, _0x382c0c, _0x3592ba) {
  const _0x95947 = key(_0x5cfd07, _0x221346);
  const _0x43306b = selections.get(_0x95947) || {
    expiresAt: Date.now() + TTL
  };
  if (_0x382c0c === "audio") {
    _0x43306b.audio = _0x3592ba;
  } else {
    _0x43306b.visual = _0x3592ba;
  }
  _0x43306b.expiresAt = Date.now() + TTL;
  selections.set(_0x95947, _0x43306b);
}
function getSelection(_0x3f2ecd, _0x3b5d3e) {
  const _0x273ca4 = key(_0x3f2ecd, _0x3b5d3e);
  const _0x1eb0c0 = selections.get(_0x273ca4);
  if (!_0x1eb0c0) {
    return null;
  }
  if (_0x1eb0c0.expiresAt <= Date.now()) {
    selections.delete(_0x273ca4);
    return null;
  }
  return _0x1eb0c0;
}
function clearSelection(_0x26b851, _0x21006f) {
  return selections.delete(key(_0x26b851, _0x21006f));
}
module.exports = {
  TTL: TTL,
  setSelection: setSelection,
  getSelection: getSelection,
  clearSelection: clearSelection
};