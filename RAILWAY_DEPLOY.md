# FlotaSmart en Railway

Esta guia es para publicar FlotaSmart en internet usando:

- GitHub para guardar el codigo
- Railway para correr la app Node.js
- Railway MySQL para la base de datos

## 1. Antes de empezar

Necesitas:

- Una cuenta en GitHub
- Una cuenta en Railway
- Tener tu proyecto local en la carpeta `flotasmart`

Importante:

- Sube a GitHub el contenido de la carpeta `flotasmart`
- No subas `node_modules`
- No subas tu archivo `.env`

El repositorio debe quedar con archivos como:

- `package.json`
- `servidor.js`
- `index.html`
- `login.html`
- `src/`
- `js/`
- `css/`

## 2. Crear el repositorio en GitHub

### Opcion recomendada: GitHub Desktop

1. Crea un repositorio nuevo en GitHub
2. Abre GitHub Desktop
3. Elige `Add Existing Repository` o `Create a Repository from Local Directory`
4. Selecciona la carpeta:

```text
C:\Users\adolf\Documents\webvehiculos\flotasmart
```

5. Publica el repositorio a GitHub

### Opcion simple: navegador

1. Crea un repositorio nuevo en GitHub
2. Entra al repo vacio
3. Usa `uploading an existing file`
4. Sube el contenido de `flotasmart`

Si haces esto desde navegador, no subas:

- `node_modules`
- `.env`

## 3. Crear el proyecto en Railway

1. Entra a Railway
2. Crea un proyecto nuevo
3. Elige `Deploy from GitHub repo`
4. Selecciona tu repositorio

Railway detectara que es una app Node.js y usara `npm start`.

Referencia oficial:

- Deploy desde GitHub para Express:
  https://docs.railway.com/guides/express

## 4. Crear MySQL en Railway

1. Dentro del proyecto de Railway, agrega un nuevo servicio
2. Elige `Database`
3. Elige `MySQL`

Railway creara la base y le asignara variables como:

- `MYSQLHOST`
- `MYSQLPORT`
- `MYSQLUSER`
- `MYSQLPASSWORD`
- `MYSQLDATABASE`

Referencia oficial:

- MySQL en Railway:
  https://docs.railway.com/databases/mysql

## 5. Configurar variables de la app

En el servicio de tu aplicacion en Railway, abre `Variables` y agrega:

```env
NODE_ENV=production
HOST=0.0.0.0
DB_HOST=${{MySQL.MYSQLHOST}}
DB_PORT=${{MySQL.MYSQLPORT}}
DB_USER=${{MySQL.MYSQLUSER}}
DB_PASSWORD=${{MySQL.MYSQLPASSWORD}}
DB_NAME=${{MySQL.MYSQLDATABASE}}
```

Si tu servicio de base no se llama `MySQL`, cambia el nombre del namespace.

Ejemplo:

```env
DB_HOST=${{mi-base.MYSQLHOST}}
```

Referencia oficial:

- Variables y referencias entre servicios:
  https://docs.railway.com/variables

## 6. Publicar la web

1. Abre tu servicio web en Railway
2. Ve a `Settings` o `Networking`
3. Elige `Generate Domain`

Railway te dara una URL publica parecida a:

```text
https://tu-app.up.railway.app
```

Con esa URL ya podras entrar desde cualquier red o telefono.

## 7. Exportar tu base desde XAMPP

Tienes dos formas.

### Opcion A: phpMyAdmin

1. Abre `http://localhost/phpmyadmin`
2. Entra a la base `flotasmart`
3. Abre la pestaña `Export`
4. Elige `Quick`
5. Formato `SQL`
6. Descarga el archivo

Referencias oficiales:

- phpMyAdmin import/export:
  https://docs.phpmyadmin.net/en/qa_4_9/import_export.html
- MySQL Workbench export/import:
  https://dev.mysql.com/doc/workbench/en/wb-admin-export-import-management.html

### Opcion B: script local

Puedes usar este comando en PowerShell:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\export-xampp-db.ps1
```

El archivo se guardara en:

```text
database\exports\
```

## 8. Importar la base a Railway MySQL

Despues de crear tu servicio MySQL en Railway:

1. Abre el servicio MySQL
2. Busca los datos de conexion externa o el TCP Proxy
3. Copia:
   - host
   - port
   - user
   - password
   - database

Luego importa tu `.sql` con cualquiera de estas opciones:

### Opcion A: MySQL Workbench

1. Crea una conexion nueva con los datos externos de Railway
2. Abre `Server > Data Import`
3. Selecciona tu archivo `.sql`
4. Ejecuta la importacion

### Opcion B: consola MySQL

```powershell
& 'C:\xampp\mysql\bin\mysql.exe' -h TU_HOST -P TU_PORT -u TU_USER -p TU_DATABASE < .\tu-archivo.sql
```

Railway usa TCP Proxy para conexiones externas a bases de datos.

Referencia oficial:

- TCP Proxy:
  https://docs.railway.com/reference/tcp-proxy

## 9. Probar que quedo bien

Cuando Railway termine:

1. Abre la URL publica
2. Intenta iniciar sesion
3. Revisa que carguen vehiculos
4. Crea un usuario nuevo
5. Crea un vehiculo nuevo

Si algo falla:

- revisa `Deployments`
- revisa `Logs`
- revisa `Variables`

## 10. Que pasa con XAMPP despues

Cuando ya muevas la base a Railway:

- XAMPP deja de ser obligatorio para la version publicada
- Puedes seguir usandolo solo para pruebas locales
- La app publica ya no dependera de tu computadora

## 11. Recomendacion final

Antes de compartir la app en serio:

1. Cambia la contrasena del admin por defecto
2. No subas `.env` a GitHub
3. Guarda una copia del `.sql` exportado fuera del repo si tiene datos reales
