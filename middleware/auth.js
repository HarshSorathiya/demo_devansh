const jwt = require("jsonwebtoken");
const Session = require("../models/Session");
const User = require("../models/User");

async function authenticate(req, res, next) {
  const authorization = req.get("authorization") || "";
  const match = /^Bearer\s+(\S+)$/i.exec(authorization);
  const token = match && match[1];
  if (!token || token.length > 4096) {
    return res.status(401).json({ error: "Authentication required." });
  }

  try {
    const claims = jwt.verify(token, process.env.JWT_SECRET, {
      issuer: "terratrack",
      audience: "terratrack-dashboard",
      algorithms: ["HS256"]
    });
    if (typeof claims.sub !== "string" || !/^[a-f\d]{24}$/i.test(claims.sub) ||
      typeof claims.sid !== "string" || !/^[a-f\d]{24}$/i.test(claims.sid)) {
      return res.status(401).json({ error: "Invalid access token." });
    }
    const session = await Session.findOne({
      _id: claims.sid,
      userId: claims.sub,
      expiresAt: { $gt: new Date() }
    });
    if (!session) {
      return res.status(401).json({ error: "Session expired. Sign in again." });
    }

    const user = await User.findById(claims.sub);
    if (!user) {
      return res.status(401).json({ error: "Account is no longer available." });
    }

    req.user = user;
    req.sessionId = session.id;
    return next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Invalid or expired access token." });
    }
    return next(error);
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: "You do not have permission to access this resource." });
    }
    return next();
  };
}

module.exports = { authenticate, requireRole };
