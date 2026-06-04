import { Component, OnInit,ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { WheelendInspectionStateService } from '../wheelendinspection-state.service';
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
  selector: 'app-wheelendinspectiondetails',
  templateUrl: './wheelendinspectiondetails.component.html',
  styleUrls: ['./wheelendinspectiondetails.component.scss'],
})
export class WheelendinspectiondetailsComponent implements OnInit {
  [x: string]: any;
 @ViewChild(IonDatetime) createdTime: IonDatetime;
  equipmentDetails: any = null;
  chassisNumber:any;
  equipmentSize: string = '';
  tireTypeCode: any;
  tireSizeCode: any;
  createdDate: any;
  createdSelectValue: any;
  display_to_date: string;
  userdtl: any;
  wheelinspection_form:FormGroup;
  display_from_date: string;
  chassis_data: any;
  isCreatedModalOpen = false;
  vendors:any[] = [];
  filteredVendors:any = [];
  filteredvendorlocations: any[];
  vendorlocations: any;
  geoAddress: string;
  geoLatitude: number;
  geoLongitude: number;
   reverseOptions: ReverseOptions = {
    useLocale: true,
    maxResults: 5,
    latitude: 0,
    longitude: 0,
  };
  wo_data: any;
  wheelpositionarr: any;
  filteredWheelposition: any[];
  greaseConditionArr: any;
  filteredGreaseCondition: any[];
  isDrp_Dwn_Enable: boolean = false;
  selecttype_filter: any[] = [];
  basic_data:any=[];
  data_saved_flg:boolean=true;
  constructor(private router: Router, private stateService: WheelendInspectionStateService, 
    private modalCtrl: ModalController,
    private fb: FormBuilder,private authservice: AuthService, private toastController: ToastController) { }

  ngOnInit() {
    this.intform();
    this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
    this.getVendor();
    this.getGeolocation();
    this.wheelposition();
    // this.greaseCondition();
  }

   ionViewWillEnter()
    {
            
            // try to read navigation state (works on navigation); fall back to history.state
            const nav = this.router.getCurrentNavigation();
            this.chassis_data = nav?.extras?.state ?? (history.state || {});
            this.equipmentDetails = this.chassis_data['equipmentDetails'] ?? null;
            this.type=this.chassis_data['type'] ?? 'O';
            console.log(this.chassis_data);
            // always set createdDate to current device date/time (do NOT inherit from previous page)
            this.createdDate = new Date().toISOString();
            this.createdSelectValue = this.createdDate;
            this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
            this.createdDate=new Date().toISOString();
        //  ----current date-----
            this.display_from_date = format(new Date(this.createdDate), 'MM/dd/yyyy HH:mm:ss');
            this.wheelinspection_form.get('current_date').setValue(this.type=='O' ? this.display_from_date : this.equipmentDetails['Inspection Date'] ?? '');
            this.wheelinspection_form.get('address').setValue(this.type=='P' ? this.equipmentDetails['Address'] ?? '':'');
            this.wheelinspection_form.get('grease').setValue(this.type=='P' ? this.equipmentDetails['Grease']:null);
            this.wheelinspection_form.get('chassisNumber').setValue(this.chassis_data.equipmentId ?? '');
            this.wheelinspection_form.get('equipmentSize').setValue(this.equipmentDetails['Equipment Size'] ?? '');
            this.wheelinspection_form.get('tireSizeCode').setValue(this.equipmentDetails['Tire Size Code'] ?? '');
            this.wheelinspection_form.get('tireTypeCode').setValue(this.equipmentDetails['Tire Type Code'] ?? '');
    }
    
