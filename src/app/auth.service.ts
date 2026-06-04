import { Injectable,NgZone } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { TranslateService } from '@ngx-translate/core';
import { Browser } from '@capacitor/browser';
import { App } from '@capacitor/app';
import { Capacitor } from '@capacitor/core'
import { CapacitorHttp } from '@capacitor/core';

import {
  AlertController,
  LoadingController,
  ToastController,
} from '@ionic/angular';
const headers = new HttpHeaders({
  'Content-Type': 'application/json; charset=utf-8',
});
const loginheaders = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
  observe: 'response' as 'response',
};
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private user_id = 0;
  private custdata;
  private printerid;
  paramdata:any;

  clientId = 'e2428ac4-0c86-456d-8420-ba01c82306ef';
  tenantId = 'cc36397e-e398-45f4-8119-54c69383171e';
  // API_URL: any = environment.url;

  // ----------PRODUCTION--------------

  API_URL  =  "https://www.aimchassis.com:7000/";
  imageurl =  "https://aimchassis.com/admin/";
  pdfurl   =  "https://www.aimchassis.com:/objs/";

  //  Dev url.
  
  // API_URL  = "https://camsdev.flexivan.com/av/";
  // imageurl="https://camsdev.flexivan.com/admin/"
  // pdfurl = "https://camsdev.flexivan.com/objs/";

  //QA
  // API_URL = 'https://camstst.flexivan.com/av/';
  // imageurl = 'https://camstst.flexivan.com/admin/';
  // pdfurl = 'https://camstst.flexivan.com/objs/';


  // ------------testurl-----------
  // API_URL  = "http://132.148.133.160:7000/";
  // imageurl = "http://aimchassis.com/admin/";
  // pdfurl   = "https://www.aimchassis.com:/objs/";

  constructor(
    private http: HttpClient,
    private router: Router,
    public toastController: ToastController,
    public loadingController: LoadingController,
    public alertCtrl: AlertController,
    public translate: TranslateService,
    private zone: NgZone
  ) {

   /* App.addListener('appUrlOpen', async (data: any) => {

      console.log('Redirect URL:', data.url);

      if (data.url) {

        await Browser.close();

        const url = new URL(data.url);

       const fragment =new URLSearchParams(url.hash.substring(1));

        const code =fragment.get('code');

console.log('Authorization Code:', code);

        if (code) {
          await this.exchangeCodeForToken(code);
        }
      }
    });*/
    this.setupDeepLinkListener();
  }
  setupDeepLinkListener() {
    App.addListener('appUrlOpen', async (data: any) => {
      console.log('Redirect URL captured:', data.url);

      if (data.url) {
        // Run completely inside Angular Zone context so UI & loaders track properly
        this.zone.run(async () => {
          await Browser.close().catch(e => console.log("Browser closing ignore", e));

          try {
            const url = new URL(data.url);
            let code: string | null = null;

            // 1. Check for Code via query params string (?code=...)
            if (url.searchParams && url.searchParams.has('code')) {
              code = url.searchParams.get('code');
            }

            // 2. Fallback check for code inside hash fragment fragment (#code=...)
            if (!code && url.hash) {
              const fragment = new URLSearchParams(url.hash.substring(1));
              code = fragment.get('code');
            }

            console.log('Authorization Code Extracted:', code);

            if (code) {
              await this.exchangeCodeForToken(code);
            } else {
              console.error('Could not identify authorization code from redirect string.');
              alert('Login failed: No authorization code found in redirect URL. Please try again.');
            }
          } catch (urlError) {
            console.error('URL parsing failed framework error:', urlError);
            alert('URL parsing failed framework error:'+urlError);
          }
        });
      }
    });
  }
  setbaseurl(url, pdfurl) {
    this.API_URL = url;
    this.pdfurl = pdfurl;
  }
  setCustid(custid) {
    this.user_id = custid;
  }
  getCustid() {
    return this.user_id;
  }

  setCustDetails(cust) {
    this.custdata = {};
    this.custdata = cust;
  }
  getCustDetails() {
    return this.custdata;
  }
  stePrinterId(ptrid) {
    this.printerid = ptrid;
  }
  getPrinterId() {
    return this.printerid;
  }

  sendemailurllink(urlmethod, dataparam) {
    return this.http.post(this.pdfurl + urlmethod, dataparam, {
      headers: headers,
    });
  }
  //  ---------- LANGUAGE TRANSLATE-----------

  getDefaultLanguage() {
    let language = this.translate.getBrowserLang();
    this.translate.setDefaultLang(language);
    return language;
  }

  setLanguage(setLang) {
    this.translate.use(setLang);
  }

  //  ---------- END LANGUAGE TRANSLATE-----------

  logindata(urlmethod, dataparam) {
    return this.http.post(this.API_URL + urlmethod, dataparam, loginheaders);
  }

  sentpdf(urlmethod, dataparam) {
    dataparam.x_access_token = localStorage.getItem('TOKEN');
    return this.http.post(this.pdfurl + urlmethod, dataparam, {
      headers: headers,
    });
  }

  selectdata(urlmethod, dataparam) {
    dataparam.x_access_token = localStorage.getItem('TOKEN');
    return this.http.post(this.API_URL + urlmethod, dataparam, {
      headers: headers,
    });
  }

  selectdata_noparams(urlmethod) {
    return this.http.post(this.API_URL + urlmethod, { headers: headers });
  }

  async logoutAlert(msg: string, subh: string, yes: string, cancel: string) {
    const alert = await this.alertCtrl.create({
      cssClass: 'my-custom-class',
      message: msg,
      subHeader: subh,
      buttons: [
        {
          text: yes,
          handler: (data) => {
            this.delete_storage();
          },
        },
        {
          text: cancel,
          handler: (data) => {},
        },
      ],
    });
    await alert.present();
  }

  async showToast(message: any, color: any) {
    const toast = await this.toastController.create({
      message: message,

      duration: 3000,

      position: 'top',

      color: color,
    });

    toast.present();
  }

  delete_storage() {
    this.router.navigate(['/']);
  }

  async simpleLoader() {
    await this.loadingController
      .create({
        message: 'Loading',
      })
      .then((res) => {
        console.log('loading');
        res.present();
      });
  }

  async message_txt(message:string) {
    await this.loadingController
      .create({
        message: message,
      })
      .then((res) => {
        console.log('loading');
        res.present();
      });
  }

  async dismissLoader() {
    try {
      const isLoading = await this.loadingController.getTop();
      if (isLoading) {
        await this.loadingController.dismiss();
        console.log('Loading dismissed!');
      }
    } catch (error) {
      console.error('Error dismissing loader:', error);
    }
  }



 


