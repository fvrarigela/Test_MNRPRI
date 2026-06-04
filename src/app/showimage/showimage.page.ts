import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController, NavParams } from '@ionic/angular';
import { AuthService } from '../auth.service';
// import { Camera, CameraOptions } from '@ionic-native/camera/ngx';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Filesystem } from '@capacitor/filesystem';
// import {
//   ImagePicker,
//   ImagePickerOptions,
// } from '@awesome-cordova-plugins/image-picker/ngx';
import { TranslateService } from '@ngx-translate/core';
import { Network } from '@capacitor/network';
import { ImagePreviewComponent } from '../updateviewworkorder/image-preview/image-preview.component';
import { Capacitor } from '@capacitor/core';

import { MediaCapture, MediaFile } from '@awesome-cordova-plugins/media-capture/ngx';

@Component({
  selector: 'app-showimage',
  templateUrl: './showimage.page.html',
  styleUrls: ['./showimage.page.scss'],
})
export class ShowimagePage implements OnInit {
  modaldata: any;
  images: any;
  imageur2: any;
  image1: any;
  image2: any;
  image3: any;
  imageLists: any = [];
  itemsdata: any = [];
  disable_camera: any;
  arrayimglength: any;
  userdtl: any;
  workorderno: any;
  imageurl: any;

  baseurl: any;
  wo_type: any;
  constructor(
    private modalController: ModalController,
    private navParams: NavParams,
    private authservice: AuthService,
    // private camera: Camera,
    public alertCtrl: AlertController,
    // private imagePicker: ImagePicker,
    public translate: TranslateService,
    private mediaCapture: MediaCapture
  ) {}

  ngOnInit() {}
  ionViewWillEnter() {
    // alert('iam update view work order')
    this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
    this.imageLists = [];
    this.disable_camera = false;
  }

  ionViewDidEnter() {
    this.imageur2 = this.authservice.API_URL;
    console.log(this.imageur2);
    this.modaldata = this.navParams.data;
    console.log(this.modaldata);
    this.workorderno = this.modaldata.workorderno;
    this.wo_type = this.modaldata.wo_type;
    //  this.images =  this.modaldata;
    // this.image1  =  this.modaldata['itemdata']['Image1'];
    // this.image2  =  this.modaldata['itemdata']['Image2'];
    // this.image3  =  this.modaldata['itemdata']['Image3'];
    this.itemsdata.push(this.modaldata['itemdata']);
    console.log(this.itemsdata[0]['Image1']);
console.log(this.itemsdata[0]);
console.log(this.wo_type);
    this.imageLists = [];

    if (this.itemsdata[0]['Image1'] != '') {
      this.imageLists.push({
        url: this.imageur2+this.itemsdata[0]['Image1'],
        status: 'E',
         newurl:this.itemsdata[0]['Image1'],
        type:'jpeg'
      });
    }

    if (this.itemsdata[0]['Image2'] != '') {
      this.imageLists.push({
        url: this.imageur2+this.itemsdata[0]['Image2'],
        status: 'E',
         newurl:this.itemsdata[0]['Image2'],
        type:'jpeg'
      });
    }

    if (this.itemsdata[0]['Image3'] != '') {
      this.imageLists.push({
        url: this.imageur2+this.itemsdata[0]['Image3'],
        status: 'E',
         newurl:this.itemsdata[0]['Image3'],
        type:'jpeg'
      });
    }
     if (this.itemsdata[0]['Image4'] != '') {
      this.imageLists.push({
        url: this.imageur2+this.itemsdata[0]['Image4'],
        status: 'E',
         newurl:this.itemsdata[0]['Image4'],
        type:'jpeg'
      });
    }

    this.arrayimglength = this.imageLists.length;

    if (this.arrayimglength == 4) {
      this.disable_camera = true;
    }

    this.imageurl = this.authservice.imageurl;
    this.imageur2 = this.authservice.API_URL;
    this.baseurl = 'data:image/jpeg;base64,';
  }

  async closeModel(val) {
    const close: string = val;
    await this.modalController.dismiss(close);
  }

  async Captureimage(sourceType: number) {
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

    //     var imagedata ='data:image/jpeg;base64,'+imageData;
    //     var index = this.imageLists.findIndex(x =>  x['url'] == '');

    //   if(index == -1)
    //   {
    //     this.imageLists.push({url:imageData,status:'N',oldurl:''});
    //   }
    //   else
    //   {
    //     this.imageLists[index].url = imageData;
    //   }
    //   //  console.log(this.arrayimglength);
    //    this.arrayimglength++;

    //    if(this.arrayimglength == 3)
    //     {
    //       this.disable_camera=true;
    //     }
    //     else
    //     {
    //       this.disable_camera=false;
    //     }

    //   },
    //   (err) => {}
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
          var imagedata = 'data:image/jpeg;base64,' + image.base64String;
          var index = this.imageLists.findIndex((x) => x['url'] == '');

          if (index == -1) {
            this.imageLists.push({
              url: image.base64String,
              status: 'N',
              oldurl: '',
            });
          } else {
            this.imageLists[index].url = image.base64String;
          }
          //  console.log(this.arrayimglength);
          this.arrayimglength++;

          if (this.arrayimglength == 4) {
            this.disable_camera = true;
          } else {
            this.disable_camera = false;
          }
        }
      } else {
        const alert = await this.alertCtrl.create({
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

delete_img(index: number) {
     this.authservice.message_txt("Deleting Image...");
      this.authservice.selectdata('pri_delete_image', {file_name:this.imageLists[index].newurl}).subscribe(
        (response: any) => {
        if(response!=null)
          {
            this.authservice.dismissLoader();
            console.log(response[0]);
            if(response[0].result_cd=='S')
            {
              this.imageLists.splice(index, 1);
              this.imageLists = [...this.imageLists];
              
              this.disable_camera = false;
              this.arrayimglength = this.imageLists.length;
              this.upload_imgs();
              this.authservice.showToast(response[0].result_txt, 'success');
              console.log("Image Deleted Successfully");
            }
            else
            {
              this.authservice.dismissLoader();
              this.authservice.showToast(response[0].result_txt, 'warning');
            }
          }
          else
          {
             this.authservice.dismissLoader();
            this.authservice.showToast(response[0].result_txt, 'warning');
          }
        },
        (error) => {
           this.authservice.dismissLoader();
        }
      );

  }

  // gallery
  async upload_gallery_pht() {
    
    try {
      const image = await Camera.pickImages({
        quality: 5,
      });
      const networkStatus = await Network.getStatus();
      if (networkStatus.connected) {
        if (image.photos) {
          for (let i = 0; i < image.photos.length; i++) {
            const photo = image.photos[i];
            if (photo.path && photo.format) {
              const file = await Filesystem.readFile({
                path: photo.path,
              });
              var imagedata = 'data:image/jpeg;base64,' + file.data;
              var index = this.imageLists.findIndex((x) => x['url'] == '');
              if (index == -1) {
                this.imageLists.push({
                  url: file.data,
                  status: 'N',
                  oldurl: '',
                });
              } else {
                this.imageLists[index].url = file.data;
              }
              this.arrayimglength++;

              if (this.arrayimglength == 4) {
                this.disable_camera = true;
              } else {
                this.disable_camera = false;
              }
            }
          }
        }
      } else {
        const alert = await this.alertCtrl.create({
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
  

  upload_imgs() {
    this.authservice.simpleLoader();

  /*

    if (this.itemsdata[0]['Action'] == 'update') {
      for (var x = 0; x < this.imageLists.length; x++) {
        if (this.imageLists[x].status == 'E') {
          // console.log(this.imageLists[x].url);
          // console.log(this.imageLists[x].url.toString().split('/')[2]);
          this.imageLists[x].url = this.imageLists[x].url
            .toString()
            .split('/')[2];
        }
      }

      var image1 = this.imageLists.length > 0 ? this.imageLists[0] : '';
      var image2 = this.imageLists.length > 1 ? this.imageLists[1] : '';
      var image3 = this.imageLists.length > 2 ? this.imageLists[2] : '';
      var image4 = this.imageLists.length > 3 ? this.imageLists[3] : '';
    } else {
      var image1 = this.imageLists.length > 0 ? this.imageLists[0] : '';
      var image2 = this.imageLists.length > 1 ? this.imageLists[1] : '';
      var image3 = this.imageLists.length > 2 ? this.imageLists[2] : '';
      var image4 = this.imageLists.length > 3 ? this.imageLists[3] : '';
    }*/

      const cleanedImages = this.imageLists.map(({ url, ...rest }) => rest);
            // Extract only image values (adjust key if needed)
            const imageValues = cleanedImages.map(img => img.newurl || '');

            // Ensure 4 images (fill empty if less)
            while (imageValues.length < 4) {
              imageValues.push('');
            }

    let data = {
      wo_image_data: [
        {
          wo_nbr: this.workorderno,
          item_nbr: (this.wo_type=='NOWO') ? this.itemsdata[0]['Item Number'] : this.itemsdata[0]['Item No'],
          image1:imageValues[0],
          image2:imageValues[1],
          image3:imageValues[2],
          image4:imageValues[3],
          user_id: this.userdtl[0]['User Id'],
          wo_type: this.wo_type,
        },
      ],
    };
    // console.log(JSON.stringify(data) );
    // alert(JSON.stringify(data));
    this.authservice
      .selectdata('pri_update_wo_lineitem_images', data)
      .subscribe(
        (response: any) => {
          
            this.authservice.dismissLoader();
          
          if (response[0].result_cd === 'S') {
            this.authservice.showToast(
              this.translate.instant('updatedyourchangessuccessfully'),
              'success'
            );
            this.imageLists = [];
            this.closeModel('update');
            
          } else {
            this.authservice.showToast('Data not Updated', 'warning');
          }
        },
        (error) => {
          this.authservice.showToast(
            'Problem In Inventory Data Saving...',
            'danger'
          );
          setTimeout(() => {
            this.authservice.dismissLoader();
          }, 1000);
        }
      );
  }

  async delete_img_alert(index) {
    const alert = await this.alertCtrl.create({
      cssClass: 'my-custom-class',
      message: 'Do you want to Delete this Image ?',
      subHeader: 'Delete Image',

      buttons: [
        {
          text: 'Yes',
          handler: (data) => {
            this.delete_img(index);
          },
        },

        {
          text: 'Cancel',
          handler: (data) => {},
        },
      ],
    });

    await alert.present();
  }

  async openImage(img: string) {
  const modal = await this.modalController.create({
      component: ImagePreviewComponent,
      componentProps: {
        image: img
      },
      cssClass: 'custom-modal'
    });
  
    await modal.present();
  }
  

    /* CAMERA */
  async captureImage() {
   try { 
          if(this.imageLists.length>=4)
          {
            const alert = await this.alertCtrl.create({
              cssClass: 'my-custom-class',
              message: 'Maximum 4 images allowed.',
              subHeader: 'Limit Reached',
              buttons: ['OK'],
            });
            await alert.present();
            return;
          }
        // Request camera permission before capturing image
       if (Capacitor.getPlatform() !== 'web') {
        const permStatus = await Camera.requestPermissions({ permissions: ['camera'] });
  
        if (permStatus.camera !== 'granted') {
          const alert = await this.alertCtrl.create({
            cssClass: 'my-custom-class',
            message: 'Camera permission is required to take a photo.',
            subHeader: 'Permission Denied',
            buttons: ['OK'],
          });
          await alert.present();
          return;
        }
      }
  
              const photo = await Camera.getPhoto({
                quality: 15,
                resultType: CameraResultType.DataUrl,
                source: CameraSource.Camera,
                saveToGallery: false,
                correctOrientation: true
              });
            const networkStatus = await Network.getStatus();
            if (networkStatus.connected) 
            {
                  if (photo?.dataUrl) 
                    {
                        var imagedata = photo?.dataUrl;
                        this.imageLists.push({
                          url: photo?.dataUrl,
                          status: 'N',
                          newurl:'',
                          type:'jpeg'
                        });
                       
                        this.uploadImages(imagedata,'image' + this.imageLists.length + '_pri',this.imageLists.length-1);
                  }
            } else {
            const alert = await this.alertCtrl.create({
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
  
  /* GALLERY */
  async pickFromGallery() {
     try {
    if(this.imageLists.length>=4)
    {
      const alert = await this.alertCtrl.create({
        cssClass: 'my-custom-class',
        message: 'Maximum 4 images allowed.',
        subHeader: 'Limit Reached',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }
    const photo = await Camera.getPhoto({
      quality: 15,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Photos
    });
    const networkStatus = await Network.getStatus();
      if (networkStatus.connected) {
          if (photo?.dataUrl) {
          
                var imagedata = photo?.dataUrl;
                  this.imageLists.push({
                    url: photo?.dataUrl,
                    status: 'N',
                    newurl:'',
                    type:'jpeg'
                  });
                  this.uploadImages(imagedata,'image' + this.imageLists.length + '_pri',this.imageLists.length-1);
          
          }
      } else {
          const alert = await this.alertCtrl.create({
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
  async uploadImages(image_url:any,image_name:any,index:number)
  {  
        this.authservice.message_txt("Uploading Image...");
        this.authservice.selectdata('pri_upload_images', {signatureImage:image_url,"fileTag": image_name}).subscribe(
          (response: any) => {
          if(response!=null)
            {
              this.authservice.dismissLoader();
              console.log(response[0]);
              if(response[0].result_cd=='S')
              {
                console.log(index);
                this.authservice.dismissLoader();
                this.imageLists[index].newurl = response[0].file_name;
                this.authservice.showToast(response[0].result_txt, 'success');
                console.log("Image Uploaded Successfully");
                
              }
              else
              {
                this.authservice.dismissLoader();
                this.authservice.showToast(response[0].result_txt, 'warning');
              }
            }
            else
            {
               this.authservice.dismissLoader();
              this.authservice.showToast(response[0].result_txt, 'warning');
            }
          },
          (error) => {
             this.authservice.dismissLoader();
          }
        );
   }
}
