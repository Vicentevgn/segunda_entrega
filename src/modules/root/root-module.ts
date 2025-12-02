import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RootRoutingModule } from './root-routing-module';
// @ts-ignore
import { RegistrarComponent } from './registrar-component/registrar-component.ts';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RootRoutingModule,
    RegistrarComponent
  ]
})
export class RootModule { }
