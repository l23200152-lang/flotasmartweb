// ==========================================
// 1. FUNCIONES DE CARGA Y CONEXION BASICA
// ==========================================
const API_URL = window.FLOTA_CONFIG?.API_URL || 'http://localhost:3000';

function obtenerRolUsuario(usuario) {
    return (usuario?.rol || usuario?.rol_usuario || usuario?.tipo_usuario || '').toLowerCase();
}

async function cargarVehiculos() {
    try {
        const res = await fetch(`${API_URL}/api/vehiculos`);
        const vehiculos = await res.json();

        renderizarVehiculos(vehiculos);
        actualizarDashboard(vehiculos);
    } catch (error) {
        console.error('Error al cargar los vehiculos:', error);
    }
}

async function liberarVehiculo(idVehiculo) {
    if (confirm('Confirmas la liberacion del vehiculo?')) {
        try {
            const res = await fetch(`${API_URL}/api/vehiculos/${idVehiculo}/liberar`, { method: 'PUT' });
            if (res.ok) {
                window.location.reload();
            } else {
                alert('Hubo un error al intentar liberar el vehiculo.');
            }
        } catch (error) {
            console.error(error);
        }
    }
}

// ==========================================
// 2. FUNCIONES DE MODALES E HISTORIAL
// ==========================================

function abrirModalUso(idVehiculo) {
    document.getElementById('uso-id-vehiculo').value = idVehiculo;
    const usuario = JSON.parse(localStorage.getItem('usuarioFlota'));
    if (usuario && document.getElementById('uso-id-usuario')) {
        document.getElementById('uso-id-usuario').value = usuario.id_usuario || usuario.id || 1;
    }
    new bootstrap.Modal(document.getElementById('modal-uso')).show();
}

function abrirModalEvento(idVehiculo) {
    document.getElementById('evento-id-vehiculo').value = idVehiculo;
    new bootstrap.Modal(document.getElementById('modal-evento')).show();
}

async function abrirModalHistorial(idVehiculo) {
    new bootstrap.Modal(document.getElementById('modal-historial')).show();
    const tabla = document.getElementById('tabla-historial');
    tabla.innerHTML = '<tr><td colspan="3" class="text-center text-muted py-4"><div class="spinner-border text-primary" role="status"></div><br>Cargando datos...</td></tr>';

    try {
        const res = await fetch(`${API_URL}/api/historial/${idVehiculo}`);
        if (!res.ok) {
            throw new Error('No se pudo cargar el historial');
        }

        const historial = await res.json();
        tabla.innerHTML = '';

        if (historial.length === 0) {
            tabla.innerHTML = '<tr><td colspan="3" class="text-center text-muted">No hay registros previos para este vehiculo.</td></tr>';
            return;
        }

        historial.forEach((item) => {
            const fecha = item.fecha ? new Date(item.fecha).toLocaleDateString() : 'Sin fecha';
            const actividad = item.actividad || item.tipo_evento || item.proposito || 'Registro de sistema';
            const detalles = item.detalle || item.detalles || item.descripcion || 'Sin detalles adicionales';

            tabla.innerHTML += `
                <tr>
                    <td class="fw-bold text-muted">${fecha}</td>
                    <td><span class="badge bg-secondary">${actividad}</span></td>
                    <td class="small">${detalles}</td>
                </tr>
            `;
        });
    } catch (error) {
        console.error(error);
        tabla.innerHTML = '<tr><td colspan="3" class="text-center text-danger">No se pudo obtener el historial.</td></tr>';
    }
}

// ==========================================
// 3. DIBUJAR INTERFAZ
// ==========================================

