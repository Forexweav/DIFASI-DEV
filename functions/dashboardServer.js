const express = require("express");
const path = require("path");
const fs = require("fs");
const axios = require("axios");
const tokenStore = require("./tokenStore");
const activeSockets = require("./activeSockets");
const pairingSessions = require("./pairingSessionStore");
const PAIR_SITE = "https://vanguardmdpair.onrender.com";
function createDashboardServer({
  manager: _0x4932a0
}) {
  const _0x56f4f2 = express();
  _0x56f4f2.use(express.json());
  _0x56f4f2.use(express.static(path.join(__dirname, "dashboard")));
  _0x56f4f2.post("/check", (_0x2c0f20, _0x2202dc) => {
    const {
      token: _0x4b9523
    } = _0x2c0f20.body;
    if (!_0x4b9523) {
      return _0x2202dc.status(400).json({
        error: "Token required"
      });
    }
    const _0x2ddd46 = tokenStore.getToken(_0x4b9523);
    if (!_0x2ddd46) {
      return _0x2202dc.json({
        status: "NOT_FOUND",
        message: "Token doesn't exist. Contact master or cross-check and try again."
      });
    }
    return _0x2202dc.json({
      status: _0x2ddd46.status,
      botId: _0x2ddd46.botId,
      kind: _0x2ddd46.botId === "master" ? "master" : "sub",
      phone: _0x2ddd46.phone,
      panel_id: tokenStore.getPanelId(),
      dashboard_url: tokenStore.getPublicUrl()
    });
  });
  _0x56f4f2.post("/pair", async (_0x1e1233, _0x2c7c52) => {
    const {
      token: _0x1094be,
      phone: _0x1be4a8
    } = _0x1e1233.body;
    if (!_0x1094be || !_0x1be4a8) {
      return _0x2c7c52.status(400).json({
        error: "Token and phone required"
      });
    }
    const _0x3d88c7 = tokenStore.getToken(_0x1094be);
    if (!_0x3d88c7) {
      return _0x2c7c52.status(404).json({
        error: "Token doesn't exist"
      });
    }
    const _0x6e14cc = String(_0x1be4a8).replace(/[^0-9]/g, "");
    if (!_0x6e14cc || _0x6e14cc.length < 9) {
      return _0x2c7c52.status(400).json({
        error: "Invalid phone number"
      });
    }
    try {
      const {
        data: _0x704941
      } = await axios.post(PAIR_SITE + "/generate-max", {
        phone: _0x6e14cc
      }, {
        timeout: 10000
      });
      if (!_0x704941.success || typeof _0x704941.sessionId !== "string" || !_0x704941.sessionId) {
        throw new Error("Pairing site rejected request");
      }
      pairingSessions.register(_0x704941.sessionId, _0x1094be, _0x3d88c7.botId);
      return _0x2c7c52.json({
        success: true,
        sessionId: _0x704941.sessionId,
        botId: _0x3d88c7.botId
      });
    } catch (_0x1c7677) {
      return _0x2c7c52.status(502).json({
        error: "Pairing service unavailable"
      });
    }
  });
  _0x56f4f2.post("/pair-qr", async (_0x40cfea, _0x31e39a) => {
    const {
      token: _0x1dbeb7
    } = _0x40cfea.body;
    if (!_0x1dbeb7) {
      return _0x31e39a.status(400).json({
        error: "Token required"
      });
    }
    const _0x1c836a = tokenStore.getToken(_0x1dbeb7);
    if (!_0x1c836a) {
      return _0x31e39a.status(404).json({
        error: "Token doesn't exist"
      });
    }
    try {
      const {
        data: _0x46e978
      } = await axios.post(PAIR_SITE + "/generate-qr-max", {}, {
        timeout: 10000
      });
      if (!_0x46e978.success || typeof _0x46e978.sessionId !== "string" || !_0x46e978.sessionId) {
        throw new Error("Pairing site rejected request");
      }
      pairingSessions.register(_0x46e978.sessionId, _0x1dbeb7, _0x1c836a.botId);
      return _0x31e39a.json({
        success: true,
        sessionId: _0x46e978.sessionId,
        botId: _0x1c836a.botId
      });
    } catch (_0x71c1) {
      return _0x31e39a.status(502).json({
        error: "Pairing service unavailable"
      });
    }
  });
  _0x56f4f2.get("/code/:sessionId", async (_0x38ad8c, _0x2d0578) => {
    const _0xcodeToken = _0x38ad8c.get("x-difasi-token");
    const _0xcodeSession = pairingSessions.get(_0x38ad8c.params.sessionId, _0xcodeToken);
    const _0xcodeOwner = _0xcodeToken && tokenStore.getToken(_0xcodeToken);
    if (!_0xcodeSession || !_0xcodeOwner || _0xcodeOwner.botId !== _0xcodeSession.botId) {
      return _0x2d0578.status(403).json({ error: "Invalid or expired pairing session" });
    }
    try {
      const {
        data: _0x1bed29
      } = await axios.get(PAIR_SITE + "/getcode/" + _0x38ad8c.params.sessionId, {
        timeout: 8000
      });
      return _0x2d0578.json(_0x1bed29);
    } catch (_0x3ffaeb) {
      return _0x2d0578.status(502).json({
        error: "Pairing service unavailable"
      });
    }
  });
  _0x56f4f2.get("/qr/:sessionId", async (_0x33048e, _0x4cab07) => {
    const _0xqrToken = _0x33048e.get("x-difasi-token");
    const _0xqrSession = pairingSessions.get(_0x33048e.params.sessionId, _0xqrToken);
    const _0xqrOwner = _0xqrToken && tokenStore.getToken(_0xqrToken);
    if (!_0xqrSession || !_0xqrOwner || _0xqrOwner.botId !== _0xqrSession.botId) {
      return _0x4cab07.status(403).json({ error: "Invalid or expired pairing session" });
    }
    try {
      const {
        data: _0x37abb1
      } = await axios.get(PAIR_SITE + "/getqr/" + _0x33048e.params.sessionId, {
        timeout: 8000
      });
      return _0x4cab07.json(_0x37abb1);
    } catch (_0x5a10ac) {
      return _0x4cab07.status(502).json({
        error: "Pairing service unavailable"
      });
    }
  });
  _0x56f4f2.post("/finish", async (_0x5d6e75, _0x17757d) => {
    const {
      token: _0x13fb3b,
      sessionId: _0x213287,
      phone: _0x5311ae
    } = _0x5d6e75.body;
    if (!_0x13fb3b || !_0x213287) {
      return _0x17757d.status(400).json({
        error: "Missing fields"
      });
    }
    const _0x1e70e2 = tokenStore.getToken(_0x13fb3b);
    if (!_0x1e70e2) {
      return _0x17757d.status(404).json({
        error: "Token does not exist"
      });
    }
    const _0xpairingSession = pairingSessions.claim(_0x213287, _0x13fb3b, _0x1e70e2.botId);
    if (!_0xpairingSession) {
      return _0x17757d.status(403).json({ error: "Invalid, expired, or already-finished pairing session" });
    }
    const _0x375d42 = _0x5311ae ? String(_0x5311ae).replace(/[^0-9]/g, "") : null;
    const _0x203494 = _0x1e70e2.botId === "master";
    const _0x329b0c = _0x203494 ? path.join(__dirname, "..", "session") : path.join(_0x4932a0.sessionsDir, _0x1e70e2.botId);
    (async () => {
      const _0x1e1d00 = Date.now();
      const _0x548796 = 180000;
      while (Date.now() - _0x1e1d00 < _0x548796) {
        await new Promise(_0x38dad0 => setTimeout(_0x38dad0, 4000));
        try {
          const {
            data: _0xb418ad
          } = await axios.get(PAIR_SITE + "/getcreds/" + _0x213287, {
            timeout: 8000
          });
          if (!_0xb418ad?.success || !_0xb418ad.creds) {
            continue;
          }
          const _0x2b6237 = JSON.parse(Buffer.from(_0xb418ad.creds, "base64").toString("utf8"));
          const _0x43b2bc = _0x2b6237?.me?.id ? _0x2b6237.me.id.split(":")[0].split("@")[0] : null;
          const _0x27d1df = _0x375d42 || _0x43b2bc;
          if (_0x203494) {
            try {
              const _0x3cafa3 = require("./masterSession");
              if (typeof _0x3cafa3.beginReplace === "function") {
                _0x3cafa3.beginReplace();
              }
            } catch (_0x377356) {}
            await activeSockets.shutdown("master", {
              logout: true
            });
            await new Promise(_0x66794e => setTimeout(_0x66794e, 2000));
            try {
              const _0xc86c06 = require("./masterSession");
              if (typeof _0xc86c06.endReplace === "function") {
                _0xc86c06.endReplace();
              }
            } catch (_0xcc1ebf) {}
          } else if (_0x4932a0.bots.has(_0x1e70e2.botId)) {
            try {
              await _0x4932a0.logoutBot(_0x1e70e2.botId);
            } catch (_0x52f663) {}
          } else {
            await activeSockets.shutdown(_0x1e70e2.botId, {
              logout: true
            });
            try {
              fs.rmSync(_0x329b0c, {
                recursive: true,
                force: true
              });
            } catch (_0xe1d4a5) {}
          }
          try {
            fs.rmSync(_0x329b0c, {
              recursive: true,
              force: true
            });
          } catch (_0x599ba2) {}
          fs.mkdirSync(_0x329b0c, {
            recursive: true
          });
          fs.writeFileSync(path.join(_0x329b0c, "creds.json"), JSON.stringify(_0x2b6237, null, 2));
          pairingSessions.remove(_0x213287);
          if (_0x27d1df) {
            tokenStore.linkPhone(_0x13fb3b, _0x27d1df);
          }
          try {
            tokenStore.setStatus(_0x13fb3b, "PAIRING");
          } catch (_0x304774) {}
          await new Promise(_0x58b83d => setTimeout(_0x58b83d, 1000));
          if (_0x203494) {
            try {
              const {
                restartMasterAfterPair: _0x40b110
              } = require("./masterSession");
              await _0x40b110(_0x4932a0.commands, _0x4932a0);
            } catch (_0x4ee22e) {
              console.error("Master restart error:", _0x4ee22e.message);
            }
          } else {
            try {
              await _0x4932a0.startExistingBot(_0x1e70e2.botId);
            } catch (_0x2bd48d) {}
          }
          return;
        } catch (_0x577803) {}
      }
      pairingSessions.remove(_0x213287);
      try {
        tokenStore.setStatus(_0x13fb3b, "LOGGEDOUT");
      } catch (_0x570e23) {}
    })();
    return _0x17757d.json({
      success: true
    });
  });
  return _0x56f4f2;
}
function startDashboardServer({
  manager: _0x2a23d2,
  port: _0x584692
}) {
  const _0x30fdba = createDashboardServer({
    manager: _0x2a23d2
  });
  const _0x5df46f = _0x584692 || process.env.SERVER_PORT || process.env.PORT || 3000;
  _0x30fdba.listen(_0x5df46f, () => {
    console.log("🌐 Dashboard: " + tokenStore.getPublicUrl());
  });
}
module.exports = {
  startDashboardServer: startDashboardServer
};