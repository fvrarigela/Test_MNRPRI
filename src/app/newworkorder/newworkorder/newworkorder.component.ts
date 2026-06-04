import { Component, OnInit,ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController } from '@ionic/angular';

import { add, format, parseISO } from 'date-fns';
import { formatDate } from '@angular/common';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { IonDatetime, NavController,ToastController } from '@ionic/angular';
import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';
import isValid from 'date-fns/esm/isValid';
import { AuthService } from '../../auth.service';
import { NativeGeocoder, ReverseOptions } from '@capgo/nativegeocoder';
import { Geolocation } from '@capacitor/geolocation';
import { Capacitor } from '@capacitor/core';
import { ca, el, th, tr } from 'date-fns/locale';
@Component({
  selector: 'app-newworkorder',
  templateUrl: './newworkorder.component.html',
  styleUrls: ['./newworkorder.component.scss'],
})
export class NewworkorderComponent implements OnInit {
  [x: string]: any;
@ViewChild(IonDatetime) createdTime: IonDatetime;
chassisNumber:any;
equipmentDetails: any = null;
equipmentId: string = '';
userdtl: any;
workorder_form: FormGroup ;
isCreatedModalOpen:any = false;
createdSelectValue: any;
chassis_data: any;
vendors:any = [];
filteredVendors:any = [];
filteredvendorlocations: any=[];
vendorlocations: any;
geoAddress: string='';
geoLatitude: number=0;
geoLongitude: number=0;
reverseOptions: ReverseOptions = {
  useLocale: true,
  maxResults: 5,
  latitude: 0,
  longitude: 0,
};
wo_data: any;
wheelpositionarr: any;
greaseConditionArr: any;
isDrp_Dwn_Enable: boolean = false;
selecttype_filter: any[] = [];
basic_data:any=[];
data_saved_flg:boolean=true;
createdDate: any;
display_from_date: any;
showForm: boolean = false;
maxDate: any;
constructor(private authservice: AuthService, private router: Router,
    private fb: FormBuilder, private toastController: ToastController ,
  private route: ActivatedRoute,) { 
   
  }

  ngOnInit() {
    this.initForm();
  }
  ionViewWillEnter() {
   this.initForm();
    this.chassisNumber='';
    this.userdtl = JSON.parse(localStorage.getItem('userlogin')?? '{}');
     this.route.queryParams.subscribe((params:any) => {
      if (params && params['data']) {
        this.equipmentDetails= JSON.parse(params['data']);
        this.chassisNumber=JSON.parse(params['equipment_id']);
        this.workorder_form.get('chassisNumber')?.setValue(this.chassisNumber);
        this.showForm=true;
      }
    });
    // always set createdDate to current device date/time (do NOT inherit from previous page)
    const now = new Date();

    // convert to LOCAL ISO (important)
    const localISO = new Date(
      now.getTime() - now.getTimezoneOffset() * 60000
    ).toISOString();

    this.createdDate = now;
    this.createdSelectValue = localISO;
    this.maxDate = localISO.split('T')[0]; // for date input max attribute
    //  ----current date-----
      this.display_from_date = format(
                                        this.createdDate,
                                        'MM/dd/yyyy HH:mm:ss'
                                      );
      // this.workorder_form.get('current_date')?.setValue(this.display_from_date ?? '');

   this.getVendor();
   this.getGeolocation();
  }
initForm(){
  this.workorder_form = this.fb.group({
     chassisNumber:new FormControl('', [Validators.required]),
      current_date:new FormControl(null, [Validators.required, this.requiredObject]),
      vendor:new FormControl(null, [Validators.required, this.requiredObject]),
      vendorLocation:new FormControl(null, [Validators.required, this.requiredObject]),
      address:new FormControl('', [Validators.required]),
  });
}
submit(){
   this.showForm = false;
 if(!this.chassisNumber || this.chassisNumber.trim() === ''){
   this.authservice.showToast('Please enter the chassis number', 'warning');
 
   return;
 }
  this.authservice.simpleLoader();

  this.authservice.selectdata('pri_get_equipment_details', {input_arr:[{equipment_id: this.chassisNumber.toUpperCase().trim(),user_id:this.userdtl[0]['User Id'],action:'NOWO'}]}).subscribe(
      (response: any) => {
        
          this.authservice.dismissLoader();
       
        if (response.result_cd == 'S') 
        {
          this.showForm = true;
          // store details for navigation and persist in state so it's available after returning
          this.equipmentDetails = response.eq_out_data[0];
          this.equipmentId = this.chassisNumber ? this.chassisNumber.toUpperCase().trim() : '';
        } else {
          this.showForm = false;
          this.authservice.dismissLoader();
          this.authservice.showToast(response.result_txt, 'warning');
        }
      },
      (error) => {
        setTimeout(() => {
          this.showForm=false;
          this.authservice.dismissLoader();
        }, 1000);
      }
    );
}

exit(){
  console.log("Exit clicked");
  // TODO: implement exit behavior (navigate back / close)
  this.router.navigate(['/tabsModule/tabs/home']); // Example navigation
}


onKeydown(event: KeyboardEvent): void {
  this.showForm = false;
   var currentValue = this.chassisNumber;
    const regex = /^[a-zA-Z0-9]*$/;
    if (!regex.test(event.key) && event.key !== 'Backspace') {
      event.preventDefault();
    }
    // Allow control keys
  const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];

