export interface Alerta {
  id: number;
  temperatura: number;
  descripcion: string;
  estado?: string;
  fechaHora: Date | string;
}
export interface Lectura {
  id: number;
  temperatura: number;
  estado: string;
  fecha_hora: Date | string;
}
