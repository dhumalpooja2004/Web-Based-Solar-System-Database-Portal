const SPACE_PALETTES = {
  sun: { primary: "#fbbf24", secondary: "#ea580c", ring: false },
  mercury: { primary: "#cbd5e1", secondary: "#64748b", ring: false },
  venus: { primary: "#fde047", secondary: "#ca8a04", ring: false },
  earth: { primary: "#38bdf8", secondary: "#1d4ed8", ring: false },
  moon: { primary: "#e2e8f0", secondary: "#475569", ring: false },
  mars: { primary: "#f87171", secondary: "#991b1b", ring: false },
  jupiter: { primary: "#fdba74", secondary: "#9a3412", ring: false },
  saturn: { primary: "#fef08a", secondary: "#a16207", ring: true },
  uranus: { primary: "#67e8f9", secondary: "#0e7490", ring: true },
  neptune: { primary: "#60a5fa", secondary: "#1e3a8a", ring: false },
};

function getSpaceVisualSvg(slug, name = "Body", accent = "#38bdf8", size = 320) {
  const key = (slug || "").toLowerCase();
  const p = SPACE_PALETTES[key] || { primary: accent, secondary: "#0f172a", ring: false };
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.27;
  const gradId = `grad_${key}_${size}`;
  const glowId = `glow_${key}_${size}`;

  const ringSvg = p.ring
    ? `<ellipse cx="${cx}" cy="${cy}" rx="${r * 1.85}" ry="${r * 0.42}" fill="none" stroke="${p.primary}" stroke-width="${Math.max(4, size * 0.025)}" stroke-opacity="0.72" transform="rotate(-18 ${cx} ${cy})" />`
    : "";

  const stripeSvg =
    key === "jupiter" || key === "saturn"
      ? `<g opacity="0.35" clip-path="url(#clip_${key}_${size})">
           <rect x="${cx - r}" y="${cy - r * 0.55}" width="${r * 2}" height="${r * 0.22}" fill="#fff7ed" />
           <rect x="${cx - r}" y="${cy - r * 0.1}" width="${r * 2}" height="${r * 0.25}" fill="#7c2d12" />
           <rect x="${cx - r}" y="${cy + r * 0.35}" width="${r * 2}" height="${r * 0.2}" fill="#fed7aa" />
         </g>`
      : key === "earth"
      ? `<g opacity="0.55" clip-path="url(#clip_${key}_${size})">
           <circle cx="${cx - r * 0.35}" cy="${cy - r * 0.2}" r="${r * 0.38}" fill="#22c55e" />
           <circle cx="${cx + r * 0.45}" cy="${cy + r * 0.3}" r="${r * 0.3}" fill="#15803d" />
         </g>`
      : "";

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="100%" height="100%">
      <defs>
        <radialGradient id="${gradId}" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="${p.primary}" />
          <stop offset="68%" stop-color="${p.secondary}" />
          <stop offset="100%" stop-color="#050811" />
        </radialGradient>
        <filter id="${glowId}" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="${size * 0.045}" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="clip_${key}_${size}">
          <circle cx="${cx}" cy="${cy}" r="${r}" />
        </clipPath>
      </defs>
      <rect width="${size}" height="${size}" fill="#060a14" />
      <circle cx="${size * 0.18}" cy="${size * 0.2}" r="1.5" fill="#fff" opacity="0.7" />
      <circle cx="${size * 0.82}" cy="${size * 0.26}" r="1.8" fill="#fff" opacity="0.8" />
      <circle cx="${size * 0.74}" cy="${size * 0.78}" r="1.2" fill="#fff" opacity="0.6" />
      <circle cx="${size * 0.25}" cy="${size * 0.82}" r="1.4" fill="#fff" opacity="0.5" />
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${gradId})" filter="url(#${glowId})" />
      ${stripeSvg}
      ${ringSvg}
      <text x="${cx}" y="${size - 16}" text-anchor="middle" fill="#e2e8f0" font-size="${Math.max(13, size * 0.055)}" font-family="system-ui, sans-serif" opacity="0.85">${name}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function parseFacts(raw) {
  if (Array.isArray(raw)) return raw;
  try {
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

(function injectSolarAtlasLogo() {
  const brandLink = document.querySelector(".topbar .brand");
  if (!brandLink || brandLink.querySelector(".brand-mark")) return;

  const text = (brandLink.textContent || "Solar Atlas").trim();
  brandLink.innerHTML = `
    <svg class="brand-mark" viewBox="0 0 36 36" fill="none" aria-hidden="true" style="width:30px;height:30px;flex-shrink:0;">
      <defs>
        <radialGradient id="atlasSunGrad" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fef08a" />
          <stop offset="65%" stop-color="#f59e0b" />
          <stop offset="100%" stop-color="#ea580c" />
        </radialGradient>
        <linearGradient id="atlasOrbitGrad" x1="4" y1="6" x2="32" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38bdf8" />
          <stop offset="100%" stop-color="#818cf8" />
        </linearGradient>
      </defs>
      <ellipse cx="18" cy="18" rx="15" ry="6.5" transform="rotate(-24 18 18)" stroke="url(#atlasOrbitGrad)" stroke-width="1.8" />
      <circle cx="18" cy="18" r="6.5" fill="url(#atlasSunGrad)" />
      <circle cx="29.5" cy="12.5" r="2.6" fill="#38bdf8" />
    </svg>
    <span>${text}</span>
  `;
})();
