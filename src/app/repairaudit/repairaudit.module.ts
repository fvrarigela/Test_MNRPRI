import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RepairauditPageRoutingModule } from './repairaudit-routing.module';
import { RepairauditPage } from './repairaudit.page';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RepairauditPageRoutingModule,
    NgxDatatableModule,
    ReactiveFormsModule,
    TranslateModule
  ],
  declarations: [RepairauditPage]
})
export class RepairauditPageModule {}
