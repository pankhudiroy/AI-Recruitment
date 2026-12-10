/* Vercel serverless function — POST /api/send-email
   Vercel picks up any file under /api automatically.
   Set SMTP_HOST, SMTP_USER, SMTP_PASS (and MAIL_FROM) in the
   Vercel project's Environment Variables. */

const { EMAIL_RE, sendEmail } = require("../lib/email");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  let payload = req.body;
  if (typeof payload === "string") {
    try {
      payload = JSON.parse(payload || "{}");
    } catch (_) {
      payload = {};
    }
  }
  payload = payload || {};

  const to = String(payload.to || "").trim();
  if (!EMAIL_RE.test(to)) {
    res.status(400).json({ ok: false, error: "A valid recipient email is required." });
    return;
  }

  try {
    const info = await sendEmail({
      to,
      subject: payload.subject,
      body: payload.body,
      fromName: payload.fromName
    });
    res.status(200).json({ ok: true, messageId: info.messageId });
  } catch (err) {
    res.status(err.status || 502).json({
      ok: false,
      error: (err && err.message) || "Failed to send email."
    });
  }
};
