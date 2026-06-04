import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SearchwoPageRoutingModule } from './searchwo-routing.module';

import { SearchwoPage } from './searchwo.page';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SearchwoPageRoutingModule,
    NgxDatatableModule,
    ReactiveFormsModule,
    TranslateModule
  ],
  declarations: [SearchwoPage]
})
export class SearchwoPageModule {}
