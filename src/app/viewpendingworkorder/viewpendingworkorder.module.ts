import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ViewpendingworkorderPageRoutingModule } from './viewpendingworkorder-routing.module';

import { ViewpendingworkorderPage } from './viewpendingworkorder.page';
import { TranslateModule } from '@ngx-translate/core';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ViewpendingworkorderPageRoutingModule,
    TranslateModule,
    NgxDatatableModule

  ],
  declarations: [ViewpendingworkorderPage]
})
export class ViewpendingworkorderPageModule {}