     // Limit to 10 characters
  if (currentValue && currentValue.length >= 10 && !allowedKeys.includes(event.key)) {
    event.preventDefault();
  }
  }
  
 onInputChange(event: any) {

  let value = event.target.value || '';
console.log('Raw input:', value);
console.log('Before cleaning:', value
    .replace(/\s+/g, '')); 
  value = value
    .replace(/\s+/g, '')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase();

  // ✅ Extract valid chassis only
  const match = value.match(/[A-Z]{4}[0-9]{6}/);

  if (match) {
    this.chassisNumber = match[0]; // exact 10 chars
  } else {
    this.chassisNumber = value; // temporary input
  }
}

requiredObject(control: AbstractControl) {
  return control.value && Object.keys(control.value).length > 0
    ? null
    : { required: true };
}
  openCreatedModal() {
  this.isCreatedModalOpen = true;
}

changeCreatedDatetime(event: any) {
  this.createdSelectValue = event.detail.value;
  console.log('Calendar:', this.createdSelectValue);
}

async created_select() {
const date = new Date(this.createdSelectValue);

if (isNaN(date.getTime())) {
  console.error('Invalid date:', this.createdSelectValue);
  return;
}
const formatted = format(date, 'MM/dd/yyyy HH:mm:ss');

this.workorder_form.get('current_date')?.setValue( format(new Date(this.createdSelectValue.split('Z')[0]),'MM/dd/yyyy HH:mm:ss'));
this.isCreatedModalOpen = false;
}

async created_cancel() {
  this.isCreatedModalOpen = false;
}

 filterVendors(event: any) {
  const value = event.target.value?.toLowerCase() || '';

  this.filteredVendors = this.vendors.filter(v =>
    v.name.toLowerCase().includes(value)
  );
}

resetVendorList() {
  this.filteredVendors = [...this.vendors];
}

onVendorChange(event: any) {
  console.log('Selected vendor:', event.value);
  this.getVendorLocation();
 
}
getVendor()
{
     
     this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', {input_arr:[{'action': 'vendor'}]}).subscribe(
      (response: any) => {
      if(response && response?.search_data.length>0)
        {
           
            this.vendors=response.search_data;
            this.vendors.unshift({Code:'',Name:'Select'});
            this.filteredVendors = [...this.vendors];
            // this.getVendorLocation();
        }
      },
      (error) => {
        
      }
    );
}
getVendorLocation()
{
      this.authservice.simpleLoader();
     this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', {input_arr:[{'action': 'location',vendor:this.workorder_form.get('vendor')?.value.Code.toUpperCase().trim()}]}).subscribe(
      (response: any) => {
         this.authservice.dismissLoader();
       if(response && response?.search_data.length>0)
        {
            this.vendorlocations=response.search_data;
            this.vendorlocations.unshift({Code:'',Name:'Select',gps_location_txt:''});
            this.filteredvendorlocations = [...this.vendorlocations];
            this.workorder_form.get('vendorLocation')?.setValue(this.vendorlocations[0]);
           
        }
       
      },
      (error) => {
        setTimeout(() => {
         this.authservice.dismissLoader();
        }, 1000);
      }
    );
}
 //geocoder method to fetch address from coordinates passed as arguments
