import { Injectable, OnDestroy } from '@angular/core';
import { BehaviorSubject, Observable, Subject, throwError, combineLatest } from 'rxjs';
import { ProcesoService } from '../services/proceso.service';
import { Proceso } from '../models/proceso.model';
import { tap, catchError, finalize, takeUntil, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProcesoViewModel implements OnDestroy {

  // ============ ESTADO PÚBLICO (Observables) ============

  /** Lista completa de procesos */
  readonly procesos$: BehaviorSubject<Proceso[]> = new BehaviorSubject<Proceso[]>([]);

  /** Proceso seleccionado para vista detalle */
  readonly procesoSeleccionado$: BehaviorSubject<Proceso | null> = new BehaviorSubject<Proceso | null>(null);

  /** Indicador de carga para operaciones asincrónicas */
  readonly loading$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  /** Mensaje de error o null si no hay error */
  readonly error$: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);

  /** Texto de búsqueda/filtro para procesos */
  readonly filtro$: BehaviorSubject<string> = new BehaviorSubject<string>('');

  /** Procesos filtrados por nombre o estado */
  readonly procesosFiltrados$: Observable<Proceso[]> = combineLatest([
    this.procesos$,
    this.filtro$
  ]).pipe(
    map(([procesos, filtro]: [Proceso[], string]): Proceso[] => {
      if (!filtro.trim()) {
        return procesos;
      }
      const filtroLower = filtro.toLowerCase();
      return procesos.filter((p: Proceso): boolean =>
        p.nombre.toLowerCase().includes(filtroLower) ||
        p.estado.toLowerCase().includes(filtroLower)
      );
    })
  );

  // ============ ESTADO PRIVADO ============

  /** Subject para desuscribirse automáticamente en ngOnDestroy */
  private readonly destroy$: Subject<void> = new Subject<void>();

  constructor(private service: ProcesoService) {}

  // ============ MÉTODOS PÚBLICOS ============

  /**
   * Carga la lista completa de procesos del backend
   * - Actualiza loading$ durante la operación
   * - Captura errores HTTP y los expone en error$
   */
  cargarProcesos(): void {
    this.loading$.next(true);
    this.error$.next(null);

    this.service
      .getProcesos()
      .pipe(
        tap((data: Proceso[]): void => this.procesos$.next(data)),
        catchError((error): Observable<never> => this.handleError('Error al cargar procesos')),
        finalize((): void => this.loading$.next(false)),
        takeUntil(this.destroy$)
      )
      .subscribe();
  }

  /**
   * Crea un nuevo proceso y recarga la lista automáticamente
   * - Retorna Observable para que el componente se entere del éxito
   * - Maneja carga y errores internamente
   */
  crearProceso(data: Proceso): Observable<Proceso> {
    this.loading$.next(true);
    this.error$.next(null);

    return this.service
      .crearProceso(data)
      .pipe(
        tap((): void => this.cargarProcesos()),
        catchError((error): Observable<never> => this.handleError('Error al crear proceso')),
        finalize((): void => this.loading$.next(false))
      );
  }

  /**
   * Actualiza un proceso existente
   * - Retorna Observable para que el componente se entere del éxito
   * - Recarga la lista y el proceso seleccionado
   */
  actualizarProceso(id: number, data: Proceso): Observable<Proceso> {
    this.loading$.next(true);
    this.error$.next(null);

    return this.service
      .actualizarProceso(id, data)
      .pipe(
        tap((procesoActualizado: Proceso): void => {
          this.procesoSeleccionado$.next(procesoActualizado);
          this.cargarProcesos();
        }),
        catchError((error): Observable<never> => this.handleError('Error al actualizar proceso')),
        finalize((): void => this.loading$.next(false))
      );
  }

  /**
   * Carga un proceso por ID para la vista detalle
   * - Actualiza procesoSeleccionado$
   * - Maneja carga y errores centralizadamente
   */
  cargarProcesoById(id: number): void {
    this.loading$.next(true);
    this.error$.next(null);

    this.service
      .getProcesoById(id)
      .pipe(
        tap((data: Proceso): void => this.procesoSeleccionado$.next(data)),
        catchError((error): Observable<never> => this.handleError('Error al cargar proceso')),
        finalize((): void => this.loading$.next(false)),
        takeUntil(this.destroy$)
      )
      .subscribe();
  }

  /**
   * Reinicia todo el estado a valores iniciales
   */
  resetProcesos(): void {
    this.procesos$.next([]);
    this.procesoSeleccionado$.next(null);
    this.error$.next(null);
    this.loading$.next(false);
    this.filtro$.next('');
  }

  /**
   * Actualiza el texto de filtro para búsqueda de procesos
   * - Se filtra por nombre o estado (case-insensitive)
   * - El cambio se refleja automáticamente en procesosFiltrados$
   */
  setFiltro(texto: string): void {
    this.filtro$.next(texto);
  }

  // ============ OPERACIONES CON ETAPAS ============

  /**
   * Crea una nueva etapa para el proceso seleccionado
   */
  crearEtapa(etapa: any): Observable<any> {
    const procesoId = this.procesoSeleccionado$.value?.id;
    if (!procesoId) {
      return throwError(() => new Error('No hay proceso seleccionado'));
    }

    this.loading$.next(true);
    this.error$.next(null);

    return this.service.crearEtapa(procesoId, etapa).pipe(
      tap((): void => this.cargarProcesoById(procesoId)),
      catchError((error): Observable<never> => this.handleError('Error al crear etapa')),
      finalize((): void => this.loading$.next(false))
    );
  }

  /**
   * Elimina una etapa del proceso seleccionado
   */
  eliminarEtapa(etapaId: number): Observable<any> {
    const procesoId = this.procesoSeleccionado$.value?.id;
    if (!procesoId) {
      return throwError(() => new Error('No hay proceso seleccionado'));
    }

    this.loading$.next(true);
    this.error$.next(null);

    return this.service.eliminarEtapa(procesoId, etapaId).pipe(
      tap((): void => this.cargarProcesoById(procesoId)),
      catchError((error): Observable<never> => this.handleError('Error al eliminar etapa')),
      finalize((): void => this.loading$.next(false))
    );
  }

  // ============ OPERACIONES CON GASTOS ============

  /**
   * Crea un nuevo gasto para el proceso seleccionado
   */
  crearGasto(gasto: any): Observable<any> {
    const procesoId = this.procesoSeleccionado$.value?.id;
    if (!procesoId) {
      return throwError(() => new Error('No hay proceso seleccionado'));
    }

    this.loading$.next(true);
    this.error$.next(null);

    return this.service.crearGasto(procesoId, gasto).pipe(
      tap((): void => this.cargarProcesoById(procesoId)),
      catchError((error): Observable<never> => this.handleError('Error al crear gasto')),
      finalize((): void => this.loading$.next(false))
    );
  }

  /**
   * Elimina un gasto del proceso seleccionado
   */
  eliminarGasto(gastoId: number): Observable<any> {
    const procesoId = this.procesoSeleccionado$.value?.id;
    if (!procesoId) {
      return throwError(() => new Error('No hay proceso seleccionado'));
    }

    this.loading$.next(true);
    this.error$.next(null);

    return this.service.eliminarGasto(procesoId, gastoId).pipe(
      tap((): void => this.cargarProcesoById(procesoId)),
      catchError((error): Observable<never> => this.handleError('Error al eliminar gasto')),
      finalize((): void => this.loading$.next(false))
    );
  }

  // ============ OPERACIONES CON EMBARGOS ============

  /**
   * Crea un nuevo embargo para el proceso seleccionado
   */
  crearEmbargo(embargo: any): Observable<any> {
    const procesoId = this.procesoSeleccionado$.value?.id;
    if (!procesoId) {
      return throwError(() => new Error('No hay proceso seleccionado'));
    }

    this.loading$.next(true);
    this.error$.next(null);

    return this.service.crearEmbargo(procesoId, embargo).pipe(
      tap((): void => this.cargarProcesoById(procesoId)),
      catchError((error): Observable<never> => this.handleError('Error al crear embargo')),
      finalize((): void => this.loading$.next(false))
    );
  }

  /**
   * Elimina un embargo del proceso seleccionado
   */
  eliminarEmbargo(embargoId: number): Observable<any> {
    const procesoId = this.procesoSeleccionado$.value?.id;
    if (!procesoId) {
      return throwError(() => new Error('No hay proceso seleccionado'));
    }

    this.loading$.next(true);
    this.error$.next(null);

    return this.service.eliminarEmbargo(procesoId, embargoId).pipe(
      tap((): void => this.cargarProcesoById(procesoId)),
      catchError((error): Observable<never> => this.handleError('Error al eliminar embargo')),
      finalize((): void => this.loading$.next(false))
    );
  }

  // ============ MÉTODOS PRIVADOS ============

  /**
   * Maneja errores HTTP centralizadamente
   * - Expone el error en error$ para que la UI lo muestre
   * - Loguea en consola para debugging
   * - Retorna Observable<never> para romper la cadena
   */
  private handleError(mensaje: string): Observable<never> {
    this.error$.next(mensaje);
    console.error(mensaje);
    return throwError(() => new Error(mensaje));
  }

  /**
   * Limpia suscripciones al destruirse el ViewModel
   * - Evita memory leaks
   * - Completa el Subject destroy$
   */
  ngOnDestroy(): void {
    this.destroy$.complete();
  }
}