const express = require("express");
const path = require("path");
const fs = require("fs");
const tokenStore = require("./tokenStore");
const activeSockets = require("./activeSockets");
const pairingSessions = require("./localPairingManager");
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
  _0x56f4f2.post("/pair", async (req, res) => {
    const { token, phone } = req.body || {};
    if (!token || !phone) return res.status(400).json({ error: "Token and phone required" });
    const owner = tokenStore.getToken(token);
    if (!owner) return res.status(404).json({ error: "Token doesn't exist" });
    try {
      return res.json(await pairingSessions.createPairingSession({
        token, botId: owner.botId, phone, mode: "phone"
      }));
    } catch (error) {
      return res.status(400).json({ error: error.message || "Could not start local pairing" });
    }
  });
  _0x56f4f2.post("/pair-qr", async (req, res) => {
    const { token } = req.body || {};
    if (!token) return res.status(400).json({ error: "Token required" });
    const owner = tokenStore.getToken(token);
    if (!owner) return res.status(404).json({ error: "Token doesn't exist" });
    try {
      return res.json(await pairingSessions.createPairingSession({
        token, botId: owner.botId, mode: "qr"
      }));
    } catch (error) {
      return res.status(502).json({ error: error.message || "Could not start local QR pairing" });
    }
  });
  _0x56f4f2.get("/code/:sessionId", async (req, res) => {
    const session = pairingSessions.getSession(req.params.sessionId, req.get("x-difasi-token"));
    const owner = req.get("x-difasi-token") && tokenStore.getToken(req.get("x-difasi-token"));
    if (!session || !owner || owner.botId !== session.botId || session.mode !== "phone") {
      return res.status(403).json({ error: "Invalid or expired pairing session" });
    }
    return res.json(await pairingSessions.readStatus(session));
  });
  _0x56f4f2.get("/qr/:sessionId", async (req, res) => {
    const session = pairingSessions.getSession(req.params.sessionId, req.get("x-difasi-token"));
    const owner = req.get("x-difasi-token") && tokenStore.getToken(req.get("x-difasi-token"));
    if (!session || !owner || owner.botId !== session.botId || session.mode !== "qr") {
      return res.status(403).json({ error: "Invalid or expired pairing session" });
    }
    return res.json(await pairingSessions.readStatus(session));
  });
  _0x56f4f2.post("/finish", async (req, res) => {
    const { token, sessionId } = req.body || {};
    if (!token || !sessionId) return res.status(400).json({ error: "Missing fields" });
    const owner = tokenStore.getToken(token);
    if (!owner) return res.status(404).json({ error: "Token does not exist" });
    const session = pairingSessions.getSession(sessionId, token);
    if (!session || session.botId !== owner.botId) {
      return res.status(403).json({ error: "Invalid or expired pairing session" });
    }
    try {
      const result = await pairingSessions.installSession(session, {
        manager: _0x4932a0,
        commands: _0x4932a0.commands,
        tokenStore,
        activeSockets
      });
      pairingSessions.remove(sessionId);
      return res.json(result);
    } catch (error) {
      pairingSessions.remove(sessionId);
      try { tokenStore.setStatus(token, "LOGGEDOUT"); } catch {}
      return res.status(409).json({ error: error.message || "Pairing could not be completed" });
    }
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