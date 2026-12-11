import type { Alerta, Lectura } from '../Tipos'

const dateFormatter = new Intl.DateTimeFormat('es-MX', {
  dateStyle: 'medium',
  timeStyle: 'medium',
})

export function getTimestamp(item: Lectura | Alerta) {
  const timestamp = 'fechaHora' in item ? item.fechaHora : item.fecha_hora
  const parsed = (timestamp instanceof Date ? timestamp : new Date(timestamp)).getTime()
  return Number.isNaN(parsed) ? 0 : parsed
}

export function newestFirst<T extends Lectura | Alerta>(items: T[]) {
  return [...items].sort((a, b) => getTimestamp(b) - getTimestamp(a))
}

export function formatDate(value: Date | string | null | undefined) {
  if (!value) return 'Sin fecha'
  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? String(value) : dateFormatter.format(date)
}

export function formatTemperature(value: number | string | null | undefined) {
  const temperature = Number(value)
  return Number.isFinite(temperature) ? temperature.toFixed(1) : '--'
}

export function getReadingLabel(reading: Lectura | Alerta | undefined) {
  if (!reading) return 'Lectura registrada'
  return 'estado' in reading ? reading.estado : reading.descripcion
}

export function isAlert(value: string | null | undefined) {
  return String(value ?? '').toLocaleUpperCase('es-MX').includes('ALERTA')
}
