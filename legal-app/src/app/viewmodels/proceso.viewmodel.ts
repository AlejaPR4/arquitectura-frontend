import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ProcesoService } from '../services/proceso.service';
import { Proceso } from '../models/proceso.model';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProcesoViewModel {

  procesos$ = new BehaviorSubject<Proceso[]>([]);

  procesoSeleccionado$ = new BehaviorSubject<Proceso | null>(null);

  constructor(private service: ProcesoService) {}

  cargarProcesos() {
    this.service.getProcesos().subscribe(data => {
      this.procesos$.next(data);
    });
  }

 crearProceso(data: Proceso) {
  return this.service.crearProceso(data).pipe(
    tap(() => this.cargarProcesos())
  );
}
  cargarProcesoById(id: number) {
  this.service.getProcesoById(id).subscribe(data => {
    this.procesoSeleccionado$.next(data);
  });
  }

  resetProcesos() {
  this.procesos$.next([]);
}
  
}