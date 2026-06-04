import { Component, ElementRef, HostListener, OnInit, ViewChild,ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertController, ModalController, NavParams,IonContent  } from '@ionic/angular';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { MediaCapture, MediaFile } from '@awesome-cordova-plugins/media-capture/ngx';
import SignaturePad from 'signature_pad';
import { AuthService } from '../../auth.service';
import { Network } from '@capacitor/network';
import { Capacitor } from '@capacitor/core';


@Component({
  selector: 'app-details-questionnaire',
  templateUrl: './details-questionnaire.component.html',
  styleUrls: ['./details-questionnaire.component.scss'],
})
export class DetailsQuestionnaireComponent implements OnInit {
@ViewChild('sPad', { static: false }) signaturePadElement: ElementRef;
  signaturePad: any;

  
  signaturePadOptions: Object = {};
  public _signature: any = null;
  innerWidth: number;
  questionsForm!: FormGroup;
  previousPageData: any;

  images: string[] = [];
  videos: MediaFile[] = [];
 public signatureImage: string;
  imageLists: any=[];
  imageurl: string;
  image_data: string;
  baseurl: string;
  signature_url: any;
  userdtl: any;
  questions: any;

  constructor(
    private router: Router,private authservice: AuthService,
    private fb: FormBuilder,private mediaCapture: MediaCapture,private elementRef: ElementRef,
    private cd: ChangeDetectorRef,public alertCtrl: AlertController
   
  ) {
    debugger;
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state) {
      this.previousPageData = navigation.extras.state['basic_data'];
      console.log(this.previousPageData[0]?.gkey);
    }
    this.imageurl = this.authservice.API_URL;
   this.baseurl = 'data:image/jpeg;base64,';
  }

  ngOnInit(): void {
    this.buildForm();
    this.getQuestions();
  }
  @ViewChild('sPad', { static: false }) set content(content: ElementRef) {
  if (content && !this.signaturePad) {
    this.signaturePadElement = content;
    this.initSignaturePad();
  }
}

private initSignaturePad() {

  if (this.signaturePadElement) {
      const ratio =  Math.max(window.devicePixelRatio || 1, 1);
const canvas = this.signaturePadElement.nativeElement;
canvas.width = canvas.offsetWidth * ratio;
canvas.height = canvas.offsetHeight * ratio;
canvas.getContext("2d").scale(ratio, ratio);

    this.signaturePad = new SignaturePad(this.signaturePadElement.nativeElement);
    this.signaturePad.clear();
    this.signaturePad.penColor = 'rgb(0, 0, 0)';
    this.signaturePad.onEnd = () => {
      this.drawComplete();
    };
  }
}
    @HostListener('window:resize', ['$event'])
    onResize(event) {
      this.resize();
    }

