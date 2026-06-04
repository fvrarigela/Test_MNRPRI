import { AgmMap } from '@agm/core';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { AuthService } from '../auth.service';
import { TranslateService } from '@ngx-translate/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Platform } from '@ionic/angular';
import { AppLauncher } from '@capacitor/app-launcher';
// import {
//   LaunchNavigator,
//   LaunchNavigatorOptions,
// } from '@awesome-cordova-plugins/launch-navigator/ngx';
// import { Geolocation } from '@awesome-cordova-plugins/geolocation/ngx';
import { Geolocation } from '@capacitor/geolocation';
declare var google;
@Component({
  selector: 'app-chassisnearme',
  templateUrl: './chassisnearme.page.html',
  styleUrls: ['./chassisnearme.page.scss'],
})
export class ChassisnearmePage implements OnInit {
  @ViewChild(AgmMap) public agmMap: AgmMap;
  @ViewChild('map', { static: false }) mapElement: ElementRef;
  rows = [];
  temp = [];
  map: any;
  chassisnearme_form: FormGroup;
  latitude: any;
  longitude: any;
  zoom: number;
  labelOptions: any;
  miles: any;
  ColumnMode = ColumnMode;
  days_type: any;
  filter_date_type: any;
  constructor(
    private authservice: AuthService,
    private router: Router,
    public translate: TranslateService,
    public platform: Platform // private geolocation: Geolocation
  ) // private launchnavigator: LaunchNavigator
  {}

  ngOnInit() {
    this.int();
  }

  int() {
    this.chassisnearme_form = new FormGroup({
      miles: new FormControl(''),
      days: new FormControl(''),
    });
  }
  ionViewWillEnter() {
    // alert(this.authservice.API_URL);
   // if (this.authservice.API_URL == 'https://www.aimchassis.com:7000/') {
     // this.setCurrentLocation();
    // } else {
    //   this.latitude = 41.625542;
    //   this.longitude = -87.662367;
    // }
     this.setCurrentLocation();
     this.rows=[];
     this.temp=[];
    // this.latitude = 37.795683;
    // this.longitude = -122.308380;
    this.chassisnearme_form.get('miles')?.setValue('10');
    this.chassisnearme_form.get('days')?.setValue('90');
    this.days_type = this.translate.instant('repairdays');
    this.filter_date_type = 'RD';
    this.radioGroupChange('RD');

    this.labelOptions = {
      url: './../assets/icon/truck.png',
      scaledSize: { width: 25, height: 30 },
    };

    // this.chassisnearmedata();
    this.zoom = 4;
  }

  ngAfterViewInit() {
    // this.agmMap.triggerResize();
  }

  // Get Current Location Coordinates
  async setCurrentLocation() {
    if ('geolocation' in navigator) {
      // navigator.geolocation.getCurrentPosition((position) => {
      //   this.latitude = position.coords.latitude;
      //   this.longitude = position.coords.longitude;
      //   // this.zoom = 8;
      // });
      const position = await Geolocation.getCurrentPosition();
      this.latitude = position.coords.latitude;
      this.longitude = position.coords.longitude;
    }
  }

  chassisnearmedata(val) {
    console.log(val.value.days);
    // miles
    this.authservice.simpleLoader();

    var object = {
      latid: this.latitude,
      longid: this.longitude,
      date_type: this.filter_date_type,
      invoice_days: val.value.days,
      miles: val.value.miles,
    };
    this.authservice.selectdata('pri_get_wo_chassis_nearby', object).subscribe(
      (resp: any) => {
        this.authservice.dismissLoader();

        // console.log(resp[0]);
        this.rows = resp[0].chassis_data;
        this.temp = this.rows;
      },

      (error) => {
        this.authservice.dismissLoader();
      }
    );
    // setTimeout(() => {
    //   this.authservice.dismissLoader();
    // }, 1000);
  }

  chassis_num(val) {
    this.router.navigate(['/searchwo'], {
      queryParams: { data: val,page_from:'chassisnearme' },
    });
  }

  // addMarker(){

  //   for (var i = 0; i < this.rows.length; i++) {
  //     var marker = this.rows[i];
  //     var marker = new google.maps.Marker({
  //         position: {
  //             lat: parseFloat(marker['Lat ID']),
  //             lng: parseFloat(marker['Long ID'])
  //         },
  //         map: this.map,

  //         shape: {
  //             coords: [1, 1, 1, 20, 18, 20, 18, 1],
  //             type: 'poly'
  //         },
  //         title: marker['Chassis ID']
  //     });
  //    }

  // }
  // onChangemiles(val)
  // {

  //   this.chassisnearmedata(val);

  // }

  radioGroupChange(val) {
    if (val == 'IV') {
      this.days_type = this.translate.instant('invoicedays');
      this.filter_date_type = val;
    } else {
      this.days_type = this.translate.instant('repairdays');
      this.filter_date_type = val;
    }
  }

  async testnavigator(val) {
    console.log(val);
    let maptype;
    if (this.platform.is('android')) {
      // maptype = this.launchnavigator.APP.GOOGLE_MAPS;
      this.openmapforandroid(val['Lat ID'], val['Long ID'], maptype);
    }
    if (this.platform.is('ios')) {
      // this.launchnavigator.navigate([val['Lat ID'], val['Long ID']]).then(
      //   (res) => {
      //     // alert(res);
      //   },
      //   (err) => {
      //     console.log(JSON.stringify(err));
      //     // alert(JSON.stringify(err));
      //   }
      // );
    }
    // console.log(lat, long);
    // if(Platform.OS === "android") this.launchnavigator.setGoogleApiKey("your_api_key");
  }

  openmapforandroid(lat, long, maptype) {
    // this.geolocation.getCurrentPosition().then((position) => {
    //   let options: LaunchNavigatorOptions = {
    //     start: [position.coords.latitude, position.coords.longitude],
    //     // start: [this.latitude , this.longitude],
    //     app: maptype,
    //   };
    //   this.launchnavigator.navigate([lat, long], options).then(
    //     (res) => {
    //       console.log(res);
    //     },
    //     (err) => {
    //       console.log(JSON.stringify(err));
    //     }
    //   );
    // });

    Geolocation.getCurrentPosition().then(async (position) => {
      const url = `comgooglemaps://?daddr=${position.coords.latitude},${position.coords.longitude}&directionsmode=driving`;
      try {
        await AppLauncher.openUrl({ url: url });
      } catch (error) {
        // fallback to browser if app not installed
        const fallback = `https://www.google.com/maps/dir/?api=1&destination=${position.coords.latitude},${position.coords.longitude}`;
        window.open(fallback, '_blank');
      }
      // let options: LaunchNavigatorOptions = {
      //   start: [position.coords.latitude, position.coords.longitude],
      //   // start: [this.latitude , this.longitude],
      //   app: maptype,
      // };
      // this.launchnavigator.navigate([lat, long], options).then(
      //   (res) => {
      //     console.log(res);
      //   },
      //   (err) => {
      //     console.log(JSON.stringify(err));
      //   }
      // );
    });
  }
}
