const fs = require("fs");
const path = require("path");
const STORE_DIR_NAME = "baileysstore";
function getStoreDir(_0x361ed3) {
  return path.join(_0x361ed3, STORE_DIR_NAME);
}
function getGroupDir(_0x50842c, _0x4e8bd2) {
  return path.join(getStoreDir(_0x50842c), _0x4e8bd2);
}
function ensureGroupDir(_0x2ad128, _0x368ef3) {
  const _0x571410 = getGroupDir(_0x2ad128, _0x368ef3);
  if (!fs.existsSync(_0x571410)) {
    fs.mkdirSync(_0x571410, {
      recursive: true
    });
  }
  return _0x571410;
}
function getMembersFile(_0x20cf05, _0x449afa) {
  return path.join(getGroupDir(_0x20cf05, _0x449afa), "members.json");
}
function getAdminsFile(_0x2484e4, _0xb5a067) {
  return path.join(getGroupDir(_0x2484e4, _0xb5a067), "admins.json");
}
function saveGroupStore(_0x2f7546, _0x4701f8, _0x322a11) {
  ensureGroupDir(_0x2f7546, _0x4701f8);
  const _0x2f7e67 = _0x322a11.map(_0x16caf4 => ({
    id: _0x16caf4.id || _0x16caf4.lid || null,
    lid: _0x16caf4.lid || null,
    admin: _0x16caf4.admin || null
  }));
  const _0x50b080 = _0x2f7e67.filter(_0x3c4554 => _0x3c4554.admin === "admin" || _0x3c4554.admin === "superadmin").map(_0x28b92f => _0x28b92f.id || _0x28b92f.lid);
  fs.writeFileSync(getMembersFile(_0x2f7546, _0x4701f8), JSON.stringify(_0x2f7e67, null, 2));
  fs.writeFileSync(getAdminsFile(_0x2f7546, _0x4701f8), JSON.stringify(_0x50b080, null, 2));
}
function loadGroupStore(_0x228698, _0x3dda52) {
  const _0x4bd67e = getMembersFile(_0x228698, _0x3dda52);
  const _0x1e1c4e = getAdminsFile(_0x228698, _0x3dda52);
  if (!fs.existsSync(_0x4bd67e) || !fs.existsSync(_0x1e1c4e)) {
    return null;
  }
  try {
    const _0x66a2b7 = JSON.parse(fs.readFileSync(_0x4bd67e, "utf8"));
    const _0x596078 = JSON.parse(fs.readFileSync(_0x1e1c4e, "utf8"));
    return {
      members: _0x66a2b7,
      admins: _0x596078
    };
  } catch (_0x1c03be) {
    return null;
  }
}
function normalizeJid(_0x21f56c) {
  if (!_0x21f56c) {
    return null;
  }
  return _0x21f56c.replace(/:[0-9]+@/, "@");
}
function extractParticipantJid(_0x431549) {
  if (typeof _0x431549 === "string") {
    return {
      id: _0x431549,
      lid: null
    };
  }
  if (_0x431549 && typeof _0x431549 === "object") {
    return {
      id: _0x431549.id || null,
      lid: _0x431549.lid || null
    };
  }
  return {
    id: null,
    lid: null
  };
}
function matchParticipant(_0x24a34b, _0x2332c0, _0x956a9d) {
  const _0x56f4c9 = normalizeJid(_0x2332c0);
  const _0x53774a = normalizeJid(_0x956a9d);
  const _0x29be4f = normalizeJid(_0x24a34b.id);
  const _0x16aea4 = normalizeJid(_0x24a34b.lid);
  return _0x56f4c9 && _0x29be4f && _0x56f4c9 === _0x29be4f || _0x53774a && _0x16aea4 && _0x53774a === _0x16aea4 || _0x56f4c9 && _0x16aea4 && _0x56f4c9 === _0x16aea4 || _0x53774a && _0x29be4f && _0x53774a === _0x29be4f;
}
function findParticipant(_0x38da7d, _0x5b29b4, _0x337140) {
  return _0x38da7d.find(_0xb70cb8 => matchParticipant(_0xb70cb8, _0x5b29b4, _0x337140)) || null;
}
function getBotAdminFromStore(_0x312c99, _0x33b777, _0x2818d3, _0x31131f) {
  const _0x36d902 = loadGroupStore(_0x312c99, _0x33b777);
  if (!_0x36d902) {
    return null;
  }
  const _0xd6ea86 = findParticipant(_0x36d902.members, _0x2818d3, _0x31131f);
  if (!_0xd6ea86) {
    return null;
  }
  return _0xd6ea86.admin === "admin" || _0xd6ea86.admin === "superadmin";
}
function getSenderAdminFromStore(_0x29ccbf, _0x355844, _0xe5e7c0) {
  const _0x51fcf6 = loadGroupStore(_0x29ccbf, _0x355844);
  if (!_0x51fcf6) {
    return null;
  }
  const _0x56253e = findParticipant(_0x51fcf6.members, _0xe5e7c0, null);
  if (!_0x56253e) {
    return null;
  }
  return _0x56253e.admin === "admin" || _0x56253e.admin === "superadmin";
}
function updateStore(_0xf98095, _0x496e6c, _0x7e6015, _0x1f7035) {
  let _0x505a2f = loadGroupStore(_0xf98095, _0x496e6c);
  if (!_0x505a2f) {
    _0x505a2f = {
      members: [],
      admins: []
    };
  }
  const _0x165c68 = _0x505a2f.members;
  for (const _0x50a085 of _0x7e6015) {
    const {
      id: _0x409999,
      lid: _0x9a4c25
    } = extractParticipantJid(_0x50a085);
    if (!_0x409999 && !_0x9a4c25) {
      continue;
    }
    const _0x14ae39 = _0x165c68.findIndex(_0x3adc7d => matchParticipant(_0x3adc7d, _0x409999, _0x9a4c25));
    if (_0x1f7035 === "add") {
      if (_0x14ae39 === -1) {
        _0x165c68.push({
          id: _0x409999,
          lid: _0x9a4c25,
          admin: null
        });
      }
    } else if (_0x1f7035 === "remove") {
      if (_0x14ae39 !== -1) {
        _0x165c68.splice(_0x14ae39, 1);
      }
    } else if (_0x1f7035 === "promote") {
      if (_0x14ae39 !== -1) {
        _0x165c68[_0x14ae39].admin = "admin";
      } else {
        _0x165c68.push({
          id: _0x409999,
          lid: _0x9a4c25,
          admin: "admin"
        });
      }
    } else if (_0x1f7035 === "demote") {
      if (_0x14ae39 !== -1) {
        _0x165c68[_0x14ae39].admin = null;
      }
    }
  }
  const _0x5636e1 = _0x165c68.filter(_0x39e3e3 => _0x39e3e3.admin === "admin" || _0x39e3e3.admin === "superadmin").map(_0xfda9cb => _0xfda9cb.id || _0xfda9cb.lid);
  ensureGroupDir(_0xf98095, _0x496e6c);
  fs.writeFileSync(getMembersFile(_0xf98095, _0x496e6c), JSON.stringify(_0x165c68, null, 2));
  fs.writeFileSync(getAdminsFile(_0xf98095, _0x496e6c), JSON.stringify(_0x5636e1, null, 2));
}
async function buildAllStores(_0x2bb876, _0x548648) {
  try {
    const _0x4e1d85 = await _0x2bb876.groupFetchAllParticipating();
    const _0x2394b3 = Object.keys(_0x4e1d85);
    for (const _0x3c836b of _0x2394b3) {
      const _0x72bb4f = _0x4e1d85[_0x3c836b];
      saveGroupStore(_0x548648, _0x3c836b, _0x72bb4f.participants || []);
    }
    console.log("[BaileysStore] Built stores for " + _0x2394b3.length + " groups");
  } catch (_0x31e11b) {
    console.error("[BaileysStore] buildAllStores error:", _0x31e11b.message);
  }
}
module.exports = {
  buildAllStores: buildAllStores,
  updateStore: updateStore,
  loadGroupStore: loadGroupStore,
  getBotAdminFromStore: getBotAdminFromStore,
  getSenderAdminFromStore: getSenderAdminFromStore,
  saveGroupStore: saveGroupStore
};