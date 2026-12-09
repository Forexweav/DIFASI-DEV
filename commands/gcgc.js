let groupCache = null;
let groupCacheTime = 0;
const CACHE_TTL = 15000;
const getGroups = async _0x26b46c => {
  const _0x130b90 = Date.now();
  if (groupCache && _0x130b90 - groupCacheTime < CACHE_TTL) {
    return groupCache;
  }
  groupCache = await _0x26b46c.groupFetchAllParticipating();
  groupCacheTime = _0x130b90;
  setTimeout(() => {
    groupCache = null;
    groupCacheTime = 0;
  }, CACHE_TTL);
  return groupCache;
};
const normalize = _0x539e9d => {
  if (!_0x539e9d) {
    return "";
  }
  return String(_0x539e9d).replace(/:[0-9]+@/, "@").replace(/@.+/, "").replace(/[^0-9]/g, "").trim();
};
const resolveTarget = (_0x483b7f, _0x900b8e, _0x5f168b, _0x61027d) => {
  const _0x44eeec = normalize(_0x61027d.user?.id);
  if (_0x483b7f[0]) {
    const _0x3d647a = normalize(_0x483b7f[0]);
    if (_0x3d647a && _0x3d647a.length >= 7 && _0x3d647a !== _0x44eeec) {
      return _0x3d647a;
    }
  }
  if (_0x900b8e?.sender) {
    const _0x13afbe = normalize(_0x900b8e.sender);
    if (_0x13afbe && _0x13afbe !== _0x44eeec) {
      return _0x13afbe;
    }
  }
  const _0x19b015 = _0x5f168b.message || {};
  for (const _0x1509f3 of Object.keys(_0x19b015)) {
    const _0x3208d5 = _0x19b015[_0x1509f3]?.contextInfo?.mentionedJid;
    if (!_0x3208d5) {
      continue;
    }
    for (const _0x10e80c of _0x3208d5) {
      const _0x38ab24 = normalize(_0x10e80c);
      if (_0x38ab24 && _0x38ab24 !== _0x44eeec) {
        return _0x38ab24;
      }
    }
  }
  return null;
};
module.exports = async _0x3ee897 => {
  const {
    sock: _0x182ab4,
    msg: _0xa28bef,
    jid: _0x5e2d0c,
    reply: _0x3f707c,
    args: _0x5bb350,
    quoted: _0xed26ab,
    command: _0x159a93
  } = _0x3ee897;
  const _0x4741e0 = _0x159a93 === "gcgc2";
  const _0x1cb925 = resolveTarget(_0x5bb350, _0xed26ab, _0xa28bef, _0x182ab4);
  if (!_0x1cb925) {
    return _0x3f707c("👥 *GCGC*\n❌ No target provided\nUsage:\n.gcgc @user\n.gcgc 256xxxxxxxx");
  }
  await _0x3f707c("👥 *GCGC*\n⏳ Scanning +" + _0x1cb925 + "...");
  let _0x3ff32d;
  try {
    _0x3ff32d = await Promise.race([getGroups(_0x182ab4), new Promise((_0x2b6afe, _0x585756) => setTimeout(() => _0x585756(new Error("timeout")), 15000))]);
  } catch {
    return _0x3f707c("👥 *GCGC*\n❌ Failed to fetch groups");
  }
  const _0x2fbed3 = [];
  for (const [, _0x67adb1] of Object.entries(_0x3ff32d)) {
    const _0x2d9698 = _0x67adb1.participants || [];
    const _0x34b917 = _0x2d9698.find(_0x10da03 => {
      const _0x12ca58 = normalize(_0x10da03.id);
      const _0x663aa2 = normalize(_0x10da03.lid);
      return _0x12ca58 === _0x1cb925 || _0x663aa2 === _0x1cb925;
    });
    if (_0x34b917) {
      _0x2fbed3.push({
        name: _0x67adb1.subject,
        admin: _0x34b917.admin === "admin" || _0x34b917.admin === "superadmin"
      });
    }
  }
  if (!_0x2fbed3.length) {
    return _0x3f707c("👥 *GCGC*\n😶 No common groups with +" + _0x1cb925);
  }
  const _0x6842b0 = _0x2fbed3.map(_0x380abe => (_0x380abe.admin ? "👑" : "👥") + " " + _0x380abe.name).join("\n");
  if (_0x4741e0) {
    return _0x3f707c("👥 *GCGC2 | +" + _0x1cb925 + "*\n" + ("📊 " + _0x2fbed3.length + " common groups\n" + _0x6842b0));
  }
  return _0x3f707c("👥 *GCGC | +" + _0x1cb925 + "*\n" + ("📊 Found in *" + _0x2fbed3.length + "* groups\n") + ("*Common groups:*\n" + _0x6842b0));
};