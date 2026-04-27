import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListProcessComponent } from './views/listProcess/listProcess.component';
import { CreateProcessComponent } from './views/createProcess/createProcess.component';
import { DetailProcessComponent } from './views/detailProcess/detailProcess.component';
import { EditProcessComponent } from './views/editProcess/editProcess.component';

const routes: Routes = [
  { path: 'list', component: ListProcessComponent },
  { path: 'create', component: CreateProcessComponent },
  { path: 'detail/:id', component: DetailProcessComponent },
  { path: 'edit/:id', component: EditProcessComponent },
  { path: '', redirectTo: 'list', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

// Módulo para ejecución independiente (standalone)
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRootRoutingModule { }
