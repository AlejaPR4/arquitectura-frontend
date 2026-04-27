import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { ProcesoViewModel } from '../../viewmodels/proceso.viewmodel';

@Component({
  standalone: false,
  selector: 'app-create-process',
  templateUrl: './createProcess.component.html',
})
export class CreateProcessComponent implements OnInit {

  form!: FormGroup;
  submitted: boolean = false;

  constructor(
    private fb: FormBuilder,
    readonly vm: ProcesoViewModel,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  /**
   * Inicializa el formulario con validaciones
   * - Nombre: requerido, mínimo 3 caracteres
   * - Estado: requerido
   * - Abogado: requerido, mínimo 3 caracteres
   * - Juzgado: opcional, mínimo 3 caracteres si se proporciona
   * - Monto: opcional, solo números positivos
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
   * Crea un nuevo proceso si el formulario es válido
   * - Marca todos los campos como tocados para mostrar errores
   * - Llama al ViewModel para procesar la creación
   * - Redirecciona al listado si es exitoso
   */
  crear(): void {
    this.submitted = true;

    if (this.form.valid) {
      const proceso = {
        id: 0,
        ...this.form.value
      };

      this.vm.crearProceso(proceso).subscribe({
        next: (): void => {
          alert('Proceso creado exitosamente');
          this.router.navigate(['../list'], { relativeTo: this.route });
        },
        error: (): void => {
          alert('Error al crear el proceso. Intenta nuevamente.');
        }
      });
    }
  }

  /**
   * Cancela la creación y vuelve al listado
   */
  cancelar(): void {
    this.router.navigate(['../list'], { relativeTo: this.route });
  }
}