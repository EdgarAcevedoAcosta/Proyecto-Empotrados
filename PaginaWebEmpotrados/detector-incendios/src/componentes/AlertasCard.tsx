import type { Alerta } from '../Tipos'
import { formatDate, formatTemperature, getTimestamp, isAlert } from './formato'

interface AlertasCardProps {
  alertas: Alerta[]
  cantidadAlertas: number
  cargando: boolean
}

export default function AlertasCard({ alertas, cantidadAlertas, cargando }: AlertasCardProps) {
  return (
    <article className="card alerts-card">
      <div className="section-heading">
        <div>
          <p className="card-label">EVENTOS RECIENTES</p>
          <h2>Alertas</h2>
        </div>
        <span className="alert-count">{cantidadAlertas}</span>
      </div>
      <div className="alert-list">
        {alertas.slice(0, 5).map((alerta, index) => {
          const estado = alerta.estado ?? alerta.descripcion
          return (
            <div className="alert-item" key={alerta.id ?? `${getTimestamp(alerta)}-${index}`}>
              <span className={`alert-item-icon ${isAlert(estado) ? 'alert-item-danger' : 'alert-item-safe'}`} aria-hidden="true">
                {isAlert(estado) ? '!' : '✓'}
              </span>
              <div className="alert-item-main">
                <div className="alert-item-title">
                  <strong>{estado || 'Alerta registrada'}</strong>
                  <span className={isAlert(estado) ? 'alert-text-danger' : 'alert-text-safe'}>
                    {formatTemperature(alerta.temperatura)} °C
                  </span>
                </div>
                <span className="alert-item-date">{formatDate(alerta.fechaHora)}</span>
              </div>
            </div>
          )
        })}
        {alertas.length === 0 && (
          <div className="empty-state alert-empty">
            {cargando ? 'Cargando alertas…' : 'No hay alertas registradas.'}
          </div>
        )}
      </div>
    </article>
  )
}