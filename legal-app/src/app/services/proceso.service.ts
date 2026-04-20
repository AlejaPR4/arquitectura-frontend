import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Proceso } from '../models/proceso.model';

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
}