    intform(){
      this.wheelinspection_form = this.fb.group({
         chassisNumber:new FormControl('', [Validators.required]),
         equipmentSize:new FormControl('', [Validators.required]),
         tireSizeCode:new FormControl('', [Validators.required]),
         tireTypeCode:new FormControl('', [Validators.required]),
         current_date:new FormControl(null, [Validators.required, this.requiredObject]),
         vendor:new FormControl(null, [Validators.required, this.requiredObject]),
         vendorLocation:new FormControl(null, [Validators.required, this.requiredObject]),
         address:new FormControl('', [Validators.required]),
         woSearch:new FormControl(''),
         wheelposition:new FormControl(null, [Validators.required, this.requiredSelectable]),
         grease:new FormControl(null, [Validators.required, this.requiredSelectable])
      });
     }
requiredObject(control: AbstractControl) {
  return control.value && Object.keys(control.value).length > 0
    ? null
    : { required: true };
}
requiredSelectable(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (!value) {
    return { required: true };
  }
  if (typeof value === 'object' && !value.Code) {
    return { required: true };
  }

  return null; 
}
  backbutton(){
    // Persist any relevant inspection context (but do NOT persist createdDate)
    const prev = this.stateService.getState() ?? {};
    this.stateService.setState({
      ...prev,
      equipmentDetails: prev.equipmentDetails ?? this.equipmentDetails,
      equipmentId: prev.equipmentId ?? this.chassisNumber
    });

    // Always navigate back to the main wheelendinspection page
    this.router.navigate(['/wheelendinspection']);
  }

