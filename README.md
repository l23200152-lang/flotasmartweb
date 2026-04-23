# FlotaSmart

Este proyecto ahora puede ejecutarse como una sola aplicacion Node.js: el backend sirve la web y tambien se conecta a MySQL de XAMPP.

## 1. Requisitos

- Node.js instalado
- XAMPP con MySQL encendido
- Base de datos importada en MySQL

## 2. Configuracion

1. Crea una copia de `.env.example` con el nombre `.env`
2. Ajusta estos valores:

```env
PORT=3000
HOST=0.0.0.0
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=root
DB_PASSWORD=
DB_NAME=flotasmart
```

`DB_HOST=127.0.0.1` significa que MySQL vive en la misma computadora donde corre el servidor Node.

## 3. Base de datos en XAMPP

Importa el archivo [database/flotasmart.sql](/abs/c:/Users/adolf/Documents/webvehiculos/flotasmart/database/flotasmart.sql) desde phpMyAdmin o con consola MySQL. Ese script crea la BD `flotasmart`, sus tablas y un usuario administrador inicial.

Credenciales iniciales:

```text
Correo: admin@flotasmart.com
Contrasena: 123456
```

Cambia esa contrasena despues de la primera prueba.

## 4. Arranque

```bash
npm install
npm start
```

Acceso local:

```text
http://localhost:3000
```

## 5. Acceso desde otras laptops o moviles

1. En la computadora donde corre el proyecto, averigua su IP local con `ipconfig`
2. Comparte esta direccion a los otros equipos:

```text
http://TU_IP_LOCAL:3000
```

Ejemplo:

```text
http://192.168.1.25:3000
```

3. Permite el puerto `3000` en el Firewall de Windows
4. Todos los equipos deben estar en la misma red Wi-Fi o LAN

## 6. Importante sobre la base de datos

- Solo la computadora servidor necesita acceso directo a MySQL/XAMPP
- Las demas laptops o moviles no se conectan a MySQL; se conectan a la web Node.js
- Si quieres acceso desde internet y no solo desde tu red local, necesitas abrir puertos en tu router o desplegar el backend en un hosting/VPS

## 7. Despliegue en Railway

Si quieres que la aplicacion funcione desde cualquier internet, usa Railway para el backend y Railway MySQL para la base.

Sigue esta guia:

[RAILWAY_DEPLOY.md](/abs/c:/Users/adolf/Documents/webvehiculos/flotasmart/RAILWAY_DEPLOY.md)