getGeoencoder(latitude:any, longitude:any) {
    this.reverseOptions.latitude = latitude;
    this.reverseOptions.longitude = longitude;
    NativeGeocoder.reverseGeocode(this.reverseOptions)
      .then((result) => {
        this.geoAddress = this.generateAddress(result.addresses[0]);
        
        // console.log(this.geoAddress);
        this.workorder_form.get('address')?.setValue(this.geoAddress ?? '');
      })
      .catch((error: any) => {
        console.log('Error getting location' + JSON.stringify(error));
      });
  }

  // Get Current Location Coordinates
 async getGeolocation() {
  try {
       console.log('platform:', Capacitor.getPlatform());
      
    // ✅ WEB fallback
    if (Capacitor.getPlatform() === 'web') {
      // console.warn('Geolocation not supported on web with NativeGeocoder');

      // // Optional: use browser geolocation only
      // navigator.geolocation.getCurrentPosition(pos => {
      //   this.geoLatitude = pos.coords.latitude;
      //   this.geoLongitude = pos.coords.longitude;

      //   // No NativeGeocoder on web
      //   this.wheelinspection_form
      //     .get('address')
      //     ?.setValue(
      //       `Lat: ${this.geoLatitude}, Lng: ${this.geoLongitude}`
      //     );
      // });
      
      return;
    }

    // ✅ MOBILE (Android / iOS)
    const permission = await Geolocation.requestPermissions();

    if (permission.location !== 'granted') {
      console.log('Location permission denied');
      return;
    }

    const position = await Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 10000
    });

    this.geoLatitude = position.coords.latitude;
    this.geoLongitude = position.coords.longitude;

    this.getGeoencoder(this.geoLatitude, this.geoLongitude);

  } catch (error) {
    console.error('Geolocation error:', error);
  }
}

  //Return Comma saperated address
  generateAddress(addressObj:any) {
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
  getLocationAddress(event:any)
  {
   
    if(Capacitor.getPlatform() ==='web')
    {
      this.workorder_form.get('address')?.setValue('');
    }
    console.log('Selected vendor location:', event.value);
    if((event.value.gps_location_txt !='' && event.value.gps_location_txt !=null &&Capacitor.getPlatform() === 'web')
      ||this.workorder_form.get('address')?.value==='')
      {
         this.workorder_form.get('address')?.setValue(event.value.gps_location_txt);  
      }
      
  }

  validateForm(): boolean {
  if (this.workorder_form.invalid) {
    // Mark all fields as touched to show errors
    this.workorder_form.markAllAsTouched();

    // Optional: show toast or alert
    this.presentToast('Please fill all mandatory fields');

    return false;
  }
  return true;
}
async next()
  {
    await this.authservice.simpleLoader();
     if (!this.validateForm()) 
      {
        console.log('Form is invalid');
        await this.authservice.dismissLoader();
        return; // stop execution
      }
      else
      {
          console.log('Form is valid, navigating to next page');
          this.basic_data=[];
            this.basic_data=[{
              equipment_id:this.workorder_form.get('chassisNumber')?.value.trim().toUpperCase(),
              inspection_date:this.workorder_form.get('current_date')?.value.trim().toUpperCase(),
              vendor:this.workorder_form.get('vendor')?.value.Code,  
              vendorLocation:this.workorder_form.get('vendorLocation')?.value.Code,
              address:this.workorder_form.get('address')?.value,
              user_id:this.userdtl[0]['User Id'],
              status_code:'P',
              action:'insert',
            }];
     
            this.authservice.selectdata('pri_nowo_workorder_create', {input_arr:this.basic_data}).subscribe(
                async (response: any) => {
                  await this.authservice.dismissLoader();
                if(response!=null)
                  {
                    if(response.result_cd=='S')
                      {
                        //this.authservice.dismissLoader();
                        this.authservice.showToast(response.result_txt, 'success');
                        this.router.navigate(['/newworkorder/nowoviewworkorder'], {
                            queryParams: { data: JSON.stringify(response.wo_nbr) },
                          });
                      }
                      else
                      {
                       //await this.authservice.dismissLoader();
                        this.authservice.showToast(response.result_txt, 'warning');
                      }
                  }
                  else
                  {
                    //await this.authservice.dismissLoader();
                    this.authservice.showToast(response.result_txt, 'warning');
                    
                  }
                },
                async (error) => {
                  await this.authservice.dismissLoader();
                }
              );
      }
  }
async presentToast(message: string) {
  const toast = await this.toastController.create({
    message,
    duration: 2000,
    color: 'danger',
    position: 'middle',
  });
  toast.present();
}
}
