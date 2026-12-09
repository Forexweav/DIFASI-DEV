class AntiBotTracker {
  constructor() {
    this.participants = new Map();
  }
  handlePresence(_0x2a1570) {
    const _0x824d0a = _0x2a1570.presences;
    if (!_0x824d0a) {
      return;
    }
    for (const [_0x2c6eaa, _0x1f0acc] of Object.entries(_0x824d0a)) {
      const _0x1712eb = _0x1f0acc.lastKnownPresence;
      const _0x43aa20 = Date.now();
      let _0x44e902 = this.participants.get(_0x2c6eaa);
      if (!_0x44e902) {
        _0x44e902 = {
          typingStart: 0,
          recordingStart: 0,
          ghostStrikes: 0
        };
        this.participants.set(_0x2c6eaa, _0x44e902);
      }
      if (_0x1712eb === "composing") {
        _0x44e902.typingStart = _0x43aa20;
      } else if (_0x1712eb === "recording") {
        _0x44e902.recordingStart = _0x43aa20;
      } else if (_0x1712eb === "paused") {} else {
        _0x44e902.typingStart = 0;
        _0x44e902.recordingStart = 0;
      }
    }
  }
  getStatus(_0x3a00d5) {
    const _0x3ec6f4 = this.participants.get(_0x3a00d5);
    if (!_0x3ec6f4) {
      return {
        typing: false,
        recording: false,
        ghostStrikes: 0
      };
    }
    const _0x4c1ea9 = Date.now();
    const _0xcfde5 = _0x3ec6f4.typingStart > 0 && _0x4c1ea9 - _0x3ec6f4.typingStart < 10000;
    const _0x6e9ea9 = _0x3ec6f4.recordingStart > 0 && _0x4c1ea9 - _0x3ec6f4.recordingStart < 10000;
    return {
      typing: _0xcfde5,
      recording: _0x6e9ea9,
      ghostStrikes: _0x3ec6f4.ghostStrikes
    };
  }
  addGhostStrike(_0x52d4a8) {
    let _0x1893e9 = this.participants.get(_0x52d4a8);
    if (!_0x1893e9) {
      _0x1893e9 = {
        typingStart: 0,
        recordingStart: 0,
        ghostStrikes: 1
      };
      this.participants.set(_0x52d4a8, _0x1893e9);
    } else {
      _0x1893e9.ghostStrikes++;
    }
    return _0x1893e9.ghostStrikes;
  }
  resetGhostStrikes(_0xe10def) {
    const _0x2d26d6 = this.participants.get(_0xe10def);
    if (_0x2d26d6) {
      _0x2d26d6.ghostStrikes = 0;
    }
  }
}
module.exports = AntiBotTracker;