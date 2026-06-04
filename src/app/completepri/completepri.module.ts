import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CompletepriPageRoutingModule } from './completepri-routing.module';

import { CompletepriPage } from './completepri.page';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CompletepriPageRoutingModule,
    NgxDatatableModule,
    ReactiveFormsModule,
    TranslateModule

  ],
  declarations: [CompletepriPage]
})
export class CompletepriPageModule {}
