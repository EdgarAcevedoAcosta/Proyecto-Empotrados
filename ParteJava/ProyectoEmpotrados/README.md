# API REST — Sistema Vigía

API REST para consultar lecturas de temperatura y alertas almacenadas en
MySQL. Forma parte del proyecto Vigía junto con el FrontEnd React.

## Tecnologías

- Java 22
- Spring Boot 3.5.0
- Spring Web
- Spring Data JPA / Hibernate
- MySQL Connector/J 8.3
- Maven

## Configuración

El archivo `src/main/resources/application.yml` contiene la configuración:

```yaml
server:
  port: 3000

spring:
  datasource:
    url: jdbc:mysql://localhost:3306/sistema_incendios
    username: root
    password: 2602
```

Antes de iniciar, configura un usuario y una contraseña apropiados para tu
entorno. No uses credenciales reales en repositorios compartidos.

## Base de datos

La aplicación requiere las tablas `lecturas` y `alertas`, administradas por
las entidades JPA `LecturaEnty` y `Alerta`.

```sql
CREATE DATABASE IF NOT EXISTS sistema_incendios;
USE sistema_incendios;

CREATE TABLE IF NOT EXISTS lecturas (
  id BIGINT NOT NULL AUTO_INCREMENT,
  temperatura DOUBLE NOT NULL,
  estado VARCHAR(100) NOT NULL,
  fecha_hora DATETIME NOT NULL,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS alertas (
  id BIGINT NOT NULL AUTO_INCREMENT,
  temperatura DOUBLE NOT NULL,
  descripcion VARCHAR(100) NOT NULL,
  fecha_hora DATETIME NOT NULL,
  PRIMARY KEY (id)
);
```

Hibernate no crea automáticamente tablas nuevas solo a partir de esta
configuración actual; prepara la base de datos antes de iniciar la API.

## Ejecutar

Desde este directorio:

```powershell
.\mvnw.cmd spring-boot:run
```

Si Maven está instalado globalmente:

```powershell
mvn spring-boot:run
```

La aplicación inicia en `http://localhost:3000`.

## Endpoints actuales

Las rutas definidas por los controladores son:

| Método | Ruta | Respuesta |
| --- | --- | --- |
| `GET` | `/lecturas` | Lista de todas las lecturas |
| `GET` | `/lecturas/ultima` | Lectura con el ID más reciente |
| `GET` | `/alertas` | Lista de todas las alertas, según el repositorio |

Ejemplos:

```text
http://localhost:3000/lecturas
http://localhost:3000/lecturas/ultima
http://localhost:3000/alertas
```

### Lectura

```json
{
  "id": 1,
  "temperatura": 35.6,
  "estado": "ALERTA: temperatura crítica",
  "fechaHora": "2026-12-10T08:45:00"
}
```

### Alerta

```json
{
  "id": 1,
  "temperatura": 35.6,
  "descripcion": "ALERTA: temperatura crítica",
  "fechaHora": "2026-12-10T08:45:00"
}
```

## Diferencia con el FrontEnd

Los servicios React actuales solicitan las rutas `/api/lecturas`,
`/api/lecturas/ultima` y `/api/alertas`. Los controladores Spring actuales no
incluyen el prefijo `/api`.

Debe alinearse una de las siguientes opciones:

1. Cambiar los controladores a `@RequestMapping("/api/lecturas")` y
   `@RequestMapping("/api/alertas")`.
2. Cambiar los servicios React para usar `/lecturas`, `/lecturas/ultima` y
   `/alertas`.

El proyecto también debe habilitar CORS en los controladores o en una
configuración global si el navegador accede desde otro origen.

## Compilación

```powershell
mvn test
mvn package
```

El ejecutable se genera como JAR mediante el complemento Spring Boot Maven:

```text
target/ProyectoEmpotrados-1.0-SNAPSHOT.jar
```

## Scripts SQL

La carpeta `script/` contiene SQL de ejemplo. Revisa antes de ejecutarlo:

- `db.sql` usa el nombre `sistema_incendio` y una tabla `avisos`.
- `lecturas.sql` crea la tabla `lecturas`.
- `avisos.sql` crea la tabla `avisos`.

La configuración activa de la API usa `sistema_incendios` y el modelo `Alerta`
usa la tabla `alertas`. Para evitar fallos, los nombres usados por la aplicación
y la base de datos deben coincidir.
