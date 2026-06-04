import { Component, OnInit } from '@angular/core';
import { AlertController, ModalController, NavParams } from '@ionic/angular';
import { TranslateModule } from '@ngx-translate/core';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { AuthService } from '../auth.service';
import { TranslateService } from '@ngx-translate/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
// import { Camera, CameraOptions } from '@ionic-native/camera/ngx';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Filesystem } from '@capacitor/filesystem';
import { Network } from '@capacitor/network';
import { ImagePreviewComponent } from './image-preview/image-preview.component';
import { AddCommentModalComponent } from './add-comment-modal/add-comment-modal.component';
import { Capacitor } from '@capacitor/core';
// import {
//   ImagePicker,
//   ImagePickerOptions,
// } from '@awesome-cordova-plugins/image-picker/ngx';
// import {
//   ImagePicker,
//   ImagePickerOptions,
// } from '@ionic-native/image-picker/ngx';
@Component({
  selector: 'app-updateviewworkorder',
  templateUrl: './updateviewworkorder.page.html',
  styleUrls: ['./updateviewworkorder.page.scss'],
})
export class UpdateviewworkorderPage implements OnInit {
  gradesdata: any;
  modaldata: any;
  itemsdata: any = [];
  workorderno: any;
  userdtl: any;
  updateViewWorkOrder_form: FormGroup;
  commentsdata: any;
  imageLists: any = [];
  // temp_imageLists: any=[];
  // exist_imageLists:any=[];
  isDrp_Dwn_Enable: boolean;
  comments_filter = [];
  imageurl: any;
  imageur2: any;
  image1: any;
  disable_camera: any;
  arrayimglength: any;
  baseurl: any;
  wo_data: any;
  repair_date: any;
 
  constructor(
    private modalController: ModalController,
    private authservice: AuthService,
    public translate: TranslateService,
    private navParams: NavParams,
    //  private camera: Camera,
    public alertCtrl: AlertController // private imagePicker: ImagePicker
  ) {}
 
  ngOnInit() {
    this.int();
  }
 
  ionViewDidEnter() {
     this.imageurl = this.authservice.imageurl;
    this.imageur2 = this.authservice.API_URL;
    this.modaldata = this.navParams.data;
    this.wo_data = this.modaldata.wo_data;
    console.log(this.modaldata);
    console.log(this.wo_data);
    debugger;
    this.itemsdata.push(this.modaldata.invno);
    this.workorderno = this.modaldata.workorderno;
   this.repair_date=this.wo_data['Repair Date'];
    console.log(this.repair_date);
 
    // this.exist_imageLists=[this.itemsdata[0]['Image1'],this.itemsdata[0]['Image2'], this.itemsdata[0]['Image3']];
 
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
 
    //  console.log(this.imageLists);
 
    this.getGrades();
    this.getComponents();
 
    // this.updateViewWorkOrder_form.get('grade').setValue('0');
 
    // if(this.itemsdata[0]['Grade'] != null  )
    // {
    //   setTimeout(() => {
    //     this.updateViewWorkOrder_form.get('grade').setValue('2');
    //   }, 1000);
 
    // }
 
  
    this.baseurl = 'data:image/jpeg;base64,';
  }
 
  ionViewWillEnter() {
    // alert('iam update view work order')
    this.imageLists = [];
    this.disable_camera = false;
    this.isDrp_Dwn_Enable = false;
    this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
  }
 
  int() {
    this.updateViewWorkOrder_form = new FormGroup({
      grade: new FormControl('', Validators.required),
      comments: new FormControl('', Validators.required),
      chassis_pic: new FormControl(
        { value: '', disabled: true },
        Validators.required
      ),
    });
  }
 