//   async login() {

//   const redirectUri =
//     Capacitor.getPlatform() === 'android'
//       ? 'msauth://com.aim.fvpri/drGMHL3l1hlh2WXXpxsE3TFQ51o='
//       : 'msauth.com.aim.fvpri://auth';

//   const authUrl =
//     `https://login.microsoftonline.com/${this.tenantId}/oauth2/v2.0/authorize` +
//     `?client_id=${this.clientId}` +
//     `&response_type=code` +
//     `&redirect_uri=${encodeURIComponent(redirectUri)}` +
//     `&response_mode=query` +
//     `&scope=openid profile offline_access User.Read`;

//   App.addListener('appUrlOpen', async (data: any) => {

//     console.log('Redirect URL:', data.url);

//     if (data.url) {

//       await Browser.close();

//       const url = new URL(data.url);

//       const code = url.searchParams.get('code');

//       console.log('Authorization Code:', code);
//     }
//   });

//   await Browser.open({
//     url: authUrl
//   });
//    }
// ---------------------------------------------------------------------------------------------------
  //  async login() {

  //   const redirectUri =
  //     Capacitor.getPlatform() === 'android'
  //       ? 'msauth://com.aim.fvpri/drGMHL3l1hlh2WXXpxsE3TFQ51o='
  //       : 'msauth.com.aim.fvpri://auth';

   

  //   const authUrl =
  //                 `https://login.microsoftonline.com/${this.tenantId}/oauth2/v2.0/authorize` +
  //                 `?client_id=${this.clientId}` +
  //                 `&response_type=code` +
  //                 `&redirect_uri=${encodeURIComponent(redirectUri)}` +
  //                 `&response_mode=query` +
  //                 `&scope=openid profile offline_access User.Read` +
  //                 `&prompt=select_account`;

  //   console.log('AUTH URL:', authUrl);

  //   await Browser.open({
  //     url: authUrl
  //   });
  // }

  // async exchangeCodeForToken(code: string) {

  //   const redirectUri =
  //     Capacitor.getPlatform() === 'android'
  //       ? 'msauth://com.aim.fvpri/drGMHL3l1hlh2WXXpxsE3TFQ51o='
  //       : 'msauth.com.aim.fvpri://auth';

  //   const body = new URLSearchParams();

  //   body.set('client_id', this.clientId);
  //   body.set('grant_type', 'authorization_code');
  //   body.set('code', code);
  //   body.set('redirect_uri', redirectUri);
  //   body.set('scope', 'openid profile offline_access User.Read');

  //   const response = await fetch(
  //     `https://login.microsoftonline.com/${this.tenantId}/oauth2/v2.0/token`,
  //     {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/x-www-form-urlencoded'
  //       },
  //       body: body.toString()
  //     }
  //   );

  //   const data = await response.json();

  //   console.log('TOKEN RESPONSE:', data);

  //   if (data.access_token) {

  //     localStorage.setItem('access_token', data.access_token);

  //     console.log('Access Token Saved');

  //     await this.getUserInfo();
  //   }
  // }

  // async getUserInfo() {

  //   const token = localStorage.getItem('access_token');

  //   if (!token) {
  //     console.log('No Access Token Found');
  //     return;
  //   }

  //   const response = await fetch(
  //     'https://graph.microsoft.com/v1.0/me',
  //     {
  //       method: 'GET',
  //       headers: {
  //         Authorization: `Bearer ${token}`
  //       }
  //     }
  //   );

  //   const userData = await response.json();

  //   console.log('USER INFO:', userData);

  //   /*
  //     Example Response:

  //     {
  //       "displayName": "John Doe",
  //       "givenName": "John",
  //       "surname": "Doe",
  //       "mail": "john@company.com",
  //       "userPrincipalName": "john@company.com",
  //       "id": "xxxxxxxx"
  //     }
  //   */

  //   localStorage.setItem('user_info', JSON.stringify(userData));
  // }

  // --------------------------------------------------------------------------------------------------

  async generatePKCE() {

  const randomBytes =
    new Uint8Array(32);

  crypto.getRandomValues(
    randomBytes
  );

  const codeVerifier =
    btoa(
      String.fromCharCode(
        ...randomBytes
      )
    )
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');

  const encoder =
    new TextEncoder();

  const data =
    encoder.encode(codeVerifier);

  const digest =
    await crypto.subtle.digest(
      'SHA-256',
      data
    );

  const base64Digest =
    btoa(
      String.fromCharCode(
        ...new Uint8Array(digest)
      )
    )
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');

  return {
    codeVerifier,
    codeChallenge: base64Digest
  };
}


