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