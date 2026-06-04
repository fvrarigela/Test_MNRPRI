import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { UpdateviewworkorderPage } from './updateviewworkorder.page';

const routes: Routes = [
  {
    path: '',
    component: UpdateviewworkorderPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UpdateviewworkorderPageRoutingModule {}
