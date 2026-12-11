import axios from "axios";
const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
});

export interface Sobre<T> {
  data: T;
}

export function extraerDatos<T>(respuesta: T | Sobre<T>): T {
  if (typeof respuesta === "object" && respuesta !== null && "data" in respuesta) {
    return respuesta.data;
  }
  return respuesta;
}

export function estadoDeError(e: unknown): number | undefined {
  return axios.isAxiosError(e) ? e.response?.status : undefined;
}
