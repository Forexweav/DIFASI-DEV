module.exports = async _0x164545 => {
  const {
    reply: _0x1638b0,
    isSudo: _0x38072b,
    isMaster: _0x1b91bf
  } = _0x164545;
  if (!_0x1b91bf) {
    return _0x1638b0("❌ *Master Bot Only:* Restart is restricted to the master bot.");
  }
  if (!_0x38072b) {
    return _0x1638b0("❌ Only sudo/owner can use this command!");
  }
  await _0x1638b0("🔄 DIFASI BOT is restarting...\n⏳ Please wait a few seconds.\n");
  setTimeout(() => process.exit(1), 5000);
};