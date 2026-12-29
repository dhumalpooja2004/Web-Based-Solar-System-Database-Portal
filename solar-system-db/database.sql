CREATE DATABASE IF NOT EXISTS solar_system_db;
USE solar_system_db;

DROP TABLE IF EXISTS celestial_bodies;

CREATE TABLE celestial_bodies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(50) NOT NULL UNIQUE,
  body_order INT NOT NULL,
  name VARCHAR(80) NOT NULL,
  category VARCHAR(40) NOT NULL,
  tagline VARCHAR(255) NOT NULL,
  accent_color VARCHAR(20) DEFAULT '#38bdf8',
  image_url VARCHAR(255) NOT NULL,
  distance_from_parent VARCHAR(100),
  diameter_km VARCHAR(80),
  mass_info VARCHAR(100),
  gravity_ms2 VARCHAR(60),
  orbital_period VARCHAR(80),
  day_length VARCHAR(80),
  surface_temp VARCHAR(80),
  moons_count INT DEFAULT 0,
  atmosphere TEXT,
  overview TEXT NOT NULL,
  fun_facts JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO celestial_bodies (
  slug, body_order, name, category, tagline, accent_color, image_url,
  distance_from_parent, diameter_km, mass_info, gravity_ms2,
  orbital_period, day_length, surface_temp, moons_count, atmosphere, overview, fun_facts
) VALUES
('sun', 0, 'Sun', 'Star', 'G-type main-sequence star holding 99.86% of Solar System mass', '#f59e0b',
 '/images/sun.jpg', '0 km (Center)', '1,392,700 km', '1.989 × 10³⁰ kg', '274.0 m/s²',
 '~230M yrs (Galactic)', '25–35 Earth days', '5,500°C (photosphere)', 8,
 '73% Hydrogen, 25% Helium, 2% heavier elements',
 'The Sun is a glowing sphere of plasma powered by nuclear fusion in its core. Its gravity keeps planets, moons, asteroids, and comets in orbit.',
 JSON_ARRAY('Core temperature reaches ~15 million °C.', 'Light takes about 8 minutes 20 seconds to reach Earth.', 'About 1.3 million Earths could fit inside the Sun.')),

('mercury', 1, 'Mercury', 'Terrestrial', 'Swift, cratered inner world closest to the Sun', '#94a3b8',
 '/images/mercury.jpg', '57.9M km from Sun', '4,879 km', '3.30 × 10²³ kg', '3.7 m/s²',
 '88 Earth days', '58.6 Earth days', '-180°C to 430°C', 0,
 'Extremely thin exosphere (O₂, Na, H₂)',
 'The smallest planet in the Solar System experiences dramatic temperature swings because it lacks a thick heat-trapping atmosphere.',
 JSON_ARRAY('Caloris Basin is one of the largest impact craters.', 'A solar day on Mercury lasts 176 Earth days.')),

('venus', 2, 'Venus', 'Terrestrial', 'Runaway greenhouse world beneath sulfuric clouds', '#eab308',
 '/images/venus.jpg', '108.2M km from Sun', '12,104 km', '4.87 × 10²⁴ kg', '8.87 m/s²',
 '225 Earth days', '243 Earth days (retrograde)', '465°C avg', 0,
 '96.5% CO₂, 3.5% N₂',
 'Similar in size to Earth, Venus is the hottest planet due to dense carbon dioxide clouds and rotates backwards compared to most planets.',
 JSON_ARRAY('Surface pressure is ~92 times Earth’s.', 'Its day is longer than its year.')),

('earth', 3, 'Earth', 'Terrestrial', 'Liquid-water oasis with life and a protective magnetosphere', '#38bdf8',
 '/images/earth.jpg', '149.6M km from Sun', '12,742 km', '5.97 × 10²⁴ kg', '9.81 m/s²',
 '365.25 days', '23h 56m', '-88°C to 58°C', 1,
 '78% Nitrogen, 21% Oxygen, 1% Argon & CO₂',
 'The only known astronomical body harboring life. Roughly 71% of its surface is covered by liquid water, shielded by ozone and magnetic fields.',
 JSON_ARRAY('Moves around the Sun at ~107,000 km/h.', 'Plate tectonics continuously recycle its crust.')),

('moon', 4, 'Moon', 'Natural Satellite', 'Earth’s tidally locked companion shaping tides and nights', '#cbd5e1',
 '/images/moon.jpg', '384,400 km from Earth', '3,474 km', '7.35 × 10²² kg', '1.62 m/s²',
 '27.3 Earth days', '27.3 Earth days', '-173°C to 127°C', 0,
 'Virtually none (tenuous exosphere)',
 'Formed likely after a giant impact early in Solar System history, the Moon stabilizes Earth’s axial tilt and drives ocean tides.',
 JSON_ARRAY('Always shows the same near side to Earth.', 'Drifts away from Earth by ~3.8 cm per year.')),

('mars', 5, 'Mars', 'Terrestrial', 'Iron-oxide desert with Olympus Mons and ancient riverbeds', '#ef4444',
 '/images/mars.jpg', '227.9M km from Sun', '6,779 km', '6.42 × 10²³ kg', '3.72 m/s²',
 '687 Earth days', '24h 37m', '-140°C to 20°C', 2,
 '95% CO₂, 2.6% N₂, 1.9% Ar',
 'Known as the Red Planet, Mars hosts the tallest volcano and deepest canyon in the Solar System and remains a prime target for astrobiology.',
 JSON_ARRAY('Olympus Mons is ~21.9 km high.', 'Has polar water and dry-ice caps.')),

