const crypto = require("node:crypto");
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { rateLimit } = require("express-rate-limit");
const Session = require("../models/Session");
const User = require("../models/User");
const { authenticate, requireRole } = require("../middleware/auth");
const { getMailConfiguration, sendPasswordResetEmail } = require("../services/mailer");

const router = express.Router();
const accessTokenTtl = process.env.ACCESS_TOKEN_TTL || "15m";
const refreshSessionDays = Number(process.env.REFRESH_SESSION_DAYS || 7);
const refreshCookieName = "terratrack_refresh";
const dummyPasswordHash = bcrypt.hashSync("invalid-terratrack-login-password", 12);
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many sign-in attempts. Try again later." }
});
const forgotPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many password reset requests. Try again later." }
});
const resetPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many password reset attempts. Try again later." }
});
const refreshLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many session requests. Try again later." }
});
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/api/auth"
};

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function issueAccessToken(user, sessionId) {
  return jwt.sign({ sid: sessionId }, process.env.JWT_SECRET, {
    subject: user.id,
    expiresIn: accessTokenTtl,
    issuer: "terratrack",
    audience: "terratrack-dashboard",
    algorithm: "HS256"
  });
}

function getRequestBody(body) {
  return body && typeof body === "object" && !Array.isArray(body) ? body : {};
}

function normalizeEmail(value) {
  if (typeof value !== "string") return null;
  const email = value.normalize("NFC").trim().toLowerCase();
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
}

function normalizeDisplayName(value) {
  if (typeof value !== "string") return null;
  const name = value.normalize("NFC").trim();
  return name.length >= 2 && name.length <= 80 && !/[\u0000-\u001f\u007f]/.test(name) ? name : null;
}

function normalizeRegion(value) {
  if (typeof value !== "string") return null;
  const region = value.normalize("NFC").trim();
  return region.length <= 120 && !/[\u0000-\u001f\u007f]/.test(region) ? region : null;
}

function isValidPassword(value) {
  return typeof value === "string" && value.length >= 8 && Buffer.byteLength(value, "utf8") <= 72;
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    region: user.region
  };
}

function setRefreshCookie(res, token) {
  res.cookie(refreshCookieName, token, {
    ...cookieOptions,
    maxAge: refreshSessionDays * 24 * 60 * 60 * 1000
  });
}

function clearRefreshCookie(res) {
  res.clearCookie(refreshCookieName, cookieOptions);
}

function createRefreshToken() {
  return crypto.randomBytes(48).toString("base64url");
}

function isLoopbackAddress(address = "") {
  const normalized = address.toLowerCase();
  return normalized === "::1" || normalized === "127.0.0.1" || normalized.startsWith("127.") ||
    normalized === "::ffff:127.0.0.1" || normalized.startsWith("::ffff:127.");
}

router.use((req, res, next) => {
  const origin = req.get("origin");
  if (!origin || !["POST", "PATCH", "DELETE"].includes(req.method)) return next();
  try {
    if (new URL(origin).host !== req.get("host")) {
      return res.status(403).json({ error: "Cross-origin authentication requests are not allowed." });
    }
  } catch {
    return res.status(403).json({ error: "Invalid request origin." });
  }
  return next();
});

router.post("/register", loginLimiter, async (req, res, next) => {
  try {
    const body = getRequestBody(req.body);
    const name = normalizeDisplayName(body.name);
    const email = normalizeEmail(body.email);
    const password = body.password;

    if (!name || !email || !isValidPassword(password)) {
      return res.status(400).json({ error: "Enter a valid name, email, and password (8-72 characters)." });
    }

    const user = await User.create({
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12)
    });
    const refreshToken = createRefreshToken();
    const session = await Session.create({
      userId: user.id,
      refreshTokenHash: hashToken(refreshToken),
      expiresAt: new Date(Date.now() + refreshSessionDays * 24 * 60 * 60 * 1000)
    });

    setRefreshCookie(res, refreshToken);
    return res.status(201).json({
      accessToken: issueAccessToken(user, session.id),
      user: publicUser(user)
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: "An account with this email already exists." });
    }
    return next(error);
  }
});

router.post("/login", loginLimiter, async (req, res, next) => {
  try {
    const body = getRequestBody(req.body);
    const email = normalizeEmail(body.email);
    const password = body.password;
    if (!email || !isValidPassword(password)) {
      return res.status(400).json({ error: "Enter a valid email address and password." });
    }

    const user = await User.findOne({ email }).select("+passwordHash");
    const passwordMatches = await bcrypt.compare(password, user ? user.passwordHash : dummyPasswordHash);
    if (!user || !passwordMatches) {
      return res.status(401).json({ error: "Email or password is incorrect." });
    }

    const refreshToken = createRefreshToken();
    const session = await Session.create({
      userId: user.id,
      refreshTokenHash: hashToken(refreshToken),
      expiresAt: new Date(Date.now() + refreshSessionDays * 24 * 60 * 60 * 1000)
    });
    setRefreshCookie(res, refreshToken);
    return res.json({
      accessToken: issueAccessToken(user, session.id),
      user: publicUser(user)
    });
  } catch (error) {
    return next(error);
  }
});

