import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProcesoViewModel } from '../../viewmodels/proceso.viewmodel';
import { Etapa, Gasto, Embargo } from '../../models/proceso.model';

@Component({
  selector: 'app-detail-process',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './detailProcess.component.html',
  styleUrl: './detailProcess.component.css'
})
export class DetailProcessComponent implements OnInit {

  // ============ ESTADO DE FORMULARIOS ============
  mostrandoFormEtapa: boolean = false;
  mostrandoFormGasto: boolean = false;
  mostrandoFormEmbargo: boolean = false;

  // ============ DATOS DE NUEVAS ENTIDADES ============
  nuevaEtapa: any = { nombre: '', observaciones: '', fechaInicial: '', fechaCierre: '' };
  nuevoGasto: any = { tipo: '', fechaGasto: '', valor: 0, realizadoPor: '' };
  nuevoEmbargo: any = { tipoBien: '', valorBien: 0, fechaEmbargo: '', descripcion: '' };

  // ============ FILTRADOS ============
  etapasFiltradas: Etapa[] = [];
  gastosFiltrados: Gasto[] = [];
  embargosFiltrados: Embargo[] = [];

  constructor(
    private route: ActivatedRoute,
    readonly vm: ProcesoViewModel
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.vm.cargarProcesoById(id);

    // Suscribirse a cambios del proceso para actualizar filtrados
    this.vm.procesoSeleccionado$.subscribe((proceso) => {
      if (proceso) {
        this.etapasFiltradas = proceso.etapas || [];
        this.gastosFiltrados = proceso.gastos || [];
        this.embargosFiltrados = proceso.embargos || [];
      }
    });
  }

  // ============ MÉTODOS ETAPAS ============

  mostrarFormEtapa(): void {
    this.mostrandoFormEtapa = true;
    this.nuevaEtapa = { nombre: '', observaciones: '', fechaInicial: '', fechaCierre: '' };
  }

  cancelarFormEtapa(): void {
    this.mostrandoFormEtapa = false;
  }

  guardarEtapa(): void {
    if (this.nuevaEtapa.nombre && this.nuevaEtapa.fechaInicial) {
      this.vm.crearEtapa(this.nuevaEtapa).subscribe(
        () => {
          this.cancelarFormEtapa();
        },
        (error) => console.error('Error al crear etapa', error)
      );
    }
  }

  filtrarEtapas(filtro: string): void {
    const proceso = this.vm.procesoSeleccionado$.value;
    if (proceso && proceso.etapas) {
      this.etapasFiltradas = proceso.etapas.filter((e: Etapa) =>
        e.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
        e.observaciones.toLowerCase().includes(filtro.toLowerCase())
      );
    }
  }

  // ============ MÉTODOS GASTOS ============

  mostrarFormGasto(): void {
    this.mostrandoFormGasto = true;
    this.nuevoGasto = { tipo: '', fechaGasto: '', valor: 0, realizadoPor: '' };
  }

  cancelarFormGasto(): void {
    this.mostrandoFormGasto = false;
  }

  guardarGasto(): void {
    if (this.nuevoGasto.tipo && this.nuevoGasto.fechaGasto && this.nuevoGasto.valor) {
      this.vm.crearGasto(this.nuevoGasto).subscribe(
        () => {
          this.cancelarFormGasto();
        },
        (error) => console.error('Error al crear gasto', error)
      );
    }
  }

  filtrarGastos(filtro: string): void {
    const proceso = this.vm.procesoSeleccionado$.value;
    if (proceso && proceso.gastos) {
      this.gastosFiltrados = proceso.gastos.filter((g: Gasto) =>
        g.tipo.toLowerCase().includes(filtro.toLowerCase()) ||
        g.realizadoPor.toLowerCase().includes(filtro.toLowerCase())
      );
    }
  }

  // ============ MÉTODOS EMBARGOS ============

  mostrarFormEmbargo(): void {
    this.mostrandoFormEmbargo = true;
    this.nuevoEmbargo = { tipoBien: '', valorBien: 0, fechaEmbargo: '', descripcion: '' };
  }

  cancelarFormEmbargo(): void {
    this.mostrandoFormEmbargo = false;
  }

  guardarEmbargo(): void {
    if (this.nuevoEmbargo.tipoBien && this.nuevoEmbargo.fechaEmbargo && this.nuevoEmbargo.valorBien) {
      this.vm.crearEmbargo(this.nuevoEmbargo).subscribe(
        () => {
          this.cancelarFormEmbargo();
        },
        (error) => console.error('Error al crear embargo', error)
      );
    }
  }

  filtrarEmbargos(filtro: string): void {
    const proceso = this.vm.procesoSeleccionado$.value;
    if (proceso && proceso.embargos) {
      this.embargosFiltrados = proceso.embargos.filter((e: Embargo) =>
        e.tipoBien.toLowerCase().includes(filtro.toLowerCase()) ||
        e.descripcion.toLowerCase().includes(filtro.toLowerCase())
      );
    }
  }
}