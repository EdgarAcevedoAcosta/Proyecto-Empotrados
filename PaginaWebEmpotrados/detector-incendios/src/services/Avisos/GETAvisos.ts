import { Lectura } from "../../Tipos";
import { api, extraerDatos, Sobre } from "../api";

export async function traerLecturas(): Promise<Lectura[]> {
  const respuesta = await api.get<Lectura[] | Sobre<Lectura[]>>("/api/lecturas");
  return extraerDatos(respuesta.data);
}
export async function traerUltimaLectura(): Promise<Lectura | null> {
  const respuesta = await api.get<Lectura | Sobre<Lectura> | null | undefined | "">(
    "/api/lecturas/ultima",
  );
  if (
    respuesta.data === null ||
    respuesta.data === undefined ||
    respuesta.data === ""
  ) {
    return null;
  }
  return extraerDatos(respuesta.data);
}
export async function traerLectura(id: number): Promise<Lectura> {
  const respuesta = await api.get<Lectura | Sobre<Lectura>>(`/api/lecturas/${id}`);
  return extraerDatos(respuesta.data);
}
