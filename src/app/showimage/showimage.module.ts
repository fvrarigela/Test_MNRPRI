import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { ShowimagePageRoutingModule } from './showimage-routing.module';
import { ShowimagePage } from './showimage.page';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ShowimagePageRoutingModule,
    TranslateModule
  ],
  declarations: [ShowimagePage]
})
export class ShowimagePageModule {}
