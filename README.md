<div align="center">

# 🌌 Solar Atlas
### *Explore the Solar System — An Interactive Relational Astronomy Portal*

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

---

## ✨ About the Project

**Solar Atlas** is a full-stack interactive web application built to explore the Sun, planets, and Earth's Moon using **Node.js**, **Express**, and **MySQL**. It pairs a clean, space-themed glassmorphism UI with live database queries, real-time filtering, and a pure CSS Sun–Earth–Moon orbit animation.

---

## 🚀 Key Features

- **🪐 Live CSS Orbit Animation (`index.html`)** — Smooth Sun–Earth–Moon orbital motion right on the home page; hover to pause or click the Sun to jump straight to its detail page.
- **🌟 Featured Spotlight & Quick Comparison** — Curated cards for the Sun, Earth, and Moon alongside an at-a-glance comparison table pulled dynamically from MySQL.
- **🔎 Real-Time Catalog & Filtering (`planets.html`)** — Filter celestial bodies by category (`All`, `Star`, `Terrestrial`, `Gas Giant`, `Ice Giant`, `Natural Satellite`) and search by name, slug, or tagline.
- **📖 Dedicated & Dynamic Detail Pages** — Custom layouts for `sun.html`, `earth.html`, and `moon.html`, plus dynamic `planet-detail.html?slug=<slug>` pages with Previous/Next navigation powered by `body_order`.
- **🛡️ Resilient Vector Fallbacks (`space-visuals.js`)** — Procedural SVG artwork renders automatically if an external image URL fails or is offline.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 (Glassmorphism + Keyframe Orbits), Vanilla JavaScript |
| **Backend** | Node.js, Express.js |
| **Database** | MySQL (`mysql2/promise` connection pool) |
| **Environment** | `dotenv` |

---

## 📂 Project Structure

```text
solar-system-db/
├── public/
│   ├── index.html          # Home page with orbit animation & comparison table
│   ├── planets.html        # Full catalog with search & category filters
│   ├── sun.html            # Dedicated Sun detail page
│   ├── earth.html          # Dedicated Earth detail page
│   ├── moon.html           # Dedicated Moon detail page
│   ├── planet-detail.html  # Dynamic detail page for all other planets
│   ├── space-visuals.js    # Procedural SVG fallback artwork & helpers
│   └── style.css           # Global space theme & responsive layout
├── server.js               # Express server & MySQL REST API
├── database.sql            # Schema & seed data for celestial_bodies
├── .env                    # Environment configuration (not committed)
├── package.json            # Dependencies & scripts
└── README.md               # Project documentation
