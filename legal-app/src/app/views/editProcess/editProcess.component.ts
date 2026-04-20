import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProcesoViewModel } from '../../viewmodels/proceso.viewmodel';
import { Proceso } from '../../models/proceso.model';

@Component({
  selector: 'app-edit-process',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './editProcess.component.html',
  styleUrl: './editProcess.component.css'
})
export class EditProcessComponent implements OnInit {

  form!: FormGroup;
  submitted: boolean = false;
  procesId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    readonly vm: ProcesoViewModel
  ) {}

  ngOnInit(): void {
    this.procesId = Number(this.route.snapshot.params['id']);
    if (this.procesId) {
      this.initializeForm();
      this.vm.cargarProcesoById(this.procesId);
      this.vm.procesoSeleccionado$.subscribe((dato: Proceso | null): void => {
        if (dato) {
          this.populateForm(dato);
        }
      });
    }
  }

  /**
   * Inicializa el formulario vacío con validaciones
   */
  private initializeForm(): void {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      estado: ['', [Validators.required]],
      abogado: ['', [Validators.required, Validators.minLength(3)]],
      juzgado: ['', [Validators.minLength(3)]],
      monto: ['', [Validators.pattern(/^\d+(\.\d{1,2})?$/)]]
    });
  }

  /**
   * Carga los datos del proceso en el formulario
   */
  private populateForm(proceso: Proceso): void {
    this.form.patchValue({
      nombre: proceso.nombre,
      estado: proceso.estado,
      abogado: proceso.abogado,
      juzgado: proceso.juzgado,
      monto: proceso.monto
    });
    this.form.markAllAsTouched();
  }

  // ============ GETTERS PARA ACCESO A CAMPOS ============

  get nombre(): AbstractControl | null { return this.form.get('nombre'); }
  get estado(): AbstractControl | null { return this.form.get('estado'); }
  get abogado(): AbstractControl | null { return this.form.get('abogado'); }
  get juzgado(): AbstractControl | null { return this.form.get('juzgado'); }
  get monto(): AbstractControl | null { return this.form.get('monto'); }

  // ============ MÉTODOS DE VALIDACIÓN ============

  /**
   * Verifica si un campo tiene error y fue tocado
   */
  hasError(fieldName: string, errorType?: string): boolean {
    const field = this.form.get(fieldName);
    if (!field) return false;

    const touched = field.touched || this.submitted;
    if (errorType) {
      return touched && field.hasError(errorType);
    }
    return touched && field.invalid;
  }

  /**
   * Obtiene el mensaje de error descriptivo para un campo
   */
  getErrorMessage(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (!field || !field.errors) return '';

    if (field.hasError('required')) {
      return `${this.getFieldLabel(fieldName)} es requerido`;
    }
    if (field.hasError('minlength')) {
      const minLength = field.errors['minlength'].requiredLength;
      return `${this.getFieldLabel(fieldName)} debe tener al menos ${minLength} caracteres`;
    }
    if (field.hasError('pattern')) {
      return `${this.getFieldLabel(fieldName)} debe ser un número válido (ej: 1500.50)`;
    }
    return 'Error de validación';
  }

  /**
   * Obtiene el label legible de un campo
   */
  private getFieldLabel(fieldName: string): string {
    const labels: { [key: string]: string } = {
      nombre: 'Nombre del proceso',
      estado: 'Estado',
      abogado: 'Abogado asignado',
      juzgado: 'Juzgado',
      monto: 'Monto'
    };
    return labels[fieldName] || fieldName;
  }

  // ============ MÉTODOS DE ACCIÓN ============

  /**
   * Actualiza el proceso si el formulario es válido
   * - Marca todos los campos como tocados para mostrar errores
   * - Llama al ViewModel para procesar la actualización
   * - Redirecciona al detalle si es exitoso
   */
  guardar(): void {
    this.submitted = true;

    if (this.form.valid) {
      const procesoActualizado = {
        id: this.procesId,
        ...this.form.value
      };

      this.vm.actualizarProceso(this.procesId, procesoActualizado).subscribe({
        next: (): void => {
          alert('Proceso actualizado exitosamente');
          this.router.navigate(['/detail', this.procesId]);
        },
        error: (): void => {
          alert('Error al actualizar el proceso. Intenta nuevamente.');
        }
      });
    }
  }

  /**
   * Cancela la edición y vuelve al detalle
   */
  cancelar(): void {
    this.router.navigate(['/detail', this.procesId]);
  }
}
