CREATE DATABASE IF NOT EXISTS flotasmart
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE flotasmart;

CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(120) NOT NULL,
    correo VARCHAR(150) NOT NULL,
    contrasena VARCHAR(120) NOT NULL,
    rol VARCHAR(50) NOT NULL DEFAULT 'administrador',
    PRIMARY KEY (id_usuario),
    UNIQUE KEY uq_usuarios_correo (correo)
);

CREATE TABLE IF NOT EXISTS vehiculos (
    id_vehiculo INT NOT NULL AUTO_INCREMENT,
    placa VARCHAR(20) NOT NULL,
    marca VARCHAR(80) NOT NULL,
    modelo VARCHAR(80) NOT NULL,
    anio INT NOT NULL,
    estado_actual VARCHAR(40) NOT NULL DEFAULT 'activo',
    PRIMARY KEY (id_vehiculo),
    UNIQUE KEY uq_vehiculos_placa (placa)
);

CREATE TABLE IF NOT EXISTS historial_uso (
    id_uso INT NOT NULL AUTO_INCREMENT,
    id_vehiculo INT NOT NULL,
    id_usuario INT NOT NULL,
    proposito VARCHAR(150) NOT NULL,
    fecha_salida DATETIME NOT NULL,
    kilometraje_salida INT NOT NULL,
    fecha_retorno DATETIME NULL,
    kilometraje_retorno INT NULL,
    PRIMARY KEY (id_uso),
    KEY idx_historial_vehiculo (id_vehiculo),
    KEY idx_historial_usuario (id_usuario),
    CONSTRAINT fk_historial_vehiculo FOREIGN KEY (id_vehiculo) REFERENCES vehiculos (id_vehiculo),
    CONSTRAINT fk_historial_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios (id_usuario)
);

CREATE TABLE IF NOT EXISTS eventos (
    id_evento INT NOT NULL AUTO_INCREMENT,
    id_vehiculo INT NOT NULL,
    tipo_evento VARCHAR(120) NOT NULL,
    descripcion TEXT NOT NULL,
    causa_raiz VARCHAR(150) NULL,
    fecha_evento DATETIME NOT NULL,
    costo DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    PRIMARY KEY (id_evento),
    KEY idx_eventos_vehiculo (id_vehiculo),
    CONSTRAINT fk_eventos_vehiculo FOREIGN KEY (id_vehiculo) REFERENCES vehiculos (id_vehiculo)
);

INSERT INTO usuarios (nombre, correo, contrasena, rol)
SELECT 'Administrador', 'admin@flotasmart.com', '123456', 'administrador'
WHERE NOT EXISTS (
    SELECT 1 FROM usuarios WHERE correo = 'admin@flotasmart.com'
);

INSERT INTO vehiculos (placa, marca, modelo, anio, estado_actual)
SELECT 'ABC-123', 'Toyota', 'Hilux', 2022, 'activo'
WHERE NOT EXISTS (
    SELECT 1 FROM vehiculos WHERE placa = 'ABC-123'
);

INSERT INTO vehiculos (placa, marca, modelo, anio, estado_actual)
SELECT 'DEF-456', 'Nissan', 'Frontier', 2021, 'activo'
WHERE NOT EXISTS (
    SELECT 1 FROM vehiculos WHERE placa = 'DEF-456'
);
