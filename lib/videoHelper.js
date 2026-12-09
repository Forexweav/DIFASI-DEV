const axios = require("axios");
const config = require("../config");
const defaults = require("../defaults");
const BASE = "https://apiskeith2-production-3020.up.railway.app";
async function fetchJSON(_0xa9d488, _0x4e0d8d = "") {
  const _0x32d45f = "" + BASE + _0xa9d488 + (_0x4e0d8d ? "?q=" + encodeURIComponent(_0x4e0d8d) : "");
  const {
    data: _0x3c7944
  } = await axios.get(_0x32d45f, {
    timeout: 15000
  });
  if (!_0x3c7944 || !_0x3c7944.status) {
    throw new Error(_0x3c7944?.error || "No response");
  }
  return _0x3c7944.result;
}
async function downloadJSON(_0x18335c, _0xdd30e4) {
  const _0x4bd3e3 = "" + BASE + _0x18335c + "?url=" + encodeURIComponent(_0xdd30e4);
  const {
    data: _0xf822d4
  } = await axios.get(_0x4bd3e3, {
    timeout: 15000
  });
  if (!_0xf822d4 || !_0xf822d4.status) {
    throw new Error(_0xf822d4?.error || "No response");
  }
  return _0xf822d4.result;
}
async function downloadVideo(_0xe09f49) {
  const _0x84bda8 = await axios.get(_0xe09f49, {
    responseType: "arraybuffer",
    timeout: 120000,
    headers: {
      "User-Agent": "VanguardMD"
    }
  });
  return Buffer.from(_0x84bda8.data);
}
async function sendVideo(_0x4f8340, _0x581c4e, _0x2e4625 = "") {
  const {
    sock: _0x581a0d,
    msg: _0x2cf595,
    jid: _0x29a3e8
  } = _0x4f8340;
  const _0xfc4ae8 = config.botName || defaults.botName || "DIFASI BOT";
  if (!_0x581c4e || _0x581c4e.length === 0) {
    throw new Error("Empty video buffer");
  }
  await _0x581a0d.sendMessage(_0x29a3e8, {
    video: _0x581c4e,
    caption: _0x2e4625 ? _0x2e4625 + "\n\n> _Powered by " + _0xfc4ae8 + "_" : "> _Powered by " + _0xfc4ae8 + "_",
    mimetype: "video/mp4"
  }, {
    quoted: _0x2cf595
  });
}
module.exports = {
  fetchJSON: fetchJSON,
  downloadJSON: downloadJSON,
  downloadVideo: downloadVideo,
  sendVideo: sendVideo
};