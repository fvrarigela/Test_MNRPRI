import { Component, OnInit,ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ModalController, NavParams } from '@ionic/angular';

import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { IonDatetime, NavController,ToastController } from '@ionic/angular';
import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';

import { AuthService } from '../../auth.service';

import { Capacitor } from '@capacitor/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { MediaCapture, MediaFile } from '@awesome-cordova-plugins/media-capture/ngx';

import { Network } from '@capacitor/network';
import { AddCommentModalComponent } from '../../updateviewworkorder/add-comment-modal/add-comment-modal.component';

@Component({
  selector: 'app-nowoitems',
  templateUrl: './nowoitems.component.html',
  styleUrls: ['./nowoitems.component.scss'],
})
export class NowoitemsComponent implements OnInit {
  [x: string]: any;
 userdtl: any;
 workorder_form: FormGroup ;
  category_data: any=[];
  workorderno: any;
  WorkOrderHeaderData: any;
  WorkorderLineItemsData: any;
  modaldata:any;
  repair_data: any=[];
  component_data: any=[];
  damage_location_data: any=[];
  images: string[] = [];
  imageLists: any=[];
  imageurl: string='';
  image_data: string='';
  baseurl: string='';
  gradesdata: any[] = [];
 constructor(private authservice: AuthService, private router: Router,
    private fb: FormBuilder, private toastController: ToastController,
    private route: ActivatedRoute, private navCtrl: NavController, 
    private modalController: ModalController,
    private navParams: NavParams,public alertCtrl: AlertController,
    private mediaCapture: MediaCapture) { 
      this.imageurl = this.authservice.API_URL;
      this.baseurl = 'data:image/jpeg;base64,';
  }


