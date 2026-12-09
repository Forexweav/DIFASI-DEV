const axios = require("axios");
const BASE_URL = "https://apiskeith2-production-3020.up.railway.app/education";
async function fetchEduData(_0x51f747, _0x1748dd = "") {
  const _0x381ab3 = "" + BASE_URL + _0x51f747 + (_0x1748dd ? "?q=" + encodeURIComponent(_0x1748dd) : "");
  const {
    data: _0x2a4c94
  } = await axios.get(_0x381ab3, {
    timeout: 15000
  });
  if (!_0x2a4c94 || !_0x2a4c94.status) {
    throw new Error(_0x2a4c94?.error || "Failed to fetch data from education API");
  }
  return _0x2a4c94.result;
}
module.exports = {
  fetchEduData: fetchEduData
};