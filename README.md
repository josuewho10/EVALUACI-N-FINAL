# Aula — gestión de estudiantes

Aplicación web para registrar, consultar, editar y eliminar estudiantes. El frontend está hecho con React y Vite; el backend usa Spring Boot, Spring Security, JWT y MySQL.

## Requisitos

- Java 17 o superior
- Maven 3.9 o superior
- Node.js 20 o superior y npm
- Docker Desktop (o MySQL 8.4 instalado localmente)

## Iniciar la base de datos

Desde la raíz del repositorio:

```bash
docker compose up -d mysql
```

La configuración local crea `evaluacion_db` en `localhost:3306`, usuario `evaluacion` y contraseña `evaluacion`. Para usar otra instancia, configura `DB_URL`, `DB_USER` y `DB_PASSWORD`.

El script de creación del esquema está en `backend/database/schema.sql`. Con el contenedor MySQL iniciado, puedes ejecutarlo desde PowerShell así:

```powershell
Get-Content -Raw backend/database/schema.sql | docker exec -i evaluacion-final-mysql mysql -uroot -proot
```

El script es idempotente: puedes volver a ejecutarlo y conserva los registros existentes.

## Iniciar el backend

```bash
cd backend
mvn spring-boot:run
```

La API queda en `http://localhost:8080`. Puedes comprobar su estado en `GET /api/health`. La tabla se crea o actualiza al iniciar el backend.

Variables disponibles: `SERVER_PORT`, `DB_URL`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`, `JWT_EXPIRATION_MS` y `FRONTEND_URLS` (lista separada por comas). El secreto incluido sirve solo para desarrollo local; define uno aleatorio de al menos 32 caracteres antes de desplegar la aplicación.

## Iniciar el frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:5173`. Si el backend corre en otra dirección, crea `frontend/.env.local` con:

```env
VITE_API_URL=http://localhost:8080/api
```

## Flujo de uso

1. Crea una cuenta desde la pantalla de acceso o inicia sesión.
2. Registra estudiantes con código, nombres, apellidos, correo y programa académico.
3. Busca, edita y elimina estudiantes desde el directorio.

El backend almacena contraseñas con BCrypt y protege `/api/students` con tokens JWT. El navegador conserva el token en `localStorage` y lo envía como `Authorization: Bearer <token>`.

## API

| Método | Ruta | Acceso | Uso |
|---|---|---|---|
| `POST` | `/api/auth/register` | Público | Crear cuenta y obtener token |
| `POST` | `/api/auth/login` | Público | Iniciar sesión y obtener token |
| `GET` | `/api/health` | Público | Revisar estado del servicio |
| `GET` | `/api/students` | JWT | Listar estudiantes |
| `GET` | `/api/students/{id}` | JWT | Consultar estudiante |
| `POST` | `/api/students` | JWT | Crear estudiante |
| `PUT` | `/api/students/{id}` | JWT | Actualizar estudiante |
| `DELETE` | `/api/students/{id}` | JWT | Eliminar estudiante |

Los campos requeridos del estudiante son `code`, `firstName`, `lastName` y `email`; `program` es opcional. El código es único y se guarda en mayúsculas.

## Commits de la práctica

El historial local está separado en commits funcionales para identificar la base del proyecto, autenticación, CRUD, interfaz e integración. Para publicarlos en GitHub cuando quieras:

```bash
git push -u origin main
```
