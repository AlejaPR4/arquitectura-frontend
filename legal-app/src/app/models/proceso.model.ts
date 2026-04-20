//Define el modelo para las etapas legales
export interface Etapa {
  id: number;
  procesoId: number;
  nombre: string;
  observaciones: string;
  fechaInicial: string;
  fechaCierre: string;
}

//Define el modelo para los gastos legales
export interface Gasto {
  id: number;
  procesoId: number;
  tipo: string;
  fechaGasto: string;
  valor: number;
  realizadoPor: string;
}

//Define el modelo para los embargos legales
export interface Embargo {
  id: number;
  procesoId: number;
  tipoBien: string;
  valorBien: number;
  fechaEmbargo: string;
  descripcion: string;
}

//Define el modelo para los procesos
export interface Proceso {
  id: number;
  nombre: string;
  estado: string;
  abogado: string;
  juzgado: string;
  monto: string;
  etapas?: Etapa[];
  gastos?: Gasto[];
  embargos?: Embargo[];
}