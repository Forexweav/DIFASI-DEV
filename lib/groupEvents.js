const fs = require("fs");
const path = require("path");
const config = require("../config");
const defaults = require("../defaults");
const logger = require("./logger");
const {
  jidToNum,
  isBotAdmin,
  getGroupMetaCached,
  patchGroupCacheParticipants
} = require("./utils");
const {
  bulkUpsertContacts
} = require("./contactsDatabase");
const {
  get
} = require("./configContext");
const safeJid = _0x4d3d82 => {
  if (!_0x4d3d82) {
    return "";
  }
  if (typeof _0x4d3d82 === "string") {
    return _0x4d3d82;
  }
  return _0x4d3d82.id || _0x4d3d82.jid || String(_0x4d3d82);
};
function getBaseDir() {
  const _0x2b767e = get();
  return _0x2b767e.baseDir || global.__activeBaseDir || path.join(__dirname, "..");
}
const getGroupSettings = _0x10517d => {
  try {
    const _0x507fb4 = getBaseDir();
    const _0x53dbca = path.join(_0x507fb4, "groupstore", _0x10517d);
    const _0x15c44a = path.join(_0x53dbca, "groupsettings.json");
    if (!fs.existsSync(_0x15c44a)) {
      return {};
    }
    return JSON.parse(fs.readFileSync(_0x15c44a, "utf8"));
  } catch {
    return {};
  }
};
const processVars = (_0x1a10da, _0x21e9c0) => {
  let _0x448c74 = _0x1a10da;
  for (const [_0x4ae2c1, _0x211349] of Object.entries(_0x21e9c0)) {
    _0x448c74 = _0x448c74.replace(new RegExp("\\{" + _0x4ae2c1 + "\\}", "gi"), _0x211349 || "");
  }
  return _0x448c74;
};
const formatParticipants = _0x328259 => {
  return _0x328259.map(_0x2844c0 => "+" + jidToNum(safeJid(_0x2844c0))).join(", ");
};
const handleGroupEvents = async (_0x5ea531, _0x120b91) => {
  const {
    id: _0x1ab90d,
    participants: _0x372b91,
    action: _0x5101f5
  } = _0x120b91;
  if (!_0x372b91 || _0x372b91.length === 0) {
    return;
  }
  if (!_0x1ab90d || !_0x1ab90d.endsWith("@g.us")) {
    return;
  }
  try {
    if (_0x5101f5 === "add") {
      patchGroupCacheParticipants(_0x1ab90d, _0x4a7a95 => {
        for (const _0xa18978 of _0x372b91) {
          const _0x15738c = safeJid(_0xa18978);
          if (!_0x4a7a95.find(_0x1763ac => _0x1763ac.id === _0x15738c)) {
            _0x4a7a95.push({
              id: _0x15738c,
              admin: null
            });
          }
        }
      });
      const _0x170eab = _0x372b91.map(_0xd91a8e => ({
        id: safeJid(_0xd91a8e),
        name: null,
        notify: null,
        verifiedName: null,
        status: null,
        isBusiness: false
      }));
      try {
        bulkUpsertContacts(_0x170eab);
      } catch (_0x1081f3) {}
    } else if (_0x5101f5 === "remove") {
      patchGroupCacheParticipants(_0x1ab90d, _0x2ecb55 => {
        for (const _0x388517 of _0x372b91) {
          const _0x4bbfe8 = _0x2ecb55.findIndex(_0x3346a7 => _0x3346a7.id === safeJid(_0x388517));
          if (_0x4bbfe8 !== -1) {
            _0x2ecb55.splice(_0x4bbfe8, 1);
          }
        }
      });
    } else if (_0x5101f5 === "promote") {
      patchGroupCacheParticipants(_0x1ab90d, _0x4df2ea => {
        for (const _0x233e72 of _0x372b91) {
          const _0x1d8919 = _0x4df2ea.find(_0x46711e => _0x46711e.id === safeJid(_0x233e72));
          if (_0x1d8919) {
            _0x1d8919.admin = "admin";
          }
        }
      });
    } else if (_0x5101f5 === "demote") {
      patchGroupCacheParticipants(_0x1ab90d, _0x5f1cda => {
        for (const _0x77e944 of _0x372b91) {
          const _0x161f9b = _0x5f1cda.find(_0x55f082 => _0x55f082.id === safeJid(_0x77e944));
          if (_0x161f9b) {
            _0x161f9b.admin = null;
          }
        }
      });
    }
    let _0x334bd5 = await getGroupMetaCached(_0x5ea531, _0x1ab90d);
    const _0x48593d = _0x334bd5?.subject || _0x1ab90d;
    const _0x149549 = _0x334bd5?.desc || "";
    const _0x4a910 = getGroupSettings(_0x1ab90d);
    const _0x192e5d = jidToNum(_0x5ea531.user.id);
    logger.group("👥 [" + _0x48593d + "] " + _0x5101f5 + " — " + formatParticipants(_0x372b91));
    const _0x5ecf22 = await isBotAdmin(_0x5ea531, _0x1ab90d);
    switch (_0x5101f5) {
      case "add":
        {
          if (!_0x4a910.welcome) {
            break;
          }
          const _0x18b892 = _0x372b91.map(async _0x2c1792 => {
            const _0x243f39 = safeJid(_0x2c1792);
            const _0x8fc4d5 = jidToNum(_0x243f39);
            const _0x46b5fb = _0x334bd5?.participants?.length || 0;
            const _0x847717 = _0x4a910.welcomeMsg || "┃ 😢 {user} has left\n┃ *{group}*\n┃ 👥 *Remaining:* {count}\n╰───────────────━⊷" + (_0x149549 ? "┃ 📌 *About:* {desc}\n" : "") + "";
            const _0x1af814 = processVars(_0x847717, {
              user: "@" + _0x8fc4d5,
              group: _0x48593d,
              desc: _0x149549,
              count: String(_0x46b5fb)
            });
            try {
              await _0x5ea531.sendMessage(_0x1ab90d, {
                text: _0x1af814,
                mentions: [_0x243f39]
              });
            } catch (_0x208eda) {}
            logger.group("✅ Welcomed " + _0x8fc4d5 + " to " + _0x48593d);
          });
          await Promise.all(_0x18b892);
          break;
        }
      case "remove":
        {
          if (!_0x4a910.goodbye) {
            break;
          }
          for (const _0x537d54 of _0x372b91) {
            const _0x2bb61d = safeJid(_0x537d54);
            const _0x78c79d = jidToNum(_0x2bb61d);
            if (_0x78c79d === _0x192e5d) {
              logger.warn("⚠️  Bot was removed from group: " + _0x48593d);
              break;
            }
            const _0x6526a1 = _0x334bd5?.participants?.length || 0;
            const _0x2954a7 = _0x334bd5?.participants?.some(_0x9882bb => _0x9882bb.id === _0x2bb61d);
            const _0x510d7c = _0x2954a7 ? Math.max(0, _0x6526a1 - 1) : _0x6526a1;
            const _0x1feb20 = _0x4a910.goodbyeMsg || "┃ 😢 {user} has left\n┃ *{group}*\n┃ 👥 *Remaining:* {count}\n╰───────────────━⊷";
            const _0x58b84a = processVars(_0x1feb20, {
              user: "@" + _0x78c79d,
              group: _0x48593d,
              desc: _0x149549,
              count: String(_0x510d7c)
            });
            try {
              await _0x5ea531.sendMessage(_0x1ab90d, {
                text: _0x58b84a,
                mentions: [_0x2bb61d]
              });
            } catch (_0x59b48b) {}
            logger.group("👋 " + _0x78c79d + " left " + _0x48593d);
          }
          break;
        }
      case "promote":
        {
          const _0x380a9d = config.groupevents || defaults.groupevents || "on";
          if (_0x380a9d === "off") {
            break;
          }
          if (_0x380a9d === "on" && !_0x5ecf22) {
            logger.group("🔇 [" + _0x48593d + "] promote — bot not admin, skipped");
            break;
          }
          const _0x56da77 = safeJid(_0x120b91.author || "");
          const _0x1da0d7 = _0x56da77 ? jidToNum(_0x56da77) : "";
          const _0xae086 = config.groupeventsmsg || defaults.groupeventsmsg;
          for (const _0x23cc22 of _0x372b91) {
            const _0x2b43bb = safeJid(_0x23cc22);
            const _0x28f5a1 = jidToNum(_0x2b43bb);
            if (_0x28f5a1 === _0x192e5d) {
              logger.success("🌟 Bot promoted to admin in " + _0x48593d);
              try {
                await _0x5ea531.sendMessage(_0x1ab90d, {
                  text: "✅ *Thank you for making me admin!*\n_I will now manage the group better._"
                });
              } catch (_0x3b21d5) {}
              break;
            }
            const _0x6d15f1 = _0x56da77 && _0x56da77 !== _0x2b43bb ? [_0x2b43bb, _0x56da77] : [_0x2b43bb];
            const _0x453d67 = _0xae086.promote || "⭐ {target} is now an admin!\n👤 *By:* {promoter}";
            const _0x1991f9 = processVars(_0x453d67, {
              target: "@" + _0x28f5a1,
              promoter: _0x1da0d7 ? "@" + _0x1da0d7 : "System",
              group: _0x48593d
            });
            try {
              await _0x5ea531.sendMessage(_0x1ab90d, {
                text: _0x1991f9,
                mentions: _0x6d15f1
              });
            } catch (_0x46102f) {}
            logger.group("⭐ " + _0x28f5a1 + " promoted in " + _0x48593d + (_0x1da0d7 ? " by " + _0x1da0d7 : ""));
          }
          break;
        }
      case "demote":
        {
          const _0x21b1dc = config.groupevents || defaults.groupevents || "on";
          if (_0x21b1dc === "off") {
            break;
          }
          if (_0x21b1dc === "on" && !_0x5ecf22) {
            logger.group("🔇 [" + _0x48593d + "] demote — bot not admin, skipped");
            break;
          }
          const _0x25a23c = safeJid(_0x120b91.author || "");
          const _0x238f07 = _0x25a23c ? jidToNum(_0x25a23c) : "";
          const _0x54dc2e = config.groupeventsmsg || defaults.groupeventsmsg;
          for (const _0x2635f5 of _0x372b91) {
            const _0x1c8cf2 = safeJid(_0x2635f5);
            const _0x1e0ef9 = jidToNum(_0x1c8cf2);
            if (_0x1e0ef9 === _0x192e5d) {
              logger.warn("⚠️  Bot demoted in group: " + _0x48593d);
              const {
                pauseAndClear: _0xc454b2
              } = require("./activeHelper");
              _0xc454b2(_0x1ab90d);
              try {
                await _0x5ea531.sendMessage(_0x1ab90d, {
                  text: "⚠️ *I have been demoted from admin.*\n_Some features will not work._"
                });
              } catch (_0x12d234) {}
              break;
            }
            const _0x920a78 = _0x25a23c && _0x25a23c !== _0x1c8cf2 ? [_0x1c8cf2, _0x25a23c] : [_0x1c8cf2];
            const _0x2434d8 = _0x54dc2e.demote || "🔽 {target} has been demoted.\n👤 *By:* {demoter}";
            const _0x3c7928 = processVars(_0x2434d8, {
              target: "@" + _0x1e0ef9,
              demoter: _0x238f07 ? "@" + _0x238f07 : "System",
              group: _0x48593d
            });
            try {
              await _0x5ea531.sendMessage(_0x1ab90d, {
                text: _0x3c7928,
                mentions: _0x920a78
              });
            } catch (_0x54a2a0) {}
            logger.group("🔽 " + _0x1e0ef9 + " demoted in " + _0x48593d + (_0x238f07 ? " by " + _0x238f07 : ""));
          }
          break;
        }
      default:
        logger.debug("❓ Unknown group action: " + _0x5101f5);
        break;
    }
  } catch (_0x216a69) {
    logger.error("👥 Group event error: " + _0x216a69.message);
  }
};
module.exports = {
  handleGroupEvents: handleGroupEvents
};