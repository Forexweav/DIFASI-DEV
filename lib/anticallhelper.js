const botConfig = require("../config");
const {
  resolveLid
} = require("./resolveTarget");
const DEFAULT_CONFIG = {
  anticall: {
    enabled: false,
    filter: "all",
    action: "msg",
    blacklistAction: "msg",
    message: "❌ *Sorry, I don't accept calls.*\n_Please send a message instead._",
    blacklistMessage: "",
    customMessageTemplate: "Hey 👋🏾 {callertag}, {me} is away. Your {calltype} call has been declined.",
    useCustomMessage: false,
    notifyOwner: true,
    whitelist: [],
    blacklist: []
  }
};
const VALID_FILTERS = ["all", "whitelist", "blacklist"];
const VALID_ACTIONS = ["msg", "decline", "block"];
const VALID_MODES = ["off", "on", "all", "whitelist", "blacklist", "msg", "decline", "block"];
const safeJid = _0xac1889 => {
  if (!_0xac1889) {
    return "";
  }
  if (typeof _0xac1889 === "string") {
    return _0xac1889;
  }
  return _0xac1889.id || _0xac1889.jid || String(_0xac1889);
};
const stripDevice = _0x24cd67 => _0x24cd67 ? _0x24cd67.replace(/:[0-9]+@/, "@") : null;
const jidToNum = _0x28e496 => {
  if (!_0x28e496) {
    return "";
  }
  return safeJid(_0x28e496).split("@")[0].split(":")[0].replace(/[^0-9]/g, "");
};
const getAntiCallConfig = () => {
  let _0xc42187 = botConfig.anticall;
  if (!_0xc42187 || typeof _0xc42187 !== "object") {
    _0xc42187 = {
      ...DEFAULT_CONFIG.anticall
    };
  } else {
    _0xc42187 = {
      ...DEFAULT_CONFIG.anticall,
      ..._0xc42187
    };
  }
  if (!Array.isArray(_0xc42187.whitelist)) {
    _0xc42187.whitelist = [];
  }
  if (!Array.isArray(_0xc42187.blacklist)) {
    _0xc42187.blacklist = [];
  }
  if (!VALID_FILTERS.includes(_0xc42187.filter)) {
    _0xc42187.filter = "all";
  }
  if (!VALID_ACTIONS.includes(_0xc42187.action)) {
    _0xc42187.action = "msg";
  }
  if (!VALID_ACTIONS.includes(_0xc42187.blacklistAction)) {
    _0xc42187.blacklistAction = "msg";
  }
  return _0xc42187;
};
const saveAntiCallConfig = _0x434428 => {
  const _0x1b444c = {
    ...getAntiCallConfig(),
    ..._0x434428
  };
  botConfig.anticall = _0x1b444c;
  return true;
};
const setFilter = _0x4409ea => VALID_FILTERS.includes(_0x4409ea) ? saveAntiCallConfig({
  filter: _0x4409ea,
  enabled: true
}) : false;
const setAction = _0x152a0c => VALID_ACTIONS.includes(_0x152a0c) ? saveAntiCallConfig({
  action: _0x152a0c,
  enabled: true
}) : false;
const setBlacklistAction = _0x435bba => VALID_ACTIONS.includes(_0x435bba) ? saveAntiCallConfig({
  blacklistAction: _0x435bba
}) : false;
const setMode = _0x402ac3 => {
  if (_0x402ac3 === "off") {
    return saveAntiCallConfig({
      enabled: false
    });
  }
  if (_0x402ac3 === "on") {
    return saveAntiCallConfig({
      enabled: true
    });
  }
  if (_0x402ac3 === "all") {
    return saveAntiCallConfig({
      enabled: true,
      filter: "all"
    });
  }
  if (_0x402ac3 === "whitelist") {
    return saveAntiCallConfig({
      enabled: true,
      filter: "whitelist"
    });
  }
  if (_0x402ac3 === "blacklist") {
    return saveAntiCallConfig({
      enabled: true,
      filter: "blacklist"
    });
  }
  if (_0x402ac3 === "msg") {
    return saveAntiCallConfig({
      enabled: true,
      filter: "all",
      action: "msg"
    });
  }
  if (_0x402ac3 === "decline") {
    return saveAntiCallConfig({
      enabled: true,
      filter: "all",
      action: "decline"
    });
  }
  if (_0x402ac3 === "block") {
    return saveAntiCallConfig({
      enabled: true,
      filter: "all",
      action: "block"
    });
  }
  return false;
};
const getMode = () => {
  const _0x5583c4 = getAntiCallConfig();
  if (!_0x5583c4.enabled) {
    return "off";
  }
  return _0x5583c4.filter + "/" + _0x5583c4.action;
};
const isEnabled = () => getAntiCallConfig().enabled === true;
const setCustomMessage = _0x567218 => saveAntiCallConfig({
  customMessageTemplate: _0x567218,
  useCustomMessage: true
});
const resetMessage = () => saveAntiCallConfig({
  message: DEFAULT_CONFIG.anticall.message,
  blacklistMessage: "",
  customMessageTemplate: DEFAULT_CONFIG.anticall.customMessageTemplate,
  useCustomMessage: false
});
const getMessage = () => {
  const _0x376edd = getAntiCallConfig();
  if (_0x376edd.useCustomMessage) {
    return _0x376edd.customMessageTemplate;
  } else {
    return _0x376edd.message;
  }
};
const setBlacklistMessage = _0x744a1c => saveAntiCallConfig({
  blacklistMessage: _0x744a1c
});
const getBlacklistMessage = () => {
  const _0x46b718 = getAntiCallConfig();
  if (_0x46b718.blacklistMessage && _0x46b718.blacklistMessage.trim()) {
    return _0x46b718.blacklistMessage;
  } else {
    return getMessage();
  }
};
const DEFAULT_VARS = {
  caller: "@user",
  callertag: "@user",
  calltype: "voice",
  time: "12:00:00",
  date: "01/01/2026",
  me: "Owner",
  mytag: "@owner",
  botname: "DIFASI BOT"
};
const formatMessage = (_0x1d5fc8, _0x3cd515 = {}) => {
  const _0x5ed443 = {
    ...DEFAULT_VARS,
    ..._0x3cd515
  };
  let _0x283298 = _0x1d5fc8;
  for (const [_0x3d244a, _0x55727c] of Object.entries(_0x5ed443)) {
    _0x283298 = _0x283298.replace(new RegExp("\\{" + _0x3d244a + "\\}", "gi"), () => _0x55727c || "");
  }
  return _0x283298;
};
const makeEntry = ({
  num: _0x59110e,
  lid: _0x68e682,
  display: _0xad7c81
}) => ({
  num: _0x59110e || null,
  lid: _0x68e682 || null,
  display: _0xad7c81 || _0x59110e || _0x68e682 || null
});
const entriesMatch = (_0x1369a9, _0x24e6b9) => {
  if (_0x1369a9.lid && _0x24e6b9.lid && _0x1369a9.lid === _0x24e6b9.lid) {
    return true;
  }
  if (_0x1369a9.num && _0x24e6b9.phone && _0x1369a9.num === _0x24e6b9.phone) {
    return true;
  }
  return false;
};
const resolveIncoming = async (_0x4181e5, _0x124e83) => {
  const _0x1bbc02 = stripDevice(_0x124e83);
  if (!_0x1bbc02) {
    return {
      lid: null,
      phone: null
    };
  }
  const _0x44a6d5 = _0x1bbc02.endsWith("@lid");
  const _0x39665a = jidToNum(_0x1bbc02);
  let _0x5de72a = null;
  let _0x44eac2 = null;
  if (_0x44a6d5) {
    _0x5de72a = _0x39665a;
    try {
      const _0x516b19 = await resolveLid(_0x4181e5, _0x1bbc02);
      if (_0x516b19) {
        _0x44eac2 = jidToNum(_0x516b19);
      }
    } catch (_0x22e993) {}
  } else {
    _0x44eac2 = _0x39665a;
    try {
      if (_0x4181e5.signalRepository?.lidMapping?.getLIDForPN) {
        const _0x210358 = await _0x4181e5.signalRepository.lidMapping.getLIDForPN(_0x1bbc02);
        if (_0x210358) {
          _0x5de72a = jidToNum(_0x210358);
        }
      }
    } catch (_0x3b565f) {}
  }
  return {
    lid: _0x5de72a,
    phone: _0x44eac2
  };
};
const getWhitelist = () => getAntiCallConfig().whitelist.slice();
const addToWhitelist = _0x3f77ea => {
  if (!_0x3f77ea || !_0x3f77ea.num && !_0x3f77ea.lid) {
    return {
      ok: false,
      error: "Invalid entry"
    };
  }
  const _0x8b0ffd = getAntiCallConfig();
  const _0x406bbd = _0x8b0ffd.whitelist.slice();
  if (_0x406bbd.some(_0x64da83 => _0x3f77ea.lid && _0x64da83.lid === _0x3f77ea.lid || _0x3f77ea.num && _0x64da83.num === _0x3f77ea.num)) {
    return {
      ok: false,
      error: "Already whitelisted"
    };
  }
  _0x406bbd.push(makeEntry(_0x3f77ea));
  const _0x5b1074 = _0x8b0ffd.blacklist.filter(_0x2117e9 => (!_0x3f77ea.lid || _0x2117e9.lid !== _0x3f77ea.lid) && (!_0x3f77ea.num || _0x2117e9.num !== _0x3f77ea.num));
  if (saveAntiCallConfig({
    whitelist: _0x406bbd,
    blacklist: _0x5b1074
  })) {
    return {
      ok: true,
      entry: makeEntry(_0x3f77ea)
    };
  } else {
    return {
      ok: false,
      error: "Write failed"
    };
  }
};
const removeFromWhitelist = _0x4b8e05 => {
  const _0x136487 = getAntiCallConfig();
  const _0x3c911e = _0x136487.whitelist.length;
  const _0x5c7e4f = _0x136487.whitelist.filter(_0x246b51 => (!_0x4b8e05.lid || _0x246b51.lid !== _0x4b8e05.lid) && (!_0x4b8e05.num || _0x246b51.num !== _0x4b8e05.num));
  if (_0x5c7e4f.length === _0x3c911e) {
    return {
      ok: false,
      error: "Not in whitelist"
    };
  }
  if (saveAntiCallConfig({
    whitelist: _0x5c7e4f
  })) {
    return {
      ok: true
    };
  } else {
    return {
      ok: false,
      error: "Write failed"
    };
  }
};
const clearWhitelist = () => saveAntiCallConfig({
  whitelist: []
});
const getBlacklist = () => getAntiCallConfig().blacklist.slice();
const addToBlacklist = _0x172168 => {
  if (!_0x172168 || !_0x172168.num && !_0x172168.lid) {
    return {
      ok: false,
      error: "Invalid entry"
    };
  }
  const _0x1fb715 = getAntiCallConfig();
  const _0x26dffe = _0x1fb715.blacklist.slice();
  if (_0x26dffe.some(_0x19e59e => _0x172168.lid && _0x19e59e.lid === _0x172168.lid || _0x172168.num && _0x19e59e.num === _0x172168.num)) {
    return {
      ok: false,
      error: "Already blacklisted"
    };
  }
  _0x26dffe.push(makeEntry(_0x172168));
  const _0x5ed838 = _0x1fb715.whitelist.filter(_0x5b5717 => (!_0x172168.lid || _0x5b5717.lid !== _0x172168.lid) && (!_0x172168.num || _0x5b5717.num !== _0x172168.num));
  if (saveAntiCallConfig({
    blacklist: _0x26dffe,
    whitelist: _0x5ed838
  })) {
    return {
      ok: true,
      entry: makeEntry(_0x172168)
    };
  } else {
    return {
      ok: false,
      error: "Write failed"
    };
  }
};
const removeFromBlacklist = _0x578622 => {
  const _0x1d902f = getAntiCallConfig();
  const _0x448076 = _0x1d902f.blacklist.length;
  const _0x12d53e = _0x1d902f.blacklist.filter(_0x2a5da3 => (!_0x578622.lid || _0x2a5da3.lid !== _0x578622.lid) && (!_0x578622.num || _0x2a5da3.num !== _0x578622.num));
  if (_0x12d53e.length === _0x448076) {
    return {
      ok: false,
      error: "Not in blacklist"
    };
  }
  if (saveAntiCallConfig({
    blacklist: _0x12d53e
  })) {
    return {
      ok: true
    };
  } else {
    return {
      ok: false,
      error: "Write failed"
    };
  }
};
const clearBlacklist = () => saveAntiCallConfig({
  blacklist: []
});
function pickCallerTag(_0x52516d) {
  if (_0x52516d.lid) {
    return {
      num: _0x52516d.lid,
      jid: _0x52516d.lid + "@lid"
    };
  }
  if (_0x52516d.phone) {
    return {
      num: _0x52516d.phone,
      jid: _0x52516d.phone + "@s.whatsapp.net"
    };
  }
  return null;
}
async function resolveOwnerIdentity(_0x40fa2e, _0xfe71ef) {
  let _0x39a40a = "";
  if (_0xfe71ef && !_0xfe71ef.includes("undefined")) {
    _0x39a40a = jidToNum(_0xfe71ef);
  }
  if (!_0x39a40a) {
    _0x39a40a = jidToNum(botConfig.ownerNumber || "");
  }
  if (!_0x39a40a && _0x40fa2e.user?.id) {
    _0x39a40a = jidToNum(_0x40fa2e.user.id);
  }
  let _0x63d57c = botConfig.ownerName || _0x40fa2e.user?.name || _0x40fa2e.user?.notify || botConfig.botName || "Owner";
  let _0x58b859 = null;
  if (botConfig.ownerLid) {
    _0x58b859 = jidToNum(botConfig.ownerLid);
  }
  if (!_0x58b859 && _0x40fa2e.user?.lid) {
    _0x58b859 = jidToNum(_0x40fa2e.user.lid);
  }
  if (!_0x58b859 && _0xfe71ef && !_0xfe71ef.includes("undefined")) {
    try {
      if (_0x40fa2e.signalRepository?.lidMapping?.getLIDForPN) {
        const _0x43a365 = await _0x40fa2e.signalRepository.lidMapping.getLIDForPN(_0xfe71ef);
        if (_0x43a365) {
          _0x58b859 = jidToNum(_0x43a365);
        }
      }
    } catch (_0x163db2) {}
  }
  return {
    ownerNum: _0x39a40a,
    ownerLid: _0x58b859,
    ownerName: _0x63d57c
  };
}
function buildOwnerTime(_0x35a8e1) {
  let _0x221be3 = "Africa/Nairobi";
  try {
    const _0xd8e48c = require("./timeZonesManager");
    _0x221be3 = _0xd8e48c.getTzOrDefault(_0x35a8e1);
  } catch (_0x23fb6c) {}
  const _0x543e05 = new Date();
  try {
    const _0x5d6b9c = new Intl.DateTimeFormat("en-GB", {
      timeZone: _0x221be3,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).formatToParts(_0x543e05);
    const _0x5e3460 = _0x230bee => (_0x5d6b9c.find(_0xb40e86 => _0xb40e86.type === _0x230bee) || {}).value || "00";
    return {
      time: _0x5e3460("hour") + ":" + _0x5e3460("minute") + ":" + _0x5e3460("second"),
      date: _0x5e3460("day") + "/" + _0x5e3460("month") + "/" + _0x5e3460("year"),
      full: _0x5e3460("day") + "/" + _0x5e3460("month") + "/" + _0x5e3460("year") + " " + _0x5e3460("hour") + ":" + _0x5e3460("minute") + ":" + _0x5e3460("second"),
      tz: _0x221be3
    };
  } catch (_0x4dc7d0) {
    const _0x1a259d = _0x543e05.toISOString();
    return {
      time: _0x1a259d.slice(11, 19),
      date: _0x1a259d.slice(0, 10),
      full: _0x1a259d,
      tz: _0x221be3
    };
  }
}
const handleCall = async (_0xe00920, _0x37f14a, _0x1706e2) => {
  const _0xc71866 = getAntiCallConfig();
  const {
    id: _0x37014c,
    from: _0x597994,
    status: _0x5ec3dc
  } = _0x37f14a;
  if (_0x5ec3dc !== "offer") {
    return {
      action: "ignored"
    };
  }
  if (!_0xc71866.enabled) {
    return {
      action: "ignored"
    };
  }
  if (_0x37f14a.isGroup === true || _0x37f14a.groupJid) {
    return {
      action: "ignored",
      reason: "group-call",
      caller: _0x597994
    };
  }
  const _0x3955f1 = await resolveIncoming(_0xe00920, _0x597994);
  const _0x5a06ee = _0xc71866.whitelist.some(_0x56c971 => entriesMatch(_0x56c971, _0x3955f1));
  const _0x37f338 = _0xc71866.blacklist.some(_0x5e90b6 => entriesMatch(_0x5e90b6, _0x3955f1));
  if (_0x5a06ee) {
    return {
      action: "whitelisted",
      caller: _0x597994
    };
  }
  const _0x2a8e4c = _0x37f14a.isVideo ? "video" : "voice";
  const {
    ownerNum: _0x423c8f,
    ownerLid: _0x3ad77d,
    ownerName: _0x1b5881
  } = await resolveOwnerIdentity(_0xe00920, _0x1706e2);
  const _0xdf9527 = pickCallerTag(_0x3955f1);
  const _0x23babb = _0xdf9527 ? "@" + _0xdf9527.num : "unknown";
  let _0x58e3b3 = "";
  const _0x164f63 = [];
  if (_0xdf9527) {
    if (!_0x164f63.includes(_0xdf9527.jid)) {
      _0x164f63.push(_0xdf9527.jid);
    }
  }
  if (_0x423c8f) {
    const _0x4185fb = _0x423c8f + "@s.whatsapp.net";
    if (!_0x164f63.includes(_0x4185fb)) {
      _0x164f63.push(_0x4185fb);
    }
    _0x58e3b3 = "@" + _0x423c8f;
  }
  if (_0x3ad77d) {
    const _0x5cf47f = _0x3ad77d + "@lid";
    if (!_0x164f63.includes(_0x5cf47f)) {
      _0x164f63.push(_0x5cf47f);
    }
    _0x58e3b3 = "@" + _0x3ad77d;
  }
  const _0x4fbc70 = buildOwnerTime(_0x423c8f);
  const _0x5e50f4 = async ({
    action: _0x33686f,
    useBlacklistMsg = false
  }) => {
    try {
      await _0xe00920.rejectCall(_0x37014c, _0x597994);
    } catch (_0x74e6b2) {}
    if (_0x33686f === "decline") {
      return {
        action: _0x37f338 ? "blacklist_declined" : "declined",
        caller: _0x597994
      };
    }
    if (_0x33686f === "block") {
      try {
        await _0xe00920.updateBlockStatus(_0x597994, "block");
      } catch (_0x3ca54e) {}
      if (_0xc71866.notifyOwner && _0x1706e2) {
        try {
          await _0xe00920.sendMessage(_0x1706e2, {
            text: "🚫 *Anti-Call Block*\nCaller: " + _0x23babb + "\nType: " + _0x2a8e4c + "\nTime: " + _0x4fbc70.full + "  _(" + _0x4fbc70.tz + ")_",
            mentions: _0x164f63
          });
        } catch (_0x5d35e4) {}
      }
      return {
        action: _0x37f338 ? "blacklist_blocked" : "blocked",
        caller: _0x597994
      };
    }
    const _0x3584ed = useBlacklistMsg && _0xc71866.blacklistMessage?.trim() ? _0xc71866.blacklistMessage : _0xc71866.useCustomMessage && _0xc71866.customMessageTemplate ? _0xc71866.customMessageTemplate : _0xc71866.message;
    const _0x286187 = formatMessage(_0x3584ed, {
      caller: _0x23babb,
      callertag: _0x23babb,
      calltype: _0x2a8e4c,
      time: _0x4fbc70.time,
      date: _0x4fbc70.date,
      me: _0x1b5881,
      mytag: _0x58e3b3,
      botname: _0x1b5881
    });
    try {
      await _0xe00920.sendMessage(_0x597994, {
        text: _0x286187,
        mentions: _0x164f63
      });
    } catch (_0x31460d) {}
    return {
      action: _0x37f338 ? "blacklist_msg" : "declined_with_msg",
      caller: _0x597994
    };
  };
  if (_0x37f338) {
    return _0x5e50f4({
      action: _0xc71866.blacklistAction,
      useBlacklistMsg: true
    });
  }
  if (_0xc71866.filter === "blacklist") {
    return {
      action: "ignored",
      caller: _0x597994
    };
  }
  return _0x5e50f4({
    action: _0xc71866.action,
    useBlacklistMsg: false
  });
};
const getStatus = () => {
  const _0xf50ee8 = getAntiCallConfig();
  return {
    enabled: _0xf50ee8.enabled === true,
    mode: getMode(),
    filter: _0xf50ee8.filter,
    action: _0xf50ee8.action,
    blacklistAction: _0xf50ee8.blacklistAction,
    useCustomMessage: _0xf50ee8.useCustomMessage,
    currentMessage: getMessage(),
    blacklistMessage: getBlacklistMessage(),
    notifyOwner: _0xf50ee8.notifyOwner,
    whitelistCount: _0xf50ee8.whitelist.length,
    blacklistCount: _0xf50ee8.blacklist.length
  };
};
module.exports = {
  getAntiCallConfig: getAntiCallConfig,
  saveAntiCallConfig: saveAntiCallConfig,
  setMode: setMode,
  getMode: getMode,
  isEnabled: isEnabled,
  setFilter: setFilter,
  setAction: setAction,
  setBlacklistAction: setBlacklistAction,
  setCustomMessage: setCustomMessage,
  resetMessage: resetMessage,
  getMessage: getMessage,
  setBlacklistMessage: setBlacklistMessage,
  getBlacklistMessage: getBlacklistMessage,
  formatMessage: formatMessage,
  handleCall: handleCall,
  getStatus: getStatus,
  getWhitelist: getWhitelist,
  addToWhitelist: addToWhitelist,
  removeFromWhitelist: removeFromWhitelist,
  clearWhitelist: clearWhitelist,
  getBlacklist: getBlacklist,
  addToBlacklist: addToBlacklist,
  removeFromBlacklist: removeFromBlacklist,
  clearBlacklist: clearBlacklist,
  makeEntry: makeEntry,
  entriesMatch: entriesMatch,
  resolveIncoming: resolveIncoming,
  DEFAULT_CONFIG: DEFAULT_CONFIG,
  VALID_FILTERS: VALID_FILTERS,
  VALID_ACTIONS: VALID_ACTIONS,
  VALID_MODES: VALID_MODES
};