const axios = require("axios");
const GEMINI_API_KEY = "AIzaSyBlJb8FHMRsCcSHVLuT4-A11ga9VPlYUSA";
const GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + GEMINI_API_KEY;
module.exports = async _0x26e6bf => {
  const {
    sock: _0x453040,
    msg: _0x467b5a,
    jid: _0x454b04,
    reply: _0x2d801a,
    args: _0x2b2875
  } = _0x26e6bf;
  const _0x5a6d4b = _0x2b2875.join(" ").trim();
  if (!_0x5a6d4b) {
    return _0x2d801a("");
  }
  let _0x344649 = await _0x453040.sendMessage(_0x454b04, {
    text: "\n🌟 Gemini Started\nStatus: Thinking 🧠\n"
  }, {
    quoted: _0x467b5a
  });
  try {
    const {
      data: _0xde0061
    } = await axios.post(GEMINI_URL, {
      contents: [{
        parts: [{
          text: _0x5a6d4b
        }]
      }]
    }, {
      headers: {
        "Content-Type": "application/json"
      },
      timeout: 15000
    });
    const _0x2379d9 = _0xde0061.candidates?.[0]?.content?.parts?.[0]?.text || "No response from Gemini 😭";
    await _0x453040.sendMessage(_0x454b04, {
      text: "\n🌟 *Gemini*\n_Usage: .gemini <your question>_\n_Example: .gemini explain quantum physics_\n❓ *Query:* " + _0x5a6d4b + "\n" + _0x2379d9.split("\n").join("\n") + "\n_Powered by DIFASI BOT 🔥_",
      edit: _0x344649.key
    });
  } catch (_0x2ec98a) {
    console.error("[Gemini Error]", _0x2ec98a.message || _0x2ec98a);
    await _0x453040.sendMessage(_0x454b04, {
      text: "\n❌ Gemini Error\n" + (_0x2ec98a.message || "Something went wrong") + "\n",
      edit: _0x344649.key
    });
  }
};