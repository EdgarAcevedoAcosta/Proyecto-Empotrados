# Vigía — monitoreo de temperatura

Panel web para visualizar en tiempo real las lecturas de temperatura y las alertas del detector.

## Tecnologías

- React 19
- TypeScript
- Vite
- Axios
- Oxlint

## Desarrollo

```sh
npm install
npm run dev
```

Por defecto, el cliente usa `http://localhost:3000`. Para usar otra URL de
backend, define `VITE_API_URL` en un archivo `.env.local`, por ejemplo:

```env
VITE_API_URL=http://localhost:3000
```

El panel actualiza lecturas, última lectura y alertas cada cinco segundos.

## Servicios consumidos

| Vista | Endpoint solicitado |
| --- | --- |
| Historial de lecturas | `GET /api/lecturas` |
| Temperatura actual | `GET /api/lecturas/ultima` |
| Historial de alertas | `GET /api/alertas` |

La API Spring actualmente define `/lecturas`, `/lecturas/ultima` y `/alertas`.
Esto significa que el prefijo `/api` debe alinearse en el FrontEnd o en la API
antes de ejecutar la integración.

La API debe permitir solicitudes desde el origen donde se sirve Vite mediante
CORS.

El FrontEnd acepta listas JSON y respuestas envueltas en `data`. Las lecturas
pueden incluir `id`, `temperatura`, `estado`, `fechaHora` o `fecha_hora`. Las
alertas pueden incluir `id`, `temperatura`, `descripcion`, `estado` y
`fechaHora`.

## API relacionada

La API se encuentra en
[`../../ParteJava/ProyectoEmpotrados`](../../ParteJava/ProyectoEmpotrados).
La documentación general del monorepositorio está en el
[README principal](../../README.md).

## Validación

```sh
npm run lint
npm run build
```
