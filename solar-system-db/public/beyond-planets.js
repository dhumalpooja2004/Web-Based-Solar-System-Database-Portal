(function () {
  const BEYOND_GROUPS = {
    dwarf: {
      label: "Dwarf Planets",
      items: [
        { name: "Pluto", tag: "Kuiper Belt", desc: "गोल बर्फाळ बटू ग्रह; त्याला Charon सह मोठी उपग्रह प्रणाली आहे." },
        { name: "Ceres", tag: "Asteroid Belt", desc: "Asteroid Belt मधील सर्वात मोठी वस्तू आणि एकमेव बटू ग्रह." },
        { name: "Eris", tag: "Scattered Disc", desc: "Neptune च्या खूप पलीकडे असलेला मोठा बटू ग्रह." },
        { name: "Haumea", tag: "Kuiper Belt", desc: "वेगवान फिरण्यामुळे चपटा/अंडाकृती दिसणारा बटू ग्रह." },
        { name: "Makemake", tag: "Kuiper Belt", desc: "थंड, बर्फाळ पृष्ठभाग असलेला Kuiper Belt मधील बटू ग्रह." }
      ]
    },
    moons: {
      label: "Notable Moons",
      items: [
        { name: "Moon (Earth)", tag: "1 Moon", desc: "पृथ्वीची भरती-ओहोटी आणि अक्ष स्थिर ठेवण्यास मदत करतो." },
        { name: "Phobos & Deimos (Mars)", tag: "2 Moons", desc: "मंगळाचे दोन लहान, अनियमित आकाराचे उपग्रह." },
        { name: "Europa & Ganymede (Jupiter)", tag: "Galilean Moons", desc: "Ganymede हा सूर्यमालेतील सर्वात मोठा उपग्रह; Europa खाली महासागर असण्याची शक्यता." },
        { name: "Titan & Enceladus (Saturn)", tag: "Saturn Moons", desc: "Titan ला दाट वातावरण आहे; Enceladus वरून बर्फाचे फवारे बाहेर पडतात." }
      ]
    },
    belts: {
      label: "Belts & Clouds",
      items: [
        { name: "Asteroid Belt", tag: "Mars – Jupiter", desc: "खडक आणि धातूंचे असंख्य तुकडे; अंतराळयानांसाठी मोकळी जागाही भरपूर आहे." },
        { name: "Kuiper Belt", tag: "Beyond Neptune", desc: "बर्फाळ खगोलीय वस्तूंचा पट्टा; Pluto आणि अनेक dwarf planets इथे आहेत." },
        { name: "Oort Cloud", tag: "Outer Boundary", desc: "सूर्यमालेच्या अगदी दूरचा गोलाकार बर्फाळ ढग." }
      ]
    },
    comets: {
      label: "Comets & Meteoroids",
      items: [
        { name: "Comets", tag: "Ice & Dust", desc: "सूर्याजवळ आल्यावर बर्फाची वाफ होऊन चमकणारी शेपटी तयार होते." },
        { name: "Meteoroids", tag: "Space Rocks", desc: "अंतराळातील लहान दगड/कण." },
        { name: "Meteors & Meteorites", tag: "Atmosphere / Ground", desc: "वातावरणात जळताना उल्का (meteors); जमिनीवर पडल्यास meteorites." }
      ]
    },
    exoplanets: {
      label: "Exoplanets",
      items: [
        { name: "Hot Jupiters & Super-Earths", tag: "Outside Solar System", desc: "इतर ताऱ्यांभोवती फिरणारे ग्रह — आपल्या Solar System चा भाग नाहीत." }
      ]
    }
  };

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
          .map(
            (item) => `
          <div class="spec-card" style="display:flex; flex-direction:column; gap:8px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <strong>${item.name}</strong>
              <span class="badge">${item.tag}</span>
            </div>
            <p class="tagline" style="margin:0; font-size:0.9rem;">${item.desc}</p>
          </div>
        `
          )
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
