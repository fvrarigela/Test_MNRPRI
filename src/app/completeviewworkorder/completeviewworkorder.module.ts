import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CompleteviewworkorderPageRoutingModule } from './completeviewworkorder-routing.module';

import { CompleteviewworkorderPage } from './completeviewworkorder.page';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NgxDatatableModule,
    ReactiveFormsModule,
    TranslateModule,
    CompleteviewworkorderPageRoutingModule
  ],
  declarations: [CompleteviewworkorderPage]
})
export class CompleteviewworkorderPageModule {}
