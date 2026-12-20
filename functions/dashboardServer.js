const express = require("express");
const path = require("path");
const tokenStore = require("./tokenStore");
const pairing = require("./directPairing");

function createDashboardServer({ manager }) {
  const app = express();
  app.use(express.json({ limit: "32kb" }));
  app.use(express.static(path.join(__dirname, "dashboard")));

  app.post("/check", (req, res) => {
    const token = String(req.body?.token || "").trim();
    if (!token) return res.status(400).json({ status: "NOT_FOUND", message: "Token required" });
    const record = tokenStore.getToken(token);
    if (!record) return res.json({ status: "NOT_FOUND", message: "Token doesn't exist. Contact master or cross-check and try again." });
    return res.json({ status: record.status, botId: record.botId, kind: record.botId === "master" ? "master" : "sub", phone: record.phone, panel_id: tokenStore.getPanelId(), dashboard_url: tokenStore.getPublicUrl() });
  });

  const startPair = async (req, res, withCode) => {
    const token = String(req.body?.token || "").trim();
    const phone = String(req.body?.phone || "").replace(/[^0-9]/g, "");
    if (!token) return res.status(400).json({ error: "Token required" });
    if (withCode && (phone.length < 9 || phone.length > 15)) return res.status(400).json({ error: "Enter a valid phone number with country code" });
    const record = tokenStore.getToken(token);
    if (!record) return res.status(404).json({ error: "Token doesn't exist" });
    try {
      const target = record.botId === "master" ? path.join(__dirname, "..", "session") : path.join(manager.sessionsDir, record.botId);
      const session = await pairing.create(record.botId, withCode ? phone : null, target);
      return res.json({ success: true, sessionId: session.id, botId: record.botId, ...(withCode ? { code: session.code } : {}) });
    } catch (error) {
      console.error("Direct pairing start failed:", error.message);
      return res.status(502).json({ error: error.message || "Could not start WhatsApp pairing" });
    }
  };
  app.post("/pair", (req, res) => startPair(req, res, true));
  app.post("/pair-qr", (req, res) => startPair(req, res, false));

  app.get("/code/:sessionId", (req, res) => {
    const session = pairing.get(req.params.sessionId);
    if (!session) return res.status(404).json({ error: "Pairing session expired. Start again." });
    if (session.error) return res.status(502).json({ error: session.error });
    return res.json(session.code ? { code: session.code } : { status: session.paired ? "already_paired" : "waiting" });
  });
  app.get("/qr/:sessionId", (req, res) => {
    const session = pairing.get(req.params.sessionId);
    if (!session) return res.status(404).json({ error: "Pairing session expired. Start again." });
    if (session.error) return res.status(502).json({ error: session.error });
    if (session.paired) return res.json({ status: "already_paired" });
    if (!session.qr) return res.status(202).json({ status: "waiting" });
    return res.json({ qr: session.qr, qrVersion: session.qrVersion });
  });
  app.post("/finish", (req, res) => {
    const token = String(req.body?.token || "").trim();
    const sessionId = String(req.body?.sessionId || "").trim();
    const phone = String(req.body?.phone || "").replace(/[^0-9]/g, "");
    const record = tokenStore.getToken(token);
    if (!record) return res.status(404).json({ error: "Token does not exist" });
    const session = pairing.get(sessionId);
    if (!session || session.botId !== record.botId) return res.status(404).json({ error: "Pairing session expired or does not match this token" });
    if (!session.finishing) {
      session.finishing = true;
      pairing.finish(sessionId, token, phone, manager, tokenStore).catch(error => {
        console.error("Pairing completion failed:", error.message);
        tokenStore.setStatus(token, "LOGGEDOUT");
        session.error = error.message;
        pairing.close(sessionId, true);
      });
    }
    return res.json({ success: true, status: "finishing" });
  });
  const cleanup = setInterval(pairing.cleanup, 30000);
  cleanup.unref?.();
  return app;
}
function startDashboardServer({ manager, port }) {
  const app = createDashboardServer({ manager });
  const listenPort = port || process.env.SERVER_PORT || process.env.PORT || 3000;
  app.listen(listenPort, () => console.log("🌐 Dashboard: " + tokenStore.getPublicUrl()));
}
module.exports = { startDashboardServer, createDashboardServer };
