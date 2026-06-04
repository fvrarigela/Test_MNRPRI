import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { WheelendInspectionStateService } from '../wheelendinspection/wheelendinspection-state.service';
// import { AuthService } from 'src/app/authservices/auth.service';
@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
username:any;
  userdtl:any;
  constructor(public authservice : AuthService ,private router: Router, private stateService: WheelendInspectionStateService) { }

  ngOnInit() {
   
  }
  ionViewWillEnter() 
  {
    this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
    this.username = this.userdtl[0]['Display Name'];
    
  }
  logout() 
  {
     this.authservice.logoutAlert('Would you like to logout ?','LOGOUT', 'Yes' , 'Cancel')
   }

   gotoSearchWo()
   {
    this.router.navigate(['/tabsModule/tabs/searchwo']);
   }

   gotoChassisNearMe(){
    this.router.navigate(['/tabsModule/tabs/chassisnearme']);
   }

   reports()
   {
    this.router.navigate(['/tabsModule/tabs/repairaudit']);
   }
   pendingpri()
   {
    this.router.navigate(['/tabsModule/tabs/pendingpri']);
    
   }
   compeltepri()
   {
    this.router.navigate(['/tabsModule/tabs/completepri']);
   }
   gotoSiteAttribute()
   {
    // this.router.navigate(['/tabsModule/tabs/siteattributes']);
   }

   gotoInventory()
   {
    this.router.navigate(['/tabsModule/tabs/inventory']);
   }
  gotoWheelEndInspection()  
    {
       this.stateService.clear();                             
      this.router.navigate(['/tabsModule/tabs/wheelendinspection']);
    }
}
