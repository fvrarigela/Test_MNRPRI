import { Component, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonInput } from '@ionic/angular';

import { TranslateService } from '@ngx-translate/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-changepassword',
  templateUrl: './changepassword.page.html',
  styleUrls: ['./changepassword.page.scss'],
})
export class ChangepasswordPage implements OnInit {
  changepwd_form:FormGroup;
  userdtl:any;
  @ViewChild('input') myInput ;
  constructor(private router: Router,private authservice: AuthService,public translate: TranslateService) { }

  ngOnInit() {
    this.init();
  }

  ionViewWillEnter(){
   this.init();
  this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
   setTimeout(() => {
    this.myInput.setFocus();
   }, 500);
  }

  init()
   {
    
    this.changepwd_form = new FormGroup({
      OldPassword: new FormControl({value: '', disabled: false},[Validators.required]),
      NewPassword: new FormControl('', [Validators.required]),
      RetryPassword: new FormControl({value: '', disabled: true}, [Validators.required]),
    }, { validators: this.checkPasswords })

  }

  checkPasswords: ValidatorFn = (group: AbstractControl):  ValidationErrors | null => { 
    let pass = group.get('NewPassword').value;
    let confirmPass = group.get('RetryPassword').value
    if(confirmPass.length >= 1){
      // console.log( pass.slice(0, parseInt(confirmPass.length)) === confirmPass ? null : { notSame: true })
    return pass.slice(0, parseInt(confirmPass.length)) === confirmPass ? pass === confirmPass ? null:{  notSame: false } : { notSame: true }
    
    }
    
  }

// ConfirmedValidator(controlName: string, matchingControlName: string){
//     return (formGroup: FormGroup) => {
//         const control = formGroup.controls[controlName];
//         const matchingControl = formGroup.controls[matchingControlName];
//         if (matchingControl.errors && !matchingControl.errors.confirmedValidator) {
//             return;
//         }
//         if (control.value !== matchingControl.value) {
//             matchingControl.setErrors({ confirmedValidator: true });
//         } else {
//             matchingControl.setErrors(null);
//         }
//     }

 
  CheckPassword(val)
  {
   console.log(val);
   console.log(val.sourceCapabilities) ;
  
    var data={}
    if(val.sourceCapabilities == null && this.changepwd_form.get('OldPassword').value!='' )
    {
      data = {
              "user_id":this.userdtl[0]['User Id'],
               "password":this.changepwd_form.get('OldPassword').value
        }

      this.authservice.selectdata('pri_validate_user_password', data).subscribe(
        (response:any) => {
          console.log(response);
         

          if (response[0].result_cd === 'E') 
          {
            this.authservice.showToast(response[0].result_txt,"warning");
            this.changepwd_form.get('OldPassword').setValue('');
            this.myInput.setFocus();
           
          }
          else
          {
            this.authservice.showToast(response[0].result_txt,"success");
            this.changepwd_form.controls['OldPassword'].disable();
            this.changepwd_form.controls['RetryPassword'].enable();
            
           
          }
          
        },
        error => {
        
          });
        }
  }
 
 UpdatePassword(obj)
  {
    console.log(obj);

    this.authservice.simpleLoader();
      let data ={
         "user_id":this.userdtl[0]['User Id'],
         "password":obj.value.NewPassword
        }
        
      this.authservice.selectdata('pri_update_user_password', data).subscribe(
        (response:any) => {
          console.log(response);
          setTimeout(() => {
            this.authservice.dismissLoader();
            }, 1000);

          if (response[0].result_cd === 'E') 
          {
            this.authservice.showToast(response[0].result_txt,"danger");
          
          }
          else
          {
            this.authservice.showToast(response[0].result_txt,"success");
            this.router.navigate(['/']);
          }
          
        },
        error => {
          setTimeout(() => {
            this.authservice.dismissLoader();
            }, 1000);
        
          });
  }

}
