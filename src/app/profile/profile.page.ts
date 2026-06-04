import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  profile_form: FormGroup;
  userdtl:any;
  constructor(private router: Router,private authservice: AuthService,public translate: TranslateService) { }

  ngOnInit() {
    this.init();
    // this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
    // // console.log(this.userdtl[0]);
    // this.profile_form.get('user_id').disable();
    // this.profile_form.get('email_id').disable();
    // this.profile_form.get('first_name').setValue(this.userdtl[0]['First Name'] );
    // this.profile_form.get('last_name').setValue(this.userdtl[0]['Last Name']);
    // this.profile_form.get('user_id').setValue(this.userdtl[0]['User Id']);
    // this.profile_form.get('email_id').setValue(this.userdtl[0]['User Id']);
    // this.profile_form.get('displayName').setValue(this.userdtl[0]['Display Name']);
  }

  ionViewWillEnter()
  {
    this.init();
    this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
    // console.log(this.userdtl[0]);
    this.profile_form.get('user_id').disable();
    this.profile_form.get('email_id').disable();
    this.profile_form.get('first_name').setValue(this.userdtl[0]['First Name'] );
    this.profile_form.get('last_name').setValue(this.userdtl[0]['Last Name']);
    this.profile_form.get('user_id').setValue(this.userdtl[0]['User Id']);
    this.profile_form.get('email_id').setValue(this.userdtl[0]['User Id']);
    this.profile_form.get('displayName').setValue(this.userdtl[0]['Display Name']);
  }

  init() {
    const PAT_EMAIL = "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[.][a-zA-Z]{2,4}$";
    this.profile_form = new FormGroup({
      first_name: new FormControl(''),
      last_name: new FormControl(''),
      email_id: new FormControl(''),
      user_id: new FormControl(''),
      displayName:new FormControl('')
    })
  }

  UpdateProfile(obj: any) {
    this.authservice.simpleLoader();
    var data ={

        "userdata": [{
        "user_id":this.userdtl[0]['User Id'],
        "first_name":obj.value.first_name,
        "last_name":obj.value.last_name,
        "dispaly_name":obj.value.displayName
        }]
      }
    this.authservice.selectdata('pri_update_user_profile', data).subscribe(
      (response:any) => {
       
        this.authservice.dismissLoader();
        if (response[0].result_cd === 'S') {
          localStorage.setItem("userlogin", JSON.stringify([{
                                                            'Approve Limit Value': this.userdtl[0]['Approve Limit Value'],
                                                            'Customer Id': this.userdtl[0]['Customer Id'],
                                                            'Display Name':obj.value.displayName,
                                                            'First Name': obj.value.first_name,
                                                            'Last Name': obj.value.last_name,
                                                            'Printer': "",
                                                            'SCAC Code':this.userdtl[0]['SCAC Code'],
                                                            'User Id': this.userdtl[0]['User Id'],
                                                            'User Location Codes': this.userdtl[0]['User Location Codes'],
                                                            'User Role': this.userdtl[0]['User Role']}]));
       
        this.authservice.showToast(this.translate.instant("updatedyourchangessuccessfully"),"success");
        setTimeout(() => {
         
          this.router.navigateByUrl("/home");
        }, 1000);
        

        }
        
      },
      error => {
      
          this.authservice.dismissLoader();
         
       
        });
  }

}
