import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ViewworkorderPage } from './viewworkorder.page';

const routes: Routes = [
  {
    path: '',
    component: ViewworkorderPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ViewworkorderPageRoutingModule {}
