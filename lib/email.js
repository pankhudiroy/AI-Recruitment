/* =========================================================
   Shared email sender.
   Used by the local server (server.js) and by the serverless
   functions on Vercel (api/send-email.js) and Netlify
   (netlify/functions/send-email.js).

   Configuration comes from environment variables:
     SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, MAIL_FROM
   Locally these are loaded from .env by server.js; on Vercel/Netlify
   set them in the project's dashboard.
   ========================================================= */

// Loaded lazily so routes that don't send mail still work before `npm install`.
let nodemailer = null;
try {
  nodemailer = require("nodemailer");
} catch (_) {
  nodemailer = null;
}

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function emailConfigured() {
  return Boolean(
    nodemailer && process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS
  );
}

async function sendEmail({ to, subject, body, fromName }) {
  if (!emailConfigured()) {
    const err = new Error(
      "Email is not configured. Set SMTP_HOST, SMTP_USER and SMTP_PASS."
    );
    err.status = 503;
    throw err;
  }

  // Google shows App Passwords as "abcd efgh ijkl mnop" — the spaces are
  // display formatting and break SMTP auth if sent verbatim, so strip them.
  const user = String(process.env.SMTP_USER || "").trim();
  const pass = String(process.env.SMTP_PASS || "").replace(/\s+/g, "");

  const transporter = nodemailer.createTransport({
    host: String(process.env.SMTP_HOST || "").trim(),
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || "").toLowerCase() === "true",
    auth: { user, pass }
  });

  const from = (process.env.MAIL_FROM || user).trim();
  const name = String(fromName || "").trim();

  return transporter.sendMail({
    from: name ? `"${name}" <${from}>` : from,
    to,
    subject: String(subject || "").trim() || "(no subject)",
    text: String(body || "")
  });
}

module.exports = { EMAIL_RE, emailConfigured, sendEmail };
