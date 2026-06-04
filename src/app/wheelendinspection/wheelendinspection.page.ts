import { Component, OnInit } from '@angular/core';
import { FormGroup,FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { WheelendInspectionStateService } from './wheelendinspection-state.service';
import{PendingInspectionsComponent} from './pending-inspections/pending-inspections.component';
@Component({
  selector: 'app-wheelendinspection',
  templateUrl: './wheelendinspection.page.html',
  styleUrls: ['./wheelendinspection.page.scss'],
})
export class WheelendinspectionPage implements OnInit {

basicInspection: boolean = false;
detailedInspection: boolean = false;
chassisNumber:any;
// display-only values
equipmentSize: string = '';
tireSizeCode: string = '';
tireTypeCode: string = '';

// control visibility
showTireDetails: boolean = false;

  equipmentDetails: any = null;
  equipmentId: string = '';
  userdtl: any;
  pending_div: boolean;
  open_div: boolean;

  constructor(private authservice: AuthService, private router: Router, 
    private stateService: WheelendInspectionStateService
  ) {
        this.init();
        this.stateService.clear();
   }

  ngOnInit() {
    this.init();
    this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
    // Restore saved state (if any) when returning from details
    const st = this.stateService.getState();
    if (st) {
      this.equipmentDetails = st.equipmentDetails ?? this.equipmentDetails;
      this.equipmentId = st.equipmentId ?? this.equipmentId;
      this.chassisNumber = st.chassisNumber ?? this.chassisNumber;
      this.basicInspection = st.basicInspection ?? this.basicInspection;
      this.detailedInspection = st.detailedInspection ?? this.detailedInspection;
      this.equipmentSize = st.equipmentSize ?? this.equipmentSize;
      this.tireSizeCode = st.tireSizeCode ?? this.tireSizeCode;
      this.tireTypeCode = st.tireTypeCode ?? this.tireTypeCode;
    }
  }

  ionViewWillEnter() {
    this.basicInspection = false;
    this.detailedInspection = false;
    this.chassisNumber='';
    this.open_div = true;
    this.pending_div = false;
   // debugger;
    // Refresh state when the view becomes active (so updates from details are reflected immediately)
    
    const st = this.stateService.getState();
    if (st) {
      this.equipmentDetails = st.equipmentDetails ?? this.equipmentDetails;
      this.equipmentId = st.equipmentId ?? this.equipmentId;
      this.chassisNumber = st.chassisNumber ?? this.chassisNumber;
      this.basicInspection = st.basicInspection ?? this.basicInspection;
      this.detailedInspection = st.detailedInspection ?? this.detailedInspection;
      this.equipmentSize = st.equipmentSize ?? this.equipmentSize;
      this.tireSizeCode = st.tireSizeCode ?? this.tireSizeCode;
      this.tireTypeCode = st.tireTypeCode ?? this.tireTypeCode;
    }
  }
  init() {
  this.basicInspection = false;
  this.detailedInspection = false;
  this.chassisNumber='';
  }
 changeLayout(layout: string) { 
    if (layout === 'O') {
      this.open_div = true;
      this.pending_div = false;
    } else if (layout === 'P') {
      this.open_div = false;
      this.pending_div = true;
    }
  }

selectSingleOption(type: string, checked: boolean) {
  if (type === 'basic') {
    this.basicInspection = checked;
    if (checked) {
      this.detailedInspection = false;
    }
  } else {
    this.detailedInspection = checked;
    if (checked) {
      this.basicInspection = false;
    }
  }
}
submit(){
    
 if(!this.basicInspection && !this.detailedInspection){
   this.authservice.showToast('Please select an inspection type', 'warning');
    
   return;
 }
 if(!this.chassisNumber || this.chassisNumber.trim() === ''){
   this.authservice.showToast('Please enter the chassis number', 'warning');
 
   return;
 }
  this.authservice.simpleLoader();

  this.authservice.selectdata('pri_get_equipment_details', {input_arr:[{equipment_id: this.chassisNumber.toUpperCase().trim(),user_id:this.userdtl[0]['User Id']}]}).subscribe(
      (response: any) => {
        
          this.authservice.dismissLoader();
       
        if (response.result_cd == 'S') 
        {
         
          this.equipmentSize = response.eq_out_data[0]['Equipment Size'];
          this.tireSizeCode = response.eq_out_data[0]['Tire Size Code'];
          this.tireTypeCode = response.eq_out_data[0]['Tire Type Code'];
          // store details for navigation and persist in state so it's available after returning
          this.equipmentDetails = response.eq_out_data[0];
          this.equipmentId = this.chassisNumber ? this.chassisNumber.toUpperCase().trim() : '';

          // persist state (do not persist createdDate)
          this.stateService.setState({
            equipmentDetails: this.equipmentDetails,
            equipmentId: this.equipmentId,
            chassisNumber: this.chassisNumber,
            basicInspection: this.basicInspection,
            detailedInspection: this.detailedInspection,
            equipmentSize: this.equipmentSize,
            tireSizeCode: this.tireSizeCode,
            tireTypeCode: this.tireTypeCode,
            insp_type: this.basicInspection ? 'B' : 'D'
          });
         localStorage.removeItem('pri_basic_data');
          this.next();

        } else {
          this.authservice.dismissLoader();
          this.authservice.showToast(response.result_txt, 'warning');
        }
      },
      (error) => {
        setTimeout(() => {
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

next(){
  console.log("Next clicked");
  if(!this.equipmentDetails){
    this.authservice.showToast('Please fetch equipment details first', 'warning');
    return;
  }
  this.router.navigate(['/wheelendinspection/pending-inspections'], { state: { equipmentDetails: this.equipmentDetails, equipmentId: this.equipmentId,insp_type: this.basicInspection ? 'B' : 'D',type:'O' } });
}
onKeydown(event: KeyboardEvent): void {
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
}
