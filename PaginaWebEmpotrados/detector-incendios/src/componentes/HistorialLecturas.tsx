import type { Lectura } from '../Tipos'
import { formatDate, formatTemperature, getReadingLabel, getTimestamp, isAlert } from './formato'

interface HistorialLecturasProps {
  lecturas: Lectura[]
  cargando: boolean
}

export default function HistorialLecturas({ lecturas, cargando }: HistorialLecturasProps) {
  return (
    <article className="card table-card">
      <div className="section-heading">
        <div>
          <p className="card-label">REGISTRO DEL SENSOR</p>
          <h2>Historial de lecturas</h2>
        </div>
        <span className="table-count">{lecturas.length} registros</span>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr><th>ID</th><th>TEMPERATURA</th><th>ESTADO</th><th>FECHA Y HORA</th></tr>
          </thead>
          <tbody>
            {lecturas.slice(0, 8).map((lectura, index) => {
              const estado = getReadingLabel(lectura)
              return (
                <tr key={lectura.id ?? `${getTimestamp(lectura)}-${index}`}>
                  <td className="id-cell">#{lectura.id ?? '—'}</td>
                  <td className="temp-cell">{formatTemperature(lectura.temperatura)} <span>°C</span></td>
                  <td>
                    <span className={`table-status ${isAlert(estado) ? 'table-status-alert' : 'table-status-normal'}`}>
                      <span className="table-status-dot" />{estado}
                    </span>
                  </td>
                  <td className="date-cell">{formatDate(lectura.fecha_hora)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {lecturas.length === 0 && (
          <div className="empty-state">
            {cargando ? 'Cargando lecturas…' : 'Aún no hay lecturas disponibles.'}
          </div>
        )}
      </div>
    </article>
  )
}
