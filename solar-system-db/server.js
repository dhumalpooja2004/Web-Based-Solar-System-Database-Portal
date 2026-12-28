const express = require("express");
const path = require("path");
const mysql = require("mysql2/promise");
require("dotenv").config();

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "solar_system_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// routes_v2.js साठी pool उपलब्ध करून द्या
app.set("dbPool", pool);

// Startup वर MySQL कनेक्शन तपासा (ECONNREFUSED मुळे crash होऊ नये म्हणून)
pool
  .getConnection()
  .then((conn) => {
    console.log("MySQL connected successfully");
    conn.release();
  })
  .catch((err) => {
    console.error("MySQL startup check failed:", err.code || err.message);
  });

// Health check
app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", db: "connected" });
  } catch (err) {
    res.status(503).json({ status: "degraded", db: "disconnected", error: err.code || err.message });
  }
});

// सर्व celestial bodies ची यादी (search + category filter + sort + pagination सह)
app.get("/api/bodies", async (req, res) => {
  try {
    const { search = "", category = "", sort = "body_order", page = "1", limit = "50" } = req.query;
    const allowedSort = new Map([
      ["body_order", "body_order ASC, id ASC"],
      ["name", "name ASC"],
      ["diameter_km", "diameter_km ASC"],
      ["gravity_ms2", "gravity_ms2 ASC"],
      ["moons_count", "moons_count DESC"]
    ]);
    const orderBy = allowedSort.get(String(sort)) || "body_order ASC, id ASC";

    const where = [];
    const params = [];

    if (String(search).trim()) {
      where.push("(name LIKE ? OR slug LIKE ? OR tagline LIKE ?)");
      const like = `%${String(search).trim()}%`;
      params.push(like, like, like);
    }

    if (String(category).trim() && String(category).toLowerCase() !== "all") {
      where.push("category = ?");
      params.push(String(category).trim());
    }

    const safeLimit = Math.min(Math.max(parseInt(limit, 10) || 50, 1), 100);
    const safePage = Math.max(parseInt(page, 10) || 1, 1);
    const offset = (safePage - 1) * safeLimit;

    const sql = `
      SELECT *
      FROM celestial_bodies
      ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
      ORDER BY ${orderBy}
      LIMIT ? OFFSET ?
    `;
    params.push(safeLimit, offset);

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error("GET /api/bodies error:", err);
    res.status(503).json({ error: "Database unavailable", detail: err.code || err.message });
  }
});

// एका body ची मूलभूत माहिती
app.get("/api/bodies/:slug", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM celestial_bodies WHERE slug = ?", [req.params.slug]);
    if (!rows.length) {
      return res.status(404).json({ error: "Celestial body not found" });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error("GET /api/bodies/:slug error:", err);
    res.status(503).json({ error: "Database unavailable", detail: err.code || err.message });
  }
});

// v2 routes: /api/export, /api/bodies/:slug/full, /api/admin/bodies
app.use(require("./routes_v2"));

// Centralized 404 for unknown /api routes
app.use("/api", (req, res) => {
  res.status(404).json({ error: "API route not found" });
});

// Fallback to index.html for multi-page/direct visits if needed
app.use((err, req, res, next) => {
  console.error("Unhandled Express error:", err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

