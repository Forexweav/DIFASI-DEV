'use strict';

const axios = require("axios");
const API_BASE = "https://api.nexray.eu.cc/textpro";
const DEFAULT_TIMEOUT = 45000;
const DEFAULT_HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  Accept: "image/*,application/json,*/*"
};
function extractImageUrl(_0x1a8a97) {
  if (!_0x1a8a97 || typeof _0x1a8a97 !== "object") {
    return null;
  }
  if (typeof _0x1a8a97.result === "string" && /^https?:\/\//i.test(_0x1a8a97.result)) {
    return _0x1a8a97.result;
  }
  const _0xa6f99a = [_0x1a8a97.url, _0x1a8a97.image, _0x1a8a97.imageUrl, _0x1a8a97.image_url, _0x1a8a97.data?.url, _0x1a8a97.data?.image, _0x1a8a97.data?.imageUrl, _0x1a8a97.data?.result, _0x1a8a97.result?.url, _0x1a8a97.result?.image, _0x1a8a97.result?.imageUrl, _0x1a8a97.result?.result, _0x1a8a97.message?.url];
  for (const _0x15ba25 of _0xa6f99a) {
    if (typeof _0x15ba25 === "string" && /^https?:\/\//i.test(_0x15ba25)) {
      return _0x15ba25;
    }
  }
  for (const _0x45ad19 of Object.keys(_0x1a8a97)) {
    const _0x1310e4 = _0x1a8a97[_0x45ad19];
    if (typeof _0x1310e4 === "string" && /^https?:\/\/.+\.(png|jpe?g|webp|gif)/i.test(_0x1310e4)) {
      return _0x1310e4;
    }
  }
  return null;
}
async function fetchTextPro(_0x268bc2, _0x3bdde9, _0x1b3688 = {}) {
  const _0x3bf6b2 = _0x1b3688.timeout || DEFAULT_TIMEOUT;
  const _0x2de625 = API_BASE + "/" + _0x268bc2;
  const _0x219539 = {
    text: _0x3bdde9,
    ...(_0x1b3688.params || {})
  };
  const _0x1eeee6 = await axios.get(_0x2de625, {
    params: _0x219539,
    responseType: "arraybuffer",
    timeout: _0x3bf6b2,
    headers: DEFAULT_HEADERS,
    validateStatus: () => true
  });
  if (_0x1eeee6.status !== 200) {
    throw new Error("API returned HTTP " + _0x1eeee6.status);
  }
  const _0x2cd26b = String(_0x1eeee6.headers["content-type"] || "").toLowerCase();
  const _0x16ebcc = Buffer.from(_0x1eeee6.data);
  if (_0x2cd26b.startsWith("image/")) {
    return _0x16ebcc;
  }
  if (_0x2cd26b.includes("json")) {
    let _0x3443f5;
    try {
      _0x3443f5 = JSON.parse(_0x16ebcc.toString("utf8"));
    } catch (_0x4ae429) {
      throw new Error("API returned malformed JSON: " + _0x4ae429.message);
    }
    if (_0x3443f5.status === false) {
      throw new Error(_0x3443f5.message || _0x3443f5.error || "API reported failure");
    }
    const _0x3b6315 = extractImageUrl(_0x3443f5);
    if (!_0x3b6315) {
      throw new Error("No image URL in API response");
    }
    const _0x23792e = await axios.get(_0x3b6315, {
      responseType: "arraybuffer",
      timeout: _0x3bf6b2,
      headers: DEFAULT_HEADERS
    });
    if (_0x23792e.status !== 200) {
      throw new Error("Image download failed: HTTP " + _0x23792e.status);
    }
    return Buffer.from(_0x23792e.data);
  }
  const _0x32a25a = _0x16ebcc[0] === 137 && _0x16ebcc[1] === 80 && _0x16ebcc[2] === 78 && _0x16ebcc[3] === 71;
  const _0x1d67ff = _0x16ebcc[0] === 255 && _0x16ebcc[1] === 216 && _0x16ebcc[2] === 255;
  const _0x2f0168 = _0x16ebcc.slice(0, 4).toString() === "RIFF" && _0x16ebcc.slice(8, 12).toString() === "WEBP";
  if (_0x32a25a || _0x1d67ff || _0x2f0168) {
    return _0x16ebcc;
  }
  try {
    const _0x20e35d = JSON.parse(_0x16ebcc.toString("utf8"));
    const _0x5282c6 = extractImageUrl(_0x20e35d);
    if (!_0x5282c6) {
      throw new Error("No image URL");
    }
    const _0x2a9709 = await axios.get(_0x5282c6, {
      responseType: "arraybuffer",
      timeout: _0x3bf6b2,
      headers: DEFAULT_HEADERS
    });
    return Buffer.from(_0x2a9709.data);
  } catch {
    throw new Error("Unexpected content-type and body is not an image.");
  }
}
module.exports = {
  fetchTextPro: fetchTextPro,
  extractImageUrl: extractImageUrl,
  API_BASE: API_BASE
};