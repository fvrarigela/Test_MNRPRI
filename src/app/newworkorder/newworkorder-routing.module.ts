import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PendingpriPage } from '../pendingpri/pendingpri.page';
import { NewworkorderComponent } from './newworkorder/newworkorder.component';
import { NowoviewComponent } from './nowoview/nowoview.component';
import { NowoviewcompletewoComponent } from './nowoviewcompletewo/nowoviewcompletewo.component';

const routes: Routes = [
  {
      path: '',
      component: NewworkorderComponent
    },
    {
      path: 'newworkorder',
      component: NewworkorderComponent
    },
    {
      path: 'nowoviewworkorder',
      component: NowoviewComponent
    },
    {
      path: 'nowocompleteviewworkorder',
      component: NowoviewcompletewoComponent
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NewworkorderRoutingModule { }
