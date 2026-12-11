CREATE DATABASE IF NOT EXISTS sistema_incendio;
USE sistema_incendio;

CREATE TABLE IF NOT EXISTS lecturas (
    id Int auto_increment,
    temperatura DOUBLE NOT NULL,
    estado VARCHAR(20) NOT NULL,
    fecha_hora DATETIME NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS avisos (
    id Int  auto_increment,
    temperatura DOUBLE NOT NULL,
    estado VARCHAR(100) NOT NULL,
    fecha_hora DATETIME NOT NULL,
	PRIMARY KEY (id)
);

INSERT INTO lecturas ( temperatura, estado, fecha_hora) VALUES
( 27.5, 'Temperatura normal', '2026-12-10 08:00:00'),
( 28.2, 'Temperatura normal', '2026-12-10 08:15:00'),
( 31.8, 'Temperatura elevada', '2026-12-10 08:30:00'),
( 35.6, 'ALERTA: temperatura crítica', '2026-12-10 08:45:00'),
( 29.1, 'Temperatura normal', '2026-12-10 09:00:00');

-- Alertas
INSERT INTO avisos (temperatura, estado, fecha_hora) VALUES
(27.5, 'Temperatura normal', '2026-12-10 08:00:00'),
(28.2, 'Temperatura normal', '2026-12-10 08:15:00'),
(31.8, 'Temperatura elevada', '2026-12-10 08:30:00'),
(35.6, 'ALERTA: temperatura crítica', '2026-12-10 08:45:00'),
(29.1, 'Temperatura normal', '2026-12-10 09:00:00');
