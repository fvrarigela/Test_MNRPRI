import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule,ModalController } from '@ionic/angular';

import { UpdateviewworkorderPageRoutingModule } from './updateviewworkorder-routing.module';

import { UpdateviewworkorderPage } from './updateviewworkorder.page';
import { TranslateModule } from '@ngx-translate/core';

import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    UpdateviewworkorderPageRoutingModule,
    TranslateModule,
    ReactiveFormsModule
  ],
  declarations: [UpdateviewworkorderPage]
})
export class UpdateviewworkorderPageModule {}
