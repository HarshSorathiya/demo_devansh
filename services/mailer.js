const nodemailer = require("nodemailer");

function getMailConfiguration() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, SMTP_SECURE, MAIL_FROM, APP_BASE_URL } = process.env;
  const port = Number(SMTP_PORT);
  if (!SMTP_HOST || !Number.isInteger(port) || port < 1 || port > 65535 ||
    !MAIL_FROM || !APP_BASE_URL) {
    return null;
  }

  let baseUrl;
  try {
    baseUrl = new URL(APP_BASE_URL);
  } catch {
    throw new Error("APP_BASE_URL must be a valid HTTP or HTTPS URL.");
  }
  if (!["http:", "https:"].includes(baseUrl.protocol) || baseUrl.username || baseUrl.password) {
    throw new Error("APP_BASE_URL must be a valid HTTP or HTTPS URL.");
  }

  return {
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE === "true" || port === 465,
    auth: SMTP_USER && SMTP_PASSWORD ? { user: SMTP_USER, pass: SMTP_PASSWORD } : undefined,
    from: MAIL_FROM,
    baseUrl
  };
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

async function sendPasswordResetEmail(user, token) {
  const config = getMailConfiguration();
  if (!config) {
    throw new Error("Password reset email is not configured. Set SMTP_HOST, SMTP_PORT, MAIL_FROM, and APP_BASE_URL.");
  }

  const resetUrl = new URL("/", config.baseUrl);
  resetUrl.searchParams.set("resetToken", token);
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: config.auth
  });
  const safeName = escapeHtml(user.name);
  const safeUrl = escapeHtml(resetUrl.toString());

  try {
    await transport.sendMail({
      from: config.from,
      to: user.email,
      subject: "Reset your ShaktiNex password",
      text: `Hello ${user.name},\n\nUse this link to reset your ShaktiNex password. It expires in 30 minutes:\n${resetUrl}\n\nIf you did not request this, you can ignore this email.`,
      html: `<p>Hello ${safeName},</p><p>Use the link below to reset your ShaktiNex password. It expires in 30 minutes.</p><p><a href="${safeUrl}">Reset your password</a></p><p>If you did not request this, you can ignore this email.</p>`
    });
  } finally {
    transport.close();
  }
}

module.exports = { getMailConfiguration, sendPasswordResetEmail };
