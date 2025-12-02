import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {HomeComponent} from './home-component';
import {DashboardComponent} from './dashboard-component/dashboard-component';
import {AtorComponent} from './ator-component/ator-component';
import {GeneroComponent} from './genero-component/genero-component';
import {homeGuard} from '../../core/security/home-guard';

const routes: Routes = [
  {path: '', component: HomeComponent, canActivateChild: [homeGuard], children:
      [
        {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
        {path: 'dashboard', component: DashboardComponent},
        {path: 'atores', component: AtorComponent},
        {path: 'generos', component: GeneroComponent}
      ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
