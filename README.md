# Proyecto - Batalla Naval

Aplicación web y mobile para jugar a la Batalla Naval y organizar torneos entre varios jugadores.

Proyecto de curso de Desarrollo Web y Mobile de la Universidad Católica del Uruguay - Segundo semestre de 2026.

## Integrantes

[![Maximiliano López](https://img.shields.io/badge/GitHub-Maximiliano_López-B7E3FF?logo=github&logoColor=black)](https://github.com/maaxilopp)
[![Trinidad Bunge](https://img.shields.io/badge/GitHub-Trinidad_Bunge-FFD966?logo=github&logoColor=black)](https://github.com/trinibunge)
[![Jorge Inzaurralde](https://img.shields.io/badge/GitHub-Jorge_Inzaurralde-C1F0D0?logo=github&logoColor=black)](https://github.com/jorgeinzaurralde)
[![Ignacio Martínez](https://img.shields.io/badge/GitHub-Ignacio_Martínez-D9C8FF?logo=github&logoColor=black)](https://github.com/IgnacioMartinez01)

## Tecnologías

![JavaScript](https://img.shields.io/badge/JavaScript-FFD966?logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-B7E3FF?logo=react&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router-FFC1DC?logo=reactrouter&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-D9C8FF?logo=vite&logoColor=black)
![React Native](https://img.shields.io/badge/React_Native-B7E3FF?logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-FFD1B3?logo=expo&logoColor=black)
![Vitest](https://img.shields.io/badge/Vitest-C1F0D0?logo=vitest&logoColor=black)

## Descripción del proyecto

El proyecto consiste en dos aplicaciones que usan la misma API REST, provista por la cátedra:

| Aplicación | Roles                        | Plataforma                                      |
| ---------- | ---------------------------- | ----------------------------------------------- |
| **Web**    | Jugador, organizador y admin | Navegador, con diseño adaptado a celulares      |
| **Mobile** | Jugador                      | Android                                         |

Las dos comparten un tema visual retro, inspirado en los videojuegos de 8 bits.

### Funcionalidades

En la web, cada rol suma permisos sobre el anterior.

**Jugador**

- **Invitaciones:** ver las invitaciones a torneos y aceptarlas o rechazarlas.
- **Torneos y partidas:** consultar los torneos en los que participa y sus partidas, en curso o terminadas.
- **Preparación de la flota:** ubicar los barcos en el tablero y moverlos hasta confirmar la distribución.
- **Juego por turnos:** disparar al tablero rival y ver los disparos de ambos jugadores con su resultado: agua, tocado o hundido.
- **Resultado:** ver quién ganó, las dos flotas y el historial completo de disparos.

**Organizador**

- **Gestión de torneos:** crear torneos y definir su ganador.
- **Gestión de invitaciones:** invitar jugadores y revocar invitaciones.
- **Gestión de partidas:** armar partidas entre quienes aceptaron la invitación, eliminarlas o marcar un abandono, que da la victoria al otro jugador.

**Admin**

- **Gestión de usuarios:** crear cuentas, cambiar su contraseña o rol y eliminarlas. No puede eliminar su propia cuenta.

### Implementación

- **Actualización de las partidas:** la API no avisa cuando juega el rival, así que la partida abierta se consulta cada 5 segundos en la web y cada 4 en mobile.
- **Datos de la partida:** la API describe los lados `north` y `south`. Una función los traduce al punto de vista del usuario: su lado, su turno y sus disparos.
- **Sesión:** la autenticación usa JWT. La web guarda el token en `sessionStorage`, que se borra al cerrar la pestaña, y mobile en `AsyncStorage`, para no pedir el ingreso cada vez que se abre la aplicación.
- **Control de acceso:** la web tiene un único menú, que muestra las secciones de cada rol. Las rutas de organizador y admin verifican el rol antes de mostrarse.
- **Validación de la flota:** se controla que los barcos entren en el tablero y no se superpongan antes de enviarlos a la API.

La explicación completa está en la [documentación del proyecto](docs/Documentacion.pdf).

## Estructura del repositorio

| Carpeta                    | Contenido                                                                  |
| -------------------------- | -------------------------------------------------------------------------- |
| `packages/web/src/`        | Aplicación web: `app/` (sesión, rutas y roles), `features/` (pantallas por dominio) y `services/` (acceso a la API) |
| `packages/web/tests/`      | Tests de la web                                                            |
| `packages/mobile/app/`     | Pantallas de la aplicación mobile, organizadas con Expo Router             |
| `packages/mobile/common/`  | Acceso a la API, sesión, componentes y estado compartido de mobile         |
| `packages/mobile/tests/`   | Tests de mobile                                                            |
| `docs/`                    | Letra del proyecto, documentación y diseños de las pantallas en Excalidraw |

## Cómo correrlo

Requisitos:

- [Node.js](https://nodejs.org/) 24.
- La API key provista por la cátedra.
- Para mobile, un celular Android con [Expo Go](https://expo.dev/go) o un emulador.

### 1. Instalar las dependencias

Desde la raíz del repositorio:

```bash
npm install
```

### 2. Configurar la API

Crear el archivo `.env` de cada aplicación a partir de su ejemplo:

```bash
cp packages/web/.env.example packages/web/.env
cp packages/mobile/.env.example packages/mobile/.env
```

En los dos archivos, reemplazar `<api key del equipo>` por la API key. La dirección de la API ya está configurada.

### 3. Levantar la web

```bash
cd packages/web
npm start
```

La aplicación queda en http://localhost:5173.

### 4. Levantar mobile

En otra terminal, desde la raíz del repositorio:

```bash
cd packages/mobile
npm start
```

Después, escanear el código QR con Expo Go. Con un emulador, usar `npm run android` en lugar de `npm start`.

## Usuarios

Son los usuarios de ejemplo de la API:

| Correo                | Contraseña | Rol         |
| --------------------- | ---------- | ----------- |
| `player1@example.com` | `player1`  | jugador     |
| `player2@example.com` | `player2`  | jugador     |
| `player3@example.com` | `player3`  | jugador     |
| `player4@example.com` | `player4`  | jugador     |
| `org1@example.com`    | `org1`     | organizador |
| `admin@example.com`   | `admin`    | admin       |

## Tests

Prueban la lógica del juego, la comunicación con la API, los permisos por rol y algunos componentes de la web. No necesitan la API key. Desde la raíz del repositorio:

```bash
npm test
```

**Última ejecución:** 77 tests aprobados (57 de web y 20 de mobile).

## Documentación

[![Documentación](https://img.shields.io/badge/PDF-Documentación_del_proyecto-B7E3FF)](docs/Documentacion.pdf)
[![Letra](https://img.shields.io/badge/PDF-Letra_del_proyecto-FFD966)](docs/DWYM-Proyecto-2026sem2.pdf)
[![Diseños](https://img.shields.io/badge/Excalidraw-Diseño_de_las_pantallas-D9C8FF?logo=excalidraw&logoColor=black)](https://excalidraw.com/#json=AsUUQwsoVhrSaTt4-gBod,XXmWkUYsk0YzjRPq9n7pMg)
