# Vigía — monitoreo de temperatura

Panel web para visualizar en tiempo real las lecturas de temperatura y las alertas del detector.

## Desarrollo

```sh
npm install
npm run dev
```

Por defecto, el cliente consulta `http://localhost:8080/api/lecturas` y
`http://localhost:8080/api/alertas` cada cinco segundos. Para usar otra URL de
backend, define `VITE_API_URL` en un archivo `.env`, por ejemplo:

```env
VITE_API_URL=http://localhost:8080
```

La API debe permitir solicitudes desde el origen donde se sirve Vite mediante
CORS. Los endpoints deben responder con una lista JSON; también se aceptan
respuestas paginadas u objetos que incluyan una lista en `content`, `data`,
`lecturas` o `alertas`.

Las lecturas pueden incluir `id`, `temperatura`, `estado` o `descripcion`, y
`fechaHora` (también se acepta `fecha_hora`). Las alertas pueden incluir `id`,
`temperatura`, `estado` y `fechaHora`.

## Validación

```sh
npm run lint
npm run build
```
