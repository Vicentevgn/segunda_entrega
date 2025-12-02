import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing-module';
import { DashboardComponent } from './dashboard-component/dashboard-component';
import { AtorComponent } from './ator-component/ator-component';
import { GeneroComponent } from './genero-component/genero-component';
import { HomeComponent } from './home-component';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    HomeRoutingModule,
    HomeComponent,
    DashboardComponent,
    AtorComponent,
    GeneroComponent
  ]
})
export class HomeModule { }
