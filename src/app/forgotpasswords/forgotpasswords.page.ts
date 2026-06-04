import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-forgotpasswords',
  templateUrl: './forgotpasswords.page.html',
  styleUrls: ['./forgotpasswords.page.scss'],
})
export class ForgotpasswordsPage implements OnInit {
  email = new FormControl('', [Validators.required, Validators.email]);
  forgot_password_form: FormGroup = new FormGroup({
    email: this.email
    // address: this.addressFormControl
  });
  paramdata:any;
  // forgot_password_form: FormGroup;
  constructor(  private router: Router,
    private authservice: AuthService,
    private fb: FormBuilder,
    public translate: TranslateService) { }
    // init() {
    //   const PAT_phnum = '^((\\+91-?)|0)?[0-9]{10}$';
    //   this.forgot_password_form = this.fb.group({
    //     phone_number: new FormControl('', [
    //       Validators.required,
    //       // Validators.pattern(PAT_phnum),
    //     ]),
    //   });
    // }
  numericOnly(event)
   {
      let patt = /^([0-9])$/;
      let result = patt.test(event.key);
      return result;
   }

  onResetPwd(obj)
   {

   }

  ngOnInit()
   {
    // this.init();
  }

getErrorMessage() {
  return this.email.hasError('required') ? 'You must enter a value' :
   this.email.hasError('email') ? 'Not a valid email' : '';
}

onBackClick() {
    this.router.navigate(['/login']);
}

checkforgotpassworduserdata()
  {

        this.paramdata={};
        this.paramdata.user_id=this.forgot_password_form.get('email').value.toLowerCase();
        this.paramdata.action="V";
        this.paramdata.password_val='',
      

        console.log((this.forgot_password_form.get('email').value).toLowerCase());
        console.log(this.paramdata)

        this.authservice.selectdata('pri_forgot_password',this.paramdata).subscribe((getData:any) => 
        {
                console.log(getData);

                if(getData[0]['result_cd']=='S')
                {
                 

                  this.saveFinalData();
                }
                else
                {
                  console.log('else') ;

                this.authservice.showToast("Please Enter Registered Email Id","danger" );
                    
                }
        
        },
          onerror => 
          {
            console.log("Error man"); 
          
          });


}

saveFinalData(){


  let userdetails={

    "emailid":this.forgot_password_form.get('email').value.toLowerCase(),
    
    "action":"forgotpassword",
    
    "companyemail":"support@aimchassis.com",
    
    "firstname":"support@aimchassis.com"                 
    
    };
  //  this.authservice.sendemailurllink('PRI_pdfgenerator.php',JSON.stringify(userdetails)).subscribe((getData:any) => 
   this.authservice.sendemailurllink('PRI_pdfgenerator.php',JSON.stringify(userdetails)).subscribe((response: any) => {
       
         console.log(response.success == 1 );
 
               if ( response.success == 1 )    
                 {
                 
                   this.updateforgotpassword(response.password);
                 }
               else 
                 {
                   this.authservice.showToast("Problem In Data Insertion.Please Contact Customer Service","warning" );
                   
                   console.log("Data Not Inserted"); 
                 
                 }
       },
     onerror => 
           {
             console.log("Error man"); 
           
           });
 
 
}

updateforgotpassword(password){
  this.paramdata={};

     this.paramdata.user_id=this.forgot_password_form.get('email').value;
     this.paramdata.password_val=password;
     this.paramdata.action="U",
      
     
      this.authservice.selectdata("pri_forgot_password", this.paramdata).subscribe(
        (resp: any) => {
    

              if(resp[0].result_cd=='S')
              {
                this.forgot_password_form.controls['email'].reset();
                this.authservice.showToast("Password Reset successful. Please check your email and follow the instructions..","success" );
                this.router.navigate(['/']);
              }
              else
              {
                this.authservice.showToast(resp.result_txt,"danger" );

              }
 
           },
           onerror => 
           {
             console.log("Error man"); 
           
           });
 
 


}


  
}
