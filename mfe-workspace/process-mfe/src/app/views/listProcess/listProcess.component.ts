import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProcesoViewModel } from '../../viewmodels/proceso.viewmodel';

@Component({
  selector: 'app-list-process',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './listProcess.component.html',
  styleUrl: './listProcess.component.css'
})
export class ListProcessComponent implements OnInit {

  constructor(readonly vm: ProcesoViewModel) {}

  ngOnInit(): void {
    this.vm.cargarProcesos();
  }
}