  ngOnInit() {
    this.initForm();
  }
   ionViewWillEnter() {
   this.userdtl = JSON.parse(localStorage.getItem('userlogin')?? '{}');
    this.modaldata = this.navParams.data;
    this.workorderno = this.modaldata.workorderno;
    this.WorkOrderHeaderData = this.modaldata.wo_data;
    this.WorkorderLineItemsData = this.modaldata.lineitems_data;
    this.action = this.modaldata.action;
    console.log(this.WorkorderLineItemsData);
     this.getCategory();
  this.getGrades();
  if(this.action=='update')
  {
    this.getComponents(this.WorkorderLineItemsData['Category'].split('-')[0].trim());
    this.getRepair(this.WorkorderLineItemsData['Component Code'].split('-')[0].trim());
    this.getDamageLocations(this.WorkorderLineItemsData['Component Code'].split('-')[0].trim(), this.WorkorderLineItemsData['Repair Code'].split('-')[0].trim());
    this.getComponent_comments(this.WorkorderLineItemsData['Comments'], this.WorkorderLineItemsData['Component Code'].split('-')[0].trim());
    if(this.WorkorderLineItemsData['Image1']!=null && this.WorkorderLineItemsData['Image1']!='')    {
      this.images.push(this.imageurl + this.WorkorderLineItemsData['Image1']);
      this.imageLists.push({
        url: this.imageurl + this.WorkorderLineItemsData['Image1'],
        status: 'E',
        newurl:this.WorkorderLineItemsData['Image1'],
        type:'jpeg'
      });
    }
    if(this.WorkorderLineItemsData['Image2']!=null && this.WorkorderLineItemsData['Image2']!='')    {
      this.images.push(this.imageurl + this.WorkorderLineItemsData['Image2']);
      this.imageLists.push({
        url: this.imageurl + this.WorkorderLineItemsData['Image2'],
        status: 'E',
        newurl:this.WorkorderLineItemsData['Image2'],
        type:'jpeg'
      });
    }
    if(this.WorkorderLineItemsData['Image3']!=null && this.WorkorderLineItemsData['Image3']!='')    {
      this.images.push(this.imageurl + this.WorkorderLineItemsData['Image3']);
      this.imageLists.push({
        url: this.imageurl + this.WorkorderLineItemsData['Image3'],
        status: 'E',
        newurl:this.WorkorderLineItemsData['Image3'],
        type:'jpeg'
      });
    }
    if(this.WorkorderLineItemsData['Image4']!=null && this.WorkorderLineItemsData['Image4']!='')    {
      this.images.push(this.imageurl + this.WorkorderLineItemsData['Image4']);
      this.imageLists.push({
        url: this.imageurl + this.WorkorderLineItemsData['Image4'],
        status: 'E',
        newurl:this.WorkorderLineItemsData['Image4'],
        type:'jpeg'
      });
    }
    if(this.images.length>0)
    {
      this.workorder_form.patchValue({item_pic: (this.images.length)+' Image(s) Uploaded'});
    }
   
    this.workorder_form.get('quantity')?.setValue(this.WorkorderLineItemsData['Quantity']);
  }
  }
   
initForm(){
  this.workorder_form = this.fb.group({
      category:new FormControl('', [Validators.required]),
      component:new FormControl(null, [Validators.required, this.requiredObject]),
      repair:new FormControl(null, [Validators.required, this.requiredObject]),
      damage_location:new FormControl(null, [Validators.required, this.requiredObject]),
      quantity:new FormControl('', [Validators.required]),
      comments:new FormControl('', [Validators.required]),
      grade:new FormControl(null, [Validators.required]),
      item_pic:new FormControl('', [Validators.required])
  });
 

}
requiredObject(control: AbstractControl) {
  return control.value && Object.keys(control.value).length > 0
    ? null
    : { required: true };
}
twoDecimalValidator() {
  return (control: AbstractControl) => {
    const value = control.value;

    if (value === null || value === '') {
      return null;
    }

    // allows: 1, 1.2, 1.23, 99, 99.99
    const regex = /^\d{1,1}(\.\d{1,2})?$/;

    return regex.test(value)
      ? null
      : { twoDecimal: true };
  };
}
//category
getCategory()
{
     this.category_data=[];
     this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', {input_arr:[{'action': 'CATEGORY'}]}).subscribe(
      (response: any) => {
      if(response?.search_data !=null)
        {
            this.category_data=response.search_data;
            this.category_data.unshift({'Category Code':'', 'Category Desc': 'Select'});
            this.workorder_form.get('category')?.setValue(this.category_data[0]);
            if(this.action=='update')
            {
              
              const selectedCode = this.WorkorderLineItemsData['Category']
                                    .split('-')[0]
                                    .trim();

                                  const selectedObj = this.category_data.find(
                                    (item: any) => item['Category Code'] === selectedCode
                                  );

              this.workorder_form.get('category')?.setValue(selectedObj);
            }
        }
      },
      (error) => {
        
      }
    );
}
onCategoryChange(event:any)
{
   this.getComponents(event.value['Category Code']);
}
onComponentChange(event:any)
{
   this.getRepair(event.value['Comp Code']);
   this.getComponent_comments(event.value['Comp Code'], this.workorder_form.get('component')?.value['Comp Code']);
}
onRepairChange(event:any)
{
   this.getDamageLocations(this.workorder_form.value.component['Comp Code'], event.value['Repair Code']);
}
getComponents(categoryCode: string)
{
     this.component_data=[];
     this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', {input_arr:[{'action': 'COMP', 'category': categoryCode}]}).subscribe(
      (response: any) => {
      if(response?.search_data !=null)
        {
            this.component_data=response.search_data;
            this.component_data.unshift({'Comp Code':'', 'Comp Desc': 'Select'});
            if(this.component_data.length ==2 && this.action=='insert')
            {
            this.workorder_form.get('component')?.setValue(this.component_data[1]);
            this.getRepair(this.component_data[1]['Comp Code']);
            }
            else
            {
              if(this.action=='update')
              {
                const selectedCode = this.WorkorderLineItemsData['Component Code'].split('-')[0]
                                    .trim();

                                  const selectedObj = this.component_data.find(
                                    (item: any) => item['Comp Code'] === selectedCode
                                  );
                this.workorder_form.get('component')?.setValue(selectedObj);
              }
              else
              {
                this.workorder_form.get('component')?.setValue(this.component_data[0]);
              }
            }
          }
      },
      (error) => {
        
      }
    );
}