  openCreatedModal() {
  this.isCreatedModalOpen = true;
}

changeCreatedDatetime(event: any) {
  this.createdSelectValue = event.detail.value;
  console.log('Calendar:', this.createdSelectValue);
}

async created_select() {
  const formatted = format(
    new Date(this.createdSelectValue),
    'MM/dd/yyyy HH:mm:ss'
  );

  this.wheelinspection_form
    .get('current_date')
    ?.setValue(formatted);

  this.isCreatedModalOpen = false;

  console.log('Final selected:', formatted);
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
  this.getWorkordernumbers();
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
            this.wheelinspection_form.patchValue({
                vendor: this.type=='O' ? this.vendors[0] : this.vendors.find(v => v.Code === this.equipmentDetails['Vendor'])
              });
              if(this.type!='O')
              {
                  this.getVendorLocation();
                  this.getWorkordernumbers();
             }
        }
      },
      (error) => {
        
      }
    );
}
getVendorLocation()
{
      this.authservice.simpleLoader();
     this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', {input_arr:[{'action': 'location',vendor:this.wheelinspection_form.get('vendor').value.Code.toUpperCase().trim()}]}).subscribe(
      (response: any) => {
         this.authservice.dismissLoader();
       if(response && response?.search_data.length>0)
        {
            this.vendorlocations=response.search_data;
            this.vendorlocations.unshift({Code:'',Name:'Select',gps_location_txt:''});
            this.filteredvendorlocations = [...this.vendorlocations];
            this.wheelinspection_form.patchValue({
                vendorLocation: this.type=='O' ? this.vendorlocations[0] : this.vendorlocations.find(v => v.Code === this.equipmentDetails['Location'])
              });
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
getGeoencoder(latitude, longitude) {
    this.reverseOptions.latitude = latitude;
    this.reverseOptions.longitude = longitude;
    NativeGeocoder.reverseGeocode(this.reverseOptions)
      .then((result) => {
        this.geoAddress = this.generateAddress(result.addresses[0]);
        
        // console.log(this.geoAddress);
        this.wheelinspection_form.get('address').setValue(this.type=='O' ? this.geoAddress : this.equipmentDetails['Address'] ?? '');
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
  getLocationAddress(event:any)
  {
   
    if(Capacitor.getPlatform() ==='web')
    {
      this.wheelinspection_form.get('address').setValue('');
    }
    console.log('Selected vendor location:', event.value);
    if((event.value.gps_location_txt !='' && event.value.gps_location_txt !=null &&Capacitor.getPlatform() === 'web')
      ||this.wheelinspection_form.get('address').value==='')
      {
         this.wheelinspection_form.get('address').setValue(event.value.gps_location_txt);  
      }
      
  }

  getWorkordernumbers()
  {
       // this.authservice.simpleLoader();
      this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', 
        {input_arr:[{'action': 'wonumbers',
                      vendor:this.wheelinspection_form.get('vendor').value.Code.toUpperCase().trim(),
                      // vendorLocation:this.wheelinspection_form.get('vendorLocation').value.Code.toUpperCase().trim(),
                      equipment_id:this.wheelinspection_form.get('chassisNumber').value,
                    }
                      ]}).subscribe(
        (response: any) => {
          //this.authservice.dismissLoader();
        if(response?.search_data!=null)
         { 
            if(response && response?.search_data.length>0)
              {
                  this.wo_data=response.search_data;
                  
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
  wheelposition()
  {
      
      this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', {input_arr:[{'action': 'wheel_position'}]}).subscribe(
        (response: any) => {
          if(response?.search_data!=null)
          {
            if(response && response?.search_data.length>0)
              {
                
                  this.wheelpositionarr=response.search_data;
                  this.wheelpositionarr.unshift({Code:'',Name:'Select'});
                  this.filteredWheelposition = [...this.wheelpositionarr];
                  this.wheelinspection_form.patchValue({
                      wheelposition: this.type=='O' ? this.wheelpositionarr[0] : this.wheelpositionarr.find(v => v.Code === this.equipmentDetails['Wheel Position'])
                    });
              }
          }
        },
        (error) => {
          
        }
      );
  }

  greaseCondition()
  {
      
      this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', {input_arr:[{'action': 'grease_condition'}]}).subscribe(
        (response: any) => {
          if(response?.search_data!=null)
          {
            if(response && response?.search_data.length>0)
              {
                
                  this.greaseConditionArr=response.search_data;
                  this.greaseConditionArr.unshift({Code:'',Name:'Select'});
                  this.filteredGreaseCondition = [...this.greaseConditionArr];
                  this.wheelinspection_form.patchValue({
                      grease: this.greaseConditionArr[0]
                    });
              }
          }
        },
        (error) => {
          
        }
      );
  }

  exit()
  {
      // this.router.navigate(['/tabsModule/tabs/home']); 
       // Always navigate back to the main wheelendinspection page
    this.router.navigate(['/wheelendinspection']);
  }
  next()
  {
   // this.authservice.simpleLoader();
     if (!this.validateForm()) 
      {
       // this.authservice.dismissLoader();
        return; // stop execution
      }
      else
      {
         
            this.basic_data=[];
            this.basic_data=[{
              equipment_id:this.wheelinspection_form.get('chassisNumber').value,
              equipmentSize:this.wheelinspection_form.get('equipmentSize').value,
              tireSizeCode:this.wheelinspection_form.get('tireSizeCode').value, 
              tireTypeCode:this.wheelinspection_form.get('tireTypeCode').value,
              inspection_date:this.wheelinspection_form.get('current_date').value,
              vendorCode:this.wheelinspection_form.get('vendor').value.Code,  
              vendorLocationCode:this.wheelinspection_form.get('vendorLocation').value.Code,
              address:this.wheelinspection_form.get('address').value,
              workOrderNumber:this.wheelinspection_form.get('woSearch').value,
              wheelPositionCode:this.wheelinspection_form.get('wheelposition').value.Code,
              greaseConditionCode:this.wheelinspection_form.get('grease').value,
              insp_type: this.chassis_data.insp_type,
              user_id:this.userdtl[0]['User Id'],
              status_code:'P',
              action:this.type=='O' ?'insert': 'update',
              gkey:this.type=='O' ? 0:this.equipmentDetails['Gkey']
            }];
            console.log(this.basic_data);
            this.authservice.simpleLoader();
            this.authservice.selectdata('pri_wheel_end_insp_basic_data', {input_arr: this.basic_data}).subscribe(
              (response: any) => {
              if(response!=null)
                {
                   this.authservice.dismissLoader();
                   if(response.result_cd=='S')
                   {
                    this.authservice.dismissLoader();
                       if(this.type=='O')
                        this.basic_data[0].gkey=response.gkey;
                        this.authservice.showToast(response.result_txt, 'success');
                        if(this.chassis_data.insp_type=='B')
                        {
                        this.router.navigate(['/wheelendinspection/basic-questions'], {
                            state: {
                              basic_data: this.basic_data,
                              lastUpdated: new Date(),
                              dataSaved: this.data_saved_flg
                            }
                          });
                        }
                        else if(this.chassis_data.insp_type=='D')
                        {
                          this.router.navigate(['/wheelendinspection/details-questions'], {
                            state: {
                              basic_data: this.basic_data,
                              lastUpdated: new Date(),
                              dataSaved: this.data_saved_flg
                            }
                          });
                        }
                    }
                    else
                    {
                      this.authservice.dismissLoader();
                      this.authservice.showToast(response.result_txt, 'warning');
                    }
                }
                else
                {
                  this.authservice.dismissLoader();
                  this.authservice.showToast('Error saving data', 'warning');
                }
              },
              (error) => {
                 this.authservice.dismissLoader();
              }
            );

           
      }

  }
  save()
  { 
    
    if (!this.validateForm()) 
      {
        //this.authservice.dismissLoader();
        return; // stop execution
         
      }
      else
      {
            this.basic_data=[];
            this.basic_data=[{
              equipment_id:this.wheelinspection_form.get('chassisNumber').value,
              equipmentSize:this.wheelinspection_form.get('equipmentSize').value,
              tireSizeCode:this.wheelinspection_form.get('tireSizeCode').value, 
              tireTypeCode:this.wheelinspection_form.get('tireTypeCode').value,
              inspection_date:this.wheelinspection_form.get('current_date').value,
              vendorCode:this.wheelinspection_form.get('vendor').value.Code,  
              vendorLocationCode:this.wheelinspection_form.get('vendorLocation').value.Code,
              address:this.wheelinspection_form.get('address').value,
              workOrderNumber:this.wheelinspection_form.get('woSearch').value,
              wheelPositionCode:this.wheelinspection_form.get('wheelposition').value.Code,
              greaseConditionCode:this.wheelinspection_form.get('grease').value,
              insp_type: this.chassis_data.insp_type,
              user_id:this.userdtl[0]['User Id'],
              status_code:'P',
              action:this.type=='O' ?'insert': 'update',
              gkey:this.type=='O' ? 0:this.equipmentDetails['Gkey']
            }];
     
     this.authservice.simpleLoader();
     this.authservice.selectdata('pri_wheel_end_insp_basic_data', {input_arr:this.basic_data}).subscribe(
        (response: any) => {
        if(response!=null)
          {
            if(response.result_cd=='S')
              {
                 this.authservice.dismissLoader();
                 this.authservice.showToast(response.result_txt, 'success');
                 //this.router.navigate(['/tabsModule/tabs/home']); 
                 this.router.navigate(['/wheelendinspection']);
              }
              else
              {
                this.authservice.dismissLoader();
                this.authservice.showToast(response.result_txt, 'warning');
              }
          }
          else
          {
            this.authservice.dismissLoader();
            this.authservice.showToast(response.result_txt, 'warning');
             //this.router.navigate(['/tabsModule/tabs/home']); 
             this.router.navigate(['/wheelendinspection']);
          }
        },
        (error) => {
          this.authservice.dismissLoader();
        }
      );
    }
  }
 

  validateForm(): boolean {
  if (this.wheelinspection_form.invalid) {
    // Mark all fields as touched to show errors
    this.wheelinspection_form.markAllAsTouched();

    // Optional: show toast or alert
    this.presentToast('Please fill all mandatory fields');

    return false;
  }
  return true;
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

 @ViewChild('searchinput') searchinput ;
getfilterworkdata(val)
  {
  
        var load_value = val.target.value;
        if(load_value.length==0)
        {
          this.isDrp_Dwn_Enable = false;
          this.selecttype_filter=[];
        }
        else
        {
            const temp = this.wo_data.filter((workorder:any) => {
              return (workorder['WO'].toLowerCase().indexOf(load_value.toLowerCase()) > -1
              || workorder['Invoice'].toLowerCase().indexOf(load_value.toLowerCase()) > -1);
            });
        
            this.selecttype_filter=temp;
        
              if (this.selecttype_filter.length !== 0) 
              {
                this.isDrp_Dwn_Enable = true;
              } 
              else 
              {
                this.isDrp_Dwn_Enable = false;
              }
         }
    
  }

   chooseItem(item) 
  {
     this.wheelinspection_form.get('woSearch').setValue(item['WO']);
     this.isDrp_Dwn_Enable = false;
  }

 selectYesNo(controlName: string, value: boolean) {
  this.wheelinspection_form.get(controlName)?.setValue(value);
  this.wheelinspection_form.get(controlName)?.markAsTouched();
}
}