/* =========================================================
   TalentFlow — single Node server.
   Serves the dashboard (index.html, styles.css, app.js, pdf-parser.js)
   AND the email API on one port, so `node server.js` runs everything.

     node server.js            -> http://localhost:4000
     PORT=5500 node server.js  -> http://localhost:5500

   Config lives in .env (SMTP_*, MAIL_FROM, PORT, CORS_ORIGIN).
   ========================================================= */

const http = require("http");
const fs = require("fs");
const path = require("path");

// Load .env (if present) into process.env before anything reads it.
require("dotenv").config({ path: path.join(__dirname, ".env") });

const { EMAIL_RE, emailConfigured, sendEmail } = require("./lib/email");

const PORT = process.env.PORT || 5000;

// Only these files are served over HTTP — keeps .env, server.js,
// package.json, node_modules and friends private.
const STATIC = {
  "index.html": "text/html; charset=utf-8",
  "styles.css": "text/css; charset=utf-8",
  "app.js": "text/javascript; charset=utf-8",
  "jobs.js": "text/javascript; charset=utf-8",
  "mock-tests.js": "text/javascript; charset=utf-8",
  "bert-engine.js": "text/javascript; charset=utf-8",
  "pdf-parser.js": "text/javascript; charset=utf-8"
};

const CORS = {
  "Access-Control-Allow-Origin": process.env.CORS_ORIGIN || "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json", ...CORS });
  res.end(JSON.stringify(payload));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (_) {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

async function handleSendEmail(req, res) {
  let payload;
  try {
    payload = await readJson(req);
  } catch (err) {
    sendJson(res, 400, { ok: false, error: err.message });
    return;
  }

  const to = String(payload.to || "").trim();
  if (!EMAIL_RE.test(to)) {
    sendJson(res, 400, { ok: false, error: "A valid recipient email is required." });
    return;
  }

  try {
    const info = await sendEmail({
      to,
      subject: payload.subject,
      body: payload.body,
      fromName: payload.fromName
    });
    sendJson(res, 200, { ok: true, messageId: info.messageId });
  } catch (err) {
    sendJson(res, err.status || 502, {
      ok: false,
      error: (err && err.message) || "Failed to send email."
    });
  }
}

function serveStatic(res, urlPath) {
  const file = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const type = STATIC[file];
  if (!type) return false;

  fs.readFile(path.join(__dirname, file), (err, data) => {
    if (err) {
      res.writeHead(404, CORS);
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": type, "Cache-Control": "no-cache", ...CORS });
    res.end(data);
  });
  return true;
}

const server = http.createServer((req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, CORS);
    res.end();
    return;
  }

  const url = req.url.split("?")[0];

  if (url === "/api/health" && req.method === "GET") {
    sendJson(res, 200, {
      status: "ok",
      service: "talentflow",
      email: { configured: emailConfigured() }
    });
    return;
  }

  if (url === "/api/send-email" && req.method === "POST") {
    handleSendEmail(req, res);
    return;
  }

  if (req.method === "GET" && serveStatic(res, url)) return;

  sendJson(res, 404, { error: "Not found" });
});

server.listen(PORT, () => {
  console.log(`TalentFlow running on http://localhost:${PORT}`);
  if (!emailConfigured()) {
    console.log("Email sending is disabled — set SMTP_HOST, SMTP_USER and SMTP_PASS in .env.");
  }
});
