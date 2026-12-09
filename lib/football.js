const axios = require("axios");
const TOKENS = ["8ed6a61e7dd94c2d95f6d5b4e0a98a1e", "d5fc19bc777e4900934c84778d211e19"];
let tokenIndex = 0;
const getToken = () => {
  const _0x5f3a83 = TOKENS[tokenIndex];
  tokenIndex = (tokenIndex + 1) % TOKENS.length;
  return _0x5f3a83;
};
const api = axios.create({
  baseURL: "https://api.football-data.org/v4",
  timeout: 12000
});
const request = async _0x3902db => {
  const _0x42f583 = getToken();
  try {
    const {
      data: _0x260ccc,
      headers: _0x33d856
    } = await api.get(_0x3902db, {
      headers: {
        "X-Auth-Token": _0x42f583
      }
    });
    if (_0x33d856["x-ratelimit-remaining"]) {
      console.log("[Football API] Remaining: " + _0x33d856["x-ratelimit-remaining"] + " | Token: " + _0x42f583.slice(0, 8) + "...");
    }
    return _0x260ccc;
  } catch (_0x5d9db2) {
    if (_0x5d9db2.response?.status === 429) {
      console.log("[Football API] Rate limit hit → switching token");
      return request(_0x3902db);
    }
    throw _0x5d9db2;
  }
};
const LEAGUE_CODES = {
  pl: "PL",
  epl: "PL",
  premier: "PL",
  cl: "CL",
  champions: "CL",
  laliga: "PD",
  pd: "PD",
  bundesliga: "BL1",
  bl1: "BL1",
  seriea: "SA",
  sa: "SA",
  ligue1: "FL1",
  fl1: "FL1",
  eredivisie: "DED",
  ded: "DED",
  primeiraliga: "PPL",
  ppl: "PPL",
  championship: "ELC",
  elc: "ELC",
  brasileirao: "BSA",
  bsa: "BSA",
  worldcup: "WC",
  wc: "WC",
  euro: "EC",
  ec: "EC"
};
module.exports = {
  request: request,
  LEAGUE_CODES: LEAGUE_CODES,
  getStandings: _0x2b1d5c => request("/competitions/" + _0x2b1d5c + "/standings"),
  getFixtures: (_0x47416b, _0x1c8b02 = 10) => request("/competitions/" + _0x47416b + "/matches?dateFrom=" + new Date().toISOString().split("T")[0] + "&dateTo=" + new Date(Date.now() + _0x1c8b02 * 86400000).toISOString().split("T")[0]),
  getResults: _0x5b0046 => request("/competitions/" + _0x5b0046 + "/matches?status=FINISHED&limit=20"),
  getLiveMatches: () => request("/matches?status=LIVE,IN_PLAY"),
  getTopScorers: _0x15f2d3 => request("/competitions/" + _0x15f2d3 + "/scorers?limit=10"),
  getLeagueList: () => request("/competitions")
};