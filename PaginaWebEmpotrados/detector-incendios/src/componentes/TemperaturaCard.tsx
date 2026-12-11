import type { Lectura } from '../Tipos'
import { formatDate, formatTemperature, isAlert } from './formato'

interface TemperaturaCardProps {
  lectura?: Lectura
  temperatura?: number
  estadoActual: string
  cantidadAlertas: number
  cargandoAlertas: boolean
  sensorEnLinea: boolean
  ultimaActualizacion: Date | null
}

export default function TemperaturaCard({
  lectura,
  temperatura,
  estadoActual,
  cantidadAlertas,
  cargandoAlertas,
  sensorEnLinea,
  ultimaActualizacion,
}: TemperaturaCardProps) {
  return (
    <section className="overview-grid" aria-label="Resumen del estado">
      <article className="card temperature-card">
        <div className="card-topline">
          <span className="card-label">TEMPERATURA ACTUAL</span>
          <span className={`state-badge ${isAlert(estadoActual) ? 'state-alert' : 'state-normal'}`}>
            <span className="state-badge-dot" />
            {estadoActual}
          </span>
        </div>
        <div className="temperature-reading">
          <span className="temperature-value">{formatTemperature(temperatura)}</span>
          <span className="temperature-unit">°C</span>
        </div>
        <div className="temperature-footer">
          <span className="temperature-caption">
            {lectura ? `Última lectura · ${formatDate(lectura.fecha_hora)}` : 'Esperando la primera lectura'}
          </span>
          <span className="thermometer-icon" aria-hidden="true">°</span>
        </div>
        <div className="temperature-glow" aria-hidden="true" />
      </article>

      <article className="card metric-card">
        <div className="metric-icon alert-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M12 3 2.8 19h18.4L12 3Z" /><path d="M12 9v4m0 3h.01" /></svg>
        </div>
        <p className="card-label">ALERTAS REGISTRADAS</p>
        <div className="metric-value">{cargandoAlertas ? '—' : cantidadAlertas}</div>
        <p className="metric-caption">Eventos con estado de alerta</p>
      </article>

      <article className="card metric-card sensor-card">
        <div className="metric-icon sensor-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z" /><path d="M12 12v6" /></svg>
        </div>
        <p className="card-label">ESTADO DEL SENSOR</p>
        <div className="sensor-state">
          <span className={`sensor-state-dot ${sensorEnLinea ? 'is-live' : ''}`} />
          {sensorEnLinea ? 'En línea' : 'Sin conexión'}
        </div>
        <p className="metric-caption">
          {ultimaActualizacion ? `Actualizado ${ultimaActualizacion.toLocaleTimeString('es-MX')}` : 'Verificando conexión'}
        </p>
      </article>
    </section>
  )
}