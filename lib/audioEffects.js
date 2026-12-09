const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const fs = require("fs");
const path = require("path");
const {
  exec
} = require("child_process");
const {
  get
} = require("./configContext");
const FILTERS = {
  bass: "equalizer=f=94:width_type=o:width=2:g=30",
  blown: "acrusher=.1:1:64:0:log",
  deep: "atempo=1,asetrate=44500*2/3",
  earrape: "volume=12",
  fast: "atempo=1.63",
  fat: "atempo=1.6",
  nightcore: "atempo=1.06",
  reverse: "areverse",
  robot: "afftfilt=real='hypot(re,im)*sin(0)':imag='hypot(re,im)*cos(0)'",
  slow: "atempo=0.7",
  chipmunk: "atempo=0.5"
};
const EFFECTS_MENU = "🎧 *Audio Effects*\n\n• *bass* — Heavy bass boost\n• *blown* — Distorted blown out\n• *deep* — Deep slowed voice\n• *earrape* — Loud ear destruction 🔊\n• *fast* — Sped up\n• *fat* — Fat pitched down\n• *nightcore* — Nightcore effect\n• *reverse* — Reversed audio\n• *robot* — Robot voice\n• *slow* — Slowed down\n• *chipmunk* — Chipmunk voice\n\n📌 *Usage:* Reply to a voice note / audio with the command\n_Example: .bass_";
function getTmpDir() {
  const _0x1f4d9d = get().baseDir || path.join(__dirname, "..");
  return path.join(_0x1f4d9d, "tmp");
}
const getAudio = async _0x441e3e => {
  const _0x174d89 = _0x441e3e.message || {};
  const _0x686db5 = _0x174d89.extendedTextMessage?.contextInfo?.quotedMessage || {};
  const _0x4dc559 = _0x174d89.audioMessage || _0x174d89.voiceMessage || _0x686db5.audioMessage || _0x686db5.voiceMessage || null;
  if (!_0x4dc559) {
    return null;
  }
  try {
    const _0x126aed = await downloadContentFromMessage(_0x4dc559, "audio");
    const _0x512cef = [];
    for await (const _0x2a73a2 of _0x126aed) {
      _0x512cef.push(_0x2a73a2);
    }
    return Buffer.concat(_0x512cef);
  } catch (_0x4b9000) {
    return null;
  }
};
const applyEffect = async (_0x19bd6f, _0x2f34a9) => {
  const {
    reply: _0x2945e1,
    sock: _0x917647,
    msg: _0x2e8aad,
    jid: _0x3735cf
  } = _0x19bd6f;
  const _0x530c7c = FILTERS[_0x2f34a9];
  if (!_0x530c7c) {
    return _0x2945e1("❌ Unknown effect: " + _0x2f34a9);
  }
  const _0x3df4e5 = await getAudio(_0x2e8aad);
  if (!_0x3df4e5) {
    return _0x2945e1(EFFECTS_MENU);
  }
  await _0x2945e1("⏳ Applying *" + _0x2f34a9 + "* effect...");
  try {
    const _0x9c7f58 = getTmpDir();
    if (!fs.existsSync(_0x9c7f58)) {
      fs.mkdirSync(_0x9c7f58, {
        recursive: true
      });
    }
    const _0x5b9ee8 = path.join(_0x9c7f58, "vmd_in_" + Date.now() + ".ogg");
    const _0x5e905d = path.join(_0x9c7f58, "vmd_out_" + Date.now() + ".ogg");
    fs.writeFileSync(_0x5b9ee8, _0x3df4e5);
    exec("ffmpeg -y -i \"" + _0x5b9ee8 + "\" -af \"" + _0x530c7c + ",aresample=48000,asetpts=N/SR\" -c:a libopus -b:a 64k -ac 1 \"" + _0x5e905d + "\"", async _0x576a19 => {
      if (_0x576a19) {
        try {
          fs.unlinkSync(_0x5b9ee8);
        } catch (_0x545976) {}
        try {
          await _0x2945e1("❌ ffmpeg error: " + _0x576a19.message.slice(0, 200));
        } catch (_0x346fe7) {}
        return;
      }
      try {
        const _0x519f94 = fs.readFileSync(_0x5e905d);
        await _0x917647.sendMessage(_0x3735cf, {
          audio: _0x519f94,
          mimetype: "audio/ogg; codecs=opus",
          ptt: true
        }, {
          quoted: _0x2e8aad
        });
      } catch (_0x647b6) {
        try {
          await _0x2945e1("❌ Failed to send processed audio.");
        } catch (_0x3b40f0) {}
      } finally {
        try {
          fs.unlinkSync(_0x5b9ee8);
        } catch (_0xe4d56d) {}
        try {
          fs.unlinkSync(_0x5e905d);
        } catch (_0x4ee474) {}
      }
    });
  } catch (_0x403841) {
    await _0x2945e1("❌ Audio processing failed. Try Again Later.");
  }
};
module.exports = {
  applyEffect: applyEffect,
  EFFECTS_MENU: EFFECTS_MENU,
  FILTERS: FILTERS
};