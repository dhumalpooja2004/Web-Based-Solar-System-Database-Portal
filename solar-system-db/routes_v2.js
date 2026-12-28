const express = require("express");
const router = express.Router();

function requireAdminAuth(req, res, next) {
  const expectedUser = process.env.ADMIN_USER || "admin";
  const expectedPass = process.env.ADMIN_PASS || "solar123";
  const header = req.headers.authorization || "";

  if (!header.startsWith("Basic ")) {
    res.set("WWW-Authenticate", 'Basic realm="Solar Atlas Admin"');
    return res.status(401).json({ error: "Authentication required" });
  }

  const decoded = Buffer.from(header.slice(6), "base64").toString("utf8");
  const [user, pass] = decoded.split(":");
  if (user !== expectedUser || pass !== expectedPass) {
    return res.status(403).json({ error: "Invalid admin credentials" });
  }
  return next();
}

function getPool(req) {
  return req.app.get("dbPool");
}

router.get("/api/export", async (req, res) => {
  try {
    const pool = getPool(req);
    if (!pool) return res.status(503).json({ error: "Database pool not configured" });

    const format = (req.query.format || "json").toLowerCase();
    const [rows] = await pool.query(
      "SELECT id, slug, name, category, diameter_km, gravity_ms2, surface_temp, moons_count FROM celestial_bodies ORDER BY body_order ASC, id ASC"
    );

    if (format === "csv") {
      const headers = ["id", "slug", "name", "category", "diameter_km", "gravity_ms2", "surface_temp", "moons_count"];
      const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
      const csv = [headers.join(","), ...rows.map((r) => headers.map((h) => escapeCsv(r[h])).join(","))].join("\n");
      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      res.setHeader("Content-Disposition", 'attachment; filename="solar-atlas.csv"');
      return res.send(csv);
    }

    res.setHeader("Content-Disposition", 'attachment; filename="solar-atlas.json"');
    return res.json(rows);
  } catch (err) {
    return res.status(500).json({ error: "Export failed", detail: err.message });
  }
});

router.get("/api/bodies/:slug/full", async (req, res) => {
  try {
    const pool = getPool(req);
    if (!pool) return res.status(503).json({ error: "Database pool not configured" });

    const [bodies] = await pool.query("SELECT * FROM celestial_bodies WHERE slug = ?", [req.params.slug]);
    if (!bodies.length) return res.status(404).json({ error: "Body not found" });

    const body = bodies[0];
    const [missions] = await pool.query("SELECT * FROM missions WHERE body_id = ? ORDER BY launch_year DESC", [body.id]);
    const [moons] = await pool.query("SELECT * FROM moons WHERE body_id = ? ORDER BY name ASC", [body.id]);
    const [layers] = await pool.query("SELECT * FROM body_layers WHERE body_id = ? ORDER BY layer_order ASC", [body.id]);

    return res.json({ body, missions, moons, layers });
  } catch (err) {
    return res.status(500).json({ error: "Failed to load full body profile", detail: err.message });
  }
});

router.post("/api/admin/bodies", requireAdminAuth, async (req, res) => {
  try {
    const pool = getPool(req);
    const { slug, name, category, tagline, overview, diameter_km, gravity_ms2, surface_temp, moons_count, accent_color } = req.body;

    if (!slug || !name || !category) {
      return res.status(400).json({ error: "slug, name, and category are required" });
    }

    const [result] = await pool.query(
      `INSERT INTO celestial_bodies
       (slug, name, category, tagline, overview, diameter_km, gravity_ms2, surface_temp, moons_count, accent_color, body_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 99)`,
      [
        slug.trim().toLowerCase(),
        name.trim(),
        category.trim(),
        tagline || "",
        overview || "",
        diameter_km || "",
        gravity_ms2 || "",
        surface_temp || "",
        Number(moons_count || 0),
        accent_color || "#38bdf8"
      ]
    );

    return res.status(201).json({ id: result.insertId, message: "Body created" });
  } catch (err) {
    return res.status(500).json({ error: "Create failed", detail: err.message });
  }
});

router.put("/api/admin/bodies/:id", requireAdminAuth, async (req, res) => {
  try {
    const pool = getPool(req);
    const { name, category, tagline, diameter_km, gravity_ms2, surface_temp, moons_count } = req.body;
    const [result] = await pool.query(
      `UPDATE celestial_bodies
       SET name = COALESCE(?, name),
           category = COALESCE(?, category),
           tagline = COALESCE(?, tagline),
           diameter_km = COALESCE(?, diameter_km),
           gravity_ms2 = COALESCE(?, gravity_ms2),
           surface_temp = COALESCE(?, surface_temp),
           moons_count = COALESCE(?, moons_count)
       WHERE id = ?`,
      [name, category, tagline, diameter_km, gravity_ms2, surface_temp, moons_count, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ error: "Body not found" });
    return res.json({ message: "Body updated" });
  } catch (err) {
    return res.status(500).json({ error: "Update failed", detail: err.message });
  }
});

router.delete("/api/admin/bodies/:id", requireAdminAuth, async (req, res) => {
  try {
    const pool = getPool(req);
    const [result] = await pool.query("DELETE FROM celestial_bodies WHERE id = ?", [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: "Body not found" });
    return res.json({ message: "Body deleted" });
  } catch (err) {
    return res.status(500).json({ error: "Delete failed", detail: err.message });
  }
});

module.exports = router;
