/* Netlify function — reachable at /api/send-email via the rewrite in netlify.toml.
   Set SMTP_HOST, SMTP_USER, SMTP_PASS (and MAIL_FROM) in the
   Netlify site's Environment Variables. */

const { EMAIL_RE, sendEmail } = require("../../lib/email");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ ok: false, error: "Method not allowed" }) };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch (_) {
    return { statusCode: 400, body: JSON.stringify({ ok: false, error: "Invalid JSON body" }) };
  }

  const to = String(payload.to || "").trim();
  if (!EMAIL_RE.test(to)) {
    return {
      statusCode: 400,
      body: JSON.stringify({ ok: false, error: "A valid recipient email is required." })
    };
  }

  try {
    const info = await sendEmail({
      to,
      subject: payload.subject,
      body: payload.body,
      fromName: payload.fromName
    });
    return { statusCode: 200, body: JSON.stringify({ ok: true, messageId: info.messageId }) };
  } catch (err) {
    return {
      statusCode: err.status || 502,
      body: JSON.stringify({ ok: false, error: (err && err.message) || "Failed to send email." })
    };
  }
};
