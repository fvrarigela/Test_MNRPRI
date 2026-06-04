// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-root',
//   templateUrl: 'app.component.html',
//   styleUrls: ['app.component.scss'],
// })
// export class AppComponent {
//   constructor() {}
// }

// app.component.ts
// import { Component } from '@angular/core';

// import { Platform } from '@ionic/angular';


// @Component({
//   selector: 'app-root',
//   templateUrl: 'app.component.html',
//   styleUrls: ['app.component.scss']
// })
// export class AppComponent {


//   currentPageTitle = 'Dashboard';

//   appPages = [
//     {
//       title: 'Dashboard',
//       url: '',
//       icon: 'easel'
//     },
//     {
//       title: 'Timeline',
//       url: '/timeline',
//       icon: 'film'
//     },
//     {
//       title: 'Settings',
//       url: '/settings',
//       icon: 'settings'
//     }
//   ];

//   constructor(
//     private platform: Platform,
    
//   ) {
//     this.initializeApp();
//   }

//   initializeApp() {
//     this.platform.ready().then(() => {
    
//     });
//   }
// }

import { Component, ViewChild, QueryList, OnDestroy, NgZone } from '@angular/core';


import { AlertController, Platform, IonRouterOutlet, NavController, ModalController } from '@ionic/angular';
import { Router } from '@angular/router';


import { defer, from } from 'rxjs';
import { Location } from '@angular/common';
import { Diagnostic } from '@awesome-cordova-plugins/diagnostic/ngx';
import { AuthService } from './auth.service';
// import { MsalService } from '@azure/msal-angular';
import { App } from '@capacitor/app';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  @ViewChild(IonRouterOutlet, { static: true }) routerOutLet: IonRouterOutlet;

  selectedLanguage: string;
 
  fingureprintacess:any;
