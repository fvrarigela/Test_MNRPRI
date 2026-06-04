import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WheelendinspectionPage } from './wheelendinspection.page';
import { WheelendinspectiondetailsComponent } from './wheelendinspectiondetails/wheelendinspectiondetails.component';
import { BasicQuestionnaireComponent } from './basic-questionnaire/basic-questionnaire.component';
import { PendingInspectionsComponent } from './pending-inspections/pending-inspections.component';
import { de } from 'date-fns/locale';
import { DetailsQuestionnaireComponent } from './details-questionnaire/details-questionnaire.component';

const routes: Routes = [
  {
    path: '',
    component: WheelendinspectionPage
  },
  {
    path: 'details',
    component: WheelendinspectiondetailsComponent
  },
  {
    path:'basic-questions',
    component: BasicQuestionnaireComponent
  },
  {
    path: 'pending-inspections',
    component: PendingInspectionsComponent
  },
  {
    path:'details-questions',
    component: DetailsQuestionnaireComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WheelendinspectionPageRoutingModule {}
