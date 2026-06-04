import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: '',
        loadChildren: () => import('../home/home.module').then(m => m.HomePageModule)
      },

      {
        path: 'home',
        loadChildren: () => import('../home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'searchwo',
        loadChildren: () => import('../searchwo/searchwo.module').then( m => m.SearchwoPageModule)
      },
      {
        path: 'chassisnearme',
        loadChildren: () => import('../chassisnearme/chassisnearme.module').then( m => m.ChassisnearmePageModule)
      },
      {
        path: 'repairaudit',
        loadChildren: () => import('../repairaudit/repairaudit.module').then( m => m.RepairauditPageModule)
      },
      {
        path: 'tab2',
        loadChildren: () => import('../tab2/tab2.module').then(m => m.Tab2PageModule)
      },
      {
        path: 'tab3',
        loadChildren: () => import('../tab3/tab3.module').then(m => m.Tab3PageModule)
      },
      {
        path: 'profile',
        loadChildren: () => import('../profile/profile.module').then( m => m.ProfilePageModule)
      },
      {
        path: 'pendingpri',
        loadChildren: () => import('../pendingpri/pendingpri.module').then( m => m.PendingpriPageModule)
      },
      {
          path: 'completepri',
          loadChildren: () => import('../completepri/completepri.module').then( m => m.CompletepriPageModule)
      },
      {
        path: 'siteattributes',
        loadChildren: () => import('../siteattributes/siteattributes.module').then( m => m.SiteattributesPageModule)
      },

      {
        path: 'completeviewworkorder',
        loadChildren: () => import('../completeviewworkorder/completeviewworkorder.module').then( m => m.CompleteviewworkorderPageModule)
      },
      {
        path: 'inventory',
        loadChildren: () => import('../inventory/inventory.module').then( m => m.InventoryPageModule)
      },
      {
        path: 'wheelendinspection',
        loadChildren: () => import('../wheelendinspection/wheelendinspection.module').then( m => m.WheelendinspectionPageModule)
      },
      {
        path: 'newworkorder',
        loadChildren: () => import('../newworkorder/newworkorder.module').then( m => m.NewworkorderModule)
      },

      {
        path: '',
        redirectTo: '/tabs/tab1',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule {}
