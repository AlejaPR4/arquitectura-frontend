import { Routes } from '@angular/router';
import { LoginComponent } from './views/login/login.component';
import { ListProcessComponent } from './views/listProcess/listProcess.component';
import { CreateProcessComponent } from './views/createProcess/createProcess.component';
import { DetailProcessComponent } from './views/detailProcess/detailProcess.component';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'list', component: ListProcessComponent },
  { path: 'create', component: CreateProcessComponent },
  { path: 'detail/:id', component: DetailProcessComponent }
];