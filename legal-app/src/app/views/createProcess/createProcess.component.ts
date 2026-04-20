import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProcesoViewModel } from '../../viewmodels/proceso.viewmodel';
import { Proceso } from '../../models/proceso.model';

@Component({
  selector: 'app-create-process',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './createProcess.component.html'
})
export class CreateProcessComponent {

  nuevo: Proceso = {
    id: 0,
    nombre: '',
    estado: '',
    abogado: '',
    juzgado: '',
    monto: ''
  };

  constructor(
    private vm: ProcesoViewModel,
    private router: Router
  ) {}

  crear() {
  this.vm.crearProceso(this.nuevo).subscribe(() => {
    alert('Proceso creado');
    this.router.navigate(['/list']);
  });
}
}