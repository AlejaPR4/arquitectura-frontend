import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { ProcesoViewModel } from '../../viewmodels/proceso.viewmodel';
import { Proceso } from '../../models/proceso.model';

@Component({
  selector: 'app-list-process',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listProcess.component.html'
})
export class ListProcessComponent implements OnInit {

  procesos: Proceso[] = [];

  constructor(
  private vm: ProcesoViewModel,
  private cdr: ChangeDetectorRef
) {}

  ngOnChanges() {
  this.vm.cargarProcesos();
}

 ngOnInit() {

 this.vm.procesos$.subscribe(data => {
  this.procesos = data;
  this.cdr.detectChanges(); 
});

  this.vm.cargarProcesos();
}
}