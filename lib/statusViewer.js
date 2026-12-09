'use strict';

const bare = _0x3e6fa6 => typeof _0x3e6fa6 === "string" ? _0x3e6fa6.replace(/:\d+@/, "@") : _0x3e6fa6;
const isLid = _0x2ff1c2 => typeof _0x2ff1c2 === "string" && _0x2ff1c2.endsWith("@lid");
const isPn = _0x242e8a => typeof _0x242e8a === "string" && _0x242e8a.endsWith("@s.whatsapp.net");
const user = _0x3ffc63 => typeof _0x3ffc63 === "string" ? _0x3ffc63.split("@")[0].split(":")[0] : "";
const sleep = _0x4ca100 => new Promise(_0x3e8993 => setTimeout(_0x3e8993, _0x4ca100));
function createStatusViewer(_0x907f3b, _0x5336d8 = {}) {
  const _0x5658f2 = {
    getConfig: () => ({
      enabled: true,
      react: false,
      emojis: ["💚"]
    }),
    onReceived: null,
    batchMs: 3000,
    resendAfter: [45000, 300000],
    readSelf: true,
    dedupeMs: 1800000,
    debug: false,
    ..._0x5336d8
  };
  const _0x137a8f = (..._0x84532a) => {
    if (_0x5658f2.debug) {
      console.log("[STATUS]", ..._0x84532a);
    }
  };
  const _0x4a3bc5 = new Set();
  const _0x29c91e = [];
  let _0xcea9b2 = null;
  const _0x587024 = new Map();
  try {
    _0x907f3b.ws.on("CB:ack,class:message", _0x20e7d9 => {
      const _0x1a9ca7 = _0x20e7d9?.attrs?.id;
      if (!_0x1a9ca7) {
        return;
      }
      _0x587024.set(_0x1a9ca7, _0x20e7d9.attrs.error ? String(_0x20e7d9.attrs.error) : null);
      setTimeout(() => _0x587024.delete(_0x1a9ca7), 60000).unref?.();
    });
  } catch {}
  async function _0x10bd82(_0x57b7e5, _0x486675 = 3500) {
    const _0x261848 = Date.now();
    while (_0x57b7e5 && Date.now() - _0x261848 < _0x486675) {
      if (_0x587024.has(_0x57b7e5)) {
        return {
          got: true,
          error: _0x587024.get(_0x57b7e5)
        };
      }
      await sleep(120);
    }
    return {
      got: false,
      error: null
    };
  }
  async function _0x34236b(_0x14857d, _0x4e13a8) {
    const _0x546c83 = [_0x14857d, _0x4e13a8].filter(Boolean).map(bare);
    let _0x92ae6 = _0x546c83.find(isLid) || null;
    let _0x593895 = _0x546c83.find(isPn) || null;
    const _0x5572de = _0x907f3b.signalRepository?.lidMapping;
    try {
      if (_0x92ae6 && !_0x593895) {
        const _0x2ef02c = await _0x5572de?.getPNForLID?.(_0x92ae6);
        if (_0x2ef02c) {
          _0x593895 = bare(_0x2ef02c);
        }
      } else if (_0x593895 && !_0x92ae6) {
        const _0x46b43a = await _0x5572de?.getLIDForPN?.(_0x593895);
        if (_0x46b43a) {
          _0x92ae6 = bare(_0x46b43a);
        }
      }
    } catch {}
    return {
      lid: _0x92ae6,
      pn: _0x593895
    };
  }
  async function _0x3f54cd(_0x40cedc, _0x11b16e) {
    let _0x5178fd = false;
    for (const _0x2ee8d3 of _0x11b16e) {
      const _0x35f5fe = {
        remoteJid: "status@broadcast",
        id: _0x40cedc,
        participant: _0x2ee8d3,
        fromMe: false
      };
      try {
        await _0x907f3b.readMessages([_0x35f5fe]);
        _0x5178fd = true;
      } catch {
        try {
          await _0x907f3b.sendReceipt("status@broadcast", _0x2ee8d3, [_0x40cedc], "read");
          _0x5178fd = true;
        } catch {}
      }
      if (_0x5658f2.readSelf) {
        try {
          await _0x907f3b.sendReceipt("status@broadcast", _0x2ee8d3, [_0x40cedc], "read-self");
        } catch {}
      }
    }
    return _0x5178fd;
  }
  async function _0x24f195(_0x590103, _0x2a68cc, _0x510045, _0x6f3afc) {
    const _0x40d421 = bare(_0x907f3b.user?.id);
    const _0x4b6d98 = bare(_0x907f3b.user?.lid);
    const _0x3a08e1 = _0x10887e => isLid(_0x10887e) ? _0x4b6d98 || _0x40d421 : _0x40d421 || _0x4b6d98;
    const _0x171d3d = [...new Set([bare(_0x2a68cc), _0x510045.lid, _0x510045.pn].filter(Boolean))];
    const _0x2568f4 = _0x171d3d.map(_0xd0c99e => ({
      name: isLid(_0xd0c99e) ? "lid" : "pn",
      to: "status@broadcast",
      participant: _0xd0c99e,
      list: [...new Set([_0xd0c99e, _0x3a08e1(_0xd0c99e)].filter(Boolean))]
    }));
    _0x2568f4.push({
      name: "mixed",
      to: "status@broadcast",
      participant: bare(_0x2a68cc),
      list: [...new Set([..._0x171d3d, _0x40d421, _0x4b6d98].filter(Boolean))]
    });
    _0x2568f4.push({
      name: "direct",
      to: _0x510045.pn || _0x510045.lid || bare(_0x2a68cc),
      participant: bare(_0x2a68cc),
      list: null
    });
    for (const _0x460ea3 of _0x2568f4) {
      try {
        const _0xa31830 = {
          remoteJid: "status@broadcast",
          id: _0x590103,
          participant: _0x460ea3.participant,
          fromMe: false
        };
        const _0x2c32ec = await _0x907f3b.sendMessage(_0x460ea3.to, {
          react: {
            text: _0x6f3afc,
            key: _0xa31830
          }
        }, _0x460ea3.list ? {
          statusJidList: _0x460ea3.list
        } : undefined);
        const _0x1514ab = await _0x10bd82(_0x2c32ec?.key?.id);
        if (_0x1514ab.got && _0x1514ab.error) {
          _0x137a8f("react via " + _0x460ea3.name + " rejected (" + _0x1514ab.error + ")");
          continue;
        }
        _0x137a8f("reacted " + _0x6f3afc + " via " + _0x460ea3.name);
        return true;
      } catch (_0x334b25) {
        _0x137a8f("react via " + _0x460ea3.name + " failed: " + _0x334b25.message);
      }
    }
    return false;
  }
  async function _0x348e6d(_0x7a08a1, _0x1e7dc5) {
    const {
      id: _0x262a04,
      participant: _0x52e98a,
      alt: _0x6599cc,
      msg: _0x7c9800
    } = _0x7a08a1;
    const _0xfec25c = await _0x34236b(_0x52e98a, _0x6599cc);
    const _0x365276 = [...new Set([bare(_0x52e98a), _0xfec25c.lid, _0xfec25c.pn].filter(Boolean))];
    if (_0x5658f2.onReceived) {
      try {
        await _0x5658f2.onReceived({
          id: _0x262a04,
          participant: _0x52e98a,
          alt: _0x6599cc,
          msg: _0x7c9800
        });
      } catch (_0x4d4689) {
        _0x137a8f("onReceived threw:", _0x4d4689.message);
      }
    }
    const _0x2c8acb = await _0x3f54cd(_0x262a04, _0x365276);
    for (const _0x492416 of _0x5658f2.resendAfter) {
      setTimeout(() => _0x3f54cd(_0x262a04, _0x365276).catch(() => {}), _0x492416).unref?.();
    }
    let _0x266231 = false;
    if (_0x1e7dc5.react) {
      await sleep(800);
      const _0x3b1de2 = _0x1e7dc5.emojis?.length ? _0x1e7dc5.emojis : ["💚"];
      _0x266231 = await _0x24f195(_0x262a04, _0x52e98a, _0xfec25c, _0x3b1de2[Math.floor(Math.random() * _0x3b1de2.length)]);
    }
    _0x137a8f("done " + _0x262a04 + " from " + _0x52e98a + ": viewed=" + _0x2c8acb + " reacted=" + (_0x1e7dc5.react ? _0x266231 : "n/a"));
    return _0x2c8acb || _0x266231;
  }
  async function _0x2374b4() {
    _0xcea9b2 = null;
    const _0x40527e = _0x29c91e.splice(0, _0x29c91e.length);
    const _0x1fc8e6 = _0x5658f2.getConfig() || {};
    if (!_0x1fc8e6.enabled) {
      return;
    }
    for (const _0x60f25c of _0x40527e) {
      _0x4a3bc5.add(_0x60f25c.id);
      setTimeout(() => _0x4a3bc5.delete(_0x60f25c.id), _0x5658f2.dedupeMs).unref?.();
      try {
        const _0x2d8836 = await _0x348e6d(_0x60f25c, _0x1fc8e6);
        if (!_0x2d8836) {
          _0x4a3bc5.delete(_0x60f25c.id);
        }
      } catch (_0x4598bf) {
        _0x4a3bc5.delete(_0x60f25c.id);
        _0x137a8f("error", _0x4598bf.message);
      }
      await sleep(400);
    }
  }
  function _0x5aaece(_0x2653f1) {
    const _0x398992 = _0x5658f2.getConfig() || {};
    if (!_0x398992.enabled) {
      return;
    }
    if (_0x4a3bc5.has(_0x2653f1.id) || _0x29c91e.some(_0x119f08 => _0x119f08.id === _0x2653f1.id)) {
      return;
    }
    const _0x1e7d01 = user(_0x2653f1.participant);
    if (_0x1e7d01 && (_0x1e7d01 === user(_0x907f3b.user?.id) || _0x1e7d01 === user(_0x907f3b.user?.lid))) {
      return;
    }
    _0x29c91e.push(_0x2653f1);
    if (!_0xcea9b2) {
      _0xcea9b2 = setTimeout(_0x2374b4, _0x5658f2.batchMs);
    }
  }
  return {
    handleMessage(_0x336e7c) {
      try {
        const _0x4a33df = _0x336e7c?.key;
        if (!_0x4a33df || _0x4a33df.remoteJid !== "status@broadcast" || _0x4a33df.fromMe || !_0x4a33df.id) {
          return;
        }
        const _0x44ed68 = _0x4a33df.participant || _0x4a33df.remoteJid;
        if (!_0x44ed68 || _0x44ed68 === "status@broadcast") {
          return;
        }
        const _0x3092db = _0x4a33df.participantAlt && _0x4a33df.participantAlt !== _0x44ed68 ? _0x4a33df.participantAlt : undefined;
        _0x5aaece({
          id: _0x4a33df.id,
          participant: _0x44ed68,
          alt: _0x3092db,
          msg: _0x336e7c
        });
      } catch {}
    },
    handleStatusNode(_0x5cf5a3) {
      try {
        if (!_0x5cf5a3 || _0x5cf5a3.tag !== "status" && _0x5cf5a3.tag !== "message") {
          return;
        }
        const _0x335645 = _0x5cf5a3.attrs || {};
        if (_0x335645.from !== "status@broadcast" || !_0x335645.id) {
          return;
        }
        if (_0x335645.type === "reaction") {
          return;
        }
        const _0x55d9ec = _0x335645.participant || _0x335645.participant_lid || _0x335645.participant_pn;
        if (!_0x55d9ec) {
          _0x137a8f("dropped: no participant", JSON.stringify(_0x335645));
          return;
        }
        const _0x3975d8 = [_0x335645.participant_pn, _0x335645.participant_lid].find(_0x5b630f => _0x5b630f && _0x5b630f !== _0x55d9ec);
        _0x5aaece({
          id: _0x335645.id,
          participant: _0x55d9ec,
          alt: _0x3975d8,
          msg: null
        });
      } catch {}
    },
    handleKey(_0x5d2a94) {
      try {
        if (!_0x5d2a94 || _0x5d2a94.remoteJid !== "status@broadcast" || _0x5d2a94.fromMe || !_0x5d2a94.id) {
          return;
        }
        const _0x38bbd5 = _0x5d2a94.participant || _0x5d2a94.participantAlt;
        if (!_0x38bbd5) {
          return;
        }
        _0x5aaece({
          id: _0x5d2a94.id,
          participant: _0x38bbd5,
          alt: _0x5d2a94.participantAlt !== _0x38bbd5 ? _0x5d2a94.participantAlt : undefined,
          msg: null
        });
      } catch {}
    }
  };
}
module.exports = {
  createStatusViewer: createStatusViewer
};