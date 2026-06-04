import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { ReactiveFormsModule } from '@angular/forms';

import { NewworkorderRoutingModule } from './newworkorder-routing.module';
import { IonicSelectableModule } from 'ionic-selectable';
import { TranslateModule } from '@ngx-translate/core';
import { de } from 'date-fns/locale';
import { NewworkorderComponent } from './newworkorder/newworkorder.component';
import { NowoviewComponent } from './nowoview/nowoview.component';
import { NowoitemsComponent } from './nowoitems/nowoitems.component';
import { NowoviewcompletewoComponent } from './nowoviewcompletewo/nowoviewcompletewo.component';
import { NowochangepostatusComponent } from './nowochangepostatus/nowochangepostatus.component';

@NgModule({
  declarations: [NewworkorderComponent,NowoviewComponent,NowoitemsComponent,NowoviewcompletewoComponent,NowochangepostatusComponent],
  imports: [
    CommonModule,
    NewworkorderRoutingModule,
    IonicModule,
    NgxDatatableModule,
    ReactiveFormsModule,
    FormsModule,
    IonicSelectableModule,
    TranslateModule
  ]
})
export class NewworkorderModule { }
