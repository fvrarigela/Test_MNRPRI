import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { IonicModule, IonicRouteStrategy, Platform } from '@ionic/angular';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
// import { AppVersion } from '@awesome-cordova-plugins/app-version/ngx';
// import { Geolocation } from '@awesome-cordova-plugins/geolocation/ngx';
// import { ImagePicker } from '@awesome-cordova-plugins/image-picker/ngx';
import { Diagnostic } from '@awesome-cordova-plugins/diagnostic/ngx';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { AgmCoreModule } from '@agm/core';
// import { Camera } from '@ionic-native/camera/ngx';
// import { IonicRatingComponentModule } from 'ionic-rating-component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { NativeGeocoder } from '@awesome-cordova-plugins/native-geocoder/ngx';
import { LaunchNavigator } from '@awesome-cordova-plugins/launch-navigator/ngx';
import { ChangepostatusComponent } from './changepostatus/changepostatus.component';
import { CommonModule } from '@angular/common';
import { MediaCapture } from '@awesome-cordova-plugins/media-capture/ngx';
// import { MsalModule, MsalService, MSAL_INSTANCE } from '@azure/msal-angular';
// import { PublicClientApplication } from '@azure/msal-browser';
export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, 'assets/i18n/', '.json');
}

// export function MSALInstanceFactory(platform: Platform) {


//   let redirectUri = '';

//   if (platform.is('android')) {
//     // this for Debug APK
//     redirectUri = 'msauth://com.aim.fvpri/drGMHL3l1hlh2WXXpxsE3TFQ51o=';

//     // this for signed APK
//     // redirectUri = 'msauth://com.aim.fvpri/KueKIeUiQ9Xt7FVYoEVvQjyBrs8=';
//   } else if (platform.is('ios')) {
//     redirectUri = 'msauth.com.aim.fvpri://auth';
//   }
//   return new PublicClientApplication({
  
//     auth: {
//       clientId: '1e504c53-a4fe-41be-bfa1-c05e39444f9c',
//       authority: 'https://login.microsoftonline.com/cc36397e-e398-45f4-8119-54c69383171e',
//       redirectUri: redirectUri
//     },
//     cache: {
//       cacheLocation: 'localStorage',
//       storeAuthStateInCookie: false
//     }
//   });
// }

@NgModule({
  declarations: [AppComponent, ChangepostatusComponent],
  entryComponents: [],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    IonicModule,
    // MsalModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: createTranslateLoader,
        deps: [HttpClient],
      },
    }),
    IonicModule.forRoot({ swipeBackEnabled: false }),
    AppRoutingModule,
    HttpClientModule,
    NgxDatatableModule,
    //  GoogleMapsModule
    //  IonicRatingComponentModule,
    AgmCoreModule.forRoot({
      apiKey: 'AIzaSyC5jY3Yji7pefdXG7U6U8OfkJOBQvjp758',
      libraries: ['places'],
    }),
  ],
providers: [
  { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },

  Diagnostic,
  LaunchNavigator,
  MediaCapture,

  // {
  //   provide: MSAL_INSTANCE,
  //   useFactory: MSALInstanceFactory,
  //   deps: [Platform]
  // },
  // MsalService
],
  bootstrap: [AppComponent],
})
export class AppModule {}
