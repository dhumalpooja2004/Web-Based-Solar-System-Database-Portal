const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "solar_system_db",
  waitForConnections: true,
  connectionLimit: 10,
});

app.get("/api/bodies", async (req, res) => {
  try {
    const { category, search } = req.query;
    let sql = "SELECT * FROM celestial_bodies WHERE 1=1";
    const params = [];

    if (category && category !== "All") {
      sql += " AND category = ?";
      params.push(category);
    }
    if (search) {
      sql += " AND (name LIKE ? OR tagline LIKE ?)";
      params.push(`%${search}%`, `%${search}%`);
    }
    sql += " ORDER BY body_order ASC, id ASC";

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database query failed" });
  }
});

app.get("/api/bodies/:slug", async (req, res) => {
  try {
    const slug = req.params.slug.toLowerCase();
    const [rows] = await pool.query(
      "SELECT * FROM celestial_bodies WHERE slug = ? LIMIT 1",
      [slug]
    );
    if (!rows.length) {
      return res.status(404).json({ error: "Body not found" });
    }

    const [orderList] = await pool.query(
      "SELECT slug, name FROM celestial_bodies ORDER BY body_order ASC, id ASC"
    );
    const idx = orderList.findIndex((b) => b.slug === slug);
    const prev = idx > 0 ? orderList[idx - 1] : null;
    const next = idx < orderList.length - 1 ? orderList[idx + 1] : null;

    res.json({ body: rows[0], prev, next });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database query failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


