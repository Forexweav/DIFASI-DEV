const CRYPTO_PATTERNS = [/chainKey\s*:/, /ephemeralKeyPair\s*:/, /pubKey\s*:\s*<Buffer/, /privKey\s*:\s*<Buffer/, /rootKey\s*:\s*<Buffer/, /baseKey\s*:\s*<Buffer/, /lastRemoteEphemeralKey\s*:/, /registrationId\s*:/, /currentRatchet\s*:/, /indexInfo\s*:/, /previousCounter\s*:/, /remoteIdentityKey\s*:/, /baseKeyType\s*:/, /<Buffer\s+[0-9a-f\s]{20,}>/, /messageKeys\s*:/, /used\s*:\s*\d{10,}/, /created\s*:\s*\d{10,}/];
const isCryptoNoise = _0x3e6d84 => {
  if (!_0x3e6d84) {
    return false;
  }
  const _0x4f281d = _0x3e6d84.toString();
  return CRYPTO_PATTERNS.some(_0x1adc19 => _0x1adc19.test(_0x4f281d));
};
const originalStdoutWrite = process.stdout.write.bind(process.stdout);
process.stdout.write = function (_0x377d32, _0x2f3380, _0x2cec9f) {
  if (isCryptoNoise(_0x377d32)) {
    if (typeof _0x2f3380 === "function") {
      _0x2f3380();
    } else if (typeof _0x2cec9f === "function") {
      _0x2cec9f();
    }
    return true;
  }
  return originalStdoutWrite.call(process.stdout, _0x377d32, _0x2f3380, _0x2cec9f);
};
const originalStderrWrite = process.stderr.write.bind(process.stderr);
process.stderr.write = function (_0x582b9f, _0x22f87f, _0x2262bd) {
  if (isCryptoNoise(_0x582b9f)) {
    if (typeof _0x22f87f === "function") {
      _0x22f87f();
    } else if (typeof _0x2262bd === "function") {
      _0x2262bd();
    }
    return true;
  }
  return originalStderrWrite.call(process.stderr, _0x582b9f, _0x22f87f, _0x2262bd);
};
const originalConsoleLog = console.log;
const originalConsoleError = console.error;
const originalConsoleWarn = console.warn;
const sanitizeArgs = _0x3ef08b => {
  return _0x3ef08b.map(_0x3f1667 => {
    if (_0x3f1667 && typeof _0x3f1667 === "object") {
      try {
        const _0xf46caf = JSON.stringify(_0x3f1667);
        if (_0xf46caf.includes("chainKey") || _0xf46caf.includes("ephemeralKeyPair") || _0xf46caf.includes("pubKey")) {
          return "[Object]";
        }
      } catch (_0x56a009) {
        return "[Circular]";
      }
    }
    return _0x3f1667;
  });
};
console.log = (..._0x3012c0) => originalConsoleLog.apply(console, sanitizeArgs(_0x3012c0));
console.error = (..._0x7d1f6b) => originalConsoleError.apply(console, sanitizeArgs(_0x7d1f6b));
console.warn = (..._0x1aef82) => originalConsoleWarn.apply(console, sanitizeArgs(_0x1aef82));
module.exports = {
  active: true
};
console.log("🔇 Noise silencer activated");