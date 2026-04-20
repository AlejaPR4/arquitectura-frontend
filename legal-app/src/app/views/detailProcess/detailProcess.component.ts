import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { ProcesoViewModel } from '../../viewmodels/proceso.viewmodel';
import { Proceso } from '../../models/proceso.model';

@Component({
  selector: 'app-detail-process',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detailProcess.component.html'
})
export class DetailProcessComponent implements OnInit {

  proceso: Proceso | null = null;

  constructor(
    private route: ActivatedRoute,
    private vm: ProcesoViewModel,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
  const id = Number(this.route.snapshot.params['id']);

  this.vm.cargarProcesoById(id); 

  this.vm.procesoSeleccionado$.subscribe(data => {
    this.proceso = data;
    this.cdr.detectChanges(); 
  });
  
}
}