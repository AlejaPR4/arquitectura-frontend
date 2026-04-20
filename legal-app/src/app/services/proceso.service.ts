import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Proceso, Etapa, Gasto, Embargo } from '../models/proceso.model';

@Injectable({
  providedIn: 'root'
})
export class ProcesoService {

  private api = 'http://localhost:3000/procesos';

  constructor(private http: HttpClient) {}

  // 🔹 Obtener todos los procesos
  getProcesos(): Observable<Proceso[]> {
    return this.http.get<Proceso[]>(this.api);
  }

  // 🔹 Crear proceso
  crearProceso(data: Proceso): Observable<Proceso> {
    return this.http.post<Proceso>(this.api, data);
  }

  // 🔹 Obtener proceso por ID (para detalle)
  getProcesoById(id: number): Observable<Proceso> {
    return this.http.get<Proceso>(`${this.api}/${id}`);
  }

  // 🔹 Actualizar proceso
  actualizarProceso(id: number, data: Proceso): Observable<Proceso> {
    return this.http.put<Proceso>(`${this.api}/${id}`, data);
  }

  // ============ ETAPAS ============
  crearEtapa(procesoId: number, etapa: Etapa): Observable<Etapa> {
    return this.http.post<Etapa>(`${this.api}/${procesoId}/etapas`, etapa);
  }

  eliminarEtapa(procesoId: number, etapaId: number): Observable<any> {
    return this.http.delete(`${this.api}/${procesoId}/etapas/${etapaId}`);
  }

  // ============ GASTOS ============
  crearGasto(procesoId: number, gasto: Gasto): Observable<Gasto> {
    return this.http.post<Gasto>(`${this.api}/${procesoId}/gastos`, gasto);
  }

  eliminarGasto(procesoId: number, gastoId: number): Observable<any> {
    return this.http.delete(`${this.api}/${procesoId}/gastos/${gastoId}`);
  }

  // ============ EMBARGOS ============
  crearEmbargo(procesoId: number, embargo: Embargo): Observable<Embargo> {
    return this.http.post<Embargo>(`${this.api}/${procesoId}/embargos`, embargo);
  }

  eliminarEmbargo(procesoId: number, embargoId: number): Observable<any> {
    return this.http.delete(`${this.api}/${procesoId}/embargos/${embargoId}`);
  }
}