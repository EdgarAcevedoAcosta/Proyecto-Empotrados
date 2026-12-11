CREATE TABLE IF NOT EXISTS lecturas (
    id BIGINT NOT NULL AUTO_INCREMENT,
    temperatura DOUBLE NOT NULL,
    estado VARCHAR(100) NOT NULL,
    fecha_hora DATETIME NOT NULL,
    PRIMARY KEY (id)
);

INSERT INTO lecturas (temperatura, estado, fecha_hora) VALUES
(27.5, 'Temperatura normal', '2026-12-10 08:00:00'),
(28.2, 'Temperatura normal', '2026-12-10 08:15:00'),
(31.8, 'Temperatura elevada', '2026-12-10 08:30:00'),
(35.6, 'ALERTA: temperatura critica', '2026-12-10 08:45:00'),
(29.1, 'Temperatura normal', '2026-12-10 09:00:00');
