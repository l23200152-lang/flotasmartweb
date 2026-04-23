const express = require('express');

const enrutador = express.Router();
const bd = require('../bd/conexion');

enrutador.post('/', (req, res) => {
    const nombre = String(req.body.nombre || '').trim();
    const correo = String(req.body.correo || '').trim().toLowerCase();
    const contrasena = String(req.body.contrasena || '').trim();
    const rol = String(req.body.rol || 'empleado').trim().toLowerCase();

    if (!nombre || !correo || !contrasena) {
        return res.status(400).json({ error: 'Nombre, correo y contrasena son obligatorios' });
    }

    if (!['administrador', 'empleado'].includes(rol)) {
        return res.status(400).json({ error: 'Rol no valido' });
    }

    const consulta = 'INSERT INTO usuarios (nombre, correo, contrasena, rol) VALUES (?, ?, ?, ?)';

    bd.query(consulta, [nombre, correo, contrasena, rol], (error, resultados) => {
        if (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'El correo ya existe' });
            }

            console.error('Error al crear usuario:', error);
            return res.status(500).json({ error: 'No se pudo crear el usuario' });
        }

        return res.status(201).json({
            mensaje: 'Usuario creado con exito',
            usuario: {
                id_usuario: resultados.insertId,
                nombre,
                correo,
                rol
            }
        });
    });
});

module.exports = enrutador;
