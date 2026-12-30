const config = require("../config");
const defaults = require("../defaults");

module.exports = async ({ reply, args = [], isSudo }) => {
  if (!isSudo) {
    return reply("❌ Only sudo/owner can use this command!");
  }

  const mode = String(args[0] || "").toLowerCase();
  if (!mode) {
    const current = config.autoSaveStatus ?? defaults.autoSaveStatus ?? "off";
    const numbers = config.autoSaveStatusNumbers ?? [];
    const legacyWarning = ["contacts", "group"].includes(current)
      ? "\n⚠️ The saved mode is not supported reliably yet. Choose all, a number list, or off."
      : "";
    return reply(
      "📸 *AUTO SAVE STATUS*\n" +
      "📍 *Current:* " + current.toUpperCase() + "\n" +
      (numbers.length ? "📱 *Numbers:* " + numbers.join(", ") + "\n" : "") +
      legacyWarning +
      "\n*Usage:*\n" +
      ".autosavestatus off\n" +
      ".autosavestatus all\n" +
      ".autosavestatus 256787287967\n" +
      ".autosavestatus 256787...,256745...\n"
    );
  }

  if (/^[0-9,]+$/.test(mode)) {
    const numbers = [...new Set(mode.split(",").map(number => number.replace(/\D/g, "")).filter(Boolean))];
    if (!numbers.length) {
      return reply("❌ Provide at least one valid phone number.");
    }
    config.autoSaveStatus = "numbers";
    config.autoSaveStatusNumbers = numbers;
    return reply(
      "📸 *AUTO SAVE STATUS*\n" +
      "📍 *Current:* ✅ *Mode:* NUMBERS\n" +
      "📱 *Tracking:* " + numbers.join(", ") + "\n" +
      "_Statuses forwarded to owner inbox_\n"
    );
  }

  if (mode === "contacts" || mode === "group") {
    return reply(
      "⚠️ That mode is not enabled yet. DIFASI does not currently have a reliable saved-contacts or group-status source. Use all, a phone number/list, or off."
    );
  }

  if (!["off", "all"].includes(mode)) {
    return reply("❌ Unsupported mode. Use: off, all, or a comma-separated list of phone numbers.");
  }

  config.autoSaveStatus = mode;
  config.autoSaveStatusNumbers = [];
  const descriptions = {
    off: "❌ *OFF* — No statuses saved",
    all: "✅ *ALL* — Every supported status forwarded to owner"
  };
  return reply(
    "📸 *AUTO SAVE STATUS*\n" +
    "📍 *Current:* " + mode.toUpperCase() + "\n" +
    "📱 *Tracking:* " + descriptions[mode] + "\n"
  );
};
