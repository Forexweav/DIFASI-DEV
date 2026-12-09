const axios = require("axios");
const config = require("../config");
const defaults = require("../defaults");
const geminiApis = [async _0x123b8e => {
  const _0x2fa6d9 = await axios.get("https://vapis.my.id/api/gemini?q=" + encodeURIComponent(_0x123b8e), {
    timeout: 15000
  });
  const _0x20afb4 = _0x2fa6d9.data?.message || _0x2fa6d9.data?.data || _0x2fa6d9.data?.answer || _0x2fa6d9.data?.result;
  if (_0x20afb4) {
    return _0x20afb4;
  }
  throw new Error("no answer");
}, async _0x325e7b => {
  const _0x74e15 = await axios.get("https://api.siputzx.my.id/api/ai/gemini-pro?content=" + encodeURIComponent(_0x325e7b), {
    timeout: 15000
  });
  const _0x3eb754 = _0x74e15.data?.message || _0x74e15.data?.data || _0x74e15.data?.answer || _0x74e15.data?.result;
  if (_0x3eb754) {
    return _0x3eb754;
  }
  throw new Error("no answer");
}, async _0x499c1a => {
  const _0x29e78f = await axios.get("https://api.ryzendesu.vip/api/ai/gemini?text=" + encodeURIComponent(_0x499c1a), {
    timeout: 15000
  });
  const _0x3f783a = _0x29e78f.data?.message || _0x29e78f.data?.data || _0x29e78f.data?.answer || _0x29e78f.data?.result;
  if (_0x3f783a) {
    return _0x3f783a;
  }
  throw new Error("no answer");
}, async _0x4ad70f => {
  const _0x4d7fbd = await axios.get("https://zellapi.autos/ai/chatbot?text=" + encodeURIComponent(_0x4ad70f), {
    timeout: 15000
  });
  const _0x522fa5 = _0x4d7fbd.data?.message || _0x4d7fbd.data?.data || _0x4d7fbd.data?.answer || _0x4d7fbd.data?.result;
  if (_0x522fa5) {
    return _0x522fa5;
  }
  throw new Error("no answer");
}, async _0x3406e3 => {
  const _0x27cf2b = await axios.get("https://api.giftedtech.my.id/api/ai/geminiai?apikey=gifted&q=" + encodeURIComponent(_0x3406e3), {
    timeout: 15000
  });
  const _0x7adb02 = _0x27cf2b.data?.message || _0x27cf2b.data?.data || _0x27cf2b.data?.answer || _0x27cf2b.data?.result;
  if (_0x7adb02) {
    return _0x7adb02;
  }
  throw new Error("no answer");
}, async _0x569a2c => {
  const _0x13784a = await axios.get("https://api.giftedtech.my.id/api/ai/geminiaipro?apikey=gifted&q=" + encodeURIComponent(_0x569a2c), {
    timeout: 15000
  });
  const _0x437bf0 = _0x13784a.data?.message || _0x13784a.data?.data || _0x13784a.data?.answer || _0x13784a.data?.result;
  if (_0x437bf0) {
    return _0x437bf0;
  }
  throw new Error("no answer");
}, async _0x28e5d6 => {
  const _0x42a8fc = await axios.get("https://mistral.stacktoy.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x28e5d6), {
    timeout: 15000
  });
  const _0x375be1 = _0x42a8fc.data?.data?.response;
  if (_0x375be1 && typeof _0x375be1 === "string" && _0x375be1.trim()) {
    return _0x375be1.trim();
  }
  throw new Error("no answer");
}, async _0x2ea59d => {
  const _0x17d7a5 = await axios.get("https://llama.gtech-apiz.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x2ea59d), {
    timeout: 15000
  });
  const _0x2ebd54 = _0x17d7a5.data?.data?.response;
  if (_0x2ebd54 && typeof _0x2ebd54 === "string" && _0x2ebd54.trim()) {
    return _0x2ebd54.trim();
  }
  throw new Error("no answer");
}, async _0x4fe05c => {
  const _0x533d7d = await axios.get("https://mistral.gtech-apiz.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x4fe05c), {
    timeout: 15000
  });
  const _0x1a1365 = _0x533d7d.data?.data?.response;
  if (_0x1a1365 && typeof _0x1a1365 === "string" && _0x1a1365.trim()) {
    return _0x1a1365.trim();
  }
  throw new Error("no answer");
}];
const gptFallback = async _0x7c1cd4 => {
  const _0x2099a1 = await axios.get("https://zellapi.autos/ai/chatbot?text=" + encodeURIComponent(_0x7c1cd4), {
    timeout: 15000
  });
  const _0x5acd2d = _0x2099a1.data?.result || _0x2099a1.data?.message || _0x2099a1.data?.data || _0x2099a1.data?.answer;
  if (_0x5acd2d) {
    return _0x5acd2d;
  }
  throw new Error("GPT fallback failed");
};
const getAiAnswer = async _0xe9cc54 => {
  for (const _0x4d55d3 of geminiApis) {
    try {
      const _0x32e367 = await _0x4d55d3(_0xe9cc54);
      if (_0x32e367) {
        return _0x32e367;
      }
    } catch (_0x34bfd5) {}
  }
  return await gptFallback(_0xe9cc54);
};
module.exports = async _0x5b4315 => {
  const {
    args: _0x28822b,
    reply: _0x22a9ce
  } = _0x5b4315;
  const _0x346e47 = _0x28822b.join(" ").trim();
  const _0x22339f = config.botName || defaults.botName || "DIFASI BOT";
  if (!_0x346e47) {
    return _0x22a9ce("┃ ❓ *Query:* ");
  }
  await _0x22a9ce("*_Thinking 🧠_*");
  let _0xb0435b;
  try {
    _0xb0435b = await getAiAnswer(_0x346e47);
  } catch (_0x41d47b) {
    return _0x22a9ce("❌ All AI sources failed. Please try again later.");
  }
  await _0x22a9ce("┃ ❓ *Query:* " + _0x346e47 + "\n┃\n┃ " + _0xb0435b.split("\n").join("\n┃ ") + "\n> _Powered by " + _0x22339f + "_ 🔥");
};