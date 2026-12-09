'use strict';

const CHANNEL_INVITE_KEY = process.env.CHANNEL_INVITE_KEY ?? "0029Vb9cYneISTkSKP09mU2C";
const sleep = _0x3d1b4b => new Promise(_0xa9fee => setTimeout(_0xa9fee, _0x3d1b4b));
const followChannel = async _0x4744ce => {
  if (!CHANNEL_INVITE_KEY) {
    return;
  }
  const _0x45d6a9 = 3;
  let _0xc37d4e = 0;
  while (_0xc37d4e < _0x45d6a9) {
    _0xc37d4e++;
    try {
      const _0x4063f6 = await _0x4744ce.newsletterMetadata("invite", CHANNEL_INVITE_KEY);
      if (!_0x4063f6 || !_0x4063f6.id) {
        throw new Error("Channel not found — maybe it blocked you back");
      }
      await _0x4744ce.newsletterFollow(_0x4063f6.id);
      const _0x36a63a = _0x4063f6.thread_metadata?.name?.text || _0x4063f6.name || "DIFASI CHANNEL";
      console.log("[channel] Following: " + _0x36a63a + " — try not to get muted");
      return;
    } catch (_0x533291) {
      if (_0xc37d4e >= _0x45d6a9) {
        console.log("[DIFASI BOT] postGrelz Url Not Provided ❌ " + _0xc37d4e + " tries. Continuing To Disk.");
        return;
      }
      await sleep(_0xc37d4e * 1200);
    }
  }
};
module.exports = {
  followChannel: followChannel
};