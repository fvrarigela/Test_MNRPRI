import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'tabsModule',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  
  {
    path: '',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule) 
    // loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'searchwo',
    loadChildren: () => import('./searchwo/searchwo.module').then( m => m.SearchwoPageModule)
  },
  
  {
    path: 'chassisnearme',
    loadChildren: () => import('./chassisnearme/chassisnearme.module').then( m => m.ChassisnearmePageModule)
  },
  {
    path: 'repairaudit',
    loadChildren: () => import('./repairaudit/repairaudit.module').then( m => m.RepairauditPageModule)
  },
  {
    path: 'profile',
    loadChildren: () => import('./profile/profile.module').then( m => m.ProfilePageModule)
  },
  {
    path: 'changepassword',
    loadChildren: () => import('./changepassword/changepassword.module').then( m => m.ChangepasswordPageModule)
  },
  {
    path: 'pendingpri',
    loadChildren: () => import('./pendingpri/pendingpri.module').then( m => m.PendingpriPageModule)
  },
  {
    path: 'viewworkorder',
    loadChildren: () => import('./viewworkorder/viewworkorder.module').then( m => m.ViewworkorderPageModule)
  },
  {
    path: 'updateviewworkorder',
    loadChildren: () => import('./updateviewworkorder/updateviewworkorder.module').then( m => m.UpdateviewworkorderPageModule)
  },
  {
    path: 'completepri',
    loadChildren: () => import('./completepri/completepri.module').then( m => m.CompletepriPageModule)
  },
  {
    path: 'viewpendingworkorder',
    loadChildren: () => import('./viewpendingworkorder/viewpendingworkorder.module').then( m => m.ViewpendingworkorderPageModule)
  },
  {
    path: 'siteattributes',
    loadChildren: () => import('./siteattributes/siteattributes.module').then( m => m.SiteattributesPageModule)
  },
  {
    path: 'forgotpasswords',
    loadChildren: () => import('./forgotpasswords/forgotpasswords.module').then( m => m.ForgotpasswordsPageModule)
  },
  {
    path: 'completeviewworkorder',
    loadChildren: () => import('./completeviewworkorder/completeviewworkorder.module').then( m => m.CompleteviewworkorderPageModule)
  },
  {
    path: 'showimage',
    loadChildren: () => import('./showimage/showimage.module').then( m => m.ShowimagePageModule)
  },
  {
    path: 'inventory',
    loadChildren: () => import('./inventory/inventory.module').then( m => m.InventoryPageModule)
  },
  {
    path: 'wheelendinspection',
    loadChildren: () => import('./wheelendinspection/wheelendinspection.module').then( m => m.WheelendinspectionPageModule)
  },
  {
    path: 'newworkorder',
    loadChildren: () => import('./newworkorder/newworkorder.module').then( m => m.NewworkorderModule)
  }

];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