private isMsalInitialized = false;
 
   lan_ind:any;
  public appPages = [
    {
      title: 'Profile',
      url: '../profile',
      icon: 'create',
      md: 'list',
    },

   
    {
      title: 'changepassword',
      url: '../changepassword',
      icon: 'lock-closed',
      md: 'list',
    },

    {
      title: 'chooselanguage',
      children: [
        {
          title: 'English',
          url: 'en',
          status: 'L',
        },

        {
          title: 'spanish',
          url: 'es',
          status: 'L',
        },
      ],
    },
    
  ];
  

  color_themes:Array<any>=[
                            {
                              name:'Red',
                              p_color:'#D50032',p_shade:'#bb002c',p_tint:'#d91a47',p_rgb:' 213,0,50',p_contrast:'#ffffff',p_contrast_rgb:'255,255,255',
                              s_color:'#3dc2ff',s_shade:'#8a1e2f',s_tint:'#a73849',s_rgb:'157,34,53',s_contrast:'#ffffff',s_contrast_rgb:'255, 255, 255',
                              t_color:'#862633',t_shade:'#76212d',t_tint:'#923c47',t_rgb:'134,38,51',t_contrast:'#ffffff',t_contrast_rgb:'255, 255, 255',
                              m_color:'#92949c',m_shade:'#808289',m_tint:'#9d9fa6',m_rgb:'146, 148, 156',m_contrast:'#ffffff',m_contrast_rgb:'255, 255, 255',
                              l_color:'#f4f5f8',l_shade:'#d7d8da',l_tint:'#f5f6f9',l_rgb:'244, 245, 248',l_contrast:'#000000',l_contrast_rgb:'0, 0, 0',
                              d_color:'#333F48',d_shade:'#2d373f',d_tint:'#47525a',d_rgb:'51,63,72',d_contrast:'#ffffff',d_contrast_rgb:'255, 255, 255',
                              w_color:'#FFC700',w_shade:'#e0ac08',w_tint:'#ffca22',w_rgb:'255, 196, 9',w_contrast:'#000000',w_contrast_rgb:'0, 0, 0',
                              su_color:'#11ac69',su_shade:'#0f975c',su_tint:'#29b478',su_rgb:'17, 172, 105',su_contrast:'#ffffff',su_contrast_rgb:'255, 255, 255',
                              dn_color:'#eb445a',dn_shade:'#cf3c4f',dn_tint:'#ed576b',dn_rgb:'235, 68, 90',dn_contrast:'#ffffff',dn_contrast_rgb:'255, 255, 255',
                              
                            },


                            {
                              name:'light green',
                              p_color:'#65a72f',p_shade:'#A6CF98',p_tint:'#d7ffb8',p_rgb:'101,167,47',p_contrast:'#f2ffe8',p_contrast_rgb:'242, 255, 232',
                              s_color:'#3dc2ff',s_shade:'#36abe0',s_tint:'#50c8ff',s_rgb:'61, 194, 255',s_contrast:'#ffffff',s_contrast_rgb:'255, 255, 255',
                              t_color:'#f5d703',t_shade:'#4854e0',t_tint:'#6370ff',t_rgb:'82, 96, 255',t_contrast:'#ffffff',t_contrast_rgb:'255, 255, 255',
                              m_color:'#a0a0a0',m_shade:'#808289',m_tint:'#9d9fa6',m_rgb:'101,167,47',m_contrast:'#ffffff',m_contrast_rgb:'255, 255, 255',
                              l_color:'#f4f5f8',l_shade:'#d7d8da',l_tint:'#f5f6f9',l_rgb:'244, 245, 248',l_contrast:'#000000',l_contrast_rgb:'0, 0, 0',
                              d_color:'#222428',d_shade:'#1e2023',d_tint:'#383a3e',d_rgb:'34, 36, 40',d_contrast:'#ffffff',d_contrast_rgb:'255, 255, 255',
                              w_color:'#FFC700',w_shade:'#e0ac08',w_tint:'#ffca22',w_rgb:'255, 196, 9',w_contrast:'#000000',w_contrast_rgb:'0, 0, 0',
                              su_color:'#11ac69',su_shade:'#0f975c',su_tint:'#29b478',su_rgb:'17, 172, 105',su_contrast:'#ffffff',su_contrast_rgb:'255, 255, 255',
                              dn_color:'#eb445a',dn_shade:'#cf3c4f',dn_tint:'#ed576b',dn_rgb:'235, 68, 90',dn_contrast:'#ffffff',dn_contrast_rgb:'255, 255, 255',
                              
                            },


                            {
                              name:'green',
                              p_color:'#557C55',p_shade:'#A6CF98',p_tint:'#F2FFE9',p_rgb:'85, 124, 85',p_contrast:'#f8fcf5',p_contrast_rgb:'248, 252, 245',
                              s_color:'#3dc2ff',s_shade:'#36abe0',s_tint:'#50c8ff',s_rgb:'61, 194, 255',s_contrast:'#ffffff',s_contrast_rgb:'255, 255, 255',
                              t_color:'#FFF1BD',t_shade:'#4854e0',t_tint:'#6370ff',t_rgb:'82, 96, 255',t_contrast:'#ffffff',t_contrast_rgb:'255, 255, 255',
                              m_color:'#a0a0a0',m_shade:'#808289',m_tint:'#9d9fa6',m_rgb:'101,167,47',m_contrast:'#ffffff',m_contrast_rgb:'255, 255, 255',
                              l_color:'#f4f5f8',l_shade:'#d7d8da',l_tint:'#f5f6f9',l_rgb:'244, 245, 248',l_contrast:'#000000',l_contrast_rgb:'0, 0, 0',
                              d_color:'#222428',d_shade:'#1e2023',d_tint:'#383a3e',d_rgb:'34, 36, 40',d_contrast:'#ffffff',d_contrast_rgb:'255, 255, 255',
                              w_color:'#FFC700',w_shade:'#e0ac08',w_tint:'#ffca22',w_rgb:'255, 196, 9',w_contrast:'#000000',w_contrast_rgb:'0, 0, 0',
                              su_color:'#11ac69',su_shade:'#0f975c',su_tint:'#29b478',su_rgb:'17, 172, 105',su_contrast:'#ffffff',su_contrast_rgb:'255, 255, 255',
                              dn_color:'#eb445a',dn_shade:'#cf3c4f',dn_tint:'#ed576b',dn_rgb:'235, 68, 90',dn_contrast:'#ffffff',dn_contrast_rgb:'255, 255, 255',
                              
                            },
                            {
                              name:'dark',
                              p_color:'#1E2022',p_shade:'#52616B',p_tint:'#A3AEB5',p_rgb:'30, 32, 34',p_contrast:'#C9D6DF',p_contrast_rgb:'240, 245, 249',
                              s_color:'#599329',s_shade:'#599329',s_tint:'#74b044',s_rgb:'101,167,47',s_contrast:'#ffffff',s_contrast_rgb:'255, 255, 255',
                              t_color:'#FFC700',t_shade:'#4854e0',t_tint:'#74b044',t_rgb:'82, 96, 255',t_contrast:'#ffffff',t_contrast_rgb:'255, 255, 255',
                              m_color:'#a0a0a0',m_shade:'#a0a0a0',m_tint:'#74b044',m_rgb:'101,167,47',m_contrast:'#ffffff',m_contrast_rgb:'255, 255, 255',
                              l_color:'#C9D6DF',l_shade:'#e1e7eb',l_tint:'#ffffff',l_rgb:'244, 245, 248',l_contrast:'#000000',l_contrast_rgb:'0, 0, 0',
                              d_color:'#222428',d_shade:'#1e2023',d_tint:'#383a3e',d_rgb:'34, 36, 40',d_contrast:'#ffffff',d_contrast_rgb:'255, 255, 255',
                              w_color:'#FFC700',w_shade:'#e0ac08',w_tint:'#ffca22',w_rgb:'251, 212, 109',w_contrast:'#000000',w_contrast_rgb:'0, 0, 0',
                              su_color:'#74bf00',su_shade:'#8dc92e',su_tint:'#b2d975',su_rgb:'116, 191, 0',su_contrast:'#ffffff',su_contrast_rgb:'255, 255, 255',
                              dn_color:'#eb445a',dn_shade:'#cf3c4f',dn_tint:'#ed576b',dn_rgb:'235, 68, 90',dn_contrast:'#ffffff',dn_contrast_rgb:'255, 255, 255',
                            },

                            { 
                              name:'Blue',
                              p_color:'#000B49', p_shade:'#676FA3',p_tint:'#CDDEFF',p_rgb:'0, 11, 73',p_contrast:'#EEF2FF',p_contrast_rgb:'238, 242, 255',
                              s_color:'#599329',s_shade:'#599329',s_tint:'#74b044',s_rgb:'101,167,47',s_contrast:'#ffffff',s_contrast_rgb:'255, 255, 255',
                              t_color:'#7883ff',t_shade:'#4854e0',t_tint:'#74b044',t_rgb:'82, 96, 255',t_contrast:'#ffffff',t_contrast_rgb:'255, 255, 255',
                              m_color:'#a0a0a0',m_shade:'#a0a0a0',m_tint:'#74b044',m_rgb:'101,167,47',m_contrast:'#ffffff',m_contrast_rgb:'255, 255, 255',
                              l_color:'#f4f5f8',l_shade:'#d7d8da',l_tint:'#f5f6f9',l_rgb:'244, 245, 248',l_contrast:'#000000',l_contrast_rgb:'0, 0, 0',
                              d_color:'#222428',d_shade:'#1e2023',d_tint:'#383a3e',d_rgb:'34, 36, 40',d_contrast:'#ffffff',d_contrast_rgb:'255, 255, 255',
                              w_color:'#febd00',w_shade:'#e0ac08',w_tint:'#ffca22',w_rgb:'255, 196, 9',w_contrast:'#000000',w_contrast_rgb:'0, 0, 0',
                              su_color:'#11ac69',su_shade:'#0f975c',su_tint:'#29b478',su_rgb:'17, 172, 105',su_contrast:'#ffffff',su_contrast_rgb:'255, 255, 255',
                              dn_color:'#eb445a',dn_shade:'#cf3c4f',dn_tint:'#ed576b',dn_rgb:'235, 68, 90',dn_contrast:'#ffffff',dn_contrast_rgb:'255, 255, 255',
                            },
                            {
                              name:'purple',
                              p_color:'#AD8B73',p_shade:'#CEAB93',p_tint:'#E3CAA5',p_rgb:'173, 139, 115',p_contrast:'#FFFBE9',p_contrast_rgb:'255, 251, 233',
                              s_color:'#599329',s_shade:'#599329',s_tint:'#74b044',s_rgb:'101,167,47',s_contrast:'#ffffff',s_contrast_rgb:'255, 255, 255',
                              t_color:'#B7CADB',t_shade:'#4854e0',t_tint:'#74b044',t_rgb:'82, 96, 255',t_contrast:'#ffffff',t_contrast_rgb:'255, 255, 255',
                              m_color:'#a0a0a0',m_shade:'#a0a0a0',m_tint:'#74b044',m_rgb:'101,167,47',m_contrast:'#ffffff',m_contrast_rgb:'255, 255, 255',
                              l_color:'#f4f5f8',l_shade:'#d7d8da',l_tint:'#f5f6f9',l_rgb:'244, 245, 248',l_contrast:'#000000',l_contrast_rgb:'0, 0, 0',
                              d_color:'#222428',d_shade:'#1e2023',d_tint:'#383a3e',d_rgb:'34, 36, 40',d_contrast:'#ffffff',d_contrast_rgb:'255, 255, 255',
                              w_color:'#febd00',w_shade:'#e0ac08',w_tint:'#ffca22',w_rgb:'255, 196, 9',w_contrast:'#000000',w_contrast_rgb:'0, 0, 0',
                              su_color:'#11ac69',su_shade:'#0f975c',su_tint:'#29b478',su_rgb:'17, 172, 105',su_contrast:'#ffffff',su_contrast_rgb:'255, 255, 255',
                              dn_color:'#eb445a',dn_shade:'#cf3c4f',dn_tint:'#ed576b',dn_rgb:'235, 68, 90',dn_contrast:'#ffffff',dn_contrast_rgb:'255, 255, 255',
                            },


                            { 
                              name:'skyblue',
                              p_color:'#42C2FF',p_shade:'#85F4FF',p_tint:'#B8FFF9',p_rgb:'66, 194, 255',p_contrast:'#EFFFFD',p_contrast_rgb:'239, 255, 253',
                              s_color:'#599329',s_shade:'#599329',s_tint:'#74b044',s_rgb:'101,167,47',s_contrast:'#ffffff',s_contrast_rgb:'255, 255, 255',
                              t_color:'#EFFFFD',t_shade:'#4854e0',t_tint:'#74b044',t_rgb:'82, 96, 255',t_contrast:'#ffffff',t_contrast_rgb:'255, 255, 255',
                              m_color:'#a0a0a0',m_shade:'#a0a0a0',m_tint:'#74b044',m_rgb:'101,167,47',m_contrast:'#ffffff',m_contrast_rgb:'255, 255, 255',
                              l_color:'#f4f5f8',l_shade:'#d7d8da',l_tint:'#f5f6f9',l_rgb:'244, 245, 248',l_contrast:'#000000',l_contrast_rgb:'0, 0, 0',
                              d_color:'#222428',d_shade:'#1e2023',d_tint:'#383a3e',d_rgb:'34, 36, 40',d_contrast:'#ffffff',d_contrast_rgb:'255, 255, 255',
                              w_color:'#febd00',w_shade:'#e0ac08',w_tint:'#ffca22',w_rgb:'255, 196, 9',w_contrast:'#000000',w_contrast_rgb:'0, 0, 0',
                              su_color:'#11ac69',su_shade:'#0f975c',su_tint:'#29b478',su_rgb:'17, 172, 105',su_contrast:'#ffffff',su_contrast_rgb:'255, 255, 255',
                              dn_color:'#eb445a',dn_shade:'#cf3c4f',dn_tint:'#ed576b',dn_rgb:'235, 68, 90',dn_contrast:'#ffffff',dn_contrast_rgb:'255, 255, 255',
                            },
                           
                            

                          

                           
                             

                            ]

  initializeApp() {
    this.platform.ready().then(async () => {
      this.diagnostic.isLocationEnabled().then((isEnabled) => {
        if (!isEnabled) {
          this.showConfirm();
        }
      });
      setTimeout(() => {
        // this.splashScreen.hide();
      }, 1000);
    });
  }
  constructor(
   
    public authservice: AuthService,
    private diagnostic: Diagnostic,
    public alertController: AlertController,
    private platform: Platform,
    
    private location: Location,
    // private uniqueDeviceID: UniqueDeviceID,
    // private geolocation: Geolocation,
    public navCtrl: NavController,
    public modalController: ModalController,
    private router: Router,
    // private msalService: MsalService,
    private zone: NgZone
  ) {

  //  this.initializeApp_office365();
    this.platform.ready().then(() => {
    
      
    });

    if(localStorage.getItem('themeindx') == null|| localStorage.getItem('themeindx') == '')
    {
      this.setTheme(this.color_themes[0],0);
    }
    else
    {
      // this.setTheme(this.color_themes[0],0);
      this.setTheme(this.color_themes[localStorage.getItem('themeindx')],localStorage.getItem('themeindx'));
    }

    this.platform.ready().then(() => {
      this.backButtonEvent();
     
     
    });

    //ionViewWillEnter(){}
    const observable$ = defer(() => from(this.diagnostic.isLocationEnabled()));
    observable$.subscribe((isEnabled) => {
      if (!isEnabled) {
        this.showConfirm();
      }
    });

    this.selectedLanguage = this.authservice.getDefaultLanguage();
    this.languageChanged(this.selectedLanguage,0);

    this.initializeApp();
    
   
    // start recording location
  }

  backButtonEvent() {
    this.platform.backButton.subscribeWithPriority(10, () => {
      if (!this.routerOutLet.canGoBack()) {
        this.backbuttonalert();
      } else {
       
        this.backbuttonalert();
      }
    });
  }

  async backbuttonalert() {
    const alert = await this.alertController.create({
      message: 'Do You want close App',
      buttons: [
        {
          text: 'Cancel',
          role: 'Cancel',
        },
        {
          text: 'Cancel',
          handler: () => {
            navigator['app'].exitApp();
          },
        },
      ],
    });
    await alert.present;
  }

  async ngOnInit() {
  
}

