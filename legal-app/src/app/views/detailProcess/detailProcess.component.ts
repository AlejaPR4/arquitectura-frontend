import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProcesoViewModel } from '../../viewmodels/proceso.viewmodel';

@Component({
  selector: 'app-detail-process',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detailProcess.component.html',
  styleUrl: './detailProcess.component.css'
})
export class DetailProcessComponent implements OnInit {

  constructor(
    private route: ActivatedRoute,
    readonly vm: ProcesoViewModel
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.vm.cargarProcesoById(id);
  }
}