function renderizarVehiculos(vehiculos) {
    const contenedor = document.getElementById('contenedor-vehiculos');
    if (!contenedor) {
        return;
    }

    contenedor.innerHTML = '';

    vehiculos.forEach((auto) => {
        const esActivo = auto.estado_actual.toLowerCase() === 'activo';
        const colorBadge = esActivo ? 'bg-activo' : 'bg-mantenimiento';
        const textoEstado = esActivo ? 'Activo' : 'En mantenimiento';

        let botonesHTML = '';
        if (esActivo) {
            botonesHTML = `
                <button class="btn btn-outline-success w-100 mb-2 fw-bold" style="border-radius: 10px;" onclick="abrirModalUso(${auto.id_vehiculo})">Autorizar salida</button>
                <button class="btn btn-outline-danger w-100 mb-2 fw-bold" style="border-radius: 10px;" onclick="abrirModalEvento(${auto.id_vehiculo})">Reportar incidencia</button>
            `;
        } else {
            botonesHTML = `
                <button class="btn w-100 mb-2 fw-bold" style="background-color: #d4af37; color: white; border-radius: 10px;" onclick="liberarVehiculo(${auto.id_vehiculo})">Liberar del taller</button>
            `;
        }

        contenedor.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="card p-4 h-100 border-0 shadow-sm" style="border-radius: 15px;">
                    <h4 class="fw-bold text-primary mb-0">${auto.marca} ${auto.modelo}</h4>
                    <p class="text-muted small mb-3">Ano: ${auto.anio}</p>
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <span class="text-muted fw-bold small">Placa:</span>
                        <span class="badge bg-secondary px-3 py-2" style="border-radius: 8px;">${auto.placa}</span>
                    </div>
                    <div class="d-flex justify-content-between align-items-center mb-4">
                        <span class="text-muted fw-bold small">Estado:</span>
                        <span class="status-badge ${colorBadge} px-3 py-2">${textoEstado}</span>
                    </div>
                    <div class="mt-auto">
                        ${botonesHTML}
                        <button class="btn btn-outline-primary w-100 fw-bold" style="border-radius: 10px;" onclick="abrirModalHistorial(${auto.id_vehiculo})">Ver historial</button>
                    </div>
                </div>
            </div>
        `;
    });
}

function actualizarDashboard(vehiculos) {
    const activos = vehiculos.filter((vehiculo) => vehiculo.estado_actual.toLowerCase() === 'activo').length;
    const enMantenimiento = vehiculos.filter((vehiculo) => vehiculo.estado_actual.toLowerCase() !== 'activo').length;

    const ctx = document.getElementById('graficaFlota');
    if (ctx) {
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Disponibles', 'En taller'],
                datasets: [{ data: [activos, enMantenimiento], backgroundColor: ['#2e8b57', '#d4af37'], borderWidth: 0 }]
            },
            options: { cutout: '60%', plugins: { legend: { position: 'bottom' } } }
        });
    }

    const ranking = document.getElementById('contenedor-ranking');
    if (ranking) {
        ranking.innerHTML = '';
        const autosEnTaller = vehiculos.filter((vehiculo) => vehiculo.estado_actual.toLowerCase() !== 'activo');
        if (autosEnTaller.length === 0) {
            ranking.innerHTML = '<p class="text-muted text-center mt-3">No hay unidades con fallas reportadas.</p>';
        } else {
            autosEnTaller.forEach((auto) => {
                ranking.innerHTML += `<div class="d-flex justify-content-between align-items-center mb-3 p-2 border-bottom"><span class="fw-bold">${auto.marca} ${auto.modelo}</span><span class="badge bg-danger rounded-pill px-3 py-2">En taller</span></div>`;
            });
        }
    }
}

// ==========================================
// 4. CAPTURAR FORMULARIOS Y ENVIAR AL SERVIDOR
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const usuario = JSON.parse(localStorage.getItem('usuarioFlota'));
    if (!usuario) {
        window.location.href = 'login.html';
        return;
    }

    const navUsuario = document.getElementById('nav-usuario-rol');
    if (navUsuario) {
        navUsuario.textContent = `Hola, ${usuario.nombre || 'Administrador'}`;
    }

    const btnCrearUsuario = document.getElementById('btn-abrir-modal-usuario');
    if (btnCrearUsuario && obtenerRolUsuario(usuario) !== 'administrador') {
        btnCrearUsuario.classList.add('d-none');
    }

    cargarVehiculos();

    const formEvento = document.getElementById('formulario-evento');
    if (formEvento) {
        formEvento.addEventListener('submit', async (e) => {
            e.preventDefault();
            const idVehiculo = document.getElementById('evento-id-vehiculo').value;

            try {
                const res = await fetch(`${API_URL}/api/eventos`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        id_vehiculo: idVehiculo,
                        tipo_evento: document.getElementById('evento-tipo').value,
                        descripcion: document.getElementById('evento-descripcion').value,
                        causa_raiz: document.getElementById('evento-causa').value,
                        costo: document.getElementById('evento-costo').value
                    })
                });

                if (!res.ok) {
                    throw new Error('No se pudo registrar el evento');
                }

                window.location.reload();
            } catch (error) {
                console.error('Error al reportar:', error);
                alert('Error al contactar al servidor.');
            }
        });
    }

    const formVehiculo = document.getElementById('formulario-vehiculo');
    if (formVehiculo) {
        formVehiculo.addEventListener('submit', async (e) => {
            e.preventDefault();
            try {
                const res = await fetch(`${API_URL}/api/vehiculos`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        placa: document.getElementById('input-placa').value,
                        marca: document.getElementById('input-marca').value,
                        modelo: document.getElementById('input-modelo').value,
                        anio: document.getElementById('input-anio').value,
                        estado_actual: 'Activo'
                    })
                });
                if (res.ok) {
                    window.location.reload();
                }
            } catch (error) {
                console.error(error);
            }
        });
    }

    const formUsuario = document.getElementById('formulario-usuario');
    if (formUsuario) {
        formUsuario.addEventListener('submit', async (e) => {
            e.preventDefault();

            try {
                const res = await fetch(`${API_URL}/api/usuarios`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        nombre: document.getElementById('input-usuario-nombre').value,
                        correo: document.getElementById('input-usuario-correo').value,
                        contrasena: document.getElementById('input-usuario-contrasena').value,
                        rol: document.getElementById('input-usuario-rol').value
                    })
                });

                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.error || 'No se pudo crear el usuario');
                }

                formUsuario.reset();
                const modalUsuario = bootstrap.Modal.getInstance(document.getElementById('modal-usuario'));
                if (modalUsuario) {
                    modalUsuario.hide();
                }

                alert(`Usuario creado con exito. Correo: ${data.usuario.correo}`);
            } catch (error) {
                console.error('Error al crear usuario:', error);
                alert(error.message || 'No se pudo crear el usuario.');
            }
        });
    }

    const formUso = document.getElementById('formulario-uso');
    if (formUso) {
        formUso.addEventListener('submit', async (e) => {
            e.preventDefault();
            const idVehiculo = document.getElementById('uso-id-vehiculo').value;
            const usuarioActual = JSON.parse(localStorage.getItem('usuarioFlota')) || {};

            try {
                await fetch(`${API_URL}/api/usos`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        id_vehiculo: idVehiculo,
                        id_usuario: document.getElementById('uso-id-usuario').value,
                        proposito: document.getElementById('uso-proposito').value,
                        kilometraje_salida: document.getElementById('uso-kilometraje').value,
                        rol: obtenerRolUsuario(usuarioActual)
                    })
                });

                alert('Salida registrada con exito en el historial.');
                window.location.reload();
            } catch (error) {
                console.error(error);
            }
        });
    }
});
