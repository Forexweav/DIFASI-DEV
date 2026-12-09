module.exports = async _0x428007 => {
  const {
    reply: _0x23c430,
    sock: _0x18f2dc,
    jid: _0x341382,
    msg: _0x3b1991,
    args: _0x4566d9
  } = _0x428007;
  const _0x1f9500 = parseInt(_0x4566d9[0]) || 16;
  if (_0x1f9500 < 4 || _0x1f9500 > 128) {
    return _0x23c430("❌ Password length must be between *4* and *128*!\n_Example: .genpass 20_");
  }
  const _0x16b0d9 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const _0x5071c8 = "abcdefghijklmnopqrstuvwxyz";
  const _0x3c5705 = "0123456789";
  const _0x30aad1 = "!@#$%^&*()_+-=[]{}|;:,.<>?";
  const _0x1fd4fd = _0x16b0d9 + _0x5071c8 + _0x3c5705 + _0x30aad1;
  let _0x2a9d85 = _0x16b0d9[Math.floor(Math.random() * _0x16b0d9.length)] + _0x5071c8[Math.floor(Math.random() * _0x5071c8.length)] + _0x3c5705[Math.floor(Math.random() * _0x3c5705.length)] + _0x30aad1[Math.floor(Math.random() * _0x30aad1.length)];
  for (let _0x55d606 = _0x2a9d85.length; _0x55d606 < _0x1f9500; _0x55d606++) {
    _0x2a9d85 += _0x1fd4fd[Math.floor(Math.random() * _0x1fd4fd.length)];
  }
  _0x2a9d85 = _0x2a9d85.split("").sort(() => Math.random() - 0.5).join("");
  let _0x5c9493 = "";
  if (_0x1f9500 < 8) {
    _0x5c9493 = "🔴 Weak";
  } else if (_0x1f9500 < 12) {
    _0x5c9493 = "🟡 Medium";
  } else if (_0x1f9500 < 20) {
    _0x5c9493 = "🟢 Strong";
  } else {
    _0x5c9493 = "🔵 Very Strong";
  }
  await _0x18f2dc.sendMessage(_0x341382, {
    text: "🔐 *PASSWORD GENERATOR*\n📏 *Length:* " + _0x1f9500 + "\n💪 *Strength:* " + _0x5c9493 + "\n⚠️ _Save this password somewhere safe!_\n"
  }, {
    quoted: _0x3b1991
  });
  await _0x18f2dc.sendMessage(_0x341382, {
    text: "`" + _0x2a9d85 + "`"
  }, {
    quoted: _0x3b1991
  });
};