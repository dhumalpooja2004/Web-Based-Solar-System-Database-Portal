(function () {
  const BEYOND_GROUPS = {
    dwarf: {
      label: "Dwarf Planets",
      items: [
        {
          name: "Pluto",
          tag: "Kuiper Belt",
          image: "/assets/beyond/pluto.jpg",
          color: "#d6c7b2",
          accent: "#8d7b68",
          desc: "An icy dwarf planet with a complex moon system led by Charon."
        },
        {
          name: "Ceres",
          tag: "Asteroid Belt",
          image: "/assets/beyond/ceres.jpg",
          color: "#9ca3af",
          accent: "#4b5563",
          desc: "The largest object and only dwarf planet located in the main asteroid belt."
        },
        {
          name: "Eris",
          tag: "Scattered Disc",
          image: "/assets/beyond/eris.jpg",
          color: "#e5e7eb",
          accent: "#64748b",
          desc: "A massive, distant dwarf planet orbiting far beyond Neptune."
        },
        {
          name: "Haumea",
          tag: "Kuiper Belt",
          image: "/assets/beyond/haumea.jpg",
          color: "#cbd5e1",
          accent: "#475569",
          desc: "An elongated dwarf planet shaped by unusually rapid rotation."
        },
        {
          name: "Makemake",
          tag: "Kuiper Belt",
          image: "/assets/beyond/makemake.jpg",
          color: "#d97757",
          accent: "#7c2d12",
          desc: "A cold, bright icy dwarf planet in the outer Kuiper Belt."
        }
      ]
    },
    moons: {
      label: "Notable Moons",
      items: [
        {
          name: "Moon (Earth)",
          tag: "1 Moon",
          image: "/assets/beyond/moon.jpg",
          color: "#f1f5f9",
          accent: "#64748b",
          desc: "Stabilizes Earth's axial tilt and drives ocean tides."
        },
        {
          name: "Phobos & Deimos (Mars)",
          tag: "2 Moons",
          image: "/assets/beyond/phobos.jpg",
          color: "#fca5a5",
          accent: "#7f1d1d",
          desc: "Two small, irregularly shaped satellites orbiting Mars."
        },
        {
          name: "Europa & Ganymede (Jupiter)",
          tag: "Galilean Moons",
          image: "/assets/beyond/europa.jpg",
          color: "#bae6fd",
          accent: "#0369a1",
          desc: "Ganymede is the largest moon in the Solar System; Europa may hide a subsurface ocean."
        },
        {
          name: "Titan & Enceladus (Saturn)",
          tag: "Saturn Moons",
          image: "/assets/beyond/titan.jpg",
          color: "#fde68a",
          accent: "#b45309",
          desc: "Titan has a dense nitrogen atmosphere; Enceladus vents icy plumes."
        }
      ]
    },
    belts: {
      label: "Belts & Clouds",
      items: [
        {
          name: "Asteroid Belt",
          tag: "Mars - Jupiter",
          color: "#94a3b8",
          accent: "#334155",
          desc: "A rocky and metallic belt between Mars and Jupiter with wide spacing between bodies."
        },
        {
          name: "Kuiper Belt",
          tag: "Beyond Neptune",
          color: "#67e8f9",
          accent: "#0e7490",
          desc: "A vast icy ring housing Pluto and many trans-Neptunian objects."
        },
        {
          name: "Oort Cloud",
          tag: "Outer Boundary",
          color: "#c4b5fd",
          accent: "#5b21b6",
          desc: "A distant, spherical reservoir of icy bodies surrounding the Solar System."
        }
      ]
    },
    comets: {
      label: "Comets & Meteoroids",
      items: [
        {
          name: "Comets",
          tag: "Ice & Dust",
          color: "#7dd3fc",
          accent: "#1d4ed8",
          desc: "Icy bodies that release gas and dust tails when approaching the Sun."
        },
        {
          name: "Meteoroids",
          tag: "Space Rocks",
          color: "#d1d5db",
          accent: "#374151",
          desc: "Small rocky or metallic fragments traveling through interplanetary space."
        },
        {
          name: "Meteors & Meteorites",
          tag: "Atmosphere / Ground",
          color: "#fdba74",
          accent: "#c2410c",
          desc: "Streaks of light when entering Earth's atmosphere (meteors); surviving rocks are meteorites."
        }
      ]
    },
    exoplanets: {
      label: "Exoplanets",
      items: [
        {
          name: "Hot Jupiters & Super-Earths",
          tag: "Outside Solar System",
          color: "#f472b6",
          accent: "#831843",
          desc: "Planets orbiting other stars - outside our Solar System's catalog."
        }
      ]
    }
  };

  function makeOrbSvg(item) {
    const isHaumea = item.name === "Haumea";
    const rx = isHaumea ? 46 : 34;
    const ry = isHaumea ? 24 : 34;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><defs><radialGradient id="g" cx="35%" cy="30%"><stop offset="0%" stop-color="${item.color}"/><stop offset="100%" stop-color="${item.accent}"/></radialGradient></defs><rect width="120" height="80" fill="#060b18"/><ellipse cx="60" cy="40" rx="${rx}" ry="${ry}" fill="url(#g)"/></svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  window.SolarAtlasBeyond = {
    mount(containerId) {
      const el = document.getElementById(containerId);
      if (!el) return;

      const keys = Object.keys(BEYOND_GROUPS);
      let activeKey = "dwarf";

      el.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap; margin-bottom:14px;">
          <div>
            <p class="eyebrow" style="margin-bottom:4px;">Beyond the 8 Planets</p>
            <h2>What Else Is in Real Space?</h2>
          </div>
          <div id="beyondTabs" style="display:flex; gap:8px; flex-wrap:wrap;">
            ${keys
              .map(
                (k) => `<button type="button" class="btn ghost beyond-tab ${k === activeKey ? "active" : ""}" data-key="${k}">${BEYOND_GROUPS[k].label}</button>`
              )
              .join("")}
          </div>
        </div>
        <div id="beyondGrid" class="cards-grid"></div>
      `;

      const grid = document.getElementById("beyondGrid");
      const tabs = el.querySelectorAll(".beyond-tab");

      function render() {
        const group = BEYOND_GROUPS[activeKey];
        grid.innerHTML = group.items
          .map((item) => {
            const fallback = makeOrbSvg(item);
            const src = item.image || fallback;
            return `
              <div class="spec-card" style="display:flex; flex-direction:column; gap:10px; overflow:hidden;">
                <img
                  src="${src}"
                  alt="${item.name}"
                  onerror="this.onerror=null;this.src='${fallback}';"
                  style="width:100%; height:140px; object-fit:cover; border-radius:10px; border:1px solid var(--border); background:#060b18;"
                />
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                  <strong>${item.name}</strong>
                  <span class="badge">${item.tag}</span>
                </div>
                <p class="tagline" style="margin:0; font-size:0.9rem;">${item.desc}</p>
              </div>
            `;
          })
          .join("");
      }

      tabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          activeKey = btn.dataset.key;
          tabs.forEach((b) => b.classList.toggle("active", b === btn));
          render();
        });
      });

      render();
    }
  };
})();
