require("dotenv").config();

const path = require("node:path");
const express = require("express");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const mongoose = require("mongoose");
const authRoutes = require("./routes/auth");

const app = express();
const port = Number(process.env.PORT || 3000);
const staticFiles = new Set(["index.html", "script.js", "styles.css", "images.jpg"]);

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI must be set.");
}
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error("JWT_SECRET must be set to a random value of at least 32 characters.");
}
if (!Number.isInteger(Number(process.env.REFRESH_SESSION_DAYS || 7)) ||
  Number(process.env.REFRESH_SESSION_DAYS || 7) < 1) {
  throw new Error("REFRESH_SESSION_DAYS must be a positive whole number.");
}

app.disable("x-powered-by");
app.use(helmet({
  referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "https://unpkg.com", "https://cdn.jsdelivr.net", "https://cdnjs.cloudflare.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://unpkg.com"],
      imgSrc: ["'self'", "data:", "https://*.tile.openstreetmap.org", "https://server.arcgisonline.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
      connectSrc: ["'self'", "https://nominatim.openstreetmap.org"],
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"]
    }
  }
}));
app.use(express.json({ limit: "10kb" }));
app.use((req, res, next) => {
  if (!req.body) req.body = {};
  next();
});
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));
app.get("/:file", (req, res, next) => {
  if (!staticFiles.has(req.params.file)) return next();
  return res.sendFile(path.join(__dirname, req.params.file));
});
app.use("/api", (req, res) => res.status(404).json({ error: "API endpoint not found." }));
app.use((req, res) => res.status(404).send("Not found."));
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Request body must be valid JSON." });
  }
  console.error(error);
  return res.status(500).json({ error: "An unexpected server error occurred." });
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    app.listen(port, () => {
      console.log(`ShaktiNex is listening on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("Could not connect to MongoDB:", error.message);
    process.exitCode = 1;
  });

module.exports = app;
