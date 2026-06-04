import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ForgotpasswordsPageRoutingModule } from './forgotpasswords-routing.module';

import { ForgotpasswordsPage } from './forgotpasswords.page';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ForgotpasswordsPageRoutingModule,
    NgxDatatableModule,
    ReactiveFormsModule,
    TranslateModule
  ],
  declarations: [ForgotpasswordsPage]
})
export class ForgotpasswordsPageModule {}
