'use strict';

const crypto = require("crypto");
const {
  proto,
  prepareWAMessageMedia,
  generateWAMessageFromContent
} = require("@whiskeysockets/baileys");
function patchProtobuf(_0x42d166) {
  const _0x540db3 = _0x42d166?.Message;
  if (!_0x540db3 || _0x540db3.__audioStickerPatched) {
    return;
  }
  if (_0x540db3.StickerMessage) {
    const _0x5afa97 = _0x540db3.StickerMessage.encode;
    _0x540db3.StickerMessage.encode = function (_0x490492, _0x1986ab) {
      const _0x1aa72c = _0x490492?.audioMessage;
      if (_0x1aa72c) {
        delete _0x490492.audioMessage;
      }
      const _0x2015e4 = _0x5afa97.call(this, _0x490492, _0x1986ab);
      if (_0x1aa72c && _0x540db3.AudioMessage) {
        _0x490492.audioMessage = _0x1aa72c;
        _0x540db3.AudioMessage.encode(_0x1aa72c, _0x2015e4.uint32(210).fork()).ldelim();
      }
      return _0x2015e4;
    };
    const _0xb53331 = _0x540db3.StickerMessage.fromObject;
    if (typeof _0xb53331 === "function") {
      _0x540db3.StickerMessage.fromObject = function (_0x39348d) {
        const _0xf724d8 = _0xb53331.call(this, _0x39348d);
        if (_0x39348d?.audioMessage) {
          _0xf724d8.audioMessage = _0x540db3.AudioMessage?.fromObject ? _0x540db3.AudioMessage.fromObject(_0x39348d.audioMessage) : _0x39348d.audioMessage;
        }
        return _0xf724d8;
      };
    }
  }
  const _0x598f24 = _0x540db3.encode;
  _0x540db3.encode = function (_0x305fb5, _0x57e271) {
    const _0x2ef153 = _0x305fb5?.audioStickerMessage;
    if (_0x2ef153) {
      delete _0x305fb5.stickerMessage;
      delete _0x305fb5.audioStickerMessage;
    }
    const _0x15df70 = _0x598f24.call(this, _0x305fb5, _0x57e271);
    if (_0x2ef153 && _0x540db3.FutureProofMessage) {
      _0x305fb5.audioStickerMessage = _0x2ef153;
      _0x540db3.FutureProofMessage.encode(_0x2ef153, _0x15df70.uint32(1074).fork()).ldelim();
    }
    return _0x15df70;
  };
  const _0x50a568 = _0x540db3.fromObject;
  if (typeof _0x50a568 === "function") {
    _0x540db3.fromObject = function (_0x3e50a2) {
      const _0x5bc589 = _0x50a568.call(this, _0x3e50a2);
      if (_0x3e50a2?.audioStickerMessage) {
        const _0x30f0a6 = _0x3e50a2.audioStickerMessage.message || _0x3e50a2.audioStickerMessage;
        const _0xab5310 = _0x3e50a2.audioStickerMessage.message?.stickerMessage?.audioMessage;
        if (_0x30f0a6?.stickerMessage && _0xab5310) {
          _0x30f0a6.stickerMessage.audioMessage = _0xab5310;
        }
        _0x5bc589.audioStickerMessage = {
          message: _0x30f0a6
        };
        delete _0x5bc589.stickerMessage;
        if (_0x30f0a6) {
          Object.setPrototypeOf(_0x5bc589, _0x30f0a6);
        }
      }
      return _0x5bc589;
    };
  }
  _0x540db3.__audioStickerPatched = true;
}
async function sendSoundSticker(_0x503ea8, _0x54c384, _0x30cafd, _0x190cc3, _0x1e91a2, _0x3fafa8) {
  const _0x52f447 = Buffer.byteLength(_0x30cafd);
  const _0xec07bb = 512000;
  if (_0x52f447 > _0xec07bb) {
    throw new Error("Sticker is too large (" + Math.ceil(_0x52f447 / 1024) + " KB). Maximum allowed is 500 KB.");
  }
  if (typeof _0x503ea8.waUploadToServer !== "function") {
    throw new Error("This Baileys build does not expose waUploadToServer.");
  }
  const _0x41aa50 = _0x30cafd.includes(Buffer.from("ANIM"));
  const _0x27da6e = await prepareWAMessageMedia({
    sticker: _0x30cafd,
    isAnimated: _0x41aa50
  }, {
    upload: _0x503ea8.waUploadToServer
  });
  _0x27da6e.stickerMessage.isAnimated = Boolean(_0x41aa50);
  const {
    audioMessage: _0x1d1e28
  } = await prepareWAMessageMedia({
    audio: _0x190cc3,
    mimetype: "audio/ogg; codecs=opus",
    ptt: true
  }, {
    upload: _0x503ea8.waUploadToServer
  });
  _0x1d1e28.seconds = Math.max(1, Math.min(60, Math.round(_0x1e91a2 || 5)));
  _0x1d1e28.ptt = true;
  _0x1d1e28.mimetype = "audio/ogg; codecs=opus";
  if (!_0x1d1e28.waveform?.length) {
    _0x1d1e28.waveform = Buffer.from(Array.from({
      length: 64
    }, (_0x40a653, _0x42d4ba) => 18 + _0x190cc3[(_0x42d4ba * 19 + 7) % _0x190cc3.length] % 76));
  }
  patchProtobuf(proto);
  _0x27da6e.stickerMessage.audioMessage = _0x1d1e28;
  await _0x503ea8.relayMessage(_0x54c384, {
    "__proto__": _0x27da6e,
    audioStickerMessage: {
      message: _0x27da6e
    },
    messageContextInfo: {
      messageSecret: crypto.randomBytes(32)
    }
  }, {
    quoted: _0x3fafa8 || undefined
  });
  return _0x27da6e;
}
module.exports = {
  sendSoundSticker: sendSoundSticker
};