const express    = require("express");
const path       = require("path");
const cookieParser = require("cookie-parser");
const bcrypt     = require("bcrypt");
const jwt        = require("jsonwebtoken");
const Database   = require("better-sqlite3");
const fs         = require("fs");

const app        = express();
const PORT       = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "hunger_secret_key_2024";

// ─── SQLite Setup ─────────────────────────────────────────────────────────────
// Render pe /opt/render/project/src ke andar data folder safe rehta hai
const DATA_DIR = process.env.RENDER ? "/opt/render/project/src/data" : path.join(__dirname, "data");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new Database(path.join(DATA_DIR, "hunger.db"));

// Users table banao agar nahi hai
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    name      TEXT    NOT NULL,
    email     TEXT    NOT NULL UNIQUE,
    username  TEXT    NOT NULL UNIQUE,
    password  TEXT    NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

console.log("✅ SQLite Database ready");

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// ─── Auth Helper ─────────────────────────────────────────────────────────────
function verifyToken(token) {
  try { return jwt.verify(token, JWT_SECRET); }
  catch { return null; }
}

// ─── API: Signup ──────────────────────────────────────────────────────────────
app.post("/api/signup", async (req, res) => {
  try {
    const { name, email, username, password } = req.body;

    if (!name || !email || !username || !password)
      return res.status(400).json({ success: false, message: "Sab fields bharna zaroori hai." });

    if (password.length < 6)
      return res.status(400).json({ success: false, message: "Password kam se kam 6 characters ka hona chahiye." });

    // Check duplicate
    const existing = db.prepare("SELECT id FROM users WHERE email = ? OR username = ?")
                       .get(email.toLowerCase(), username);
    if (existing)
      return res.status(409).json({ success: false, message: "Email ya Username pehle se registered hai." });

    const hashed = await bcrypt.hash(password, 10);
    const result = db.prepare("INSERT INTO users (name, email, username, password) VALUES (?, ?, ?, ?)")
                     .run(name.trim(), email.toLowerCase().trim(), username.trim(), hashed);

    const token = jwt.sign(
      { userId: result.lastInsertRowid, name: name.trim(), username: username.trim() },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({ success: true, message: "Account ban gaya!", user: { name: name.trim(), username: username.trim() } });
  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ success: false, message: "Server error. Dobara try karo." });
  }
});

// ─── API: Login ───────────────────────────────────────────────────────────────
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ success: false, message: "Email aur password dono chahiye." });

    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email.toLowerCase().trim());
    if (!user)
      return res.status(401).json({ success: false, message: "Email ya password galat hai." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ success: false, message: "Email ya password galat hai." });

    const token = jwt.sign(
      { userId: user.id, name: user.name, username: user.username },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({ success: true, message: "Login ho gaya!", user: { name: user.name, username: user.username } });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ success: false, message: "Server error. Dobara try karo." });
  }
});

// ─── API: Get Current User ────────────────────────────────────────────────────
app.get("/api/me", (req, res) => {
  const user = verifyToken(req.cookies?.token);
  if (!user) return res.json({ loggedIn: false });
  return res.json({ loggedIn: true, name: user.name, username: user.username });
});

// ─── API: Logout ──────────────────────────────────────────────────────────────
app.post("/api/logout", (req, res) => {
  res.clearCookie("token", { httpOnly: true, sameSite: "lax" });
  return res.json({ success: true });
});

// ─── Serve Pages ─────────────────────────────────────────────────────────────
app.get("/",        (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.get("/login",   (req, res) => res.sendFile(path.join(__dirname, "public", "login.html")));
app.get("/signup",  (req, res) => res.sendFile(path.join(__dirname, "public", "signup.html")));
app.get("/checkout",(req, res) => res.sendFile(path.join(__dirname, "public", "checkout.html")));

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