getRepair(compcode: string)
{
     this.repair_data=[];
     this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', {input_arr:[{'action': 'REP', 'comp_code': compcode}]}).subscribe(
      (response: any) => {
      if(response?.search_data !=null)
        {
            this.repair_data=response.search_data;
            this.repair_data.unshift({'Repair Code':'', 'Repair Desc': 'Select'});
            if(this.repair_data.length ==2 && this.action=='insert')
            {
            this.workorder_form.get('repair')?.setValue(this.repair_data[1]);
            this.getDamageLocations(compcode, this.repair_data[1]['Repair Code']);
            }
            else 
              {
              if(this.action=='update')
              {
                const selectedCode = this.WorkorderLineItemsData['Repair Code'].split('-')[0].trim();
                const selectedObj = this.repair_data.find(
                  (item: any) => item['Repair Code'] === selectedCode
                );
                this.workorder_form.get('repair')?.setValue(selectedObj);
              }
              else
              {
                this.workorder_form.get('repair')?.setValue(this.repair_data[0]);
              }
            }
        }
      },
      (error) => {
        
      }
    );
}
getDamageLocations(compcode: string, repaircode: string)
{
     this.damage_location_data=[];
     this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', {input_arr:[{'action': 'DMGLOC', 'comp_code': compcode, 'repair_code': repaircode}]}).subscribe(
      (response: any) => {
      if(response?.search_data !=null)
        {
            this.damage_location_data=response.search_data;
            this.damage_location_data.unshift({'Location Code':'', 'Location Desc': 'Select'});
            if(this.damage_location_data.length ==2 && this.action=='insert')
            {
               this.workorder_form.get('damage_location')?.setValue(this.damage_location_data[1]);
            }
            else
            {
              if(this.action=='update')
              {
                const selectedCode = this.WorkorderLineItemsData['Location Code'].split('-')[0].trim();
                const selectedObj = this.damage_location_data.find(
                  (item: any) => item['Location Code'] === selectedCode
                );
                this.workorder_form.get('damage_location')?.setValue(selectedObj);
              }
              else
                this.workorder_form.get('damage_location')?.setValue(this.damage_location_data[0]);
            }
        }
      },
      (error) => {
        
      }
    );
}

async closeModel(val:any) {
    const close: string = val;
    await this.modalController.dismiss(close);
  }

 /* ---------------- IMAGE CAPTURE ---------------- */

  /* CAMERA */
