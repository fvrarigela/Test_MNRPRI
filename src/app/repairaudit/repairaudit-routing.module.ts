import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RepairauditPage } from './repairaudit.page';

const routes: Routes = [
  {
    path: '',
    component: RepairauditPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RepairauditPageRoutingModule {}
