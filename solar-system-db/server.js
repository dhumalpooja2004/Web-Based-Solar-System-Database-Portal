const express = require("express");
const path = require("path");
const mysql = require("mysql2/promise");
require("dotenv").config();

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json());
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

// 1. All Bodies API (with Search & Category filter for planets.html)
app.get("/api/bodies", async (req, res) => {
  try {
    const { category, search } = req.query;
    const conditions = [];
    const params = [];

    if (category && category !== "All") {
      conditions.push("category = ?");
      params.push(category);
    }

    if (search && search.trim()) {
      conditions.push("(name LIKE ? OR slug LIKE ? OR tagline LIKE ?)");
      const q = `%${search.trim()}%`;
      params.push(q, q, q);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const [rows] = await pool.query(
      `SELECT * FROM celestial_bodies ${whereClause} ORDER BY body_order ASC, id ASC`,
      params
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Single Body API (returns { body, prev, next } for sun/earth/moon/planet-detail.html)
app.get("/api/bodies/:slug", async (req, res) => {
  try {
    const slug = req.params.slug.toLowerCase();
    const [allRows] = await pool.query(
      "SELECT * FROM celestial_bodies ORDER BY body_order ASC, id ASC"
    );

    const index = allRows.findIndex((r) => (r.slug || "").toLowerCase() === slug);
    if (index === -1) {
      return res.status(404).json({ error: "Not found" });
    }

    const body = allRows[index];
    const prev = index > 0 ? allRows[index - 1] : null;
    const next = index < allRows.length - 1 ? allRows[index + 1] : null;

    res.json({ body, prev, next });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Space Missions & Satellites API (with search, target body & country filters)
app.get("/api/missions", async (req, res) => {
  try {
    const { body, country, q } = req.query;
    const conditions = [];
    const params = [];

    if (body && body !== "all") {
      conditions.push("target_body_slug = ?");
      params.push(body);
    }

    if (country && country !== "all") {
      conditions.push("country = ?");
      params.push(country);
    }

    if (q && q.trim()) {
      conditions.push("(mission_name LIKE ? OR agency LIKE ? OR notes LIKE ?)");
      const like = `%${q.trim()}%`;
      params.push(like, like, like);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const [rows] = await pool.query(
      `SELECT * FROM space_missions ${whereClause} ORDER BY launch_date DESC, id DESC`,
      params
    );
    res.json(rows);
  } catch (err) {
    console.error("Error fetching missions:", err);
    res.status(500).json({ error: "Failed to load missions" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
