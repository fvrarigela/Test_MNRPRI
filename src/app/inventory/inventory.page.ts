import { Component, OnInit, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { AuthService } from '../auth.service';
import { TranslateService } from '@ngx-translate/core';
// import { Camera, CameraOptions } from '@ionic-native/camera/ngx';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
// import {
//   NativeGeocoder,
//   NativeGeocoderResult,
//   NativeGeocoderOptions,
// } from '@awesome-cordova-plugins/native-geocoder/ngx';
import { NativeGeocoder, ReverseOptions } from '@capgo/nativegeocoder';
import { Geolocation } from '@capacitor/geolocation';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
// import {
//   ImagePicker,
//   ImagePickerOptions,
// } from '@awesome-cordova-plugins/image-picker/ngx';
import { Filesystem } from '@capacitor/filesystem';
// import { NativeGeocoder, NativeGeocoderReverseResult, NativeGeocoderOptions } from '@ionic-native/native-geocoder';
import { Network } from '@capacitor/network';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.page.html',
  styleUrls: ['./inventory.page.scss'],
})
export class InventoryPage implements OnInit {
  invtform: FormGroup;
  h_chs_prx_err: any;
  err_chassis: any;
  chassis_check: any;
  senddata: any;
  h_chs_err: any;
  h_ctr_prx_err: any;
  h_container_err: any;
  hide_div: any;
  chasiss_imageURL: any;
  container_imageURL: any;
  h_cam_err: any;
  h_con_img_err: any;
  geoAddress: string;
  geoLatitude: number;
  geoLongitude: number;
  userdtl: any;
  genset_id: any;
  finaldata: any;
  paramdata: any;
  drp_mechanicdata: any;
  locarr: any;
  reverseOptions: ReverseOptions = {
    useLocale: true,
    maxResults: 5,
    latitude: 0,
    longitude: 0,
  };
  // customerid:any;
  // username:any;
  // mechanicname:any;
  @ViewChild('chsid') chsid: any;
  // @ViewChild('myselect') selectComponent:SelectSearchableComponent;
  @ViewChild('chspre') chspre: any;
  @ViewChild('ctrpre') ctrpre: any;
  @ViewChild('ctrid') ctrid: any;

  constructor(
    private fb: FormBuilder,
    private authservice: AuthService,
    // private nativeGeocoder: NativeGeocoder,
    public alertController: AlertController,
    private router: Router // private imagePicker: ImagePicker
  ) {}

  ngOnInit() {
    this.intform();
  }

  intform() {
    this.invtform = this.fb.group({
      chassisnbr: new FormControl('', [Validators.required]),
      chassisprefix: new FormControl('', [Validators.required]),
      containerprefix: new FormControl('', [Validators.required]),
      containernbr: new FormControl('', [Validators.required]),
      chassisphoto: '',
      containerphoto: '',
      // sel_mechanic: new FormControl('', [Validators.required]),
      location: new FormControl('', [Validators.required]),
      genset_id: '',
    });
  }

  ionViewWillEnter() {
    this.intform();
    this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
    this.err_chassis = '';
    this.h_chs_prx_err = true;
    this.chassis_check = true;
    this.h_chs_err = true;
    this.h_ctr_prx_err = true;
    this.hide_div = true;
    this.chasiss_imageURL = '';
    this.container_imageURL = '';
    this.h_cam_err = true;
    this.h_con_img_err = true;
    // this.readLocations()
    this.getGeolocation();
  }

  chassisChecking() {
    if (
      this.invtform.get('chassisprefix').value == undefined ||
      this.invtform.get('chassisnbr').value.trim() == ''
    ) {
      this.h_chs_prx_err = false;
    } else {
      this.h_chs_prx_err = true;
      // this.storage.get('jwttoken').then((jwttoken) => {
      this.chassis_check = true;
      this.err_chassis = '';

      if (
        (
          this.invtform.get('chassisprefix').value.trim() +
          this.invtform.get('chassisnbr').value
        ).trim() != ''
      ) {
        this.authservice.simpleLoader();
        this.senddata = {};

        this.senddata.chassisid = (
          this.invtform.get('chassisprefix').value.trim() +
          this.invtform.get('chassisnbr').value
        )
          .trim()
          .trim()
          .toLocaleUpperCase();

        this.authservice
          .selectdata('pri_inventory_validate_chassis', this.senddata)
          .subscribe(
            (getData: any) => {
              this.chsid.setFocus();

              if (getData[0].result_cd == 'E') {
                this.h_chs_err = false;
                // this.chassisnbr='';
                this.invtform.get('chassisnbr').setValue('');
                this.chassis_check = false;
                this.err_chassis = getData[0].result_txt;
                this.hide_div = true;
                this.authservice.dismissLoader();
              } else {
                this.h_ctr_prx_err = true;
                this.h_container_err = true;
                this.chassis_check = true;
                this.hide_div = false;
                this.authservice.dismissLoader();
              }
            },
            (onerror) => {
              console.log('MechApp:ValidateChassis:Error getting Chassis');
              this.authservice.dismissLoader();
            }
          );
      } else {
        this.err_chassis = 'Invalid Chassis ID';
        this.authservice.dismissLoader();
      }

      // });
    }
  }

  chassisprefixlength() {
    if (this.invtform.get('chassisprefix').value.toString().trim().length > 4) {
      var chassis_prefix = '';
      chassis_prefix = this.invtform
        .get('chassisprefix')
        .value.toString()
        .slice(0, -1);
      this.invtform.get('chassisprefix').setValue(chassis_prefix);
    } else if (
      this.invtform.get('chassisprefix').value.toString().length == 4
    ) {
      this.chsid.setFocus();
    }
  }

  containerprefixlength() {
    if (
      this.invtform.get('containerprefix').value.toString().trim().length > 4
    ) {
      var container_prefix = '';
      container_prefix = this.invtform
        .get('containerprefix')
        .value.toString()
        .slice(0, -1);
      this.invtform.get('chassisprefix').setValue(container_prefix);
    } else if (
      this.invtform.get('containerprefix').value.toString().trim().length == 4
    ) {
      this.ctrid.setFocus();
    }
  }
  containerlength() {
    if (this.invtform.get('containernbr').value.toString().trim().length > 7) {
      var container_nbr;
      container_nbr = this.invtform
        .get('containernbr')
        .value.toString()
        .slice(0, -1);
      this.invtform.get('containernbr').setValue(container_nbr);
    }
  }

  async takePhoto(type, sourceType: number) {
    // const options: CameraOptions = {
    //   quality: 5,
    //   destinationType: this.camera.DestinationType.DATA_URL,
    //   encodingType: this.camera.EncodingType.JPEG,
    //   mediaType: this.camera.MediaType.PICTURE,
    //   correctOrientation: true,
    //   sourceType,
    // };

    // this.camera.getPicture(options).then(
    //   (imageData) => {
    //     if (type == 'CH') {
    //       this.chasiss_imageURL = 'data:image/jpeg;base64,' + imageData;
    //       this.h_cam_err = true;
    //       this.invtform.get('chassisphoto').setValue('Photo Captured');
    //     } else {
    //       this.container_imageURL = 'data:image/jpeg;base64,' + imageData;
    //       this.h_con_img_err = true;
    //       this.invtform.get('containerphoto').setValue('Photo Captured');
    //     }
    //   },
    //   (err) => {
    //     console.log(err);
    //     if (type == 'CH') {
    //       this.invtform.get('chassisphoto').setValue('');
    //     } else {
    //       this.invtform.get('containerphoto').setValue('');
    //     }
    //   }
    // );
    try {
      const image = await Camera.getPhoto({
        quality: 5,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
      });
      const networkStatus = await Network.getStatus();
      if (networkStatus.connected) {
        if (image.base64String) {
          if (type == 'CH') {
            this.chasiss_imageURL =
              'data:image/jpeg;base64,' + image.base64String;
            this.h_cam_err = true;
            this.invtform.get('chassisphoto').setValue('Photo Captured');
          } else {
            this.container_imageURL =
              'data:image/jpeg;base64,' + image.base64String;
            this.h_con_img_err = true;
            this.invtform.get('containerphoto').setValue('Photo Captured');
          }
        } else {
          if (type == 'CH') {
            this.invtform.get('chassisphoto').setValue('');
          } else {
            this.invtform.get('containerphoto').setValue('');
          }
        }
      } else {
        const alert = await this.alertController.create({
          cssClass: 'my-custom-class',
          message: 'Please check your internet connection and try again.',
          subHeader: 'No Internet Connection',
          buttons: ['OK'],
        });
        await alert.present();
      }
    } catch (err) {
      console.error('Error capturing image:', err);
    }
  }

  //geocoder method to fetch address from coordinates passed as arguments
  getGeoencoder(latitude, longitude) {
    this.reverseOptions.latitude = latitude;
    this.reverseOptions.longitude = longitude;
    NativeGeocoder.reverseGeocode(this.reverseOptions)
      .then((result) => {
        this.geoAddress = this.generateAddress(result.addresses[0]);
        // console.log(this.geoAddress);
        this.invtform.get('location').setValue(this.geoAddress);
      })
      .catch((error: any) => {
        console.log('Error getting location' + JSON.stringify(error));
      });
  }

  // Get Current Location Coordinates
  async getGeolocation() {
    if ('geolocation' in navigator) {
      // navigator.geolocation.getCurrentPosition((position) => {
      //   this.geoLatitude = position.coords.latitude;
      //   this.geoLongitude = position.coords.longitude;
      //   this.getGeoencoder(this.geoLatitude, this.geoLongitude);

      //   // this.zoom = 8;
      // });
      const position = await Geolocation.getCurrentPosition();
      this.geoLatitude = position.coords.latitude;
      this.geoLongitude = position.coords.longitude;
      this.getGeoencoder(this.geoLatitude, this.geoLongitude);
    }
  }

  //Return Comma saperated address
  generateAddress(addressObj) {
    let obj = [];
    let address = '';
    for (let key in addressObj) {
      obj.push(addressObj[key]);
    }
    obj.reverse();
    for (let val in obj) {
      if (obj[val].length) address += obj[val] + ', ';
    }
    return address.slice(0, -2);
  }

  async savingFinaldata() {
    this.authservice.simpleLoader();
    if (this.chassis_check == true) {
      var send_data = [
        {
          chassis_id: (
            this.invtform.get('chassisprefix').value.trim() +
            this.invtform.get('chassisnbr').value
          )
            .trim()
            .toLocaleUpperCase(),
          vendor: this.userdtl[0]['Customer Id'],
          location: this.invtform.get('location').value,
          container_id: (
            this.invtform.get('containerprefix').value.trim() +
            this.invtform.get('containernbr').value
          )
            .trim()
            .toLocaleUpperCase(),
          genset_id: this.invtform.get('genset_id').value,
          chassis_pic: this.chasiss_imageURL,
          container_pic: this.container_imageURL,
          gps_address: this.geoAddress,
          latitude: this.geoLatitude,
          longitude: this.geoLongitude,
          user_id: this.userdtl[0]['User Id'],
          mechanic: '',
        },
      ];

      // alert(  JSON.stringify(send_data));
      this.finaldata = {};
      // let link = this.baseurl +"mech_app_inventory_create" ;
      this.finaldata.inventory_data = send_data;
      let dataparam = this.finaldata;

      let message = '';

      this.authservice.selectdata('pri_inventory_create', dataparam).subscribe(
        async (data: any) => {
          this.authservice.dismissLoader();
          if (data[0].result_cd == 'SUCCESS') {
            const confirm = this.alertController.create({
              header: ' Message',
              message: data[0].result_txt,
              buttons: [
                {
                  text: 'OK',
                  handler: () => {
                    // this.navCtrl.setRoot(SelectionPage);
                    this.router.navigate(['/tabsModule/tabs/home']);
                  },
                },
              ],
            });
            (await confirm).present();
          } else {
            const confirm = this.alertController.create({
              header: ' Message',
              message: data[0].result_txt,
              buttons: [
                {
                  text: 'OK',
                  handler: () => {
                    // this.navCtrl.setRoot(SelectionPage);
                  },
                },
              ],
            });
            (await confirm).present();
          }
        },
        (onerror) => {
          console.log('Error man');

          this.authservice.showToast(
            'Problem In Inventory Data Saving...',
            'danger'
          );
          this.authservice.dismissLoader();
        }
      );
    }
  }

  // getmecanicnames()
  // {
  // this.paramdata={}

  //     this.paramdata.vendorid= this.userdtl[0]['Customer Id'];
  //     this.paramdata.location=this.invtform.get('location').value;

  // // this.storage.remove('location');
  // localStorage.setItem('location', this.invtform.get('location').value);

  // // console.log(this.sendmechanic_data);
  // this.authservice.selectdata('pri_getvendorlocations', this.paramdata).subscribe(
  // async (getData: any) => {

