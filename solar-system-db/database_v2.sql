USE solar_system_db;

CREATE TABLE IF NOT EXISTS missions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  body_id INT NOT NULL,
  name VARCHAR(120) NOT NULL,
  agency VARCHAR(60) NOT NULL,
  launch_year INT,
  status VARCHAR(40),
  summary TEXT,
  FOREIGN KEY (body_id) REFERENCES celestial_bodies(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS moons (
  id INT AUTO_INCREMENT PRIMARY KEY,
  body_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  radius_km DECIMAL(10,2),
  orbital_period_days DECIMAL(10,2),
  notes VARCHAR(255),
  FOREIGN KEY (body_id) REFERENCES celestial_bodies(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS body_layers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  body_id INT NOT NULL,
  layer_order INT NOT NULL,
  layer_name VARCHAR(80) NOT NULL,
  composition VARCHAR(200),
  thickness_km VARCHAR(80),
  FOREIGN KEY (body_id) REFERENCES celestial_bodies(id) ON DELETE CASCADE
);

INSERT INTO missions (body_id, name, agency, launch_year, status, summary)
SELECT id, 'Chandrayaan-3', 'ISRO', 2023, 'Completed', 'Soft landing near the lunar south pole with Pragyan rover.'
FROM celestial_bodies WHERE slug = 'moon'
AND NOT EXISTS (SELECT 1 FROM missions WHERE name = 'Chandrayaan-3');

INSERT INTO missions (body_id, name, agency, launch_year, status, summary)
SELECT id, 'Mangalyaan (MOM)', 'ISRO', 2013, 'Completed', 'India’s first interplanetary mission orbiting Mars.'
FROM celestial_bodies WHERE slug = 'mars'
AND NOT EXISTS (SELECT 1 FROM missions WHERE name = 'Mangalyaan (MOM)');

INSERT INTO missions (body_id, name, agency, launch_year, status, summary)
SELECT id, 'Aditya-L1', 'ISRO', 2023, 'Active', 'Solar coronagraphy mission stationed at Sun-Earth L1 point.'
FROM celestial_bodies WHERE slug = 'sun'
AND NOT EXISTS (SELECT 1 FROM missions WHERE name = 'Aditya-L1');

INSERT INTO moons (body_id, name, radius_km, orbital_period_days, notes)
SELECT id, 'Moon (Luna)', 1737.40, 27.32, 'Tidally locked natural satellite of Earth.'
FROM celestial_bodies WHERE slug = 'earth'
AND NOT EXISTS (SELECT 1 FROM moons WHERE name = 'Moon (Luna)');

INSERT INTO moons (body_id, name, radius_km, orbital_period_days, notes)
SELECT id, 'Europa', 1560.80, 3.55, 'Icy crust with a subsurface saltwater ocean.'
FROM celestial_bodies WHERE slug = 'jupiter'
AND NOT EXISTS (SELECT 1 FROM moons WHERE name = 'Europa');

INSERT INTO body_layers (body_id, layer_order, layer_name, composition, thickness_km)
SELECT id, 1, 'Crust', 'Silicate rocks & continental/oceanic plates', '5 - 70 km'
FROM celestial_bodies WHERE slug = 'earth'
AND NOT EXISTS (SELECT 1 FROM body_layers WHERE layer_name = 'Crust');

INSERT INTO body_layers (body_id, layer_order, layer_name, composition, thickness_km)
SELECT id, 2, 'Mantle', 'Hot magnesium-iron silicate rock', '~2,890 km'
FROM celestial_bodies WHERE slug = 'earth'
AND NOT EXISTS (SELECT 1 FROM body_layers WHERE layer_name = 'Mantle');

INSERT INTO body_layers (body_id, layer_order, layer_name, composition, thickness_km)
SELECT id, 3, 'Core', 'Liquid outer & solid inner iron-nickel', '~3,480 km'
FROM celestial_bodies WHERE slug = 'earth'
AND NOT EXISTS (SELECT 1 FROM body_layers WHERE layer_name = 'Core');

