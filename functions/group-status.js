'use strict';

const {
  randomBytes
} = require("crypto");
const {
  generateWAMessageFromContent,
  prepareWAMessageMedia,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
const hasNonNullishProperty = (_0x314b0d, _0x56e20c) => _0x314b0d != null && typeof _0x314b0d === "object" && _0x56e20c in _0x314b0d && _0x314b0d[_0x56e20c] != null;
const STATUS_SOURCE_BY_TYPE = {
  imageMessage: "IMAGE",
  videoMessage: "VIDEO",
  audioMessage: "AUDIO"
};
function buildContextInfo(_0x5f6ba3, _0x7edc74, _0x1e3519 = {}) {
  return {
    forwardingScore: 0,
    featureEligibilities: {
      canBeReshared: true,
      canReceiveMultiReact: true
    },
    statusSourceType: _0x7edc74,
    statusAttributions: [{
      type: "GROUP_STATUS",
      groupStatus: {
        authorJid: _0x5f6ba3
      }
    }],
    isGroupStatus: true,
    ..._0x1e3519
  };
}
function buildTextStatus(_0x1a5bf1, _0x2fd9aa) {
  const _0x1a8716 = randomBytes(32);
  const _0x9b867e = {
    extendedTextMessage: {
      text: _0x2fd9aa.text,
      textArgb: _0x2fd9aa.textArgb ?? 4294967295,
      backgroundArgb: _0x2fd9aa.backgroundArgb ?? 4283864831,
      font: _0x2fd9aa.font || "SYSTEM",
      previewType: _0x2fd9aa.previewType || "NONE",
      inviteLinkGroupTypeV2: "DEFAULT",
      contextInfo: buildContextInfo(_0x1a5bf1, "TEXT")
    }
  };
  return {
    messageContextInfo: {
      messageSecret: _0x1a8716
    },
    groupStatusMessageV2: {
      message: {
        ..._0x9b867e,
        messageContextInfo: {
          messageSecret: _0x1a8716
        }
      }
    }
  };
}
async function buildMediaStatus(_0xc33c9b, _0x4a9844, _0x288030) {
  const _0x517ee1 = ["image", "video", "audio"];
  const _0x5c5b97 = _0x517ee1.find(_0x1d7328 => hasNonNullishProperty(_0x288030, _0x1d7328));
  if (!_0x5c5b97) {
    throw new Error("buildMediaStatus: no valid media content");
  }
  const _0x1854b6 = {
    [_0x5c5b97]: _0x288030[_0x5c5b97]
  };
  if (_0x5c5b97 === "audio") {
    _0x1854b6.mimetype = _0x288030.mimetype || "audio/ogg; codecs=opus";
    _0x1854b6.ptt = _0x288030.ptt ?? true;
  } else {
    if (_0x288030.caption) {
      _0x1854b6.caption = _0x288030.caption;
    }
    if (_0x5c5b97 === "video") {
      _0x1854b6.gifPlayback = _0x288030.gifPlayback ?? false;
    }
  }
  const _0x40f110 = await prepareWAMessageMedia(_0x1854b6, {
    upload: _0xc33c9b.waUploadToServer
  });
  const _0xcd9084 = _0x5c5b97 + "Message";
  const _0x1f9398 = _0x40f110[_0xcd9084];
  const _0x705742 = _0x5c5b97 !== "audio" ? {
    pairedMediaType: "NOT_PAIRED_MEDIA"
  } : {};
  _0x1f9398.contextInfo = buildContextInfo(_0x4a9844, STATUS_SOURCE_BY_TYPE[_0xcd9084], _0x705742);
  if (_0x5c5b97 === "audio") {
    _0x1f9398.backgroundArgb = 4278190080;
    _0x1f9398.backgroundColor = 4278190080;
  }
  return {
    [_0xcd9084]: _0x1f9398
  };
}
async function sendGroupStatus(_0x5ef277, _0x1ac67e, _0x8d0be3, _0x50f288 = {}) {
  const _0x21d93a = _0x50f288.senderJid || jidNormalizedUser(_0x5ef277.user?.lid || _0x5ef277.user?.id || "");
  if (!_0x21d93a) {
    throw new Error("sendGroupStatus: cannot resolve sender JID");
  }
  let _0x36f681;
  if (hasNonNullishProperty(_0x8d0be3, "text")) {
    _0x36f681 = buildTextStatus(_0x21d93a, _0x8d0be3);
  } else {
    _0x36f681 = await buildMediaStatus(_0x5ef277, _0x21d93a, _0x8d0be3);
  }
  const _0x62bd7e = generateWAMessageFromContent(_0x1ac67e, _0x36f681, {
    userJid: _0x21d93a,
    quoted: _0x50f288.quoted
  });
  await _0x5ef277.relayMessage(_0x1ac67e, _0x62bd7e.message, {
    messageId: _0x62bd7e.key.id
  });
  return _0x62bd7e;
}
module.exports = {
  sendGroupStatus: sendGroupStatus
};