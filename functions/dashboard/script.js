let currentToken = "";
let codePoller = null;
let currentSessionId = "";
let currentPhone = "";
let currentPairMode = "phone";
let qrPoller = null;
let lastQrVersion = -1;
let finishFired = false;
const _locks = Object.create(null);
async function withBusy(_0x46b4c0, _0x5b6d32, _0x399ab0) {
  if (_locks[_0x46b4c0]) {
    return;
  }
  _locks[_0x46b4c0] = true;
  const _0xed114f = document.getElementById(_0x46b4c0);
  const _0xe6c1c5 = _0xed114f ? _0xed114f.innerHTML : null;
  if (_0xed114f) {
    _0xed114f.classList.add("btn-busy");
    _0xed114f.disabled = true;
    if (_0x5b6d32) {
      _0xed114f.innerHTML = _0x5b6d32;
    }
  }
  try {
    return await _0x399ab0();
  } finally {
    _locks[_0x46b4c0] = false;
    if (_0xed114f) {
      _0xed114f.classList.remove("btn-busy");
      _0xed114f.disabled = false;
      if (_0xe6c1c5 != null) {
        _0xed114f.innerHTML = _0xe6c1c5;
      }
    }
  }
}
async function checkToken() {
  return withBusy("checkBtn", "🔍 Checking…", async () => {
    const _0x67668c = document.getElementById("token").value.trim();
    if (!_0x67668c) {
      showStatus("Please enter your token", "error");
      return;
    }
    currentToken = _0x67668c;
    resetPairUi();
    hideStatus();
    try {
      const _0x5346c3 = await fetch("/check", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          token: _0x67668c
        })
      });
      const _0x48ac66 = await _0x5346c3.json();
      if (_0x48ac66.status === "NOT_FOUND") {
        showStatus(_0x48ac66.message || "Token doesn't exist. Contact master or cross-check and try again.", "error");
        return;
      }
      if (_0x48ac66.status === "LIVE") {
        showStatus("✅ Bot is LIVE\nBot ID: " + _0x48ac66.botId + "\nIf you want to re-pair, continue below.", "success");
        showPairSection();
      } else if (_0x48ac66.status === "LOGGEDOUT") {
        showStatus("⚠️ Bot is logged out\nBot ID: " + _0x48ac66.botId + "\nPair to bring it back online.", "info");
        showPairSection();
      } else {
        showStatus("Status: " + _0x48ac66.status, "info");
        showPairSection();
      }
    } catch (_0x348910) {
      showStatus("Server error: " + _0x348910.message, "error");
    }
  });
}
function setPairMode(_0x4d883c) {
  if (_0x4d883c === currentPairMode) {
    return;
  }
  currentPairMode = _0x4d883c;
  document.getElementById("togglePhone").classList.toggle("active", _0x4d883c === "phone");
  document.getElementById("toggleQr").classList.toggle("active", _0x4d883c === "qr");
  document.getElementById("phoneBlock").classList.toggle("hidden", _0x4d883c !== "phone");
  document.getElementById("qrBlock").classList.toggle("hidden", _0x4d883c !== "qr");
  resetPairUi();
}
async function requestPair() {
  return withBusy("pairBtn", "🔑 Requesting…", async () => {
    const _0x4d6023 = document.getElementById("phone").value.trim();
    if (!_0x4d6023 || _0x4d6023.length < 9) {
      showStatus("Please enter a valid phone number", "error");
      return;
    }
    currentPhone = _0x4d6023;
    finishFired = false;
    hideStatus();
    document.getElementById("pairResult").innerHTML = "";
    try {
      const _0x3ec29b = await fetch("/pair", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          token: currentToken,
          phone: _0x4d6023
        })
      });
      const _0x5e6168 = await _0x3ec29b.json();
      if (_0x5e6168.success) {
        currentSessionId = _0x5e6168.sessionId;
        pollForCode();
      } else {
        showStatus(_0x5e6168.error || "Pairing failed", "error");
      }
    } catch (_0x750e03) {
      showStatus("Server error: " + _0x750e03.message, "error");
    }
  });
}
function pollForCode() {
  if (codePoller) clearInterval(codePoller);
  const _0x2163bc = document.getElementById("pairResult");
  _0x2163bc.innerHTML = "<p style=\"color:#555\"><span class=\"inline-spinner\"></span>Waiting for code…</p>";
  let _0xf2b90 = false;
  const _0x41471c = setInterval(async () => {
    if (_0xf2b90) {
      return;
    }
    try {
      const _0x5b6e86 = await fetch("/code/" + encodeURIComponent(currentSessionId), { headers: { "x-difasi-token": currentToken } });
      const _0x1b6892 = await _0x5b6e86.json();
      if (_0x1b6892.code) {
        _0xf2b90 = true;
        clearInterval(_0x41471c);
        _0x2163bc.innerHTML = "\n          <div class=\"code-box\" id=\"pairCodeValue\">" + escapeHtml(_0x1b6892.code) + "</div>\n          <button class=\"copy-btn\" id=\"copyPairBtn\" type=\"button\">📋 Copy Code</button>\n          <div class=\"hint\">Paste this in WhatsApp → Linked Devices → Link with phone number</div>\n        ";
        const _0x23b282 = document.getElementById("copyPairBtn");
        const _0x9544d = document.getElementById("pairCodeValue");
        if (_0x23b282 && _0x9544d) {
          const _0x115711 = _0x9544d.textContent.trim();
          _0x23b282.addEventListener("click", () => copyText(_0x115711, _0x23b282));
        }
        fireFinish(currentPhone);
      } else if (_0x1b6892.status === "already_paired") {
        _0xf2b90 = true;
        clearInterval(_0x41471c);
        _0x2163bc.innerHTML = "<p style=\"color:#15803d\">WhatsApp paired. Starting DIFASI…</p>";
        fireFinish(currentPhone);
      } else if (_0x1b6892.error) {
        _0xf2b90 = true;
        clearInterval(_0x41471c);
        _0x2163bc.innerHTML = "<p style=\"color:#b91c1c\">" + escapeHtml(_0x1b6892.error) + "</p>";
      }
    } catch (_0x5523ea) {}
  }, 3000);
  codePoller = _0x41471c;
}
async function requestPairQr() {
  return withBusy("qrGenBtn", "📱 Generating…", async () => {
    finishFired = false;
    lastQrVersion = -1;
    hideStatus();
    document.getElementById("qrBox").classList.add("hidden");
    try {
      const _0x13a9c8 = await fetch("/pair-qr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          token: currentToken
        })
      });
      const _0x5e7484 = await _0x13a9c8.json();
      if (_0x5e7484.success) {
        currentSessionId = _0x5e7484.sessionId;
        if (qrPoller) {
          clearInterval(qrPoller);
        }
        qrPoller = setInterval(pollQr, 2000);
        pollQr();
      } else {
        showStatus(_0x5e7484.error || "QR pairing failed", "error");
      }
    } catch (_0x4a36b6) {
      showStatus("Server error: " + _0x4a36b6.message, "error");
    }
  });
}
async function pollQr() {
  if (!currentSessionId) {
    return;
  }
  try {
    const _0x4d0703 = await fetch("/qr/" + encodeURIComponent(currentSessionId), { headers: { "x-difasi-token": currentToken } });
    if (_0x4d0703.status === 202) {
      return;
    }
    const _0x29d647 = await _0x4d0703.json();
    if (_0x29d647.status === "already_paired") {
      clearInterval(qrPoller);
      qrPoller = null;
      document.getElementById("qrBox").classList.add("hidden");
      showStatus("✅ Paired successfully. Bot is starting...", "success");
      if (!finishFired) {
        fireFinish(null);
      }
      return;
    }
    if (_0x29d647.qr && _0x29d647.qrVersion !== lastQrVersion) {
      lastQrVersion = _0x29d647.qrVersion;
      document.getElementById("qrImage").src = _0x29d647.qr;
      document.getElementById("qrBox").classList.remove("hidden");
    }
    if (_0x29d647.error) {
      clearInterval(qrPoller);
      qrPoller = null;
      showStatus(_0x29d647.error, "error");
    }
  } catch (_0x8255ee) {}
}
function fireFinish(_0x364f5f) {
  if (finishFired) {
    return;
  }
  finishFired = true;
  fetch("/finish", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      token: currentToken,
      sessionId: currentSessionId,
      phone: _0x364f5f || null
    })
  }).then(async response => {
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "Pairing could not be completed");
    showStatus("✅ DIFASI paired and started successfully.", "success");
  }).catch(error => {
    showStatus("Pairing failed: " + error.message, "error");
  });
}
function resetPairUi() {
  if (codePoller) {
    clearInterval(codePoller);
    codePoller = null;
  }
  if (qrPoller) {
    clearInterval(qrPoller);
    qrPoller = null;
  }
  lastQrVersion = -1;
  finishFired = false;
  currentSessionId = "";
  currentPhone = "";
  const _0x21db78 = document.getElementById("pairResult");
  if (_0x21db78) {
    _0x21db78.innerHTML = "";
  }
  const _0x2b000b = document.getElementById("qrBox");
  if (_0x2b000b) {
    _0x2b000b.classList.add("hidden");
  }
  const _0x3876ec = document.getElementById("qrImage");
  if (_0x3876ec) {
    _0x3876ec.src = "";
  }
}
async function copyText(_0x6a7513, _0x58f5e7) {
  const _0x3ff654 = _0x58f5e7.textContent;
  const _0x2f5077 = () => {
    _0x58f5e7.classList.remove("vg-copied", "vg-failed");
    _0x58f5e7.textContent = _0x3ff654;
  };
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(_0x6a7513);
    } else {
      const _0x4994da = document.createElement("textarea");
      _0x4994da.value = _0x6a7513;
      _0x4994da.setAttribute("readonly", "");
      _0x4994da.style.position = "fixed";
      _0x4994da.style.top = "0";
      _0x4994da.style.left = "-9999px";
      document.body.appendChild(_0x4994da);
      _0x4994da.select();
      _0x4994da.setSelectionRange(0, _0x6a7513.length);
      const _0x408633 = document.execCommand("copy");
      document.body.removeChild(_0x4994da);
      if (!_0x408633) {
        throw new Error("execCommand copy returned false");
      }
    }
    _0x58f5e7.classList.add("vg-copied");
    _0x58f5e7.textContent = "✅ Copied!";
    setTimeout(_0x2f5077, 1800);
  } catch (_0xd9f0f1) {
    console.warn("Copy failed:", _0xd9f0f1);
    _0x58f5e7.classList.add("vg-failed");
    _0x58f5e7.textContent = "❌ Copy failed";
    setTimeout(_0x2f5077, 2200);
  }
}
function showStatus(_0x2993bc, _0x4405d5) {
  const _0x48db37 = document.getElementById("statusMessage");
  _0x48db37.innerHTML = String(_0x2993bc).replace(/\n/g, "<br>");
  _0x48db37.className = "status " + _0x4405d5;
  _0x48db37.classList.remove("hidden");
}
function hideStatus() {
  document.getElementById("statusMessage").classList.add("hidden");
}
function showPairSection() {
  document.getElementById("pairSection").classList.remove("hidden");
}
function escapeHtml(_0x3d5be0) {
  return String(_0x3d5be0).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}