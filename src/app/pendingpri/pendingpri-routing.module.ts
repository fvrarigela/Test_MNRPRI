import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PendingpriPage } from './pendingpri.page';

const routes: Routes = [
  {
    path: '',
    component: PendingpriPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PendingpriPageRoutingModule {}
