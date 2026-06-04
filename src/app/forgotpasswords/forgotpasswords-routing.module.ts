import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ForgotpasswordsPage } from './forgotpasswords.page';

const routes: Routes = [
  {
    path: '',
    component: ForgotpasswordsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ForgotpasswordsPageRoutingModule {}
