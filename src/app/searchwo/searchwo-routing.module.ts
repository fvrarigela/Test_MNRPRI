import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SearchwoPage } from './searchwo.page';

const routes: Routes = [
  {
    path: '',
    component: SearchwoPage
  },
  {
    path: 'searchwo',
    component: SearchwoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SearchwoPageRoutingModule {}
