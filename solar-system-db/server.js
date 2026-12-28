require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "solar_system_db",
    waitForConnections: true,
    connectionLimit: 10
});

// Get all planets
app.get("/api/planets", async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT id, slug, planet_order, name, tagline, planet_type FROM planets ORDER BY planet_order ASC"
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database query failed" });
    }
});

// Get details for a single planet
app.get("/api/planets/:slug", async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM planets WHERE slug = ? LIMIT 1",
            [req.params.slug.toLowerCase()]
        );
        if (rows.length === 0) {
            return res.status(404).json({ error: "Planet not found" });
        }
        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database query failed" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
