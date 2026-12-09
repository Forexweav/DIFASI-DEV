'use strict';

const fs = require("fs");
const path = require("path");
const config = require("../config");
const defaults = require("../defaults");
const {
  sendHtml
} = require("../lib/botHtml");
const CATS_PATH = path.resolve(__dirname, "..", "lib", "menu", "categories.json");
const HUES = [185, 305, 95, 25, 270, 350, 160, 45, 215, 320, 130, 285];
function readCategories() {
  try {
    const _0x5ddf7b = fs.readFileSync(CATS_PATH, "utf8");
    const _0x3cdf4c = JSON.parse(_0x5ddf7b);
    if (!Array.isArray(_0x3cdf4c) || !_0x3cdf4c.length) {
      throw new Error("empty");
    }
    return _0x3cdf4c;
  } catch (_0x4fe52b) {
    console.error("[MENU8] categories.json read failed:", _0x4fe52b.message);
    return [{
      name: "📦 GENERAL",
      commands: ["menu", "help"]
    }];
  }
}
function readBotImage() {
  const _0x26d468 = ["botimage.jpg", "botimage.jpeg", "botimage.png"];
  let _0x460549 = null;
  let _0x41ce5e = "image/jpeg";
  for (const _0x116a0f of _0x26d468) {
    try {
      const _0x7ea6aa = path.resolve(__dirname, "..", "assets", _0x116a0f);
      _0x460549 = fs.readFileSync(_0x7ea6aa);
      if (_0x116a0f.endsWith(".png")) {
        _0x41ce5e = "image/png";
      }
      if (_0x460549.length) {
        break;
      }
    } catch (_0x480749) {}
  }
  if (!_0x460549 || !_0x460549.length) {
    console.error("[MENU8] bot image not found, using fallback");
    const _0x3e22c2 = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><rect fill=\"#0a1428\" width=\"100\" height=\"100\"/><text x=\"50\" y=\"60\" font-size=\"44\" text-anchor=\"middle\" fill=\"#00e5ff\" font-family=\"Arial\" font-weight=\"900\">V</text></svg>";
    return "data:image/svg+xml;base64," + Buffer.from(_0x3e22c2).toString("base64");
  }
  return "data:" + _0x41ce5e + ";base64," + _0x460549.toString("base64");
}
function buildSlides(_0x225c45) {
  return _0x225c45.map((_0x29d7b9, _0x2b867c) => {
    const _0x5ee597 = HUES[_0x2b867c % HUES.length];
    const _0x1c2133 = String(_0x29d7b9.name || "").trim().split(/\s+/);
    const _0x4ec545 = _0x1c2133[0] || "•";
    const _0x1acfc7 = _0x1c2133.slice(1).join(" ") || _0x1c2133[0] || "CATEGORY";
    const _0x1ce08e = Array.isArray(_0x29d7b9.commands) ? _0x29d7b9.commands : [];
    const _0x4401ac = _0x1ce08e.map(_0x2db8ab => "<span class=\"cmd\">" + _0x2db8ab + "</span>").join("");
    const _0x1f7876 = "--accent:hsl(" + _0x5ee597 + ",100%,60%);--accent-dim:hsla(" + _0x5ee597 + ",100%,60%,0.12);--accent-glow:hsla(" + _0x5ee597 + ",100%,60%,0.55);";
    return "<div class=\"slide\" data-hue=\"" + _0x5ee597 + "\" style=\"" + _0x1f7876 + "\"><div class=\"cat-head\"><span class=\"cat-emoji\">" + _0x4ec545 + "</span><span class=\"cat-name\"><span class=\"cat-badge\"></div><div class=\"cmd-grid\">" + _0x1acfc7 + "</span><span class=\"cat-name\"><span class=\"cat-badge\"></div><div class=\"cmd-grid\">" + _0x1ce08e.length + "</span><span class=\"cat-name\"><span class=\"cat-badge\"></div><div class=\"cmd-grid\">" + _0x4401ac + "";
  }).join("");
}
function buildHtml(_0x16b0e1, _0x229e9f, _0x333967, _0x38c793) {
  const _0x27eccf = _0x16b0e1.reduce((_0x2e3d16, _0x58ecd9) => _0x2e3d16 + (_0x58ecd9.commands?.length || 0), 0);
  const _0x1a8703 = _0x16b0e1.length;
  const _0x36a621 = buildSlides(_0x16b0e1);
  return "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover\">\n<style>\n*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}\nhtml,body{position:fixed;inset:0;width:100%;height:100%;overflow:hidden;background:radial-gradient(ellipse at 50% 0%,#0a1428 0%,#05070d 55%,#000 100%);color:#e6f1ff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;touch-action:manipulation}\n\n:root{\n  --accent:#00e5ff;\n  --accent-dim:rgba(0,229,255,0.12);\n  --accent-glow:rgba(0,229,255,0.55);\n  --muted:#64748b;\n}\n\n/* GRID LAYOUT FIXES COLLAPSE */\n.app{\n  position:relative;\n  display:grid;\n  grid-template-rows:auto minmax(0,1fr) auto;\n  width:100%;height:100%;\n  padding:16px 12px 12px;\n}\n.app::before{\n  content:'';position:absolute;inset:0;pointer-events:none;\n  background-image:\n    linear-gradient(rgba(0,229,255,.05) 1px,transparent 1px),\n    linear-gradient(90deg,rgba(0,229,255,.05) 1px,transparent 1px);\n  background-size:32px 32px;\n  -webkit-mask:radial-gradient(ellipse at 50% 28%,black 30%,transparent 78%);\n          mask:radial-gradient(ellipse at 50% 28%,black 30%,transparent 78%);\n}\n\n/* ---------- HEADER ---------- */\n.header{display:flex;flex-direction:column;align-items:center;gap:6px;margin-bottom:12px;position:relative;z-index:2}\n.avatar-wrap{position:relative;width:72px;height:72px;display:flex;align-items:center;justify-content:center}\n\n.radar{\n  position:absolute;top:50%;left:50%;\n  width:104px;height:104px;margin:-52px 0 0 -52px;\n  border-radius:50%;pointer-events:none;\n  background:conic-gradient(from 0deg,transparent 0deg,var(--accent) 90deg,transparent 90deg);\n  animation:spin 3s linear infinite;opacity:.75;\n}\n.avatar-wrap::before,.avatar-wrap::after{\n  content:'';position:absolute;top:50%;left:50%;border-radius:50%;\n  border:1px solid var(--accent);pointer-events:none;\n}\n.avatar-wrap::before{width:88px;height:88px;margin:-44px 0 0 -44px;opacity:.25}\n.avatar-wrap::after {width:104px;height:104px;margin:-52px 0 0 -52px;opacity:.15}\n\n.avatar{\n  position:relative;z-index:1;width:72px;height:72px;border-radius:50%;\n  object-fit:cover;border:2px solid var(--accent);\n  animation:breathe 3s ease-in-out infinite;\n}\n\n@keyframes spin{to{transform:rotate(360deg)}}\n@keyframes breathe{\n  0%,100%{box-shadow:0 0 16px var(--accent-glow),inset 0 0 16px var(--accent-glow);transform:scale(1)}\n  50%{box-shadow:0 0 28px var(--accent-glow),0 0 44px var(--accent-glow),inset 0 0 24px var(--accent-glow);transform:scale(1.03)}\n}\n\n.bot-name{\n  font-size:20px;font-weight:900;letter-spacing:3px;text-transform:uppercase;\n  background:linear-gradient(90deg,var(--accent) 0%,#ffffff 50%,var(--accent) 100%);\n  background-size:200% 100%;\n  -webkit-background-clip:text;background-clip:text;color:transparent;\n  animation:shine 4s linear infinite;margin-top:2px;\n}\n@keyframes shine{to{background-position:200% 0}}\n\n.bot-meta{font-size:9px;letter-spacing:2px;color:var(--muted);text-transform:uppercase;font-weight:700;margin-top:2px}\n.bot-meta b{color:var(--accent);text-shadow:0 0 8px var(--accent-glow);font-weight:900}\n\n/* ---------- CAROUSEL ---------- */\n.carousel{\n  display:flex;\n  overflow-x:auto;overflow-y:hidden;\n  scroll-snap-type:x mandatory;\n  -webkit-overflow-scrolling:touch;\n  scrollbar-width:none;\n  margin:0 -4px;\n  height:100%;min-height:0;\n}\n.carousel::-webkit-scrollbar{display:none}\n\n.slide{\n  flex:0 0 100%;scroll-snap-align:start;\n  padding:16px;border-radius:18px;\n  margin:0 4px;\n  border:1.5px solid var(--accent);\n  background:linear-gradient(180deg,var(--accent-dim) 0%,rgba(5,7,13,.9) 60%);\n  display:flex;flex-direction:column;\n  height:100%;box-sizing:border-box;\n  animation:slideBreathe 4s ease-in-out infinite;\n  position:relative;overflow:hidden;\n}\n.slide::before{\n  content:'';position:absolute;top:-1px;left:20%;right:20%;height:1px;\n  background:var(--accent);box-shadow:0 0 12px var(--accent-glow);\n  animation:beamSlide 3s ease-in-out infinite;\n}\n@keyframes slideBreathe{\n  0%,100%{box-shadow:0 0 16px var(--accent-glow),inset 0 0 16px var(--accent-dim)}\n  50%    {box-shadow:0 0 30px var(--accent-glow),0 0 48px var(--accent-glow),inset 0 0 22px var(--accent-dim)}\n}\n@keyframes beamSlide{\n  0%,100%{left:20%;right:20%;opacity:.4}\n  50%    {left:8%;right:8%;opacity:1}\n}\n\n.cat-head{display:flex;align-items:center;gap:10px;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid var(--accent-dim)}\n.cat-emoji{font-size:22px;filter:drop-shadow(0 0 6px var(--accent))}\n.cat-name{\n  flex:1;font-size:14px;font-weight:900;letter-spacing:2px;\n  text-transform:uppercase;color:var(--accent);\n  text-shadow:0 0 10px var(--accent-glow);\n  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;\n}\n.cat-badge{\n  padding:3px 10px;border-radius:12px;\n  background:var(--accent-dim);border:1px solid var(--accent);\n  color:var(--accent);font-size:10px;font-weight:900;\n  text-shadow:0 0 6px var(--accent-glow);\n}\n\n.cmd-grid{\n  flex:1;overflow-y:auto;overflow-x:hidden;\n  display:flex;flex-wrap:wrap;gap:5px;align-content:flex-start;\n  padding-right:4px;\n  scrollbar-width:thin;scrollbar-color:var(--accent) transparent;\n}\n.cmd-grid::-webkit-scrollbar{width:3px}\n.cmd-grid::-webkit-scrollbar-thumb{background:var(--accent);border-radius:3px}\n\n.cmd{\n  padding:5px 9px;border-radius:8px;\n  background:rgba(255,255,255,.03);\n  border:1px solid rgba(255,255,255,.07);\n  color:#cbd5e1;\n  font-size:10px;font-weight:600;\n  font-family:'Courier New',monospace;letter-spacing:.5px;\n  transition:all .2s;\n}\n.cmd:active{background:var(--accent-dim);border-color:var(--accent);color:var(--accent)}\n\n/* ---------- NAV ---------- */\n.nav{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 4px 4px;position:relative;z-index:2}\n.nav-btn{\n  width:46px;height:46px;border-radius:50%;flex-shrink:0;\n  background:rgba(255,255,255,.04);\n  border:1.5px solid var(--accent);\n  color:var(--accent);font-size:22px;font-weight:900;\n  display:flex;align-items:center;justify-content:center;\n  cursor:pointer;transition:all .2s;\n  box-shadow:0 0 14px var(--accent-glow);\n  text-shadow:0 0 10px var(--accent-glow);\n}\n.nav-btn:active{transform:scale(.9);box-shadow:0 0 22px var(--accent-glow)}\n.nav-btn:disabled{opacity:.28;box-shadow:none}\n\n.counter{flex:1;text-align:center;font-size:13px;letter-spacing:1.5px;color:var(--muted);font-weight:700}\n.counter b{color:var(--accent);font-size:17px;text-shadow:0 0 10px var(--accent-glow);font-weight:900}\n.counter span{opacity:.6;margin:0 4px}\n\n/* ---------- PROGRESS ---------- */\n.progress{height:2px;background:rgba(255,255,255,.06);border-radius:2px;overflow:hidden;margin:6px 4px 0}\n.progress-bar{\n  height:100%;width:0%;\n  background:linear-gradient(90deg,var(--accent),#fff);\n  box-shadow:0 0 10px var(--accent-glow);\n  transition:width .3s ease;\n}\n</style>\n</head>\n<body>\n<div class=\"app\">\n  <header class=\"header\">\n    <div class=\"avatar-wrap\">\n      <div class=\"radar\"></div>\n      <img class=\"avatar\" src=\"" + _0x38c793 + "\" alt=\"\">\n    </div>\n    <h1 class=\"bot-name\">" + _0x229e9f + "</h1>\n    <p class=\"bot-meta\"><b>" + _0x1a8703 + "</b> CATEGORIES &middot; <b>" + _0x27eccf + "</b> COMMANDS &middot; PREFIX <b>" + _0x333967.toUpperCase() + "</b></p>\n  </header>\n\n  <div class=\"carousel\" id=\"carousel\">" + _0x36a621 + "</div>\n\n  <div class=\"nav\">\n    <button class=\"nav-btn\" id=\"prev\" aria-label=\"previous\">&#8249;</button>\n    <div class=\"counter\"><b id=\"cur\">1</b><span>/</span>" + _0x1a8703 + "</div>\n    <button class=\"nav-btn\" id=\"next\" aria-label=\"next\">&#8250;</button>\n  </div>\n  <div class=\"progress\"><div class=\"progress-bar\" id=\"bar\"></div></div>\n</div>\n\n<script>\n(function(){\n  var root      = document.documentElement;\n  var carousel  = document.getElementById('carousel');\n  var slides    = Array.prototype.slice.call(document.querySelectorAll('.slide'));\n  var prevBtn   = document.getElementById('prev');\n  var nextBtn   = document.getElementById('next');\n  var curEl     = document.getElementById('cur');\n  var barEl     = document.getElementById('bar');\n  var total     = slides.length;\n  var active    = 0;\n\n  function applyAccent(hue){\n    root.style.setProperty('--accent',      'hsl(' + hue + ',100%,60%)');\n    root.style.setProperty('--accent-dim',  'hsla(' + hue + ',100%,60%,0.12)');\n    root.style.setProperty('--accent-glow', 'hsla(' + hue + ',100%,60%,0.55)');\n  }\n\n  function slideOffset(i){\n    return slides[i].offsetLeft - slides[0].offsetLeft;\n  }\n\n  function updateActive(i){\n    if (i < 0) i = 0;\n    if (i > total - 1) i = total - 1;\n    active = i;\n    curEl.textContent = i + 1;\n    prevBtn.disabled  = (i === 0);\n    nextBtn.disabled  = (i === total - 1);\n    barEl.style.width = ((i + 1) / total * 100) + '%';\n    var hue = parseInt(slides[i].dataset.hue || '185', 10);\n    applyAccent(hue);\n  }\n\n  function goTo(i){\n    if (i < 0) i = 0;\n    if (i > total - 1) i = total - 1;\n    carousel.scrollTo({ left: slideOffset(i), behavior: 'smooth' });\n  }\n\n  carousel.addEventListener('scroll', function(){\n    var best = 0, bestDist = Infinity;\n    for (var k = 0; k < total; k++){\n      var d = Math.abs(slideOffset(k) - carousel.scrollLeft);\n      if (d < bestDist){ bestDist = d; best = k; }\n    }\n    if (best !== active) updateActive(best);\n  }, { passive: true });\n\n  prevBtn.addEventListener('click', function(){ goTo(active - 1); });\n  nextBtn.addEventListener('click', function(){ goTo(active + 1); });\n\n  window.addEventListener('resize', function(){\n    carousel.scrollTo({ left: slideOffset(active), behavior: 'auto' });\n  });\n\n  window.addEventListener('keydown', function(e){\n    if (e.key === 'ArrowLeft')  { goTo(active - 1); e.preventDefault(); }\n    if (e.key === 'ArrowRight') { goTo(active + 1); e.preventDefault(); }\n  });\n\n  // Delay slightly so the WebView correctly calculates slide widths\n  setTimeout(function(){\n    updateActive(0);\n    goTo(0);\n  }, 100);\n})();\n</script>\n</body>\n</html>";
}
module.exports = async _0x2dd96a => {
  const {
    sock: _0x26cbd2,
    msg: _0x37d2d9,
    reply: _0x3ee4b0
  } = _0x2dd96a;
  try {
    const _0x19c4b8 = config.botName || defaults.botName || "DIFASI BOT";
    let _0x39793 = config.prefix || defaults.prefix || ".";
    if (!_0x39793 || _0x39793 === "NONE") {
      _0x39793 = "NONE";
    }
    const _0x49dff6 = readCategories();
    const _0x5d9bc0 = readBotImage();
    const _0xb4ccdd = buildHtml(_0x49dff6, _0x19c4b8, _0x39793, _0x5d9bc0);
    await sendHtml(_0x26cbd2, _0x37d2d9.key, _0xb4ccdd, _0x19c4b8 + " — MENU");
  } catch (_0x2d5b5b) {
    console.error("[MENU8]", _0x2d5b5b);
    await _0x3ee4b0("Failed to open menu: " + _0x2d5b5b.message);
  }
};