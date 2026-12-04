# Studiopolis - Plataforma web de música

##  Descripción del proyecto
* Es una plataforma web con interfaz estática que funciona como un reproductor de música.
* Esta aplicación resuelve la necesidad de tener una interfaz centralizada, rápida y amigable donde un usuario pueda visualizar su historial de canciones escuchadas y reproducir música directamente desde el navegador.

##  Integrantes
* Tomás Oyarzún.
* Sebastián Mamani.
* Clemente Puyo.

## 1. Acceso al proyecto y despliegue (IP pública)
El proyecto se encuentra en la nube de AWS utilizando una instancia EC2 con el servidor web nginx.
IP pública (Elástica) de la aplicación:
**http://44.221.209.252/**.

## 2. Presentación en Video
* **Enlace al video:** [Aca ponemos el drive]

## 3. Instalación y Ejecución Local
Para levantar el entorno de desarrollo en una máquina local, ejecuta los siguientes comandos en la terminal:

```bash
# 1. Entrar a la carpeta del servidor
cd backend

# 2. Instalar dependencias exactas
npm ci

# 3. Levantar el servidor
npm start
```
*(En producción, la API corre como un servicio en segundo plano administrado por systemd o pm2, con reinicio automático).*

## 4. Variables de Entorno
El proyecto utiliza variables de entorno para proteger credenciales. Para ejecutarlo, debes crear un archivo `.env` en la carpeta `backend/` basado en el archivo `.env.example` versionado en el repositorio (el cual no contiene secretos reales). 

Las variables requeridas son:
* `PORT`: Puerto donde corre la API (ej. 3000).
* `MONGODB_URI`: Cadena de conexión a MongoDB.
* `JWT_SECRET`: Semilla secreta para firmar los tokens de sesión.

## 5. Usuario de Prueba
Para que el equipo de ayudantes pueda verificar el funcionamiento del Login y acceder a los endpoints protegidos, utilicen las siguientes credenciales:
* **Correo:** profesor@udp.cl
* **Contraseña:** profe123
*(Asegúrense de registrar este usuario en la base de datos de producción antes de la entrega).*

## 6. Diagrama de Arquitectura

```text
 [ Navegador / Frontend Alpine.js ]
                |
           (HTTP JSON)
                v
 [ Nginx ] (Proxy Inverso en EC2 puerto 80)
                |
          (proxy_pass /api/)
                v
 [ API Node.js / Express (Composition Root) ]
                |
                |-- Rutas (Validan petición)
                |-- Servicios (Reglas de negocio e inyección)
                |-- Repositorios (Acceso a datos async)
                v
      [ MongoDB / Mongoose ]
```

## 7. Catálogo de Endpoints de la API

### Autenticación
* **POST /api/auth/login**
  * **Exige Autenticación:** No
  * **Cuerpo (JSON):** `{ "email": "...", "password": "..." }`
  * **Éxito (200):** Devuelve el token JWT `{ "token": "..." }`
  * **Error (400/401):** `{ "error": "Credenciales inválidas" }`

### Canciones
* **GET /api/canciones**
  * **Exige Autenticación:** Sí (Token JWT en cabecera Authorization)
  * **Cuerpo:** Ninguno
  * **Éxito (200):** Devuelve arreglo JSON con el catálogo de canciones.
  * **Error (401/500):** `{ "error": "Token inválido" }`

* **POST /api/canciones**
  * **Exige Autenticación:** Sí
  * **Cuerpo (JSON):** `{ "titulo": "...", "artista": "...", "genero": "...", "anio": 2026 }`
  * **Éxito (201):** Devuelve la canción creada.
  * **Error (400):** `{ "error": "Falta el campo título" }`

*(Nota: La API también implementa PUT, PATCH, DELETE para Canciones y rutas equivalentes para Playlists).*