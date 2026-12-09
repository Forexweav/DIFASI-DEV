const registry = new Map();
function register(_0xa1ecea, _0x597c4e, _0x524539, _0x563458) {
  if (!_0xa1ecea || !_0x597c4e) {
    return;
  }
  registry.set(_0xa1ecea, {
    sock: _0x597c4e,
    kind: _0x524539,
    sessionDir: _0x563458,
    registeredAt: Date.now()
  });
}
function unregister(_0x4ce751) {
  registry.delete(_0x4ce751);
}
function get(_0x1eeb18) {
  return registry.get(_0x1eeb18) || null;
}
function list() {
  return Array.from(registry.entries()).map(([_0x56b3be, _0x1acc06]) => ({
    botId: _0x56b3be,
    ..._0x1acc06
  }));
}
async function shutdown(_0x3ffcc3, {
  logout = true
} = {}) {
  const _0x27fac9 = registry.get(_0x3ffcc3);
  if (!_0x27fac9) {
    return false;
  }
  registry.delete(_0x3ffcc3);
  const {
    sock: _0x2c9bd2
  } = _0x27fac9;
  try {
    if (logout && typeof _0x2c9bd2.logout === "function") {
      await _0x2c9bd2.logout();
    }
  } catch (_0x2e9964) {}
  try {
    if (_0x2c9bd2.ws && _0x2c9bd2.ws.readyState === 1) {
      _0x2c9bd2.ws.close();
    }
  } catch (_0x18e7f5) {}
  try {
    if (typeof _0x2c9bd2.end === "function") {
      await _0x2c9bd2.end();
    }
  } catch (_0x47fe8b) {}
  try {
    if (_0x2c9bd2.ev && _0x2c9bd2.ev.removeAllListeners) {
      _0x2c9bd2.ev.removeAllListeners();
    }
  } catch (_0xdd324d) {}
  return true;
}
module.exports = {
  register: register,
  unregister: unregister,
  get: get,
  list: list,
  shutdown: shutdown
};