import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProcesoViewModel } from '../../viewmodels/proceso.viewmodel';

@Component({
  standalone: false,
  selector: 'app-list-process',
  templateUrl: './listProcess.component.html',
})
export class ListProcessComponent implements OnInit {

  constructor(readonly vm: ProcesoViewModel) {}

  ngOnInit(): void {
    this.vm.cargarProcesos();
  }
}