resize() {
    const pagePadding = 32;
    const pageWidth = window.innerWidth;
    const pageheight = window.innerWidth / 2;
    this.innerWidth = pageWidth - pagePadding;

    const canvas: any = this.elementRef.nativeElement.querySelector('canvas');
    // When zoomed out to less than 100%, for some very strange reason,
    // some browsers report devicePixelRatio as less than 1
    // and only part of the canvas is cleared then.
    const ratio = Math.max(window.devicePixelRatio || 1, 1);

    // const canvas: any = this.signaturePad._canvas;
    canvas.width = innerWidth - pagePadding;
    canvas.height = pageheight;
    if (this.signaturePad) {
      this.signaturePad.clear(); // otherwise isEmpty() might return incorrect value

    }
  }
  /* ---------------- FORM ---------------- */

  private buildForm() {
    this.questionsForm = this.fb.group({
      hubcapClean: [null, Validators.required],
      wheelSseals: [null, Validators.required],
      hubcapNew: [null, Validators.required],
      hubcapLock: [null, Validators.required],
      newHubcapGasket: [null, Validators.required],
      gasketMatingSurface: [null, Validators.required],
      outerJamNutTorque: [null, Validators.required],
      innerAdjustingNutMoves: [null, Validators.required],
      innerAdjustingNutHits: [null, Validators.required],
      torqueReading: ['', [Validators.required, Validators.max(999),this.twoDecimalValidator()]],
      wheelEndPlay: [
        '',
        [
          Validators.required,
          this.wheelEndPlayValidator()
        ]
      ],
      greaseInBearings: [null, Validators.required],
      bearingspacked: [null, Validators.required],
      greaseInHubCavity: [null, Validators.required],
      Anysignsofgrit: [null, Validators.required],
      Stemcowheel: [null, Validators.required],
      stemco: [null],
      comments: [
        '',
        [
          Validators.required,
          Validators.minLength(1),
          Validators.maxLength(3000),
          this.noWhitespace()
        ]
      ],
      tarquecomments: [
        '',
        [
          Validators.required,
          Validators.minLength(1),
          Validators.maxLength(3000),
          this.noWhitespace()
        ]
      ],
      passedInspection: [null, Validators.required],
      signature: [null, Validators.required],
    });

    this.questionsForm.get('hubcapNew')?.valueChanges.subscribe(value => {
      const stemcoControl = this.questionsForm.get('stemco');

      if (value === 'Y') {
        stemcoControl?.setValidators([Validators.required]);
      } else {
        stemcoControl?.clearValidators();
        stemcoControl?.setValue(null); // reset value when hidden
      }

      stemcoControl?.updateValueAndValidity();
    });
  }

  /* ---------------- HUBCAP CLEAN ---------------- */

  selectHubcap(value: boolean) {
    this.questionsForm.get('hubcapClean')?.setValue(value);
    this.questionsForm.get('hubcapClean')?.markAsTouched();
  }

  /* ---------------- PASSED INSPECTION ---------------- */

  selectPassed(value: boolean) {
    this.questionsForm.get('passedInspection')?.setValue(value);
    this.questionsForm.get('passedInspection')?.markAsTouched();
  }

  /* ---------------- IMAGE CAPTURE ---------------- */

  /* CAMERA */