('jupiter', 6, 'Jupiter', 'Gas Giant', 'Colossal gas giant with storm bands and the Great Red Spot', '#fb923c',
 '/images/jupiter.jpg', '778.5M km from Sun', '139,820 km', '1.90 × 10²⁷ kg', '24.79 m/s²',
 '11.86 Earth years', '9h 55m', '-110°C cloud tops', 95,
 '~90% Hydrogen, ~10% Helium',
 'More than twice as massive as all other planets combined, Jupiter shapes asteroid orbits and has dozens of moons including Europa and Ganymede.',
 JSON_ARRAY('Shortest day among all planets.', 'Great Red Spot is a centuries-old anticyclone.')),

('saturn', 7, 'Saturn', 'Gas Giant', 'Iconic icy-ringed giant with low average density', '#facc15',
 '/images/saturn.jpg', '1.43B km from Sun', '116,460 km', '5.68 × 10²⁶ kg', '10.44 m/s²',
 '29.45 Earth years', '10h 33m', '-140°C cloud tops', 146,
 '96% Hydrogen, 3% Helium',
 'Famous for its bright ring system made of water-ice particles and rock debris, Saturn has an average density lower than liquid water.',
 JSON_ARRAY('Titan has a thick nitrogen atmosphere and methane lakes.', 'Hexagonal jet stream surrounds its north pole.')),

('uranus', 8, 'Uranus', 'Ice Giant', 'Sideways-tilted ice giant with pale cyan methane haze', '#22d3ee',
 '/images/uranus.jpg', '2.87B km from Sun', '50,724 km', '8.68 × 10²⁵ kg', '8.69 m/s²',
 '84 Earth years', '17h 14m (retrograde)', '-195°C avg', 28,
 '83% Hydrogen, 15% Helium, 2.3% Methane',
 'Rotating on an axial tilt of nearly 98 degrees, Uranus appears to roll around the Sun with faint dark rings.',
 JSON_ARRAY('Coldest planetary atmosphere record (-224°C).', 'Seasons last over 20 Earth years each.')),

('neptune', 9, 'Neptune', 'Ice Giant', 'Supersonic azure outer giant with deep interior heat', '#3b82f6',
 '/images/neptune.jpg', '4.50B km from Sun', '49,244 km', '1.02 × 10²⁶ kg', '11.15 m/s²',
 '164.8 Earth years', '16h 06m', '-200°C avg', 16,
 '80% Hydrogen, 19% Helium, 1.5% Methane',
 'The farthest major planet from the Sun, Neptune experiences the fastest recorded planetary winds and radiates more heat than it receives.',
 JSON_ARRAY('Winds can exceed 2,000 km/h.', 'Triton orbits backwards and is likely a captured KBO.'));

-- ==========================================
-- Space Missions & Satellites Module
-- ==========================================
DROP TABLE IF EXISTS space_missions;

CREATE TABLE space_missions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mission_name VARCHAR(120) NOT NULL,
  agency VARCHAR(80) NOT NULL,
  country VARCHAR(80) NOT NULL,
  target_body_slug VARCHAR(50) NOT NULL,
  launch_date DATE,
  duration VARCHAR(80),
  mission_type VARCHAR(60),
  crew_members VARCHAR(255) DEFAULT 'Uncrewed',
  collaborators VARCHAR(255) DEFAULT 'None',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_mission_target_body
    FOREIGN KEY (target_body_slug) REFERENCES celestial_bodies(slug)
    ON UPDATE CASCADE ON DELETE RESTRICT
);

INSERT INTO space_missions (
  mission_name, agency, country, target_body_slug, launch_date,
  duration, mission_type, crew_members, collaborators, notes
) VALUES
('Chandrayaan-3', 'ISRO', 'India', 'moon', '2023-07-14',
 '14 Earth days (surface)', 'Lander & Rover', 'Uncrewed',
 'ESA/NASA deep space tracking support',
 'Launched via LVM3-M4; Vikram lander and Pragyan rover touched down near the lunar south pole.'),

('Apollo 11', 'NASA', 'USA', 'moon', '1969-07-16',
 '8 days, 3 hrs', 'Crewed Landing', 'Neil Armstrong, Buzz Aldrin, Michael Collins',
 'NASA contractors & global tracking network',
 'First crewed lunar landing in the Sea of Tranquility via Saturn V.'),

('Mangalyaan (MOM)', 'ISRO', 'India', 'mars', '2013-11-05',
 '~8 years in orbit', 'Orbiter', 'Uncrewed', 'None (Indigenous)',
 'Launched via PSLV-C25; entered Mars orbit on first attempt.'),

('Aditya-L1', 'ISRO', 'India', 'sun', '2023-09-02',
 '5+ years (planned)', 'Solar Observatory', 'Uncrewed', 'None (Indigenous)',
 'Placed in a halo orbit around the Sun-Earth L1 Lagrange point.'),

('Perseverance', 'NASA', 'USA', 'mars', '2020-07-30',
 'Ongoing', 'Rover', 'Uncrewed', 'ESA/international payload teams',
 'Landed in Jezero Crater with the Ingenuity Mars helicopter.');
