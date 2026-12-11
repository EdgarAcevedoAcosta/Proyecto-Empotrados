import type { Alerta } from "../../Tipos";
import { extraerDatos, type Sobre, api } from "../api";

export async function traerAlertas(): Promise<Alerta[]> {
  const respuesta = await api.get<Alerta[] | Sobre<Alerta[]>>("/alertas");
  return extraerDatos(respuesta.data);
}
export async function traerAlerta(id: number): Promise<Alerta> {
  const respuesta = await api.get<Alerta | Sobre<Alerta>>(`/alertas/${id}`);
  return extraerDatos(respuesta.data);
}
