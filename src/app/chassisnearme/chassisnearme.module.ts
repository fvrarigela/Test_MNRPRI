import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ChassisnearmePageRoutingModule } from './chassisnearme-routing.module';

import { ChassisnearmePage } from './chassisnearme.page';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { AgmCoreModule } from '@agm/core';
import { TranslateModule } from '@ngx-translate/core';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ChassisnearmePageRoutingModule,
    NgxDatatableModule,
    TranslateModule,
    ReactiveFormsModule,
    AgmCoreModule.forRoot({
      apiKey: 'AIzaSyC5jY3Yji7pefdXG7U6U8OfkJOBQvjp758', 
      libraries: ['places']
    }),
   
  ],
  declarations: [ChassisnearmePage]
})
export class ChassisnearmePageModule {}