async captureImage() {
 try { 
        if(this.images.length>=4)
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
                      this.images.push(photo.dataUrl);
                      this.uploadImages(imagedata,'image' + this.images.length + '_pri',this.imageLists.length-1);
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
  if(this.images.length>=4)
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
                this.images.push(photo.dataUrl);
                this.uploadImages(imagedata,'image' + this.images.length + '_pri',this.imageLists.length-1);
        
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
              this.workorder_form.patchValue({item_pic: (this.imageLists.length)+' Image(s) Uploaded'});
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

 async delete_img_alert(index:any) {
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
              this.images.splice(index, 1);
              this.images = [...this.images];
              if(this.imageLists.length == 0) {
                this.workorder_form.patchValue({item_pic: ''});
              }
              else
              this.workorder_form.patchValue({item_pic: (this.imageLists.length)+' Image(s) Uploaded'});
              console.log(this.imageLists); 
               this.cd.detectChanges(); 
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
  save()
  {      
    if(this.workorder_form.invalid)
    {
      this.workorder_form.markAllAsTouched();
      return;
    }
    if(this.images.length==0)
    {
      this.authservice.message_txt("Please upload at least one image.");
      return;
    }

            this.authservice.message_txt("Saving the data...");
            const cleanedImages = this.imageLists.map(({ url, ...rest }) => rest);
            // Extract only image values (adjust key if needed)
            const imageValues = cleanedImages.map(img => img.newurl || '');

            // Ensure 4 images (fill empty if less)
            while (imageValues.length < 4) {
              imageValues.push('');
            }
            var items_data=[];
            items_data=[{
              category:this.workorder_form.get('category')?.value['Category Code'],
              comp:this.workorder_form.get('component')?.value['Comp Code'],
              repair:this.workorder_form.get('repair')?.value['Repair Code'],
              location:this.workorder_form.get('damage_location')?.value['Location Code'],
              quantity:this.workorder_form.get('quantity')?.value,
              grade:this.workorder_form.get('grade')?.value,
              comments:this.workorder_form.get('comments')?.value,
              image1:imageValues[0],
              image2:imageValues[1],
              image3:imageValues[2],
              image4:imageValues[3],
              wo_nbr:this.workorderno,
              user_id:this.userdtl[0]['User Id'],
              action: this.action,
              item_nbr: this.action=='update' ? this.WorkorderLineItemsData['Item Number'] : 0
            }];
            console.log(items_data)
     
        this.authservice.selectdata('pri_nowo_workorder_line_item_create', {input_arr:items_data}).subscribe(
        (response: any) => {
        if(response!=null)
          {
            this.authservice.dismissLoader();
            if(response.result_cd=='S')
            {
              this.authservice.dismissLoader();
              this.authservice.showToast(response.result_txt, 'success');
          
               this.closeModel('update');
            }
            else{
              this.authservice.dismissLoader();
              this.authservice.showToast(response.result_txt, 'warning');
            }
          }
          else
          {
            this.authservice.dismissLoader();
            this.authservice.showToast(response.result_txt, 'warning');
             this.router.navigate(['/tabsModule/tabs/home']); 
          }
        },
        (error) => {
          this.authservice.dismissLoader();
        }
      );
  }

    getGrades() {
      this.authservice.simpleLoader();
   
      var object = {};
      this.authservice.selectdata('pri_get_wo_item_grades', object).subscribe(
        (resp: any) => {
          this.gradesdata = resp[0].grades_data;
          this.authservice.dismissLoader();
          if(this.action=='update')
          {
          this.workorder_form.get('grade')?.setValue(this.WorkorderLineItemsData['Grade'].toString());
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
        component: this.workorder_form.get('component')?.value['Comp Code'],
        user_id: this.userdtl[0]['User Id'],
        comments: data.comment
      }];
   
      this.authservice.selectdata('pri_add_component_comments',{input_arr: object}).subscribe(
        (resp: any) => {
          this.authservice.dismissLoader();
          if(resp.result_cd === 'S') {
            this.getComponent_comments(data.comment, this.workorder_form.get('component')?.value['Comp Code']);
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
  
  
    getComponent_comments(comments: string = '',comp: string) {
      var object = {
        component: comp,
        user_id: this.userdtl[0]['User Id'],
      };
   
      this.authservice.selectdata('pri_get_component_comments', object).subscribe(
        (resp: any) => {
          this.commentsdata = resp[0].compoent_data;
          
          if (comments !='') {
            this.workorder_form.get('comments')?.setValue(comments);
          }
          // else if (
          //   this.itemsdata[0]['comments'] != null ||
          //   this.itemsdata[0]['comments'] != ''
          // ) {
          //   this.workorder_form
          //     .get('comments')?.setValue(this.itemsdata[0]['comments']);
          // }
          
        },
        (error) => {
          
        }
      );
    }
}
