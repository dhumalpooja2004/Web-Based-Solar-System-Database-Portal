(function () {
  const WORLD_COUNTRIES = [
    ["in", "India", "Asia", "ISRO space & Earth-observation missions."],
    ["us", "United States", "Americas", "NASA, NOAA, and deep-space telemetry."],
    ["gb", "United Kingdom", "Europe", "Space weather, optics, and Earth science."],
    ["fr", "France", "Europe", "CNES & ESA launch and climate programs."],
    ["de", "Germany", "Europe", "DLR radar imaging and solar research."],
    ["jp", "Japan", "Asia", "JAXA lunar, solar, and weather missions."],
    ["cn", "China", "Asia", "Chang'e, Fengyun, and solar observatories."],
    ["ru", "Russia", "Europe", "Orbital tracking and space science."],
    ["ca", "Canada", "Americas", "RADARSAT and lunar robotics."],
    ["au", "Australia", "Oceania", "Deep-space ground stations & monitoring."],
    ["br", "Brazil", "Americas", "Amazon & equatorial satellite tracking."],
    ["za", "South Africa", "Africa", "Southern Hemisphere astronomy & tracking."],
    ["eg", "Egypt", "Africa", "North African Earth & space initiatives."],
    ["ng", "Nigeria", "Africa", "West African satellite observation."],
    ["ke", "Kenya", "Africa", "East African equatorial tracking & science."],
    ["ae", "United Arab Emirates", "Asia", "Interplanetary & orbital research."],
    ["sa", "Saudi Arabia", "Asia", "Regional satellite & space programs."],
    ["kr", "South Korea", "Asia", "KARI lunar & Earth-observation missions."],
    ["id", "Indonesia", "Asia", "Archipelago climate & disaster satellites."],
    ["it", "Italy", "Europe", "ASI modules, radar, and space science."],
    ["es", "Spain", "Europe", "Deep-space tracking & Earth observation."],
    ["se", "Sweden", "Europe", "Polar satellites & atmospheric research."],
    ["no", "Norway", "Europe", "Arctic ground stations & climate data."],
    ["ch", "Switzerland", "Europe", "Precision space instruments & sensors."],
    ["nl", "Netherlands", "Europe", "Atmospheric & Earth-observation payloads."],
    ["mx", "Mexico", "Americas", "Regional Earth & space research."],
    ["ar", "Argentina", "Americas", "Earth observation & deep-space antennas."],
    ["cl", "Chile", "Americas", "World-class astronomy & sky surveys."],
    ["nz", "New Zealand", "Oceania", "Southern sky & orbital launch support."],
    ["il", "Israel", "Asia", "Compact satellites & space engineering."]
  ];

  function getDistanceLabel(mode, countryName) {
    if (mode === "earth") return `${countryName} — 0 km (Surface Base)`;
    if (mode === "moon") return "~384,400 km (avg from Earth)";
    return "~149.6M km (1 AU avg)";
  }

  function getCountryDescription(mode, name, baseNote) {
    if (mode === "earth") {
      return `${name} is a global reference point on Earth. ${baseNote}`;
    }
    if (mode === "moon") {
      return `Approximate Earth–Moon distance applies to ${name} (~384,400 km). ${baseNote}`;
    }
    return `Approximate Sun–Earth baseline applies to ${name} (~1 AU). ${baseNote}`;
  }

  function flagImgHtml(code, name) {
    const safeCode = String(code || "").toLowerCase();
    return `
      <img
        class="flag-img"
        src="https://flagcdn.com/w40/${safeCode}.png"
        alt="${name} flag"
        loading="lazy"
        onerror="this.style.display='none';this.nextElementSibling.style.display='inline-flex';"
      />
      <span class="flag-fallback" style="display:none;">${safeCode.toUpperCase()}</span>
    `;
  }

  window.SolarAtlasCountries = {
    mount(containerId, mode) {
      const mountEl = document.getElementById(containerId);
      if (!mountEl) return;

      const badgeText =
        mode === "earth"
          ? "Surface Baseline"
          : mode === "moon"
          ? "Avg ~384,400 km"
          : "~149.6M km (1 AU)";

      mountEl.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
          <div>
            <p class="eyebrow" style="margin-bottom:4px;">Global Reference</p>
            <h2>Countries & Distance Overview</h2>
          </div>
          <div class="country-toolbar">
            <select id="regionFilter_${mode}" class="country-search" style="min-width:140px;">
              <option value="All">All Regions</option>
              <option value="Asia">Asia</option>
              <option value="Europe">Europe</option>
              <option value="Africa">Africa</option>
              <option value="Americas">Americas</option>
              <option value="Oceania">Oceania</option>
            </select>
            <input id="countrySearch_${mode}" class="country-search" type="search" placeholder="Search country..." />
            <span class="badge">${badgeText}</span>
          </div>
        </div>
        <div id="countryCards_${mode}" class="country-grid"></div>
      `;

      const cardsEl = document.getElementById(`countryCards_${mode}`);
      const searchEl = document.getElementById(`countrySearch_${mode}`);
      const regionEl = document.getElementById(`regionFilter_${mode}`);

      function draw() {
        const q = searchEl.value.trim().toLowerCase();
        const region = regionEl.value;
        const list = WORLD_COUNTRIES.filter(([code, name, reg, note]) => {
          const matchReg = region === "All" || reg === region;
          const matchQ =
            !q ||
            name.toLowerCase().includes(q) ||
            code.toLowerCase().includes(q) ||
            note.toLowerCase().includes(q);
          return matchReg && matchQ;
        });

        cardsEl.innerHTML = list.length
          ? list
              .map(
                ([code, name, reg, note]) => `
              <div class="country-card">
                <div class="country-top">
                  ${flagImgHtml(code, name)}
                  <div>
                    <strong>${name}</strong>
                    <span class="country-dist">${getDistanceLabel(mode, name)}</span>
                  </div>
                </div>
                <p class="country-note">${getCountryDescription(mode, name, note)}</p>
                <small class="muted">${reg}</small>
              </div>
            `
              )
              .join("")
          : `<p class="muted">No matching country found.</p>`;
      }

      searchEl.addEventListener("input", draw);
      regionEl.addEventListener("change", draw);
      draw();
    }
  };
})();