  async closeModel(val) {
    const close: string = val;
    await this.modalController.dismiss(close);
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
  getGrades() {
    this.authservice.simpleLoader();
 
    var object = {};
    this.authservice.selectdata('pri_get_wo_item_grades', object).subscribe(
      (resp: any) => {
        this.gradesdata = resp[0].grades_data;
        setTimeout(() => {
          this.authservice.dismissLoader();
        }, 1000);
        if (this.itemsdata[0]['Grade'] != null) {
          this.updateViewWorkOrder_form
            .get('grade')
            .setValue(this.itemsdata[0]['Grade'].toString());
        }
      },
      (error) => {
        setTimeout(() => {
          this.authservice.dismissLoader();
        }, 1000);
      }
    );
  }
 async openAddComment() {

  const modal = await this.modalController.create({
    component: AddCommentModalComponent,
    cssClass: 'add-comment-modal'
  });

  await modal.present();

  const { data } = await modal.onDidDismiss();
console.log('Comment from modal:', data);
  if (data?.comment) {
    this.authservice.simpleLoader();
 
     var object = [{
      component: this.itemsdata[0]['Component'].split('-')[0].trim(),
      user_id: this.userdtl[0]['User Id'],
      comments: data.comment
    }];
 
    this.authservice.selectdata('pri_add_component_comments',{input_arr: object}).subscribe(
      (resp: any) => {
        this.authservice.dismissLoader();
        if(resp.result_cd === 'S') {
          this.getComponents(data.comment);
          this.authservice.showToast(resp.result_txt, 'success');
        }
        else {
          this.authservice.showToast(resp.result_txt, 'warning');
        }  
       
       
      },
      (error) => {
        setTimeout(() => {
          this.authservice.dismissLoader();
        }, 1000);
      }
    );
  }
}


  getComponents(comments: string = '') {
    var object = {
      component: this.itemsdata[0]['Component'].split('-')[0].trim(),
      user_id: this.userdtl[0]['User Id'],
    };
 
    this.authservice.selectdata('pri_get_component_comments', object).subscribe(
      (resp: any) => {
        this.commentsdata = resp[0].compoent_data;
        setTimeout(() => {
          this.authservice.dismissLoader();
        }, 1000);
        if (comments !='') {
          this.updateViewWorkOrder_form.get('comments').setValue(comments);
        }
        else if (
          this.itemsdata[0]['comments'] != null ||
          this.itemsdata[0]['comments'] != ''
        ) {
          this.updateViewWorkOrder_form
            .get('comments')
            .setValue(this.itemsdata[0]['comments']);
        }
        
      },
      (error) => {
        setTimeout(() => {
          this.authservice.dismissLoader();
        }, 1000);
      }
    );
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
    //     this.arrayimglength++;
 
    //     if(this.arrayimglength == 3)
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
      debugger;
      // Request camera permission before capturing image
      const permStatus = await Camera.requestPermissions({ permissions: ['camera'] });
      if (permStatus.camera === 'granted') {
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
      } else {
        const alert = await this.alertCtrl.create({
          cssClass: 'my-custom-class',
          message: 'Camera permission is required to take a photo.',
          subHeader: 'Permission Denied',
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
              this.UpdateViewWorkOrder();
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
  UpdateViewWorkOrder() {
    this.authservice.simpleLoader();
    
   /* if (this.itemsdata[0]['Action'] == 'update') {
      for (var x = 0; x < this.imageLists.length; x++) {
        if (this.imageLists[x].status == 'E') {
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
      workorder_data: [
        {
          wo_nbr: this.workorderno,
          item_nbr: this.itemsdata[0]['Item No'],
          comments: this.updateViewWorkOrder_form.get('comments').value,
          image1:imageValues[0],
          image2:imageValues[1],
          image3:imageValues[2],
          image4:imageValues[3],
          component: this.itemsdata[0]['Component'].split('-')[0].trim(),
          report_file: '',
          active_flag: 'Y',
          user_id: this.userdtl[0]['User Id'],
          grade: this.updateViewWorkOrder_form.get('grade').value,
          action: this.itemsdata[0]['Action'],
          exclude_flag: 'N',
        },
      ],
    };
    // console.log(JSON.stringify(data) );
    // alert(JSON.stringify(data));
    this.authservice.selectdata('pri_create_wo_lineitems', data).subscribe(
      (response: any) => {
        setTimeout(() => {
          this.authservice.dismissLoader();
        }, 1000);
 
        if (response[0].result_cd === 'S') {
          this.authservice.showToast(
            this.translate.instant('updatedyourchangessuccessfully'),
            'success'
          );
          this.closeModel('update');
          this.imageLists = [];
        } else {
          this.authservice.showToast('Data not Updated', 'warning');
        }
      },
      (error) => {
        setTimeout(() => {
          this.authservice.dismissLoader();
        }, 1000);
      }
    );
  }
 
  getfiltercomments(val) {
    var comments_val = val.target.value;
 
    if (comments_val.length == 0) {
      this.isDrp_Dwn_Enable = false;
      this.comments_filter = [];
    } else {
      const temp = this.commentsdata.filter((comment: any) => {
        return (
          comment['comments']
            .toLowerCase()
            .indexOf(comments_val.toLowerCase()) == 0
        );
      });
 
      this.comments_filter = temp;
 
      if (this.comments_filter.length !== 0) {
        this.isDrp_Dwn_Enable = true;
      } else {
        this.isDrp_Dwn_Enable = false;
      }
    }
  }
 
  chooseItem(item) {
    this.updateViewWorkOrder_form.get('comments').setValue(item['comments']);
    this.isDrp_Dwn_Enable = false;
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
 