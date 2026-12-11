interface EncabezadoProps {
  apiConectada: boolean
  ahora: Date | null
}

export default function Encabezado({ apiConectada, ahora }: EncabezadoProps) {
  return (
    <header className="topbar">
      <a className="brand" href="#" aria-label="Inicio, Vigía">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M12 3 20 6v5c0 5.2-3.4 8.6-8 10-4.6-1.4-8-4.8-8-10V6l8-3Z" />
            <path d="M12 7v6m0 3h.01" />
          </svg>
        </span>
        <span>Vigía<span className="brand-dot">.</span></span>
      </a>
      <div className="topbar-right">
        <span className={`connection-pill ${apiConectada ? 'is-online' : 'is-offline'}`}>
          <span className="connection-dot" />
          {apiConectada ? 'API conectada' : 'API sin conexión'}
        </span>
        <span className="topbar-date">
          {ahora?.toLocaleDateString('es-MX', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }) ?? '—'}
        </span>
        <span className="avatar" aria-label="Panel de monitoreo">M</span>
      </div>
    </header>
  )
}