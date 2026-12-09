const axios = require("axios");
const AI_APIS = [_0x7e69ed => "https://mistral.stacktoy.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x7e69ed), _0x377035 => "https://llama.gtech-apiz.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x377035), _0x2fa9c4 => "https://mistral.gtech-apiz.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x2fa9c4)];
const askAI = async _0x1b01b7 => {
  for (const _0x530e7 of AI_APIS) {
    try {
      const {
        data: _0x29de07
      } = await axios.get(_0x530e7(_0x1b01b7), {
        timeout: 15000
      });
      const _0x354fe6 = _0x29de07?.data?.response;
      if (_0x354fe6 && typeof _0x354fe6 === "string" && _0x354fe6.trim()) {
        return _0x354fe6.trim();
      }
    } catch (_0x44efc3) {
      continue;
    }
  }
  throw new Error("All AI APIs failed");
};
module.exports = async (_0x2df1ef, {
  emoji: _0x255270,
  name: _0xe1c52c,
  color: _0x494a94
}) => {
  const {
    sock: _0x177d99,
    msg: _0x23797a,
    jid: _0x3b4f7f,
    args: _0x34f7ec,
    reply: _0x13b788
  } = _0x2df1ef;
  const _0x4e200e = _0x34f7ec.join(" ").trim();
  if (!_0x4e200e) {
    return _0x13b788("" + _0x255270 + " *" + _0xe1c52c + "*\n╰───────────────━⊷\n╭───────────────━⊷\n┃ ┃ _Usage: ." + _0x2df1ef.command + " <your question>_\n┃ _Example: ." + _0x2df1ef.command + " explain quantum physics_\n╰───────────────━⊷");
  }
  await _0x13b788("*_Thinking 🧠_*");
  let _0x37d65d;
  try {
    _0x37d65d = await askAI(_0x4e200e);
  } catch (_0x4be632) {
    return _0x13b788("❌ Failed to get AI response. Please try again later.");
  }
  await _0x13b788("" + _0x255270 + " *" + _0xe1c52c + "*\n┃ ┃ ❓ *Query:* " + _0x4e200e + "\n┃\n┃ " + _0x37d65d.split("\n").join("\n┃ ") + "\n");
};