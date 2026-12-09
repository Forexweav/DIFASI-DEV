const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const TelegraPh = _0x27143d => {
  return new Promise(async (_0xecf370, _0x415044) => {
    if (!fs.existsSync(_0x27143d)) {
      return _0x415044(new Error("File not found"));
    }
    try {
      const _0x434151 = new FormData();
      _0x434151.append("file", fs.createReadStream(_0x27143d));
      const {
        data: _0x4bc7e9
      } = await axios({
        url: "https://telegra.ph/upload",
        method: "POST",
        headers: _0x434151.getHeaders(),
        data: _0x434151
      });
      _0xecf370("https://telegra.ph" + _0x4bc7e9[0].src);
    } catch (_0x21b2a3) {
      _0x415044(new Error(String(_0x21b2a3)));
    }
  });
};
const UploadFileUgu = _0xce2416 => {
  return new Promise(async (_0x4d2623, _0x1e296b) => {
    try {
      const _0x393a28 = new FormData();
      _0x393a28.append("files[]", fs.createReadStream(_0xce2416));
      const {
        data: _0x26d48d
      } = await axios({
        url: "https://uguu.se/upload.php",
        method: "POST",
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          ..._0x393a28.getHeaders()
        },
        data: _0x393a28
      });
      _0x4d2623(_0x26d48d.files[0]);
    } catch (_0x1a1310) {
      _0x1e296b(_0x1a1310);
    }
  });
};
module.exports = {
  TelegraPh: TelegraPh,
  UploadFileUgu: UploadFileUgu
};