// async initializeApp_office365() {

//  // STEP 1: Initialize FIRST
//     await this.msalService.instance.initialize();
//     this.isMsalInitialized = true;

//     console.log('MSAL initialized');

//     // STEP 2: Handle normal app start
//     await this.handleAuthRedirect();

//     // STEP 3: Handle deep link
//     App.addListener('appUrlOpen', async (event: any) => {

//       console.log(' App opened via URL:', event.url);

//       //  IMPORTANT: wait until initialized
//       if (!this.isMsalInitialized) {
//         console.log(' Waiting for MSAL init...');
//         await this.msalService.instance.initialize();
//         this.isMsalInitialized = true;
//       }

//       await this.handleAuthRedirect(event.url);
//     });
  
// }

// async handleAuthRedirect(url?: string) {

//   let result;

//   if (url) {
//     result = await this.msalService.instance.handleRedirectPromise(url);
//   } else {
//     result = await this.msalService.instance.handleRedirectPromise();
//   }

//   console.log('handleRedirect called');
//   console.log('Result:', result);

//   if (result) {
//     console.log('Login success:', result);

//     this.msalService.instance.setActiveAccount(result.account);

//     localStorage.setItem('access_token', result.accessToken);
//   }

//   const accounts = this.msalService.instance.getAllAccounts();