async login() {

  const pkce =
    await this.generatePKCE();

  localStorage.setItem(
    'pkce_code_verifier',
    pkce.codeVerifier
  );

  const redirectUri =
    Capacitor.getPlatform() === 'android'
      ? 'msauth://com.aim.fvpri/drGMHL3l1hlh2WXXpxsE3TFQ51o='
      : 'msauth.com.aim.fvpri://auth';

const authUrl =
  `https://login.microsoftonline.com/${this.tenantId}/oauth2/v2.0/authorize` +

  `?client_id=${this.clientId}` +

  `&response_type=code` +

  `&redirect_uri=${encodeURIComponent(
    redirectUri
  )}` +

  `&response_mode=fragment` +

  `&scope=openid profile offline_access User.Read` +

  `&code_challenge=${pkce.codeChallenge}` +

  `&code_challenge_method=S256` +

  `&prompt=select_account`;

  console.log(authUrl);

  await Browser.open({
    url: authUrl
  });
}


// async exchangeCodeForToken(
//   code: string
// ) {

//   const redirectUri =
//     Capacitor.getPlatform() === 'android'
//       ? 'msauth://com.aim.fvpri/drGMHL3l1hlh2WXXpxsE3TFQ51o='
//       : 'msauth.com.aim.fvpri://auth';

//   const codeVerifier =
//     localStorage.getItem(
//       'pkce_code_verifier'
//     );

//   const body =
//     new URLSearchParams();

//   body.set(
//     'client_id',
//     this.clientId
//   );

//   body.set(
//     'grant_type',
//     'authorization_code'
//   );

//   body.set(
//     'code',
//     code
//   );

//   body.set(
//     'redirect_uri',
//     redirectUri
//   );

//   body.set(
//     'scope',
//     'openid profile offline_access User.Read'
//   );

//   body.set(
//     'code_verifier',
//     codeVerifier || ''
//   );

//   try {

//     const response =
//       await fetch(
//         `https://login.microsoftonline.com/${this.tenantId}/oauth2/v2.0/token`,
//         {
//           method: 'POST',

//           headers: {
//             'Content-Type':
//               'application/x-www-form-urlencoded'
//           },

//           body: body.toString()
//         }
//       );

//     const data =
//       await response.json();

//     console.log(
//       'TOKEN RESPONSE:',
//       data
//     );

//     if (data.access_token) {

//       localStorage.setItem(
//         'access_token',
//         data.access_token
//       );

//       localStorage.setItem(
//         'refresh_token',
//         data.refresh_token
//       );

//       console.log(
//         'Access Token Saved'
//       );

//       await this.getUserInfo();

//     } else {

//       console.log(
//         'TOKEN ERROR',
//         data
//       );
//     }

//   } catch (error) {

//     console.log(
//       'FETCH TOKEN ERROR',
//       error
//     );
//   }
// }

// android debug microsoft auth redirect URI:

// 'msauth://com.aim.fvpri/drGMHL3l1hlh2WXXpxsE3TFQ51o='

// android playstore microsoft auth redirect URI:

// 'msauth://com.aim.fvpri/KueKIeUiQ9Xt7FVYoEVvQjyBrs8='


async exchangeCodeForToken(code: string) {
  const redirectUri = Capacitor.getPlatform() === 'android'
    ? 'msauth://com.aim.fvpri/drGMHL3l1hlh2WXXpxsE3TFQ51o='
    : 'msauth.com.aim.fvpri://auth';

  const codeVerifier = localStorage.getItem('pkce_code_verifier');

  // CapacitorHttp handles the body slightly differently
  const options = {
    url: `https://login.microsoftonline.com/${this.tenantId}/oauth2/v2.0/token`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: {
      client_id: this.clientId,
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: redirectUri,
      scope: 'openid profile offline_access User.Read',
      code_verifier: codeVerifier || ''
    }
  };

  try {
    this.simpleLoader();
    // Use CapacitorHttp.post instead of fetch
    const response = await CapacitorHttp.post(options);
    const data = response.data;
    console.log('TOKEN RESPONSE:', data);
    
    if (data.access_token) {
      localStorage.setItem('access_token', data.access_token);
      console.log('Token: ' + data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);
       console.log('Refresh Token: ' + data.refresh_token);
     const userData :any = await this.getUserInfo();

      // 2. Send the Token and Email to your Database/Backend
      if (userData && userData.mail) {
        await this.checkuseraccount(data.access_token, userData.mail,data.id_token);
      }
    } else {
        this.dismissLoader();
      console.error('TOKEN ERROR', data);
    }
  } catch (error) {
    this.dismissLoader();
    console.error('NATIVE FETCH ERROR', error);
  }
}

 async getUserInfo() {

    const token = localStorage.getItem('access_token');

    if (!token) {
      console.log('No Access Token Found');
      return;
    }

    const response = await fetch(
      'https://graph.microsoft.com/v1.0/me',
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const userData = await response.json();
      console.log('USER INFO:', userData);
     

    localStorage.setItem('user_info', JSON.stringify(userData));
    return userData

  
  }


  checkuseraccount(token: string, email: string,idtoken:string) {
    // this.simpleLoader();
    this.paramdata = {};
    this.paramdata.first_name = email;
    this.paramdata.x_access_token = idtoken; 
    this.paramdata.mstoken = token; 

  

    this.logindata('office_365_pri_validate_user', this.paramdata).subscribe(
      (responseData: any) => { 
         this.dismissLoader();
        if (responseData.body[0].result_cd === 'S') {
          // this.remember();
          console.log(responseData.body[0]['userdata']);
          localStorage.setItem(
            'userlogin',
            JSON.stringify(responseData.body[0]['userdata'])
          );
          var header = responseData.headers.get('x-access-token');
          localStorage.setItem('TOKEN', header);
          this.router.navigate(['/tabsModule/tabs/home']);
        } else {
          this.showToast(responseData.body[0].result_txt, 'danger');
        }

      },
      (error) => {
        this.dismissLoader();
        // this.authservice.dismissLoader();
      });
    }
}
