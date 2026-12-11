# Vigía — Sistema de monitoreo de temperatura

Este es un proyecto donde la finalidad es poder monitorear la temperatura que tiene un objeto donde el programa de Python se encarga de recopilar la información que el ESP32 (el Circuito) mande a una base de, el ESP32 manda información del sensor de Flama que es el que va a mandar el estado de alerta o normal, el sensor de temperatura manda la temperatura actual. Mientras que el botón, el led y el zumbador no mandan información, porque solo son para cambiar estados, pero dentro del circuito. La parte de java es para conectar la información que manda el código de Python a la base de datos sea implementada a una API REST desarrollada con Spring Boot. Con una interfaz web desarrollada con React y Vite. Estas dos últimas partes trabajan juntas: la interfaz consulta periódicamente a la API y la página web presenta las lecturas y alertas guardadas en MySQL.

## Arquitectura

```text
Subes código al ESP32
        |
        v
Desconectas Arduino IDE
        |
        v
Ejecutas Python
        |
        v
Python recibe datos
        |
        v
Guarda en MySQL
        |
        v
Sensor o proceso externo
        |
        v
API Spring Boot (:3000)
        |
        v
MySQL (sistema_incendios)
        ^
        |
FrontEnd React/Vite (:5173)
```

## Componentes

| Componente | Carpeta | Tecnología |
| --- | --- | --- |
| API REST | [ParteJava/ProyectoEmpotrados](./ParteJava/ProyectoEmpotrados) | Java 22, Spring Boot 3.5, Spring Data JPA, Maven y MySQL |
| FrontEnd | [PaginaWebEmpotrados/detector-incendios](./PaginaWebEmpotrados/detector-incendios) | React 19, TypeScript, Vite, Axios |

## Contrato de integración

La configuración predeterminada del FrontEnd usa `http://localhost:3000`.
Puede reemplazarla con `VITE_API_URL`.

| Recurso | Ruta consumida por el FrontEnd | Ruta definida actualmente por la API |
| --- | --- | --- |
| Todas las lecturas | `GET /api/lecturas` | `GET /lecturas` |
| Última lectura | `GET /api/lecturas/ultima` | `GET /lecturas/ultima` |
| Todas las alertas | `GET /api/alertas` | `GET /alertas` |

> **Nota de integración:** actualmente existe una diferencia entre ambos
> prefijos. Para que el FrontEnd pueda comunicarse sin modificaciones, la API
> debe exponer las rutas bajo `/api`, o el FrontEnd debe consumir las rutas
> sin ese prefijo.

La API debe permitir CORS desde el origen servido por Vite
(`http://localhost:5173` en desarrollo). También debe devolver JSON:

- Lectura: `id`, `temperatura`, `estado`, `fechaHora`.
- Alerta: `id`, `temperatura`, `descripcion`, `fechaHora`.

## Preparación de la base de datos

La API está configurada en `application.yml` para usar:

- Puerto del servidor: `3000`
- Base de datos: `sistema_incendios`
- Usuario: `root`
- Contraseña: definida localmente en `application.yml` la tienes que modificar para que te funcione

Antes de iniciar, crea la base de datos y las tablas compatibles con los
modelos JPA:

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

Los archivos dentro de `ParteJava/ProyectoEmpotrados/script/` contienen datos de
ejemplo y scripts de SQL. Revisa sus nombres de tablas antes de ejecutarlos,
ya que existen referencias tanto a `alertas` como a `avisos`.

## Inicio rápido

### 1. API

```powershell
cd .\ParteJava\ProyectoEmpotrados
.\mvnw.cmd spring-boot:run
```

Si no existe el wrapper de Maven, usa Maven instalado:

```powershell
mvn spring-boot:run
```

La API configurada inicia en `http://localhost:3000`.

### 2. FrontEnd

```powershell
cd .\PaginaWebEmpotrados\detector-incendios
npm install
npm run dev
```

Abre la URL que indique Vite, normalmente `http://localhost:5173`.

Para apuntar el FrontEnd a otro equipo o dirección:

```env
VITE_API_URL=http://localhost:3000
```

## Desarrollo y validación

API:

```powershell
cd .\ParteJava\ProyectoEmpotrados
mvn test
mvn package
```

FrontEnd:

```powershell
cd .\PaginaWebEmpotrados\detector-incendios
npm run lint
npm run build
```

## Documentación específica

- [Documentación de la API](./ParteJava/ProyectoEmpotrados/README.md)
- [Documentación del FrontEnd](./PaginaWebEmpotrados/detector-incendios/README.md)