//   if (accounts.length > 0) {
//     this.msalService.instance.setActiveAccount(accounts[0]);
//     console.log('Account recovered:', accounts[0]);
//   } else {
//     console.log(' No account found');
//   }
// }

// async ngOnInit() {
//   await this.msalService.instance.initialize();

//   this.msalService.instance.handleRedirectPromise()
//     .then((result) => {
//       if (result) {
//         console.log('Login success:', result);
//       }
//     })
//     .catch((error) => {
//       console.error(error);
//     });
// }

  // getUniqueDeviceID() {
    
  //   this.uniqueDeviceID.get()
  //     .then((uuid: any) => {
  //       console.log(uuid);
  //       localStorage.setItem('device_id', JSON.stringify(uuid));
     
  //     })
  //     .catch((error: any) => {
  //       console.log(error);
        
  //     });
  // }



  showConfirm() {
    
    this.alertController
      .create({
        header: 'Confirm ',
        message: 'Please enable location',
        buttons: [
          {
            text: 'Go to settings',
            handler: () => {
              if (this.platform.is('android')) {
                this.diagnostic.switchToLocationSettings();
            }
            if (this.platform.is('ios')) {
                this.diagnostic.switchToSettings();
            }
              
            },
          },
        ],
        backdropDismiss: false
      })
      .then((res) => {
        res.present();
      });
  }

  languageChanged(lan_val,val) {
    this.lan_ind=val;
    console.log( this.lan_ind);
    this.authservice.setLanguage(lan_val);
  }
 

  setTheme(c,indx){

    localStorage.setItem('themeindx', indx);
    /** primary **/

    document.documentElement.style.setProperty("--ion-color-primary", c.p_color);
    document.documentElement.style.setProperty("--ion-color-primary-rgb", c.p_rgb);
    document.documentElement.style.setProperty("--ion-color-primary-contrast", c.p_contrast);
    document.documentElement.style.setProperty("--ion-color-primary-contrast-rgb", c.p_contrast_rgb);
    document.documentElement.style.setProperty("--ion-color-primary-shade", c.p_shade);
    document.documentElement.style.setProperty("--ion-color-primary-tint", c.p_tint);

    /** secondary **/

    document.documentElement.style.setProperty("--ion-color-secondary", c.s_color);
    document.documentElement.style.setProperty("--ion-color-secondary-rgb", c.s_rgb);
    document.documentElement.style.setProperty("--ion-color-secondary-contrast", c.s_contrast);
    document.documentElement.style.setProperty("--ion-color-secondary-contrast-rgb", c.s_contrast_rgb);
    document.documentElement.style.setProperty("--ion-color-secondary-shade", c.s_shade);
    document.documentElement.style.setProperty("--ion-color-secondary-tint", c.s_tint);

    /** tertiary **/

    document.documentElement.style.setProperty("--ion-color-tertiary", c.t_color);
    document.documentElement.style.setProperty("--ion-color-tertiary-rgb", c.t_rgb);
    document.documentElement.style.setProperty("--ion-color-tertiary-contrast", c.t_contrast);
    document.documentElement.style.setProperty("--ion-color-tertiary-contrast-rgb", c.t_contrast_rgb);
    document.documentElement.style.setProperty("--ion-color-tertiary-shade", c.t_shade);
    document.documentElement.style.setProperty("--ion-color-tertiary-tint", c.t_tint);
 
    /** medium **/

    document.documentElement.style.setProperty("--ion-color-medium", c.m_color);
    document.documentElement.style.setProperty("--ion-color-medium-rgb", c.m_rgb);
    document.documentElement.style.setProperty("--ion-color-medium-contrast", c.m_contrast);
    document.documentElement.style.setProperty("--ion-color-medium-contrast-rgb", c.m_contrast_rgb);
    document.documentElement.style.setProperty("--ion-color-medium-shade", c.m_shade);
    document.documentElement.style.setProperty("--ion-color-medium-tint", c.m_tint);

    /** light **/
    document.documentElement.style.setProperty("--ion-color-light", c.l_color);
    document.documentElement.style.setProperty("--ion-color-light-rgb", c.l_rgb);
    document.documentElement.style.setProperty("--ion-color-light-contrast", c.l_contrast);
    document.documentElement.style.setProperty("--ion-color-light-contrast-rgb", c.l_contrast_rgb);
    document.documentElement.style.setProperty("--ion-color-light-shade", c.l_shade);
    document.documentElement.style.setProperty("--ion-color-light-tint", c.l_tint);

     /** dark **/
    document.documentElement.style.setProperty("--ion-color-dark", c.d_color);
    document.documentElement.style.setProperty("--ion-color-dark-rgb", c.d_rgb);
    document.documentElement.style.setProperty("--ion-color-dark-contrast", c.d_contrast);
    document.documentElement.style.setProperty("--ion-color-dark-contrast-rgb", c.d_contrast_rgb);
    document.documentElement.style.setProperty("--ion-color-dark-shade", c.d_shade);
    document.documentElement.style.setProperty("--ion-color-dark-tint", c.d_tint);


    /** warning **/
    document.documentElement.style.setProperty("--ion-color-warning", c.w_color);
    document.documentElement.style.setProperty("--ion-color-warning-rgb", c.w_rgb);
    document.documentElement.style.setProperty("--ion-color-warning-contrast", c.w_contrast);
    document.documentElement.style.setProperty("--ion-color-warning-contrast-rgb", c.w_contrast_rgb);
    document.documentElement.style.setProperty("--ion-color-warning-shade", c.w_shade);
    document.documentElement.style.setProperty("--ion-color-warning-tint", c.w_tint);


    /** success **/
    document.documentElement.style.setProperty("--ion-color-success", c.su_color);
    document.documentElement.style.setProperty("--ion-color-success-rgb", c.su_rgb);
    document.documentElement.style.setProperty("--ion-color-success-contrast", c.su_contrast);
    document.documentElement.style.setProperty("--ion-color-success-contrast-rgb", c.su_contrast_rgb);
    document.documentElement.style.setProperty("--ion-color-success-shade", c.su_shade);
    document.documentElement.style.setProperty("--ion-color-success-tint", c.su_tint);

    /** danger **/
    document.documentElement.style.setProperty("--ion-color-danger", c.dn_color);
    document.documentElement.style.setProperty("--ion-color-danger-rgb", c.dn_rgb);
    document.documentElement.style.setProperty("--ion-color-danger-contrast", c.dn_contrast);
    document.documentElement.style.setProperty("--ion-color-danger-contrast-rgb", c.dn_contrast_rgb);
    document.documentElement.style.setProperty("--ion-color-danger-shade", c.dn_shade);
    document.documentElement.style.setProperty("--ion-color-danger-tint", c.dn_tint);

    document.documentElement.style.setProperty("--ion-text-color-rgb", c.p_contrast_rgb);
    // document.documentElement.style.setProperty("--ion-background-color", c.p_shade);
    
    

  }

 


 
 
}

