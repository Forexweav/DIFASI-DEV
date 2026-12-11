#!/usr/bin/env node
/**
 * Checks whether the upstream package this project was derived from has changed.
 *
 *   node tools/check-upstream.js            compare the current upstream package with the recorded checksum
 *   node tools/check-upstream.js --update   record the current checksum (run this AFTER you have reviewed and ported changes)
 *
 * It only downloads the file and hashes it. It never runs, unpacks or installs anything it downloads.
 */
const https = require("https");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const URL_ = process.env.UPSTREAM_URL || "https://raw.githubusercontent.com/blessboydach/greenwater/main/bots.bin";
const SUM_FILE = path.join(__dirname, "upstream-checksum.txt");

function fetchHash(url, redirects = 5) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { "User-Agent": "difasi-update-check" } }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects > 0) {
        res.resume();
        return resolve(fetchHash(new URL(res.headers.location, url).toString(), redirects - 1));
      }
      if (res.statusCode !== 200) {
        res.resume();
        return reject(new Error("HTTP " + res.statusCode));
      }
      const h = crypto.createHash("sha256");
      let bytes = 0;
      res.on("data", d => { h.update(d); bytes += d.length; });
      res.on("end", () => resolve({ sha: h.digest("hex"), bytes }));
      res.on("error", reject);
    }).on("error", reject);
  });
}

(async () => {
  const recorded = fs.existsSync(SUM_FILE) ? fs.readFileSync(SUM_FILE, "utf8").trim() : "";
  const { sha, bytes } = await fetchHash(URL_);
  console.log("Upstream package:", bytes, "bytes, sha256", sha.slice(0, 16) + "...");
  if (process.argv.includes("--update")) {
    fs.writeFileSync(SUM_FILE, sha + "\n");
    console.log("Recorded new checksum in tools/upstream-checksum.txt");
    return;
  }
  if (!recorded) {
    console.log("No recorded checksum yet. Run with --update to record this one.");
  } else if (recorded === sha) {
    console.log("UNCHANGED: nothing new upstream since the last port.");
  } else {
    console.log("CHANGED: the upstream package differs from the one DIFASI BOT was built from.");
    console.log("Ask Claude to inspect it and port the new features (it will audit them first).");
    process.exitCode = 2;
  }
})().catch(e => { console.error("Check failed:", e.message); process.exitCode = 1; });
