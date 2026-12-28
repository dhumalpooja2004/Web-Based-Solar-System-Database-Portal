CREATE DATABASE IF NOT EXISTS solar_system_db;
USE solar_system_db;

CREATE TABLE IF NOT EXISTS planets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(50) NOT NULL UNIQUE,
    planet_order INT NOT NULL,
    name VARCHAR(50) NOT NULL,
    tagline VARCHAR(255) NOT NULL,
    planet_type VARCHAR(80) NOT NULL,
    distance_from_sun VARCHAR(100) NOT NULL,
    orbital_period VARCHAR(100) NOT NULL,
    moons VARCHAR(100) NOT NULL,
    surface_temp VARCHAR(100) NOT NULL,
    atmosphere VARCHAR(255) NOT NULL,
    fun_fact TEXT NOT NULL
);

INSERT INTO planets (
    slug, planet_order, name, tagline, planet_type,
    distance_from_sun, orbital_period, moons, surface_temp, atmosphere, fun_fact
) VALUES
('mercury', 1, 'Mercury', 'Smallest planet and closest to the Sun', 'Terrestrial Planet', '57.9 million km', '88 Earth days', '0', '-180 °C to 430 °C', 'Very thin exosphere', 'Venus is hotter than Mercury despite being farther from the Sun.'),
('venus', 2, 'Venus', 'Hottest planet with thick CO2 clouds', 'Terrestrial Planet', '108.2 million km', '225 Earth days', '0', '~465 °C', 'Dense CO2 with sulfuric acid', 'Rotates backwards compared to most planets.'),
('earth', 3, 'Earth', 'Our home world with oceans and life', 'Terrestrial Planet', '149.6 million km', '365.25 days', '1 (Moon)', 'Average ~15 °C', 'Nitrogen, Oxygen, trace gases', 'About 71% of the surface is covered by water.'),
('mars', 4, 'Mars', 'The Red Planet rich in iron oxide', 'Terrestrial Planet', '227.9 million km', '687 Earth days', '2 (Phobos, Deimos)', 'Average ~-65 °C', 'Thin CO2', 'Home to Olympus Mons, the tallest known volcano in the solar system.'),
('jupiter', 5, 'Jupiter', 'Largest gas giant in the solar system', 'Gas Giant', '778.5 million km', '11.86 Earth years', '95+ confirmed', 'Cloud tops ~-110 °C', 'Hydrogen and Helium', 'The Great Red Spot is a giant storm larger than Earth.'),
('saturn', 6, 'Saturn', 'Famous for its bright icy ring system', 'Gas Giant', '1.43 billion km', '29.45 Earth years', '146+ confirmed', 'Cloud tops ~-140 °C', 'Hydrogen and Helium', 'Its average density is lower than liquid water.'),
('uranus', 7, 'Uranus', 'Ice giant with extreme axial tilt', 'Ice Giant', '2.87 billion km', '84 Earth years', '28 confirmed', 'Minimum ~-224 °C', 'Hydrogen, Helium, Methane', 'Orbits on its side with roughly a 98-degree tilt.'),
('neptune', 8, 'Neptune', 'Farthest major planet with strong winds', 'Ice Giant', '4.5 billion km', '164.8 Earth years', '16 confirmed', 'Cloud tops ~-200 °C', 'Hydrogen, Helium, Methane', 'Has the strongest sustained winds among the planets.')
ON DUPLICATE KEY UPDATE tagline = VALUES(tagline);