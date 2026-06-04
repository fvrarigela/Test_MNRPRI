import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SiteattributesPage } from './siteattributes.page';

const routes: Routes = [
  {
    path: '',
    component: SiteattributesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SiteattributesPageRoutingModule {}
