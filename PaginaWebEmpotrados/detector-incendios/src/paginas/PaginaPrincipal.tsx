import { useEffect, useState } from "react";
import type { Alerta, Lectura } from "../Tipos";
import AlertasCard from "../componentes/AlertasCard";
import Encabezado from "../componentes/Encabezado";
import HistorialLecturas from "../componentes/HistorialLecturas";
import TemperaturaCard from "../componentes/TemperaturaCard";
import { getReadingLabel, isAlert, newestFirst } from "../componentes/formato";
import { traerAlertas } from "../services/Alertas/GETAlertas";
import { traerLecturas, traerUltimaLectura } from "../services/Avisos/GETAvisos";

const REFRESH_INTERVAL = 5000;

type EndpointStatus = "loading" | "online" | "offline";
type ConnectionStatus = {
  lecturas: EndpointStatus;
  ultimaLectura: EndpointStatus;
  alertas: EndpointStatus;
};
type ApiErrors = {
  lecturas?: string;
  ultimaLectura?: string;
  alertas?: string;
};

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "No se pudo consultar la API.";
}

export default function PaginaPrincipal() {
  const [lecturas, setLecturas] = useState<Lectura[]>([]);
  const [ultimaLectura, setUltimaLectura] = useState<Lectura | null>(null);
  const [alertas, setAlertas] = useState<Alerta[]>([]);
  const [endpointStatus, setEndpointStatus] = useState<ConnectionStatus>({
    lecturas: "loading",
    ultimaLectura: "loading",
    alertas: "loading",
  });
  const [errors, setErrors] = useState<ApiErrors>({});
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let active = true;
    let timeoutId: number;

    async function refresh() {
      const [lecturasResult, ultimaLecturaResult, alertasResult] = await Promise.allSettled([
        traerLecturas(),
        traerUltimaLectura(),
        traerAlertas(),
      ]);
      if (!active) return;

      const nextErrors: ApiErrors = {};
      if (lecturasResult.status === "fulfilled") {
        setLecturas(newestFirst(lecturasResult.value));
      } else {
        nextErrors.lecturas = getErrorMessage(lecturasResult.reason);
      }

      if (ultimaLecturaResult.status === "fulfilled") {
        setUltimaLectura(ultimaLecturaResult.value);
      } else {
        nextErrors.ultimaLectura = getErrorMessage(ultimaLecturaResult.reason);
      }

      if (alertasResult.status === "fulfilled") {
        setAlertas(newestFirst(alertasResult.value));
      } else {
        nextErrors.alertas = getErrorMessage(alertasResult.reason);
      }

      setEndpointStatus({
        lecturas: lecturasResult.status === "fulfilled" ? "online" : "offline",
        ultimaLectura: ultimaLecturaResult.status === "fulfilled" ? "online" : "offline",
        alertas: alertasResult.status === "fulfilled" ? "online" : "offline",
      });
      setErrors(nextErrors);
      if (
        lecturasResult.status === "fulfilled" ||
        ultimaLecturaResult.status === "fulfilled" ||
        alertasResult.status === "fulfilled"
      ) {
        setLastUpdated(new Date());
      }
      setNow(new Date());
      timeoutId = window.setTimeout(refresh, REFRESH_INTERVAL);
    }

    refresh();
    return () => {
      active = false;
      window.clearTimeout(timeoutId);
    };
  }, []);

  const latestAlert = alertas[0];
  const currentState =
    ultimaLectura || latestAlert ? getReadingLabel(ultimaLectura ?? latestAlert) : "Sin datos";
  const alertCount = alertas.filter((alerta) =>
    isAlert(alerta.estado ?? alerta.descripcion)
  ).length;
  const overallOnline =
    endpointStatus.lecturas === "online" &&
    endpointStatus.ultimaLectura === "online" &&
    endpointStatus.alertas === "online";

  return (
    <main className="dashboard">
      <Encabezado apiConectada={overallOnline} ahora={now} />

      <div className="page-content">
        <section className="page-heading">
          <div>
            <p className="eyebrow">MONITOREO AMBIENTAL</p>
            <h1>Estado del sensor</h1>
            <p className="page-subtitle">
              Temperatura y actividad reciente de tu sistema de detección.
            </p>
          </div>
          <div className="refresh-indicator">
            <span className={`refresh-dot ${overallOnline ? "is-live" : ""}`} />
            Actualización cada 5 segundos
          </div>
        </section>

        {(errors.lecturas || errors.ultimaLectura || errors.alertas) && (
          <div className="error-banner" role="status">
            <span className="error-icon" aria-hidden="true">
              !
            </span>
            <div>
              <strong>No se pudo actualizar toda la información.</strong>
              {errors.lecturas && <p>Lecturas: {errors.lecturas}</p>}
              {errors.ultimaLectura && <p>Última lectura: {errors.ultimaLectura}</p>}
              {errors.alertas && <p>Alertas: {errors.alertas}</p>}
            </div>
          </div>
        )}

        <TemperaturaCard
          lectura={ultimaLectura ?? undefined}
          temperatura={ultimaLectura?.temperatura ?? latestAlert?.temperatura}
          estadoActual={currentState}
          cantidadAlertas={alertCount}
          cargandoAlertas={endpointStatus.alertas === "loading"}
          sensorEnLinea={endpointStatus.ultimaLectura === "online"}
          ultimaActualizacion={lastUpdated}
        />


        <section className="history-grid">
          <HistorialLecturas lecturas={lecturas} cargando={endpointStatus.lecturas === "loading"} />
          <AlertasCard
            alertas={alertas}
            cantidadAlertas={alertCount}
            cargando={endpointStatus.alertas === "loading"}
          />
        </section>

        <footer className="dashboard-footer">
          <span>
            <span className={`footer-dot ${overallOnline ? "is-live" : ""}`} />
            Sistema de monitoreo Vigía
          </span>
          <span>
            Datos obtenidos de la API ·{" "}
            {lastUpdated ? lastUpdated.toLocaleTimeString("es-MX") : "—"}
          </span>
        </footer>
      </div>
    </main>
  );
}
