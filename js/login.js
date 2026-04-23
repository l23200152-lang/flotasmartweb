document.addEventListener('DOMContentLoaded', () => {
    const API_URL = window.FLOTA_CONFIG?.API_URL || 'http://localhost:3000';
    const formulario = document.getElementById('formulario-login');
    const formularioRegistro = document.getElementById('formulario-registro');

    if (formulario) {
        formulario.addEventListener('submit', async (e) => {
            e.preventDefault();

            const correo = document.getElementById('correo').value;
            const password = document.getElementById('password').value;
            const divError = document.getElementById('mensaje-error');

            divError.classList.add('d-none');

            try {
                const res = await fetch(`${API_URL}/api/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ correo, contrasena: password })
                });

                const data = await res.json();

                if (res.ok) {
                    localStorage.setItem('usuarioFlota', JSON.stringify(data.usuario));
                    window.location.href = 'index.html';
                } else {
                    divError.textContent = data.error || 'Credenciales incorrectas';
                    divError.classList.remove('d-none');
                }
            } catch (error) {
                console.error('Error detectado:', error);
                divError.textContent = 'Servidor desconectado. Revisa la conexion.';
                divError.classList.remove('d-none');
            }
        });
    }

    if (formularioRegistro) {
        formularioRegistro.addEventListener('submit', async (e) => {
            e.preventDefault();

            const mensajeRegistro = document.getElementById('mensaje-registro');
            mensajeRegistro.classList.add('d-none');

            try {
                const res = await fetch(`${API_URL}/api/usuarios`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        nombre: document.getElementById('registro-nombre').value,
                        correo: document.getElementById('registro-correo').value,
                        contrasena: document.getElementById('registro-contrasena').value,
                        rol: document.getElementById('registro-rol').value
                    })
                });

                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.error || 'No se pudo crear el usuario');
                }

                formularioRegistro.reset();
                mensajeRegistro.textContent = `Usuario creado con exito. Ya puedes iniciar sesion con ${data.usuario.correo}`;
                mensajeRegistro.classList.remove('d-none');
                mensajeRegistro.classList.remove('alert-danger');
                mensajeRegistro.classList.add('alert-info');
            } catch (error) {
                console.error('Error al registrar usuario:', error);
                mensajeRegistro.textContent = error.message || 'No se pudo crear el usuario.';
                mensajeRegistro.classList.remove('d-none');
                mensajeRegistro.classList.remove('alert-info');
                mensajeRegistro.classList.add('alert-danger');
            }
        });
    }
});
