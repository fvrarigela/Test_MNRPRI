import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ViewworkorderPageRoutingModule } from './viewworkorder-routing.module';

import { ViewworkorderPage } from './viewworkorder.page';
import { TranslateModule } from '@ngx-translate/core';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ViewworkorderPageRoutingModule,
    TranslateModule,
    NgxDatatableModule
  ],
  declarations: [ViewworkorderPage]
})
export class ViewworkorderPageModule {}
