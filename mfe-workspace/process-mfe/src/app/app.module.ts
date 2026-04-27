import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppRoutingModule, AppRootRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ListProcessComponent } from './views/listProcess/listProcess.component';
import { CreateProcessComponent } from './views/createProcess/createProcess.component';
import { DetailProcessComponent } from './views/detailProcess/detailProcess.component';
import { EditProcessComponent } from './views/editProcess/editProcess.component';

@NgModule({
  declarations: [
    AppComponent,
    ListProcessComponent,
    CreateProcessComponent,
    DetailProcessComponent,
    EditProcessComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    AppRootRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
