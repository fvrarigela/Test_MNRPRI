import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WheelendinspectionPageRoutingModule } from './wheelendinspection-routing.module';
import { IonicSelectableModule } from 'ionic-selectable';

import { WheelendinspectionPage } from './wheelendinspection.page';
import { WheelendinspectiondetailsComponent } from './wheelendinspectiondetails/wheelendinspectiondetails.component';
import { TranslateModule } from '@ngx-translate/core';
import { ReactiveFormsModule } from '@angular/forms';
import { PendingInspectionsComponent } from './pending-inspections/pending-inspections.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { BasicQuestionnaireComponent } from './basic-questionnaire/basic-questionnaire.component';
import { SignaturePadModule } from 'angular2-signaturepad';
import { de } from 'date-fns/locale';
import { DetailsQuestionnaireComponent } from './details-questionnaire/details-questionnaire.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WheelendinspectionPageRoutingModule,
    TranslateModule,
    ReactiveFormsModule,
    IonicSelectableModule,
    NgxDatatableModule,
    SignaturePadModule
  ],
  declarations: [WheelendinspectionPage, WheelendinspectiondetailsComponent, PendingInspectionsComponent,BasicQuestionnaireComponent,DetailsQuestionnaireComponent]
})
export class WheelendinspectionPageModule {}
