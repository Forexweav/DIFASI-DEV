const SEP = "[\\W_]*";
const IDENTITY_PATTERNS = [new RegExp("who" + SEP + "(made|created|built)" + SEP + "you", "i"), new RegExp("who" + SEP + "is" + SEP + "your" + SEP + "(creator|developer|maker|owner|father|parent)", "i"), new RegExp("what('?s| is)" + SEP + "your" + SEP + "name\\??", "i"), new RegExp("who" + SEP + "are" + SEP + "you\\??", "i"), new RegExp("who" + SEP + "a?" + SEP + "you\\??", "i"), new RegExp("who" + SEP + "au\\??", "i"), new RegExp("what('?s| is)" + SEP + "ur" + SEP + "name\\??", "i"), new RegExp("wat('?s| is)" + SEP + "(ur|your)" + SEP + "name\\??", "i"), new RegExp("wats?" + SEP + "(ur|your)" + SEP + "name\\??", "i"), new RegExp("wot('?s| is)" + SEP + "(ur|your)" + SEP + "name\\??", "i"), new RegExp("hoo" + SEP + "r" + SEP + "u\\??", "i"), new RegExp("who" + SEP + "u\\??", "i"), new RegExp("whos" + SEP + "u\\??", "i"), new RegExp("whos?" + SEP + "this\\??", "i"), new RegExp("you" + SEP + "called" + SEP + "admin", "i"), new RegExp("u" + SEP + "gifted\\??", "i"), new RegExp("who" + SEP + "is" + SEP + "your" + SEP + "boss\\??", "i"), new RegExp("who" + SEP + "ur" + SEP + "boss\\??", "i"), new RegExp("who" + SEP + "your" + SEP + "boss\\??", "i"), new RegExp("whoa" + SEP + "created" + SEP + "you\\??", "i"), new RegExp("who" + SEP + "made" + SEP + "u\\??", "i"), new RegExp("who" + SEP + "create" + SEP + "u\\??", "i"), new RegExp("who" + SEP + "built" + SEP + "u\\??", "i"), new RegExp("who" + SEP + "ur" + SEP + "owner\\??", "i"), new RegExp("who" + SEP + "is" + SEP + "u\\??", "i"), new RegExp("what" + SEP + "are" + SEP + "you\\??", "i"), new RegExp("what" + SEP + "r" + SEP + "u\\??", "i"), new RegExp("wat" + SEP + "r" + SEP + "u\\??", "i")];
const IDENTITY_REPLIES = ["I'm ╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖 🤖🔥 — a WhatsApp bot made by DIFASI", "My name is ╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖 — crafted by DIFASI with love and code 💙", "I'm ╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖, designed by DIFASI to be your WhatsApp companion 🤖", "╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖 here 🗿 — created by the one and only DIFASI", "I'm ╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖 ✨ Built by DIFASI, powered by Baileys and a lot of late nights 😂", "They call me ╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖 — a bot, yes, but a very cool one. Made by DIFASI ✨"];
function matchIdentity(_0x32f35e) {
  if (!_0x32f35e || typeof _0x32f35e !== "string") {
    return false;
  }
  return IDENTITY_PATTERNS.some(_0x4d1699 => _0x4d1699.test(_0x32f35e));
}
function getRandomIdentityReply() {
  return IDENTITY_REPLIES[Math.floor(Math.random() * IDENTITY_REPLIES.length)];
}
module.exports = {
  matchIdentity: matchIdentity,
  getRandomIdentityReply: getRandomIdentityReply
};