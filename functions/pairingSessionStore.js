"use strict";

const DEFAULT_TTL_MS = 5 * 60 * 1000;
const sessions = new Map();

function register(sessionId, token, botId, now = Date.now()) {
  if (typeof sessionId !== "string" || !sessionId || typeof token !== "string" || !token || typeof botId !== "string" || !botId) {
    throw new TypeError("A session ID, token, and bot ID are required");
  }
  sessions.set(sessionId, { token, botId, createdAt: now, finishing: false });
}

function get(sessionId, token, now = Date.now()) {
  const record = sessions.get(sessionId);
  if (!record) return null;
  if (now - record.createdAt > DEFAULT_TTL_MS) {
    sessions.delete(sessionId);
    return null;
  }
  if (typeof token !== "string" || token !== record.token) return null;
  return { botId: record.botId, createdAt: record.createdAt, finishing: record.finishing };
}

function claim(sessionId, token, botId, now = Date.now()) {
  const record = sessions.get(sessionId);
  if (!record || now - record.createdAt > DEFAULT_TTL_MS ||
      typeof token !== "string" || token !== record.token || botId !== record.botId || record.finishing) {
    if (record && now - record.createdAt > DEFAULT_TTL_MS) sessions.delete(sessionId);
    return null;
  }
  record.finishing = true;
  return { botId: record.botId, createdAt: record.createdAt };
}

function remove(sessionId) { return sessions.delete(sessionId); }
function clear() { sessions.clear(); }

module.exports = { register, get, claim, remove, clear, DEFAULT_TTL_MS };
