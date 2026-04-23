require('dotenv').config({ quiet: true });

const path = require('path');
const express = require('express');
const cors = require('cors');

const app = express();

const bd = require('./src/bd/conexion');
const rutasVehiculos = require('./src/rutas/vehiculos');
const rutasUsos = require('./src/rutas/usos');
const rutasEventos = require('./src/rutas/eventos');
const rutasHistorial = require('./src/rutas/historial');
const rutasUsuarios = require('./src/rutas/usuarios');

const puerto = Number(process.env.PORT) || 3000;
const host = process.env.HOST || '0.0.0.0';
const directorioPublico = __dirname;

app.disable('x-powered-by');
app.use(cors());
app.use(express.json());
app.use(express.static(directorioPublico, { index: false }));

app.use('/api/vehiculos', rutasVehiculos);
app.use('/api/usos', rutasUsos);
app.use('/api/eventos', rutasEventos);
app.use('/api/historial', rutasHistorial);
app.use('/api/usuarios', rutasUsuarios);

app.get('/api/health', (_req, res) => {
    res.json({ ok: true, mensaje: 'FlotaSmart activo' });
});

app.post('/api/login', (req, res) => {
    const { correo, contrasena } = req.body;
    const consulta = 'SELECT * FROM usuarios WHERE correo = ? AND contrasena = ?';

    bd.query(consulta, [correo, contrasena], (error, resultados) => {
        if (error) {
            console.error('Error en BD:', error);
            return res.status(500).json({ error: 'Error en la base de datos' });
        }

        if (resultados.length > 0) {
            return res.json({ mensaje: 'Login exitoso', usuario: resultados[0] });
        }

        return res.status(401).json({ error: 'Correo o contrasena incorrectos' });
    });
});

app.get('/', (_req, res) => {
    res.sendFile(path.join(directorioPublico, 'login.html'));
});

app.listen(puerto, host, () => {
    console.log(`Servidor FlotaSmart escuchando en http://${host}:${puerto}`);
    console.log(`Acceso local: http://localhost:${puerto}`);
});
