import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ChassisnearmePage } from './chassisnearme.page';

const routes: Routes = [
  {
    path: '',
    component: ChassisnearmePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChassisnearmePageRoutingModule {}
