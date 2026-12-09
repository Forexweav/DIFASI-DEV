const fs = require("fs");
const path = require("path");
const defaults = require("../defaults");
function deepMerge(..._0x5031df) {
  const _0x4e227a = {};
  for (const _0x4a13e0 of _0x5031df) {
    for (const _0x2a91d3 in _0x4a13e0) {
      if (Array.isArray(_0x4a13e0[_0x2a91d3])) {
        _0x4e227a[_0x2a91d3] = [..._0x4a13e0[_0x2a91d3]];
      } else if (typeof _0x4a13e0[_0x2a91d3] === "object" && _0x4a13e0[_0x2a91d3] !== null) {
        _0x4e227a[_0x2a91d3] = deepMerge(_0x4e227a[_0x2a91d3] || {}, _0x4a13e0[_0x2a91d3]);
      } else {
        _0x4e227a[_0x2a91d3] = _0x4a13e0[_0x2a91d3];
      }
    }
  }
  return _0x4e227a;
}
function createConfig(_0x44a889, _0xfb27f7 = {}) {
  const _0x286969 = path.join(_0x44a889, "config.json");
  if (!fs.existsSync(_0x44a889)) {
    fs.mkdirSync(_0x44a889, {
      recursive: true
    });
  }
  const _0x2d64ed = () => {
    let _0x2f1bae = {};
    try {
      if (fs.existsSync(_0x286969)) {
        _0x2f1bae = JSON.parse(fs.readFileSync(_0x286969, "utf8"));
      }
    } catch (_0x11724f) {
      console.error("⚠️ Failed to load config from", _0x286969, _0x11724f.message);
    }
    return deepMerge(defaults, _0xfb27f7, _0x2f1bae);
  };
  const _0x519f2c = _0x3474cf => {
    try {
      fs.writeFileSync(_0x286969, JSON.stringify(_0x3474cf, null, 2));
    } catch (_0x3210c8) {
      console.error("⚠️ Failed to save config to", _0x286969, _0x3210c8.message);
    }
  };
  const _0x18a6ba = _0x2d64ed();
  if (!fs.existsSync(_0x286969)) {
    try {
      fs.writeFileSync(_0x286969, JSON.stringify(_0x18a6ba, null, 2));
      console.log("📄 Created config:", _0x286969);
    } catch (_0x399311) {
      console.error("⚠️ Failed to create config:", _0x399311.message);
    }
  }
  const _0x4929a0 = new Proxy(_0x18a6ba, {
    set(_0x7718f0, _0x10d7e9, _0x172b41) {
      _0x7718f0[_0x10d7e9] = _0x172b41;
      _0x519f2c(_0x7718f0);
      return true;
    }
  });
  return _0x4929a0;
}
module.exports = {
  createConfig: createConfig
};