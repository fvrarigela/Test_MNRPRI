import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ViewpendingworkorderPage } from './viewpendingworkorder.page';

const routes: Routes = [
  {
    path: '',
    component: ViewpendingworkorderPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ViewpendingworkorderPageRoutingModule {}
