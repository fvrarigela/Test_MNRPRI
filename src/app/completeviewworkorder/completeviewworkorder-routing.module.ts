import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CompleteviewworkorderPage } from './completeviewworkorder.page';

const routes: Routes = [
  {
    path: '',
    component: CompleteviewworkorderPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CompleteviewworkorderPageRoutingModule {}
