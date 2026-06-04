import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  Validators,
  FormBuilder,
  PatternValidator,
} from '@angular/forms';
import {
  AlertController,
  MenuController,
  NavController,
  Platform,
  ToastController,
} from '@ionic/angular';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
// import { AppVersion } from '@awesome-cordova-plugins/app-version/ngx';
import { App } from '@capacitor/app';
// import { Geolocation } from '@awesome-cordova-plugins/geolocation/ngx';
// import { Geolocation } from '@capacitor/geolocation';
import { Diagnostic } from '@awesome-cordova-plugins/diagnostic/ngx';
import { AuthService } from '../auth.service';

// import { MsalService } from '@azure/msal-angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  user_id: any = '';
  password: any;
  Longitude: any;
  Latitude: any;
  loginForm: FormGroup;
  checked: boolean = false;
  device_info: any;
  paramdata: any = {};
  VersionNumber: string;
  lat: any;
  long: any;
  hd_conncetion: boolean;
  versioncode: any;

  public ptype: any;
  public showPass: any;
  isLoggingIn = false;
  os_type: any;
  constructor(
    platform: Platform,
    private fb: FormBuilder,
    private router: Router,
    public menuCtrl: MenuController,
    // public appVersion: AppVersion,
    private diagnostic: Diagnostic,
    // private geolocation: Geolocation,
    private authservice: AuthService,
    private toastr: ToastController,
    // private faio: FingerprintAIO,
    // public translate: TranslateService,
    public navCtrl: NavController,
    public alertCtrl: AlertController,
    // private msalService: MsalService
  ) {
    this.check_rememberme();

    //   platform.ready().then(() => {
    //     //  alert(JSON.stringify(this.appVersion.getVersionCode()));
    //     this.appVersion .getVersionNumber().then((value) => {
    //         // this.appVersion.getAppName();
    //         // this.appVersion.getPackageName();
    //         //  this.appVersion.getVersionCode();
    //         // this.appVersion.getVersionNumber();
    //         this.VersionNumber = value;
    //         // console.log('this.VersionNumber',this.VersionNumber)
    //       })
    //       .catch((err) => {});

    //     this.appVersion.getVersionCode().then((value) => {
    //         this.versioncode = value;
    //       })
    //       .catch((err) => {});
    //   });
    // }
    platform.ready().then(async() => {
      //  alert(JSON.stringify(this.appVersion.getVersionCode()));
      App.getInfo()
        .then((value) => {
          if (platform.is('android')) {
            this.os_type = 'A';
          }
          else if (platform.is('ios')) {
            this.os_type = 'I';
          }
          else {
            this.os_type = 'O';
          }
          this.VersionNumber = value.version;
          // console.log('this.VersionNumber',this.VersionNumber)
        })
        .catch((err) => {});

      App.getInfo()
        .then((value) => {
          this.versioncode = value.build;
        })
        .catch((err) => {});
    });
  }

  // ngOnInit() {
  //   this.intform();
  // }
    async ngOnInit() {
      App.addListener('appUrlOpen', async (event: any) => {
          console.log('App opened via URL:', event.url);
          this.isLoggingIn = localStorage.getItem('isLoggingIn') === 'true';

        });
      
       this.intform();
  
    // await this.msalService.instance.initialize();
     
  }

  intform() {
    this.loginForm = this.fb.group({
      user_id: new FormControl('', [Validators.required]),
      password: new FormControl('', Validators.required),
      connection: new FormControl(''),
    });
  }
  ionViewWillLeave() {
    this.menuCtrl.enable(true);
  }

  public ionViewWillEnter(): void {
    this.hd_conncetion = true;
    // alert('will enter')
    //  console.log(this.fingureprintacess);
    this.menuCtrl.enable(false);
    this.ptype = 'password';
    this.showPass = false;
    const store_rememberme_dtl = JSON.parse(
      localStorage.getItem('rememberme_param')
    );

    if (store_rememberme_dtl === null) {
      // console.log(store_rememberme_dtl);
    } else {
      this.user_id = store_rememberme_dtl.userid;
      this.password = store_rememberme_dtl.password;
    }

    // this.geolocation
    //   .getCurrentPosition()
    //   .then((resp) => {
    //     // resp.coords.latitude
    //     // resp.coords.longitude
    //   })
    //   .catch((error) => {
    //     console.log('Error getting location', error);
    //   });
  }

  showpwd() {
    this.showPass = !this.showPass;
    if (this.showPass) {
      this.ptype = 'text';
    } else {
      this.ptype = 'password';
    }
  }

  check_rememberme() {
    const store_rememberme_dtl = JSON.parse(
      localStorage.getItem('rememberme_param')
    );

    if (store_rememberme_dtl === null) {
      // console.log(store_rememberme_dtl);
    } else {
      // console.log(store_rememberme_dtl);
      if (store_rememberme_dtl.check === true) {
        this.checked = true;
      } else {
        this.checked = false;
      }
    }
  }

  rememberme_check_status(val) {
    // console.log(val.detail.checked);
    this.checked = val.detail.checked;
  }

  remember() {
    // console.log(this.checked);

    // this.checked = !this.checked;
    if (this.checked) {
      localStorage.setItem(
        'rememberme_param',
        JSON.stringify({
          userid: this.loginForm.get('user_id').value,
          password: this.loginForm.get('password').value,
          check: this.checked,
        })
      );
    } else {
      localStorage.setItem(
        'rememberme_param',
        JSON.stringify({ userid: '', password: '', check: this.checked })
      );
    }
  }

  login() {
    this.authservice.simpleLoader();
    this.paramdata = {};
    this.paramdata = {
      userdata: [
        {
          user_id: this.loginForm.get('user_id').value,
          password: this.loginForm.get('password').value,
        },
      ],
    };

    // this.router.navigate(['/tabsModule/tabs/home']);

    // this.diagnostic.isLocationEnabled().then(res=>{
    //   if(res === true)
    //   {
    // this.authservice.simpleLoader();
    this.authservice.logindata('pri_validate_user', this.paramdata).subscribe(
      (responseData: any) => {
        this.authservice.dismissLoader();
        if (responseData.body[0].result_cd === 'S') {
          this.remember();
          console.log(responseData.body[0]['userdata']);
          localStorage.setItem(
            'userlogin',
            JSON.stringify(responseData.body[0]['userdata'])
          );
          var header = responseData.headers.get('x-access-token');
          localStorage.setItem('TOKEN', header);
          this.router.navigate(['/tabsModule/tabs/home']);
        } else {
          this.authservice.showToast(responseData.body[0].result_txt, 'danger');
        }
      },
      (error) => {
        this.authservice.dismissLoader();
      }
    );

    // }
    // else
    // {
    //   this.showConfirm();

    // }
    // },error=>{

    //     this.authservice.showToast("Please try again later", "danger");
    // })
  }

  showConfirm() {
    this.alertCtrl
      .create({
        header: 'Confirm ',
        message: 'Please enable location',
        buttons: [
          {
            text: 'Go to settings',
            handler: () => {
              let platformcheck = JSON.parse(
                localStorage.getItem('platformcheck')
              );
              if (platformcheck === 'android') {
                this.diagnostic.switchToLocationSettings();
              }
              if (platformcheck === 'ios') {
                this.diagnostic.switchToSettings();
              }
            },
          },
        ],
        backdropDismiss: false,
      })
      .then((res) => {
        res.present();
      });
  }

  onClickForgotPwd() {
    this.router.navigate(['/forgotpasswords']);
  }

  changeURL() {
    // console.log(this.loginForm.get('connection').value);
    if (
      this.loginForm.get('connection').value != ' ' &&
      this.loginForm.get('connection').value == 'P'
    ) {
      this.authservice.setbaseurl(
        'https://www.aimchassis.com:7000/',
        'https://www.aimchassis.com:/objs/'
      );

      // this.baseurl= this.services.getbaseurl() ;
    } else if (
      this.loginForm.get('connection').value != ' ' &&
      this.loginForm.get('connection').value == 'T'
    ) {
      this.authservice.setbaseurl(
        'http://132.148.133.160:7000/',
        'https://www.aimchassis.com:/objs/'
      );
      // this.baseurl= this.services.getbaseurl() ;
    }
  }

  changeConnection(val) {
    if (this.user_id == 'priadmin@flexivan.com') {
      this.hd_conncetion = false;
    } else {
      this.hd_conncetion = true;
    }
  }