async captureImage() {
 try {
        if(this.images.length>=5)
        {
          const alert = await this.alertCtrl.create({
            cssClass: 'my-custom-class',
            message: 'Maximum 5 images allowed.',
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
  if(this.images.length>=5) 
  {
    const alert = await this.alertCtrl.create({
      cssClass: 'my-custom-class',
      message: 'Maximum 5 images allowed.',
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
async captureVideo() {
  const options = { limit: 1, duration: 30 }; // 30 sec
  const result = await this.mediaCapture.captureVideo(options);
  this.videos.push(result[0]);
}
  /* ---------------- SIGNATURE ---------------- */

drawComplete() {
  if (this.signaturePad && !this.signaturePad.isEmpty()) {
    // Get the signature as a base64 string
    const signatureBase64 = this.signaturePad.toDataURL();
    this.signatureImage = signatureBase64;
    // Patch the value into your Reactive Form
    this.questionsForm.patchValue({
      signature: signatureBase64
    });
    
    console.log('Signature captured');
  }
}
resizeSignaturePad() {
  if (!this.signaturePad || !this.signaturePadElement) return;

  const canvas = this.signaturePadElement.nativeElement;
  const ratio = Math.max(window.devicePixelRatio || 1, 1);

  // Set canvas size based on rendered size
  const rect = canvas.getBoundingClientRect();

  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;

  canvas.getContext('2d')?.scale(ratio, ratio);

  this.signaturePad.clear();
}


clearSignature() {
  if (this.signaturePad) {
    this.signaturePad.clear();
    
    // Reset the form control so validation catches it
    this.questionsForm.patchValue({
      signature: null
    });
  }
}

  /* ---------------- SUBMIT ---------------- */

  submitFinal() {
    this.drawComplete();
    if (this.questionsForm.invalid || this.images.length < 3) {
      this.questionsForm.markAllAsTouched();
      if(this.images.length < 3) {  
        this.authservice.showToast("Please upload at least 3 images.", 'warning');
      }
      else
      {
        this.authservice.showToast("Please fill all the details", 'warning');
      }
      return;
    }
   if (this.signaturePad.isEmpty()) {
      this.questionsForm.get('signature')?.setErrors({ required: true });
      this.questionsForm.get('signature')?.markAsTouched();
      return;
   }
   else 
  {
      this.questionsForm.get('signature')?.setErrors(null);
      this.uploadsignature();
   }
   
  }

  selectYesNo(controlName: string, value: boolean) {
  this.questionsForm.get(controlName)?.setValue(value);
  this.questionsForm.get(controlName)?.markAsTouched();
  }
  
twoDecimalValidator() {
  return (control: AbstractControl) => {
    const value = control.value;

    if (value === null || value === '') {
      return null;
    }

    // allows: 1, 1.2, 1.23, 99, 99.99
    const regex = /^\d{1,3}(\.\d{1,2})?$/;

    return regex.test(value)
      ? null
      : { twoDecimal: true };
  };
}
wheelEndPlayValidator() {
  return (control: AbstractControl) => {
    const value = control.value;

    if (value === null || value === '') {
      return null;
    }

    const num = Number(value);

    // Must be numeric
    if (isNaN(num)) {
      return { invalidNumber: true };
    }

    // Range: 0.001 to 0.005
    if (num < 0.001 || num > 0.005) {
      return { outOfRange: true };
    }

    // Max 3 decimal places
    const regex = /^\d(\.\d{1,3})?$/;
    if (!regex.test(value)) {
      return { decimalLimit: true };
    }

    return null;
  };
}

noWhitespace()
{
    return (control: AbstractControl)=> {
      if (control.value === null || control.value === undefined) {
        return null;
      }

      const value = control.value.toString();
      return value.trim().length === 0
        ? { whitespace: true }
        : null;
    }
}

async uploadsignature()
  {
    this.authservice.message_txt("Uploading Signature...");
      this.authservice.selectdata('pri_upload_images', {signatureImage:this.signatureImage,"fileTag": "sign_pri"}).subscribe(
        (response: any) => {
        if(response!=null)
          {
            this.authservice.dismissLoader();
            console.log(response[0]);
            if(response[0].result_cd=='S')
            {
              this.authservice.showToast(response[0].result_txt, 'success');
              this.signature_url = response[0].file_name;
              console.log("Signature Uploaded Successfully");
              this.save();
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
            const cleanedImages = this.imageLists.map(({ url, ...rest }) => rest);
            this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
            var basic_data=[];
            basic_data=[{
              hubcapClean:this.questionsForm.get('hubcapClean').value,
              wheelSseals:this.questionsForm.get('wheelSseals').value,
              hubcapNew:this.questionsForm.get('hubcapNew').value,
              hubcapLock:this.questionsForm.get('hubcapLock').value,
              newHubcapGasket:this.questionsForm.get('newHubcapGasket').value,
              gasketMatingSurface:this.questionsForm.get('gasketMatingSurface').value,
              outerJamNutTorque:this.questionsForm.get('outerJamNutTorque').value,
              innerAdjustingNutMoves:this.questionsForm.get('innerAdjustingNutMoves').value,
              innerAdjustingNutHits:this.questionsForm.get('innerAdjustingNutHits').value,
              torqueReading:this.questionsForm.get('torqueReading').value,
              wheelEndPlay:this.questionsForm.get('wheelEndPlay').value,
              comments:this.questionsForm.get('comments').value,
              tarquecomments:this.questionsForm.get('tarquecomments').value,
              greaseInBearings:this.questionsForm.get('greaseInBearings').value,
              bearingspacked:this.questionsForm.get('bearingspacked').value,
              greaseInHubCavity:this.questionsForm.get('greaseInHubCavity').value,
              Anysignsofgrit:this.questionsForm.get('Anysignsofgrit').value,
              Stemcowheel:this.questionsForm.get('Stemcowheel').value,
              stemco:this.questionsForm.get('hubcapNew').value=='Y'?this.questionsForm.get('stemco').value:'N',
              passedInspection:this.questionsForm.get('passedInspection').value,
              signature:this.signature_url,
              images:cleanedImages,
              user_id:this.userdtl[0]['User Id'],
              status_code:'C',
              action: 'insert',
              gkey:this.previousPageData[0]?.gkey ?? 0
            }];
            console.log(basic_data)
     
     this.authservice.selectdata('pri_wheel_end_insp_details_questions_data', {input_arr:basic_data}).subscribe(
        (response: any) => {
        if(response!=null)
          {
            if(response.result_cd=='S')
            {
              this.authservice.dismissLoader();
              this.authservice.showToast(response.result_txt, 'success');
               this.getPriReports(); 
          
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

   
getPriReports()
{
   this.authservice.message_txt("Generating the PDF...");
  var data= {}
   data= [{ "gkey":this.previousPageData[0]?.gkey ?? 0}]

  this.authservice.selectdata('pri_wheel_end_insp_detail_pdf', {input_arr:data}).subscribe(
    (resp: any) => {
      console.log(resp);
      var dataparam = {
        "action":"detail_report",
        "pribasic_data":JSON.stringify(resp.header_data),
        "questions_data":JSON.stringify(resp.questions_data),
        "images_data":JSON.stringify(resp.images_data),
        "image_url":this.authservice.API_URL                
        }
      setTimeout(() => {
        
        this.authservice.sentpdf('PRI_pdfgenerator.php',dataparam).subscribe((response: any) => {
          this.authservice.dismissLoader();
               this.authservice.showToast('PDF generated successfully', 'success');
              this.saveFileName(response["filename"]); 
             console.log(response["filename"]);
          
          },
            (error) => 
            {
              this.authservice.dismissLoader();
              this.authservice.showToast('PDF generation failed', 'warning');
               this.router.navigate(['/tabsModule/tabs/home']); 
              setTimeout(() => {
                this.authservice.dismissLoader();
              }, 1000);
            }

          );

      }, 100);

    },
    (error) => {
      this.authservice.dismissLoader();
    }
  );
  
}
 saveFileName(filename)
  {         
            this.authservice.message_txt("Saving the file name...");
            const cleanedImages = this.imageLists.map(({ url, ...rest }) => rest);
            this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
            var basic_data=[];
            basic_data=[{
              user_id:this.userdtl[0]['User Id'],
              filename:filename,
              action: 'updatefilename',
              gkey:this.previousPageData[0]?.gkey ?? 0
            }];
            console.log(basic_data)
     
     this.authservice.selectdata('pri_wheel_end_insp_details_questions_data', {input_arr:basic_data}).subscribe(
        (response: any) => {
        if(response!=null)
          {
            this.authservice.dismissLoader();
            if(response.result_cd=='S')
            {
              this.authservice.dismissLoader();
              this.authservice.showToast(response.result_txt, 'success');
              this.router.navigate(['/tabsModule/tabs/home']);
            }
            else{
              this.authservice.dismissLoader();
              this.authservice.showToast(response.result_txt, 'warning');
              this.router.navigate(['/tabsModule/tabs/home']);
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
 
 backbutton(){
    // Always navigate back to the main wheelendinspection page
    this.router.navigate(['/wheelendinspection']);
  }
  exit(){
    // Navigate back to home
   // this.router.navigate(['/tabsModule/tabs/home']);
    // Always navigate back to the main wheelendinspection page
    this.router.navigate(['/wheelendinspection']);
  }
 getQuestions()
  {
       // this.authservice.simpleLoader();
      this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', 
        {input_arr:[{'action': 'Details Questions'
                     }
                      ]}).subscribe(
        (response: any) => {
          //this.authservice.dismissLoader();
        if(response?.search_data!=null)
         { 
            if(response && response?.search_data.length>0)
              {
                  this.questions=response.search_data;
              }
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