  //       if (getData.length > 0 )
  //         {
  //           // console.log(getData);
  //             this.drp_mechanicdata = getData;
  //             this.invtform.get('sel_mechanic').setValue(this.drp_mechanicdata[0]['mechanic_name_txt']);

  //           // this.sel_mechanic=" ";
  //           //  if( this.invtform.get('sel_mechanic').value==null || this.invtform.get('sel_mechanic').value==undefined){
  //           //   this.invtform.get('sel_mechanic').setValue("");

  //           //  }
  //           //  else{
  //           //    this.storage.get('mechanicname').then((mechanicname) => {
  //           //             if(mechanicname == null || mechanicname==undefined){
  //           //               this.sel_mechanic=" ";
  //           //             }else{
  //           //               this.sel_mechanic=mechanicname;
  //           //               for(var i=0;i<this.drp_mechanicdata.length;i++)
  //           //               {
  //           //                   if(this.sel_mechanic==this.drp_mechanicdata[i].mechanic_name_txt)
  //           //                     this.setmechanic(i);
  //           //               }
  //           //             }

  //           //            });
  //           //  }

  //         }
  //     },
  //   onerror => {
  //         console.log("Error man");
  //     });

  // }

  // readLocations()
  // {
  //   this.paramdata={};

  //   this.paramdata.vendorid= this.userdtl[0]['Customer Id'];
  //   this.paramdata.location='';

  //   this.authservice.selectdata('pri_getvendorlocations', this.paramdata).subscribe(
  //     async (getData: any) => {

  //           if (getData.length > 0 )
  //             {
  //               this.locarr=getData;
  //             }

  //           },
  //         onerror => {
  //               console.log("Error man");
  //         });

  // }

  // changeLocation(){

  //   this.getmecanicnames();
  // }

  // gallery
  async upload_gallery_pht(type) {
    // const opt: ImagePickerOptions = {
    //   disable_popover: true,
    //   quality: 100,
    //   width: 600,
    //   height: 600,
    //   outputType: 1,
    //   maximumImagesCount: 1,
    // };
    // this.imagePicker.getPictures(opt).then(
    //   (imageData) => {
    //     // alert(imageData);
    //     if (imageData === 'OK') {
    //     } else {
    //       if (imageData != '') {
    //         if (type == 'CH') {
    //           for (let i = 0; i < imageData.length; i++) {
    //             this.chasiss_imageURL = 'data:image/jpeg;base64,' + imageData;
    //           }
    //           this.h_cam_err = true;
    //           this.invtform.get('chassisphoto').setValue('Photo Captured');
    //         } else {
    //           for (let i = 0; i < imageData.length; i++) {
    //             this.container_imageURL = 'data:image/jpeg;base64,' + imageData;
    //           }
    //           this.h_con_img_err = true;
    //           this.invtform.get('containerphoto').setValue('Photo Captured');
    //         }
    //       }
    //     }
    //   },
    //   (err) => {}
    // );
    try {
      const image = await Camera.pickImages({
        quality: 5,
      });
      const networkStatus = await Network.getStatus();
      if (networkStatus.connected) {
        if (image.photos) {
          if (type == 'CH') {
            for (let i = 0; i < image.photos.length; i++) {
              const photo = image.photos[i];
              if (photo.path && photo.format) {
                const file = await Filesystem.readFile({
                  path: photo.path,
                });
                this.chasiss_imageURL = 'data:image/jpeg;base64,' + file.data;
              }
            }
            this.h_cam_err = true;
            this.invtform.get('chassisphoto').setValue('Photo Captured');
          } else {
            for (let i = 0; i < image.photos.length; i++) {
              const photo = image.photos[i];
              if (photo.path && photo.format) {
                const file = await Filesystem.readFile({
                  path: photo.path,
                });
                this.container_imageURL = 'data:image/jpeg;base64,' + file.data;
              }
            }
            this.h_con_img_err = true;
            this.invtform.get('containerphoto').setValue('Photo Captured');
          }
        }
      } else {
        const alert = await this.alertController.create({
          cssClass: 'my-custom-class',
          message: 'Please check your internet connection and try again.',
          subHeader: 'No Internet Connection',
          buttons: ['OK'],
        });
        await alert.present();
      }
    } catch (err) {
      console.error('Error capturing image:', err);
    }
  }
}