router.post("/forgot-password", forgotPasswordLimiter, async (req, res, next) => {
  const email = normalizeEmail(getRequestBody(req.body).email);
  if (!email) {
    return res.status(400).json({ error: "Enter a valid email address." });
  }

  try {
    const mailConfiguration = getMailConfiguration();
    const localDevelopment = process.env.NODE_ENV === "development" && isLoopbackAddress(req.socket.remoteAddress);
    if (!mailConfiguration && !localDevelopment) {
      return res.status(503).json({
        error: "Password reset email is not configured. Set SMTP_HOST, SMTP_PORT, MAIL_FROM, and APP_BASE_URL in .env."
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ message: "If an account exists for that email, a password reset link will be sent." });
    }

    const resetToken = crypto.randomBytes(32).toString("base64url");
    user.passwordResetTokenHash = hashToken(resetToken);
    user.passwordResetExpiresAt = new Date(Date.now() + 30 * 60 * 1000);
    await user.save();

    if (mailConfiguration) {
      try {
        await sendPasswordResetEmail(user, resetToken);
      } catch (error) {
        await User.updateOne(
          { _id: user.id, passwordResetTokenHash: hashToken(resetToken) },
          { $unset: { passwordResetTokenHash: 1, passwordResetExpiresAt: 1 } }
        );
        return next(error);
      }
      return res.json({ message: "If an account exists for that email, a password reset link will be sent." });
    }

    const resetUrl = new URL("/", req.get("origin") || `http://localhost:${process.env.PORT || 3000}`);
    resetUrl.searchParams.set("resetToken", resetToken);
    return res.json({
      message: "SMTP is not configured. This local-development reset link expires in 30 minutes:",
      resetUrl: resetUrl.toString()
    });
  } catch (error) {
    return next(error);
  }
});

router.post("/reset-password", resetPasswordLimiter, async (req, res, next) => {
  const body = getRequestBody(req.body);
  const token = typeof body.token === "string" ? body.token : "";
  const password = body.password;
  if (!/^[A-Za-z0-9_-]{43}$/.test(token) || !isValidPassword(password)) {
    return res.status(400).json({ error: "Use a valid reset link and a password between 8 and 72 characters." });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.findOneAndUpdate({
      passwordResetTokenHash: hashToken(token),
      passwordResetExpiresAt: { $gt: new Date() }
    }, {
      $set: { passwordHash },
      $unset: { passwordResetTokenHash: 1, passwordResetExpiresAt: 1 }
    }, { returnDocument: "after", runValidators: true });

    if (!user) {
      return res.status(400).json({ error: "This password reset link is invalid or has expired. Request a new one." });
    }

    await Session.deleteMany({ userId: user.id });
    return res.json({ message: "Password updated. Sign in with your new password." });
  } catch (error) {
    return next(error);
  }
});

router.post("/refresh", refreshLimiter, async (req, res, next) => {
  const currentToken = req.cookies[refreshCookieName];
  if (!currentToken) {
    clearRefreshCookie(res);
    return res.status(401).json({ error: "No active session. Sign in again." });
  }

  try {
    const nextToken = createRefreshToken();
    const session = await Session.findOneAndUpdate({
      refreshTokenHash: hashToken(currentToken),
      expiresAt: { $gt: new Date() }
    }, {
      $set: {
        refreshTokenHash: hashToken(nextToken),
        expiresAt: new Date(Date.now() + refreshSessionDays * 24 * 60 * 60 * 1000)
      }
    }, { returnDocument: "after" });

    if (!session) {
      clearRefreshCookie(res);
      return res.status(401).json({ error: "Session expired. Sign in again." });
    }

    const user = await User.findById(session.userId);
    if (!user) {
      await Session.deleteOne({ _id: session.id });
      clearRefreshCookie(res);
      return res.status(401).json({ error: "Account is no longer available." });
    }

    setRefreshCookie(res, nextToken);
    return res.json({
      accessToken: issueAccessToken(user, session.id),
      user: publicUser(user)
    });
  } catch (error) {
    return next(error);
  }
});

router.post("/logout", refreshLimiter, async (req, res, next) => {
  const refreshToken = req.cookies[refreshCookieName];
  try {
    if (refreshToken) {
      await Session.deleteOne({ refreshTokenHash: hashToken(refreshToken) });
    }
    clearRefreshCookie(res);
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
});

router.get("/me", authenticate, (req, res) => {
  res.json({ user: publicUser(req.user) });
});

router.patch("/me", authenticate, async (req, res, next) => {
  const body = getRequestBody(req.body);
  const name = normalizeDisplayName(body.name);
  const region = normalizeRegion(body.region);
  if (!name || region === null) {
    return res.status(400).json({ error: "Enter a valid name and region." });
  }

  try {
    req.user.name = name;
    req.user.region = region;
    await req.user.save();
    return res.json({ user: publicUser(req.user) });
  } catch (error) {
    return next(error);
  }
});

router.get("/admin/users", authenticate, requireRole("admin"), async (req, res, next) => {
  try {
    const users = await User.find().select("name email role region createdAt").sort({ createdAt: -1 }).limit(100);
    return res.json({ users });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
