'use strict';

const {
  downloadMediaMessage,
  generateWAMessageFromContent,
  prepareWAMessageMedia,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
const TEXT_ARGB = 4294967295;
const BACKGROUND_ARGB = 4283864831;
const FONT = "SYSTEM";
module.exports = async _0x5629fe => {
  const {
    sock: _0x3bc54b,
    msg: _0x3e8ff3,
    jid: _0x3b7979,
    fromGroup: _0x2f0f27,
    reply: _0x430c88,
    args: _0x1372cd,
    quoted: _0x3749f4,
    react: _0x3f8921,
    prefix: _0x483814,
    command: _0x3da8b6
  } = _0x5629fe;
  const _0x2d4945 = _0x483814 === "none" || _0x483814 === "" || _0x483814 == null ? "" : _0x483814;
  const _0xeb70d6 = "" + _0x2d4945 + _0x3da8b6;
  let _0x4a116b = _0x3b7979;
  let _0x1fd82b = [..._0x1372cd];
  if (_0x1372cd.length > 0 && /@g\.us$/.test(_0x1372cd[0])) {
    _0x4a116b = _0x1372cd[0];
    _0x1fd82b = _0x1372cd.slice(1);
  }
  if (!_0x4a116b.endsWith("@g.us")) {
    return _0x430c88("❌ Must be used in a group, or provide a Group JID.\n_Usage: " + _0xeb70d6 + " [groupJid] [caption]_");
  }
  const _0x3d14a2 = _0x1fd82b.join(" ").trim();
  const _0x37ff41 = jidNormalizedUser(_0x3bc54b.user?.id || _0x3bc54b.user?.lid || "");
  await _0x3f8921("⏳");
  let _0x13092d = _0x3749f4?.message || null;
  if (_0x13092d) {
    if (_0x13092d.viewOnceMessageV2?.message) {
      _0x13092d = _0x13092d.viewOnceMessageV2.message;
    } else if (_0x13092d.viewOnceMessage?.message) {
      _0x13092d = _0x13092d.viewOnceMessage.message;
    } else if (_0x13092d.ephemeralMessage?.message) {
      _0x13092d = _0x13092d.ephemeralMessage.message;
    }
  }
  const _0xd09270 = _0x13092d ? Object.keys(_0x13092d)[0] : null;
  if (!_0x13092d || !_0x3d14a2 && !["imageMessage", "videoMessage", "audioMessage"].includes(_0xd09270)) {
    const _0x4d05a5 = _0x3d14a2 || "Group Status";
    const _0x2b2d18 = {
      groupStatusMessageV2: {
        message: {
          extendedTextMessage: {
            text: _0x4d05a5,
            textArgb: TEXT_ARGB,
            backgroundArgb: BACKGROUND_ARGB,
            font: FONT,
            previewType: "NONE",
            contextInfo: {
              featureEligibilities: {
                canReceiveMultiReact: true
              },
              statusSourceType: "TEXT",
              statusAttributions: [{
                type: "GROUP_STATUS",
                groupStatus: {
                  authorJid: _0x37ff41
                }
              }],
              isGroupStatus: true
            },
            inviteLinkGroupTypeV2: "DEFAULT"
          }
        }
      }
    };
    const _0x1efbcf = generateWAMessageFromContent(_0x4a116b, _0x2b2d18, {
      userJid: _0x37ff41
    });
    await _0x3bc54b.relayMessage(_0x4a116b, _0x1efbcf.message, {
      messageId: _0x1efbcf.key.id
    });
    await _0x3f8921("✅");
    return _0x430c88("✅ Text status posted.");
  }
  let _0x7e8457 = null;
  if (_0xd09270 === "imageMessage") {
    _0x7e8457 = "image";
  } else if (_0xd09270 === "videoMessage") {
    _0x7e8457 = "video";
  } else if (_0xd09270 === "audioMessage") {
    _0x7e8457 = "audio";
  }
  if (!_0x7e8457) {
    await _0x3f8921("❌");
    return _0x430c88("❌ Unsupported media type. Reply to an image, video, or audio.");
  }
  try {
    const _0x24e6d5 = {
      key: _0x3e8ff3.key,
      message: _0x13092d
    };
    const _0x5b520c = await downloadMediaMessage(_0x24e6d5, "buffer", {}, {
      logger: console
    });
    if (!_0x5b520c || _0x5b520c.length === 0) {
      throw new Error("Downloaded buffer is empty");
    }
    const _0xc6542f = {
      [_0x7e8457]: _0x5b520c
    };
    if (_0x7e8457 === "image" || _0x7e8457 === "video") {
      _0xc6542f.caption = _0x3d14a2 || "";
    } else if (_0x7e8457 === "audio") {
      _0xc6542f.mimetype = "audio/ogg; codecs=opus";
      _0xc6542f.ptt = false;
    }
    const _0x58e54b = await prepareWAMessageMedia(_0xc6542f, {
      upload: _0x3bc54b.waUploadToServer
    });
    const _0x18e5c0 = _0x7e8457 + "Message";
    const _0x2bb8bd = _0x58e54b[_0x18e5c0];
    _0x2bb8bd.contextInfo = {
      featureEligibilities: {
        canReceiveMultiReact: true
      },
      statusSourceType: _0x7e8457.toUpperCase(),
      statusAttributions: [{
        type: "GROUP_STATUS",
        groupStatus: {
          authorJid: _0x37ff41
        }
      }],
      isGroupStatus: true
    };
    if (_0x7e8457 !== "audio") {
      _0x2bb8bd.contextInfo.pairedMediaType = "NOT_PAIRED_MEDIA";
    }
    const _0x5977da = {
      groupStatusMessageV2: {
        message: {
          [_0x18e5c0]: _0x2bb8bd
        }
      }
    };
    const _0xd03391 = generateWAMessageFromContent(_0x4a116b, _0x5977da, {
      userJid: _0x37ff41
    });
    await _0x3bc54b.relayMessage(_0x4a116b, _0xd03391.message, {
      messageId: _0xd03391.key.id
    });
    await _0x3f8921("✅");
    return _0x430c88("✅ " + (_0x7e8457.charAt(0).toUpperCase() + _0x7e8457.slice(1)) + " status posted.");
  } catch (_0x3fdded) {
    console.error("[TOGSTATUS]", _0x3fdded.message);
    await _0x3f8921("❌");
    return _0x430c88("❌ Failed to post media status: " + _0x3fdded.message);
  }
};