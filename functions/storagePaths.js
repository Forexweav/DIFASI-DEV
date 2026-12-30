"use strict";

const path = require("path");

// On Railway, mount a persistent volume at /data and set DIFASI_DATA_DIR=/data.
// Outside Railway, retain the historical project-root locations for compatibility.
const DATA_DIR = process.env.DIFASI_DATA_DIR
  ? path.resolve(process.env.DIFASI_DATA_DIR)
  : path.join(__dirname, "..");

module.exports = {
  DATA_DIR,
  SESSION_DIR: path.join(DATA_DIR, "session"),
  SESSIONS_DIR: path.join(DATA_DIR, "sessions"),
  TOKEN_STORE_FILE: path.join(DATA_DIR, "bots.json")
};