//  async login_office365()
//   {    

//     console.log(window.location.origin);
//   //    this.msalService.loginPopup({
//   //     scopes: ['user.read']
//   //   }).subscribe((response: any) => {
//   //     console.log('Login success:', response);
//   //   }, error => {
//   //     console.error(error);
//   //   });



//   if (this.isLoggingIn) return;

//   this.isLoggingIn = true;
//   localStorage.setItem('isLoggingIn', 'true');

//   try {
//     await this.msalService.loginRedirect({
//       scopes: ['user.read']
//     });
//   } catch (error) {
//     console.error('Login failed:', error);
//     this.isLoggingIn = false;
//     localStorage.setItem('isLoggingIn', 'false');
//   }

//   }


async login_office365() {
  console.log('oofice 365 login');
  console.log(window.location.href);
  await this.authservice.login();
}
   checkUser(val) {
    debugger;
   if(this.VersionNumber!=undefined && this.os_type!=undefined)
        this.getAppVersion(val);
    else
           if (val === 'login') {
                this.login();
              } else if (val == 'office365') {
                this.login_office365();
              } 
  }

  getAppVersion(val)
  {
    var senddata = {
      'qtype' : "PGROUP",
      'qvalue': "APPVER",
    };
    this.authservice.selectdata('getparameterbycode', senddata).subscribe({
      next: async (getData: any) => {
     
        for (var i = 0; i < getData.length; i++) {
          console.log(getData[i].parm_value);
          if ((getData[i].parm_cd == 'PRIAPP_A' && this.os_type == 'A') || (getData[i].parm_cd == 'PRIAPP_I' && this.os_type == 'I') || (getData[i].parm_cd == 'PRIAPP_I' && this.os_type == 'O')) {
            if (getData[i].parm_value.toString() == this.VersionNumber.toString()) {
              if (val === 'login') {
                this.login();
              } else if (val == 'office365') {
                this.login_office365();
              }     
            } else {  
              this.authservice.showToast("Your device contains old version.Please install latest version" + getData[i].parm_value.toString(), 'danger')
            }
          }
        }
      },
      error: async (err: any) => {
        console.log(err);
        this.login();
      },
      complete: () => {
        console.log('complete');
      }
    })
  }

}
