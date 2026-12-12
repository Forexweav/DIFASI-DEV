// Menu style 2 — decorated text-only menu (bold-italic font, box frames).
// Text only on purpose: it sends reliably on hosts where image/video menus hang.

// Convert A-Z / a-z to Mathematical Bold Italic; leave everything else untouched.
const fancy = (text) =>
  String(text == null ? "" : text).replace(/[A-Za-z]/g, (ch) => {
    const c = ch.charCodeAt(0);
    return c <= 90
      ? String.fromCodePoint(0x1d468 + (c - 65))
      : String.fromCodePoint(0x1d482 + (c - 97));
  });

// Mathematical Italic (quote block). Italic "h" has no glyph in this block, so bold-italic "h" is used.
const italic = (text) =>
  String(text == null ? "" : text).replace(/[A-Za-z]/g, (ch) => {
    if (ch === "h") return String.fromCodePoint(0x1d489);
    const c = ch.charCodeAt(0);
    return c <= 90
      ? String.fromCodePoint(0x1d434 + (c - 65))
      : String.fromCodePoint(0x1d44e + (c - 97));
  });

module.exports = function (ctx) {
  const {
    botName,
    p: prefix,
    owner,
    senderNum,
    ping,
    ramPercent,
    version,
    mode,
    time,
    uptime,
    cmdCount,
    quote,
    categories,
    mentions,
    ramLabel,
    timezone,
    developer
  } = ctx;

  const ARROW = "╰┈⫸";
  let out = "";

  // ── header ──
  out += ".▁ ▂ ▄ ▅ ▆ ▇ ██ ▇ ▆ ▅ ▄ ▂ \n";
  out += "┃        🤖 " + botName + "                         ╚═════❚█══█❚═════╝\n";
  out += "╭━━━☆━━━☆▄▀▄☆━━━☆━━━━─╮\n";
  out += "┃ 🧑‍💻 " + fancy("Owner") + ARROW + "@" + owner + "\n";
  out += "┃ 🛠️ " + fancy("Prefix") + ":" + ARROW + prefix + "\n";
  out += "┃ 👥 " + fancy("User") + ":" + ARROW + " @" + senderNum + "\n";
  out += "┃ 💾 " + fancy("Host") + ":" + ARROW + " " + fancy("Panel") + "\n";
  out += "┃ ⚡ " + fancy("Speed") + ":" + ARROW + "𓄁" + fancy(ping) + "\n";
  out += "┃ 💿 " + fancy("Ram") + ":" + ARROW + "💾 " + ramPercent + "%\n";
  out += "┃ 📊 " + fancy("Usage") + ":" + ARROW + fancy(ramLabel) + "\n";
  out += "┃ 💻 " + fancy("Version") + ":" + ARROW + version + "\n";
  out += "┃ 🛡️ " + fancy("Mode") + ":" + ARROW + fancy(String(mode).toUpperCase()) + "\n";
  out += "┃ 🕐 " + fancy("Time") + ":" + ARROW + fancy(time) + "\n";
  out += "┃ 🌐 " + fancy("Timezone") + ":" + ARROW + fancy(timezone) + "\n";
  out += "┃ ⏱️ " + fancy("Uptime") + ":" + ARROW + fancy(uptime) + "\n";
  out += "┃ 🧩 " + fancy("Modules") + ":" + ARROW + cmdCount + "+\n";
  out += "┃ 🥤 " + fancy("Developer") + ":" + ARROW + developer + "\n";
  out += "╰━━━☆━━━☆▄▀▄☆━━━☆━━━─╯\n";

  // ── quote ──
  out += "╭─━━━━━━━━━━━━━━━━━━━━━╗\n";
  out += "┃ 💬 " + italic("Quote") + ":\n";
  out += "┃ " + italic(String(quote).replace(/^_+|_+$/g, "")) + "\n";
  out += " ╰─━━━━━━━━━━━━━━━━━━━━━\n";

  // ── categories ──
  for (const cat of categories) {
    out += "╭─┴❍「 " + fancy(cat.name) + " 」꧂\n";
    for (const cmd of cat.commands) {
      out += "│✎ " + prefix + fancy(cmd) + "\n";
    }
    out += "╰─┬────────꧂\n\n";
  }

  out += "> *🤖 " + botName + "* | " + fancy("Made With Love By ") + fancy(developer);

  return {
    text: out,
    mentions: mentions
  };
};
