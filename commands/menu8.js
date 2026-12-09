'use strict';

const fs = require("fs");
const path = require("path");
const config = require("../config");
const defaults = require("../defaults");
const {
  sendHtml
} = require("../lib/botHtml");
const CATS_PATH = path.resolve(__dirname, "..", "lib", "menu", "categories.json");
const IMG_PATH = path.resolve(__dirname, "..", "assets", "botimage.jpeg");
const HUES = [185, 305, 95, 25, 270, 350, 160, 45, 215, 320, 130, 285];
function readCategories() {
  try {
    const _0xcfcf06 = fs.readFileSync(CATS_PATH, "utf8");
    const _0x42a4c5 = JSON.parse(_0xcfcf06);
    if (!Array.isArray(_0x42a4c5) || !_0x42a4c5.length) {
      throw new Error("empty");
    }
    return _0x42a4c5;
  } catch (_0x54b5f4) {
    console.error("[MENU8] categories.json read failed:", _0x54b5f4.message);
    return [{
      name: "📦 GENERAL",
      commands: ["menu", "help"]
    }];
  }
}
function readBotImage() {
  try {
    const _0x246c47 = fs.readFileSync(IMG_PATH);
    if (!_0x246c47.length) {
      throw new Error("empty image");
    }
    const _0x4812da = _0x246c47.length >= 4 && _0x246c47[0] === 137 && _0x246c47[1] === 80 && _0x246c47[2] === 78 && _0x246c47[3] === 71;
    const _0x5ab1ec = _0x4812da ? "image/png" : "image/jpeg";
    return "data:" + _0x5ab1ec + ";base64," + _0x246c47.toString("base64");
  } catch (_0x1071cd) {
    console.error("[MENU8] bot image read failed:", _0x1071cd.message);
    const _0x4ec4f3 = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><rect fill=\"#0a1428\" width=\"100\" height=\"100\"/><text x=\"50\" y=\"60\" font-size=\"44\" text-anchor=\"middle\" fill=\"#00e5ff\" font-family=\"Arial\" font-weight=\"900\">V</text></svg>";
    return "data:image/svg+xml;base64," + Buffer.from(_0x4ec4f3).toString("base64");
  }
}
function buildSlides(_0xf6efa2) {
  return _0xf6efa2.map((_0x3b9ce7, _0xac3e49) => {
    const _0x1477ff = HUES[_0xac3e49 % HUES.length];
    const _0x5f48e8 = String(_0x3b9ce7.name || "").trim().split(/\s+/);
    const _0x350d99 = _0x5f48e8[0] || "•";
    const _0x39d7f3 = _0x5f48e8.slice(1).join(" ") || _0x5f48e8[0] || "CATEGORY";
    const _0x2b5b10 = Array.isArray(_0x3b9ce7.commands) ? _0x3b9ce7.commands : [];
    const _0x44473e = _0x2b5b10.map(_0x5b0924 => "<span class=\"cmd\">" + _0x5b0924 + "</span>").join("");
    const _0x1c4196 = "--accent:hsl(" + _0x1477ff + ",100%,60%);--accent-dim:hsla(" + _0x1477ff + ",100%,60%,0.12);--accent-glow:hsla(" + _0x1477ff + ",100%,60%,0.55);";
    return "<div class=\"slide\" data-hue=\"" + _0x1477ff + "\" style=\"" + _0x1c4196 + "\"><div class=\"cat-head\"><span class=\"cat-emoji\">" + _0x350d99 + "</span><span class=\"cat-name\"><span class=\"cat-badge\"></div><div class=\"cmd-grid\">" + _0x39d7f3 + "</span><span class=\"cat-name\"><span class=\"cat-badge\"></div><div class=\"cmd-grid\">" + _0x2b5b10.length + "</span><span class=\"cat-name\"><span class=\"cat-badge\"></div><div class=\"cmd-grid\">" + _0x44473e + "";
  }).join("");
}
function buildHtml(_0x1347ea, _0x3c49e9, _0x217b08, _0xc96067) {
  const _0x28ee1c = _0x1347ea.reduce((_0x1e2601, _0x44bb4a) => _0x1e2601 + (_0x44bb4a.commands?.length || 0), 0);
  const _0x2c97c3 = _0x1347ea.length;
  const _0x45ed87 = buildSlides(_0x1347ea);
  return "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover\">\n<style>\n*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}\nhtml,body{position:fixed;inset:0;width:100%;height:100%;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#0a1428 0%,#05070d 55%,#000 100%);color:#e6f1ff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;touch-action:manipulation}\n\n:root{\n  --accent:#00e5ff;\n  --accent-dim:rgba(0,229,255,0.12);\n  --accent-glow:rgba(0,229,255,0.55);\n  --muted:#64748b;\n}\n\n.app{position:relative;display:flex;flex-direction:column;width:100%;height:100%;padding:18px 12px 12px}\n.app::before{\n  content:'';position:absolute;inset:0;pointer-events:none;\n  background-image:\n    linear-gradient(rgba(0,229,255,.05) 1px,transparent 1px),\n    linear-gradient(90deg,rgba(0,229,255,.05) 1px,transparent 1px);\n  background-size:32px 32px;\n  -webkit-mask:radial-gradient(ellipse at 50% 28%,black 30%,transparent 78%);\n          mask:radial-gradient(ellipse at 50% 28%,black 30%,transparent 78%);\n}\n\n/* ---------- HEADER ---------- */\n.header{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:16px;position:relative;z-index:2}\n.avatar-wrap{position:relative;width:96px;height:96px;display:flex;align-items:center;justify-content:center}\n\n.radar{\n  position:absolute;top:50%;left:50%;\n  width:136px;height:136px;margin:-68px 0 0 -68px;\n  border-radius:50%;pointer-events:none;\n  background:conic-gradient(from 0deg,transparent 0deg,var(--accent) 90deg,transparent 90deg);\n  animation:spin 3s linear infinite;opacity:.75;\n}\n.avatar-wrap::before,.avatar-wrap::after{\n  content:'';position:absolute;top:50%;left:50%;border-radius:50%;\n  border:1px solid var(--accent);pointer-events:none;\n}\n.avatar-wrap::before{width:116px;height:116px;margin:-58px 0 0 -58px;opacity:.25}\n.avatar-wrap::after {width:136px;height:136px;margin:-68px 0 0 -68px;opacity:.15}\n\n.avatar{\n  position:relative;z-index:1;width:96px;height:96px;border-radius:50%;\n  object-fit:cover;border:2px solid var(--accent);\n  animation:breathe 3s ease-in-out infinite;\n}\n\n@keyframes spin{to{transform:rotate(360deg)}}\n@keyframes breathe{\n  0%,100%{box-shadow:0 0 20px var(--accent-glow),inset 0 0 20px var(--accent-glow);transform:scale(1)}\n  50%{box-shadow:0 0 36px var(--accent-glow),0 0 56px var(--accent-glow),inset 0 0 28px var(--accent-glow);transform:scale(1.03)}\n}\n\n.bot-name{\n  font-size:22px;font-weight:900;letter-spacing:3px;text-transform:uppercase;\n  background:linear-gradient(90deg,var(--accent) 0%,#ffffff 50%,var(--accent) 100%);\n  background-size:200% 100%;\n  -webkit-background-clip:text;background-clip:text;color:transparent;\n  animation:shine 4s linear infinite;margin-top:2px;\n}\n@keyframes shine{to{background-position:200% 0}}\n\n.bot-meta{font-size:9px;letter-spacing:2px;color:var(--muted);text-transform:uppercase;font-weight:700}\n.bot-meta b{color:var(--accent);text-shadow:0 0 8px var(--accent-glow);font-weight:900}\n\n/* ---------- CAROUSEL ---------- */\n.carousel{\n  flex:1;display:flex;\n  overflow-x:auto;overflow-y:hidden;\n  scroll-snap-type:x mandatory;\n  -webkit-overflow-scrolling:touch;\n  scrollbar-width:none;\n  margin:0 -4px;\n}\n.carousel::-webkit-scrollbar{display:none}\n\n.slide{\n  flex:0 0 100%;scroll-snap-align:start;\n  padding:16px;border-radius:18px;\n  margin:0 4px;\n  border:1.5px solid var(--accent);\n  background:\n    linear-gradient(180deg,var(--accent-dim) 0%,rgba(5,7,13,.9) 60%);\n  display:flex;flex-direction:column;min-height:0;\n  animation:slideBreathe 4s ease-in-out infinite;\n  position:relative;overflow:hidden;\n}\n.slide::before{\n  content:'';position:absolute;top:-1px;left:20%;right:20%;height:1px;\n  background:var(--accent);box-shadow:0 0 12px var(--accent-glow);\n  animation:beamSlide 3s ease-in-out infinite;\n}\n@keyframes slideBreathe{\n  0%,100%{box-shadow:0 0 20px var(--accent-glow),inset 0 0 20px var(--accent-dim)}\n  50%    {box-shadow:0 0 38px var(--accent-glow),0 0 58px var(--accent-glow),inset 0 0 26px var(--accent-dim)}\n}\n@keyframes beamSlide{\n  0%,100%{left:20%;right:20%;opacity:.4}\n  50%    {left:8%;right:8%;opacity:1}\n}\n\n.cat-head{display:flex;align-items:center;gap:10px;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid var(--accent-dim)}\n.cat-emoji{font-size:22px;filter:drop-shadow(0 0 6px var(--accent))}\n.cat-name{\n  flex:1;font-size:14px;font-weight:900;letter-spacing:2px;\n  text-transform:uppercase;color:var(--accent);\n  text-shadow:0 0 10px var(--accent-glow);\n  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;\n}\n.cat-badge{\n  padding:3px 10px;border-radius:12px;\n  background:var(--accent-dim);border:1px solid var(--accent);\n  color:var(--accent);font-size:10px;font-weight:900;\n  text-shadow:0 0 6px var(--accent-glow);\n}\n\n.cmd-grid{\n  flex:1;overflow-y:auto;overflow-x:hidden;\n  display:flex;flex-wrap:wrap;gap:5px;align-content:flex-start;\n  padding-right:4px;\n  scrollbar-width:thin;scrollbar-color:var(--accent) transparent;\n}\n.cmd-grid::-webkit-scrollbar{width:3px}\n.cmd-grid::-webkit-scrollbar-thumb{background:var(--accent);border-radius:3px}\n\n.cmd{\n  padding:5px 9px;border-radius:8px;\n  background:rgba(255,255,255,.03);\n  border:1px solid rgba(255,255,255,.07);\n  color:#cbd5e1;\n  font-size:10px;font-weight:600;\n  font-family:'Courier New',monospace;letter-spacing:.5px;\n  transition:all .2s;\n}\n.cmd:active{background:var(--accent-dim);border-color:var(--accent);color:var(--accent)}\n\n/* ---------- NAV ---------- */\n.nav{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 4px 4px;position:relative;z-index:2}\n.nav-btn{\n  width:46px;height:46px;border-radius:50%;flex-shrink:0;\n  background:rgba(255,255,255,.04);\n  border:1.5px solid var(--accent);\n  color:var(--accent);font-size:22px;font-weight:900;\n  display:flex;align-items:center;justify-content:center;\n  cursor:pointer;transition:all .2s;\n  box-shadow:0 0 14px var(--accent-glow);\n  text-shadow:0 0 10px var(--accent-glow);\n}\n.nav-btn:active{transform:scale(.9);box-shadow:0 0 22px var(--accent-glow)}\n.nav-btn:disabled{opacity:.28;box-shadow:none}\n\n.counter{flex:1;text-align:center;font-size:13px;letter-spacing:1.5px;color:var(--muted);font-weight:700}\n.counter b{color:var(--accent);font-size:17px;text-shadow:0 0 10px var(--accent-glow);font-weight:900}\n.counter span{opacity:.6;margin:0 4px}\n\n/* ---------- PROGRESS ---------- */\n.progress{height:2px;background:rgba(255,255,255,.06);border-radius:2px;overflow:hidden;margin:8px 4px 0}\n.progress-bar{\n  height:100%;width:0%;\n  background:linear-gradient(90deg,var(--accent),#fff);\n  box-shadow:0 0 10px var(--accent-glow);\n  transition:width .3s ease;\n}\n</style>\n</head>\n<body>\n<div class=\"app\">\n  <header class=\"header\">\n    <div class=\"avatar-wrap\">\n      <div class=\"radar\"></div>\n      <img class=\"avatar\" src=\"" + _0xc96067 + "\" alt=\"\">\n    </div>\n    <h1 class=\"bot-name\">" + _0x3c49e9 + "</h1>\n    <p class=\"bot-meta\"><b>" + _0x2c97c3 + "</b> CATEGORIES &middot; <b>" + _0x28ee1c + "</b> COMMANDS &middot; PREFIX <b>" + _0x217b08 + "</b></p>\n  </header>\n\n  <div class=\"carousel\" id=\"carousel\">" + _0x45ed87 + "</div>\n\n  <div class=\"nav\">\n    <button class=\"nav-btn\" id=\"prev\" aria-label=\"previous\">&#8249;</button>\n    <div class=\"counter\"><b id=\"cur\">1</b><span>/</span>" + _0x2c97c3 + "</div>\n    <button class=\"nav-btn\" id=\"next\" aria-label=\"next\">&#8250;</button>\n  </div>\n  <div class=\"progress\"><div class=\"progress-bar\" id=\"bar\"></div></div>\n</div>\n\n<script>\n(function(){\n  var root      = document.documentElement;\n  var carousel  = document.getElementById('carousel');\n  var slides    = Array.prototype.slice.call(document.querySelectorAll('.slide'));\n  var prevBtn   = document.getElementById('prev');\n  var nextBtn   = document.getElementById('next');\n  var curEl     = document.getElementById('cur');\n  var barEl     = document.getElementById('bar');\n  var total     = slides.length;\n  var active    = 0;\n\n  function applyAccent(hue){\n    root.style.setProperty('--accent',      'hsl(' + hue + ',100%,60%)');\n    root.style.setProperty('--accent-dim',  'hsla(' + hue + ',100%,60%,0.12)');\n    root.style.setProperty('--accent-glow', 'hsla(' + hue + ',100%,60%,0.55)');\n  }\n\n  function slideOffset(i){\n    return slides[i].offsetLeft - slides[0].offsetLeft;\n  }\n\n  function updateActive(i){\n    if (i < 0) i = 0;\n    if (i > total - 1) i = total - 1;\n    active = i;\n    curEl.textContent = i + 1;\n    prevBtn.disabled  = (i === 0);\n    nextBtn.disabled  = (i === total - 1);\n    barEl.style.width = ((i + 1) / total * 100) + '%';\n    var hue = parseInt(slides[i].dataset.hue || '185', 10);\n    applyAccent(hue);\n  }\n\n  function goTo(i){\n    if (i < 0) i = 0;\n    if (i > total - 1) i = total - 1;\n    carousel.scrollTo({ left: slideOffset(i), behavior: 'smooth' });\n  }\n\n  carousel.addEventListener('scroll', function(){\n    var best = 0, bestDist = Infinity;\n    for (var k = 0; k < total; k++){\n      var d = Math.abs(slideOffset(k) - carousel.scrollLeft);\n      if (d < bestDist){ bestDist = d; best = k; }\n    }\n    if (best !== active) updateActive(best);\n  }, { passive: true });\n\n  prevBtn.addEventListener('click', function(){ goTo(active - 1); });\n  nextBtn.addEventListener('click', function(){ goTo(active + 1); });\n\n  window.addEventListener('resize', function(){\n    carousel.scrollTo({ left: slideOffset(active), behavior: 'auto' });\n  });\n\n  window.addEventListener('keydown', function(e){\n    if (e.key === 'ArrowLeft')  { goTo(active - 1); e.preventDefault(); }\n    if (e.key === 'ArrowRight') { goTo(active + 1); e.preventDefault(); }\n  });\n\n  updateActive(0);\n})();\n</script>\n</body>\n</html>";
}
module.exports = async _0x26c19c => {
  const {
    sock: _0x4ba572,
    msg: _0x4fd636,
    reply: _0x197e86
  } = _0x26c19c;
  try {
    const _0x313d97 = config.botName || defaults.botName || "DIFASI BOT";
    const _0x5a227d = config.prefix || defaults.prefix || ".";
    const _0x460c29 = readCategories();
    const _0x1706c7 = readBotImage();
    const _0x45a9cf = buildHtml(_0x460c29, _0x313d97, _0x5a227d, _0x1706c7);
    await sendHtml(_0x4ba572, _0x4fd636.key, _0x45a9cf, _0x313d97 + " — MENU");
  } catch (_0x5a4978) {
    console.error("[MENU8]", _0x5a4978);
    await _0x197e86("Failed to open menu: " + _0x5a4978.message);
  }
};