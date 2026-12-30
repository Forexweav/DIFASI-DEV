"use strict";

const net = require("node:net");

function isPrivateIPv4(host) {
  const parts = host.split(".").map(Number);
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) return true;
  const [a, b] = parts;
  return a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 198 && (b === 18 || b === 19));
}

function isPrivateIPv6(host) {
  const value = host.toLowerCase().replace(/^\[|\]$/g, "");
  return value === "::" || value === "::1" ||
    value.startsWith("fc") || value.startsWith("fd") ||
    /^fe[89ab]/.test(value) ||
    value.startsWith("::ffff:") && isPrivateIPv4(value.slice(7));
}

function assertSafeDownloadUrl(value) {
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error("Provider returned an invalid download URL");
  }
  if (parsed.protocol !== "https:" || parsed.username || parsed.password) {
    throw new Error("Download URL must use HTTPS and cannot contain credentials");
  }
  const hostname = parsed.hostname.toLowerCase();
  if (!hostname || hostname === "localhost" || hostname.endsWith(".localhost") ||
      hostname.endsWith(".local") || hostname === "metadata.google.internal") {
    throw new Error("Download URL host is not allowed");
  }
  const ipVersion = net.isIP(hostname.replace(/^\[|\]$/g, ""));
  if (ipVersion === 4 && isPrivateIPv4(hostname)) {
    throw new Error("Private IP download hosts are not allowed");
  }
  if (ipVersion === 6 && isPrivateIPv6(hostname)) {
    throw new Error("Private IP download hosts are not allowed");
  }
  return parsed.toString();
}

module.exports = { assertSafeDownloadUrl };
