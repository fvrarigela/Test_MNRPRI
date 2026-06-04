import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CompletepriPage } from './completepri.page';

const routes: Routes = [
  {
    path: '',
    component: CompletepriPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CompletepriPageRoutingModule {}
