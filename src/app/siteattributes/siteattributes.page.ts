import { Component, OnInit, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
// import { Camera, CameraOptions } from '@ionic-native/camera/ngx';
import { format, parseISO } from 'date-fns';
import { AuthService } from '../auth.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { AlertController } from '@ionic/angular';
import { Network } from '@capacitor/network';
 
@Component({
  selector: 'app-siteattributes',
  templateUrl: './siteattributes.page.html',
  styleUrls: ['./siteattributes.page.scss'],
})
export class SiteattributesPage implements OnInit {
  currentdate: any;
  userdtl: any;
  username: any;
  SiteAttributeQues: any = [];
  siteattributesform: FormGroup;
  disable_camera: boolean;
  imageLists: any = [];
  isDrp_Dwn_Enable: boolean;
  vendorcodedata = [];
  vendor_filter = [];
  // question6:any=0;
  // question8:any=0;
  // question10:any=0;
  // question13:any=0;
  // inv_rating:boolean;
  @ViewChild('input') myInput;
  constructor(
    private router: Router,
    private authservice: AuthService,
    private formBuilder: FormBuilder,
    public alertCtrl: AlertController
  ) {}
 
  ngOnInit() {
    this.int();
  }
 
  int() {
    this.siteattributesform = new FormGroup({
      question1: new FormControl('', [Validators.required]),
      question2: new FormControl('', [Validators.required]),
      question3: new FormControl('', [Validators.required]),
      question4: new FormControl('', [Validators.required]),
      question5: new FormControl('', [Validators.required]),
      question6: new FormControl('', [Validators.required]),
      question7_comment: new FormControl('', [Validators.required]),
      // question7_chassis_pic :  new FormControl('', [Validators.required]),
      question8: new FormControl('', [Validators.required]),
      question9: new FormControl('', [Validators.required]),
      question10: new FormControl('', [Validators.required]),
      question11: new FormControl('', [Validators.required]),
      question12: new FormControl('', [Validators.required]),
      question13: new FormControl('', [Validators.required]),
      question14: new FormControl('', [Validators.required]),
      question15: new FormControl('', [Validators.required]),
      question16: new FormControl('', [Validators.required]),
      question17: new FormControl('', [Validators.required]),
      question18: new FormControl('', [Validators.required]),
      question19: new FormControl('', [Validators.required]),
      question20: new FormControl('', [Validators.required]),
      question21: new FormControl('', [Validators.required]),
      question22: new FormControl('', [Validators.required]),
    });
 
    //  this.inv_rating=false;
    //  this.question6  = 0;
    //  this.question8  = 0
    //  this.question10 = 0
    //  this.question13 = 0
  }
 
  ionViewWillEnter() {
    this.int();
    this.GetSiteAttributeQues();
    this.search_type('VD');
    // setTimeout(() => {
    //   this.myInput.setFocus();
    // },50);
 
    this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
    console.log(this.userdtl[0]);
    this.username =
      this.userdtl[0]['First Name'] + ' ' + this.userdtl[0]['Last Name'];
    this.currentdate = format(
      new Date(new Date().toISOString()),
      'MM-dd-yyyy HH:mm:ss'
    );
  }
 
  GetSiteAttributeQues() {
    this.authservice.simpleLoader();
 
    var object = {};
    this.authservice.selectdata('pri_get_site_attributes', object).subscribe(
      (resp: any) => {
        this.SiteAttributeQues = resp[0].site_attributes_data;
        // console.log(this.SiteAttributeQues.length);
        setTimeout(() => {
          this.authservice.dismissLoader();
          this.myInput.setFocus();
        }, 1000);
      },
      (error) => {
        setTimeout(() => {
          this.authservice.dismissLoader();
        }, 1000);
      }
    );
  }
 
  mapToLocalValue(val) {
    console.log(val);
    //  console.log(this.siteattributesform.get('myFormGroupName').value) ;
  }
 
  onRatingChange(val, comp_val) {
    // this.inv_rating=false;
    // if(comp_val==6)
    //  {
    //   this.question6=val;
    //  }
    //  else  if(comp_val==8)
    //  {
    //   this.question8=val;
    //  }
    //  else  if(comp_val==10)
    //  {
    //   this.question10=val;
    //  }
    //  else  if(comp_val==13)
    //  {
    //   this.question13=val;
    //  }
    //  if( this.question6 > 0 && this.question8 > 0  && this.question10 > 0  && this.question13 > 0)
    //  {
    //     this.inv_rating=true;
    //  }
  }
 
  async Captureimage(sourceType: number) {
    //  const options: CameraOptions = {
    //    quality: 5,
    //    destinationType: this.camera.DestinationType.DATA_URL,
    //    encodingType: this.camera.EncodingType.JPEG,
    //    mediaType: this.camera.MediaType.PICTURE,
    //    correctOrientation: true,
    //    sourceType,
    //  };
 
    //  this.camera.getPicture(options).then(
    //    (imageData) => {
    //      // this.imageLists.push('data:image/jpeg;base64,' + imageData);
    //      this.imageLists.push({ imgurl: imageData});
 
    //     //  this.updateViewWorkOrder_form.get('chassis_pic').setValue('Captured');
    //      if(this.imageLists.length==5)
    //      {
    //        this.disable_camera=true;
    //      }
    //    },
    //    (err) => {}
    //  );
 
    try {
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
            this.imageLists.push({ imgurl: image.base64String });
            if (this.imageLists.length == 5) {
              this.disable_camera = true;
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
 
  search_type(val) {
    var object = {
      search_type: val,
    };
 
    this.authservice
      .selectdata('pri_repair_history_search_type', object)
      .subscribe(
        (resp: any) => {
          this.vendorcodedata = [];
          this.vendorcodedata = resp[0].search_data;
        },
        (error) => {}
      );
  }
 
  getfiltervendor(val) {
    var vendor_val = val.target.value;
    console.log(vendor_val.length);
    if (vendor_val.length == 0) {
      this.isDrp_Dwn_Enable = false;
      this.vendor_filter = [];
    } else {
      const temp = this.vendorcodedata.filter((vendor: any) => {
        return (
          vendor['Result Name']
            .toLowerCase()
            .indexOf(vendor_val.toLowerCase()) == 0
        );
      });
 
      this.vendor_filter = temp;
 
      if (this.vendor_filter.length !== 0) {
        this.isDrp_Dwn_Enable = true;
      } else {
        this.isDrp_Dwn_Enable = false;
      }
    }
  }
 
  chooseItem(item) {
    this.siteattributesform.get('question1').setValue(item['Result Name']);
    this.isDrp_Dwn_Enable = false;
  }
 
  insertsiteattribute(obj) {
    var image1 = this.imageLists.length > 0 ? this.imageLists[0]['imgurl'] : '';
    var image2 = this.imageLists.length > 1 ? this.imageLists[1]['imgurl'] : '';
    var image3 = this.imageLists.length > 2 ? this.imageLists[2]['imgurl'] : '';
    var image4 = this.imageLists.length > 3 ? this.imageLists[3]['imgurl'] : '';
    var image5 = this.imageLists.length > 4 ? this.imageLists[4]['imgurl'] : '';
 
    var data = {
      siteattributes_data: [
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[0]['QS SEQ NBR'],
          question_value: obj.value.question1.split('-')[0].trim(),
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[1]['QS SEQ NBR'],
          question_value: obj.value.question2,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[2]['QS SEQ NBR'],
          question_value: obj.value.question3,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[3]['QS SEQ NBR'],
          question_value: obj.value.question4,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
 
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[4]['QS SEQ NBR'],
          question_value: obj.value.question5,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[5]['QS SEQ NBR'],
          question_value: obj.value.question6,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[6]['QS SEQ NBR'],
          question_value: obj.value.question7_comment,
          image1: image1,
          image2: image2,
          image3: image3,
          image4: image4,
          image5: image5,
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[7]['QS SEQ NBR'],
          question_value: obj.value.question8,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[8]['QS SEQ NBR'],
          question_value: obj.value.question9,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[9]['QS SEQ NBR'],
          question_value: obj.value.question10,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[10]['QS SEQ NBR'],
          question_value: obj.value.question11,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[11]['QS SEQ NBR'],
          question_value: obj.value.question12,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[12]['QS SEQ NBR'],
          question_value: obj.value.question13,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[13]['QS SEQ NBR'],
          question_value: obj.value.question14,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[14]['QS SEQ NBR'],
          question_value: obj.value.question15,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[15]['QS SEQ NBR'],
          question_value: obj.value.question16,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[16]['QS SEQ NBR'],
          question_value: obj.value.question17,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[17]['QS SEQ NBR'],
          question_value: obj.value.question18,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[18]['QS SEQ NBR'],
          question_value: obj.value.question19,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[19]['QS SEQ NBR'],
          question_value: obj.value.question20,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[20]['QS SEQ NBR'],
          question_value: obj.value.question21,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
        {
          vendor: obj.value.question1.split('-')[0].trim(),
          emailid: this.userdtl[0]['User Id'],
          start_date: this.currentdate,
          question_key: this.SiteAttributeQues[21]['QS SEQ NBR'],
          question_value: obj.value.question22,
          image1: '',
          image2: '',
          image3: '',
          image4: '',
          image5: '',
          user_id: this.userdtl[0]['User Id'],
        },
      ],
    };
 
    // alert(JSON.stringify(data));
    this.authservice.selectdata('pri_create_site_attributes', data).subscribe(
      (response: any) => {
        if (response[0].result_cd === 'S') {
          this.int();
          this.authservice.showToast(response[0].result_txt, 'success');
          this.router.navigateByUrl('/home');
        } else {
          this.authservice.showToast(response[0].result_txt, 'warning');
        }
      },
      (error) => {}
    );
  }
}
 
 