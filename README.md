# 🌌 Solar Atlas
Explore the Solar System — An Interactive Relational Astronomy Portal  
`Node.js` `Express.js` `MySQL` `HTML5` `CSS3` `JavaScript`

## ✨ About the Project
Solar Atlas is a full-stack interactive web application built to explore the Sun, planets, Earth's Moon, and objects beyond the 8 planets using Node.js, Express, and MySQL. It pairs a clean, space-themed glassmorphism UI with live database queries, real-time filtering, a streamlined home layout, and a standalone Beyond 8 explorer.

## 🚀 Key Features
- 🧭 **Streamlined Home Page (`index.html`)** — Focused navigation, featured highlights, and MySQL-backed catalog cards without distracting live CSS orbit animations.
- 🌟 **Featured Spotlight & Quick Comparison** — Curated cards for the Sun, Earth, Moon, and Beyond 8 alongside an at-a-glance comparison table pulled dynamically from MySQL.
- 🔎 **Real-Time Catalog & Filtering (`planets.html`)** — Filter celestial bodies by category (`All`, `Star`, `Terrestrial`, `Gas Giant`, `Ice Giant`, `Natural Satellite`) and search by name, slug, or tagline.
- 🪐 **Beyond the 8 Planets (`beyond.html`)** — Standalone explorer for dwarf planets, notable moons, belts & clouds, comets & meteoroids, and exoplanets with tab switching.
- 📖 **Dedicated & Dynamic Detail Pages** — Custom layouts for `sun.html`, `earth.html`, and `moon.html`, plus dynamic `planet-detail.html?slug=<slug>` pages with Previous/Next navigation powered by `body_order`.
- 🛡️ **Resilient Vector Fallbacks (`space-visuals.js` & `beyond.html`)** — Supports local assets under `public/assets/beyond/` with automatic SVG orb fallbacks if a file is missing or offline.

## 🛠️ Tech Stack
| Layer | Technology |
| :--- | :--- |
| Frontend | HTML5, CSS3 (Glassmorphism + Grid Layout), Vanilla JavaScript, SVG |
| Backend | Node.js, Express.js |
| Database | MySQL (`mysql2/promise` connection pool) |
| Environment | `dotenv` |

## 📂 Project Structure
```text
solar-system-db/
├── public/
│   ├── index.html          # Streamlined home page & comparison/catalog view
│   ├── planets.html        # Full catalog with search, category filters & Beyond 8 link
│   ├── beyond.html         # Standalone Beyond the 8 Planets explorer
│   ├── sun.html            # Dedicated Sun detail page
│   ├── earth.html          # Dedicated Earth detail page
│   ├── moon.html           # Dedicated Moon detail page
│   ├── planet-detail.html  # Dynamic detail page for all other planets
│   ├── space-visuals.js    # Procedural SVG fallback artwork & helpers
│   ├── style.css           # Global space theme & responsive layout
│   └── assets/
│       └── beyond/         # Optional local spacecraft/reference photos
├── server.js               # Express server & MySQL REST API
├── database.sql            # Schema & seed data for celestial_bodies
├── .env                    # Environment configuration (not committed)
├── package.json            # Dependencies & scripts
└── README.md               # Project documentation

