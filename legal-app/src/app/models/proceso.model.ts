//Define el modelo para los procesos
export interface Proceso {
  id: number;
  nombre: string;
  estado: string;
  abogado: string;
  juzgado: string;
  monto: string;
}