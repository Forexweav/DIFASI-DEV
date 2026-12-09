const axios = require("axios");
module.exports = async _0x2a5ed1 => {
  const {
    reply: _0x31959a,
    args: _0x53c7f2,
    prefix: _0x4eaf52,
    command: _0x59f60e
  } = _0x2a5ed1;
  const _0xef0131 = _0x53c7f2.join(" ");
  const _0x35e47a = "4902c0f2550f58298ad4146a92b65e10";
  if (!_0xef0131) {
    return _0x31959a("╭───────────────━⊷\n┃ ☁️ *DIFASI WEATHER*\n╰───────────────━⊷\n" + ("*Usage:* `" + _0x4eaf52 + _0x59f60e + " <city_name>`\n") + ("*Example:* `" + _0x4eaf52 + _0x59f60e + " Kampala`\n") + "╰───────────────━⊷");
  }
  await _0x31959a("📡 *Requesting satellite data for " + _0xef0131 + "...*");
  try {
    const _0x254acb = "https://api.openweathermap.org/data/2.5/weather?q=" + encodeURIComponent(_0xef0131) + "&appid=" + _0x35e47a + "&units=metric";
    const _0x3816bd = await axios.get(_0x254acb);
    const _0x1aa0d4 = _0x3816bd.data;
    const _0x29c02d = "╭───────────────━⊷\n" + ("┃ 🛰️ *WEATHER REPORT: " + _0x1aa0d4.name + "*\n") + "╰───────────────━⊷\n" + ("┃ 🌦️ *Condition:* " + _0x1aa0d4.weather[0].description + "\n") + ("┃ 🌡️ *Temp:* " + _0x1aa0d4.main.temp + "°C\n") + ("┃ 🌡️ *Feels Like:* " + _0x1aa0d4.main.feels_like + "°C\n") + ("┃ 💧 *Humidity:* " + _0x1aa0d4.main.humidity + "%\n") + ("┃ 🌬️ *Wind Speed:* " + _0x1aa0d4.wind.speed + " m/s\n") + ("┃ 🌍 *Country:* " + _0x1aa0d4.sys.country + "\n") + "╰───────────────━⊷\n> _DIFASI BOT Environmental Scan_";
    await _0x31959a(_0x29c02d);
  } catch (_0x4161b4) {
    console.error("Weather command error:", _0x4161b4);
    if (_0x4161b4.response?.status === 404) {
      return _0x31959a("❌ *Error:* City not found. Please check the spelling.");
    }
    await _0x31959a("❌ *System Error:* " + _0x4161b4.message);
  }
};