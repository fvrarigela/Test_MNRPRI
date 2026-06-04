import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController, NavController,LoadingController } from '@ionic/angular';
import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';
import { from } from 'rxjs';
import { AuthService } from '../auth.service';
import { ViewworkorderPage } from '../viewworkorder/viewworkorder.page'
import { TranslateService } from '@ngx-translate/core';
import { OcrService } from '../services/ocr.service';
import {NewworkorderComponent} from '../newworkorder/newworkorder/newworkorder.component';
import { NowoviewComponent } from '../newworkorder/nowoview/nowoview.component';
@Component({
  selector: 'app-searchwo',
  templateUrl: './searchwo.page.html',
  styleUrls: ['./searchwo.page.scss'],
})
export class SearchwoPage implements OnInit {
  rows = [];
  temp = [];
  searchwo_form: FormGroup;
  workorder_data:any=[];
  isDrp_Dwn_Enable: boolean;
  selecttype_filter:any=[];
  filter_date_type:any;
  search_type:any;
  days_type:any;
  ColumnMode = ColumnMode;
  modelData:any;
  chassis_array:any;
 output = '';
 
  @ViewChild(DatatableComponent) myFilterTable: DatatableComponent;
  @ViewChild('searchinput') searchinput ;
  count: number;
  scanButtonHidden: boolean;
  equipmentDetails: any;
  userdtl: any;
  // setfocus_val: boolean=true;

   constructor(private authservice: AuthService,public modalController: ModalController,
    private router: Router, public navCtrl: NavController,private route: ActivatedRoute,
    public translate: TranslateService,private ocr: OcrService,private loadingCtrl: LoadingController) { }

  ngOnInit() 
  {
    this.int();
    // this.OnChangeSearchBy('');
  }

  int()
  {
    this.searchwo_form = new FormGroup({
      select_type :  new FormControl(''),
       work_order :  new FormControl('', [Validators.required]),
             days :  new FormControl(''),
     });
  }

  ionViewWillEnter() {
    //this.int();
    // this.setfocus_val=true;
    this.userdtl = JSON.parse(localStorage.getItem('userlogin')?? '{}');
    this.scanButtonHidden=false;
    this.rows = [];
    this.temp = [];
    this.isDrp_Dwn_Enable = false;
    this.filter_date_type='RD';
    this.days_type=this.translate.instant("repairdays");
    this.searchwo_form.get('days')?.setValue('90');
    this.searchinput.setFocus();
    this.count=1;
    this.route.queryParams.subscribe((params) => {
      console.log(params);
     
        if (params && params['data']) 
        {
           
          if(params['page_from'] && params['page_from']=='chassisnearme')
          {
            this.searchwo_form.get('select_type')?.setValue('CH');
            this.searchwo_form.get('days')?.setValue('90');
            this.searchwo_form.get('work_order')?.setValue(params['data']);
            this.GetSearchRepairHistory(this.searchwo_form);
          }
          else
          {
               this.chassis_array= JSON.parse(params['data']);
                this.searchwo_form.get('select_type')?.setValue(this.chassis_array?.select_type);
                // console.log(this.chassis_array);
              setTimeout(() => {
                this.searchwo_form.patchValue({
                  // select_type: this.chassis_array?.select_type,
                  days: this.chassis_array?.days,
                  work_order: (this.chassis_array?.work_order || '').toUpperCase()
                });
            
                
                // this.searchwo_form.get('select_type').setValue(this.chassis_array?.select_type);
                // this.searchwo_form.get('days').setValue(this.chassis_array?.days);
                // this.searchwo_form.get('work_order').setValue((this.chassis_array?.work_order).toUpperCase());
              
              
                // this.OnChangeSearchBy('');
                if((this.chassis_array?.work_order).toUpperCase()!='')
                {
                  this.GetSearchRepairHistory(this.searchwo_form);
                }
                else
                this.rows=[];
                }, 2000);
           }
         }
        else
        {
          this.searchwo_form.get('select_type')?.setValue('CH');
        }
    });

    
    this.setLableForselecttype();
    this.radioGroupChange('RD')
    // this.workorder();
  }

  setLableForselecttype()
  {
     if( this.searchwo_form.get('select_type')?.value=='CH')
     {
      this.search_type= this.translate.instant("enterchassisnumber");
      
     }
     else if(this.searchwo_form.get('select_type')?.value=='VD')
     {
      this.search_type="Search with Vendor"
     }
     else if(this.searchwo_form.get('select_type')?.value=='LM')
     {
      this.search_type="Search with Landmark"
     }
     else if(this.searchwo_form.get('select_type')?.value=='IL')
     {
      this.search_type="Search with IN Gate Location"
     }

  }

  // fetch(cb) {
  //   const req = new XMLHttpRequest();
  //   req.open('GET', `http://swimlane.github.io/ngx-datatable/assets/data/company.json`);

  //   req.onload = () => {
  //     const data = JSON.parse(req.response);
  //     cb(data);
  //   };

  //   req.send();
  // }

  filterdata(obj)
  {
   this.GetSearchRepairHistory(obj);
  }

  GetSearchRepairHistory(obj)
  {
      if(this.count==1)
        this.authservice.simpleLoader();
      
       var object=
        {
            "filter_date_type":this.filter_date_type,
            "days":obj.value.days,
            "filter_type":obj.value.select_type,
            "filter_data":  (obj.value.select_type == 'VD') ? (obj.value.work_order).split('-')[0].trim():(obj.value.work_order),
        }
        this.count=2;


      this.authservice.selectdata('pri_get_wo_reapir_history', object).subscribe(
        (resp: any) => { 
          // console.log(resp[0]['result_cd']);
          this.authservice.dismissLoader();
          if(resp[0]['result_cd']=='E')
          {
            
               
             this.rows=[];

            this.searchwo_form.get('work_order')?.setValue('');
            // if((this.chassis_array?.work_order).toUpperCase()!='' || (this.chassis_array?.work_order).toUpperCase()!=undefined)
            //  this.searchwo_form.get('work_order').setValue((this.chassis_array?.work_order).toUpperCase());
            this.authservice.showToast(resp[0].result_txt,"warning");
            this.searchinput.setFocus();
          }
          else
          {
              this.rows=resp[0].history_data;
              this.temp=this.rows;
             
          }
        
        },
        (error) => {
        
            this.authservice.dismissLoader();
         
        }
      );
  }

  // updateFilter(event) {
  //   const val = event.target.value.toLowerCase();

  //   // filter our data
  //   const temp = this.temp.filter(function (d) {
  //     return d['WO Number'].toLowerCase().indexOf(val) !== -1 || !val;
  //   });

  //   // update the rows
  //   this.rows = temp;
  //   // Whenever the filter changes, always go back to the first page
  //   this.myFilterTable.offset = 0;
  // }

  getfilterworkdata(val)
  {
   
    if(this.searchwo_form.get('select_type')?.value != 'CH')
    {
        var load_value = val.target.value;
        if(load_value.length==0)
        {
          this.isDrp_Dwn_Enable = false;
          this.selecttype_filter=[];
        }
        else
        {
            const temp = this.workorder_data.filter((workorder:any) => {
              return workorder['Result Code'].toLowerCase().indexOf(load_value.toLowerCase()) > -1;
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
  }
onKeydown(event: KeyboardEvent): void {

  var currentValue = this.searchwo_form.get('work_order')?.value;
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

  
    value = value
      .replace(/\s+/g, '')        
      .replace(/[^a-zA-Z0-9]/g, '') 
      .toUpperCase()              
      .slice(0, 10);              
  

  // update form without triggering loop
  this.searchwo_form.patchValue(
    { work_order: value },
    { emitEvent: false }
  );
}

  chooseItem(item:any) 
  {
     this.searchwo_form.get('work_order')?.setValue(item['Result Code']);
     this.isDrp_Dwn_Enable = false;
  }

  OnChangeSearchBy(val:any){
    this.rows=[];
    this.isDrp_Dwn_Enable = false;
    this.selecttype_filter=[];
    this.searchwo_form.get('work_order')?.setValue('');
    this.setLableForselecttype();
    if(this.searchwo_form.get('select_type')?.value != 'CH')
      {
        this.scanButtonHidden=true;
            this.authservice.simpleLoader();
            var object=
            {
              "search_type":this.searchwo_form.get('select_type')?.value,
            }
          
            this.authservice.selectdata('pri_repair_history_search_type', object).subscribe(
            (resp: any) => { 
              this.authservice.dismissLoader();
                this.workorder_data=[];
                this.workorder_data=resp[0].search_data;
                
                // Result Code
                
                
               
                // setTimeout(() => {
                  // console.log(this.setfocus_val);
                
                    this.searchinput.setFocus(); 
                 
                  
                // }, 1000);
            },
            (error) => 
            {
                  this.authservice.dismissLoader();
                
            }
          )

      }
      else
      {
        this.scanButtonHidden=false;
        setTimeout(() => {
          this.searchinput.setFocus(); 
        }, 1000);
      }
     
  }

  radioGroupChange(val:any) {

   if(val=='IV')
    {
        this.days_type= this.translate.instant("invoicedays");
        this.filter_date_type=val;
    }
    else
    {
        this.days_type=this.translate.instant("repairdays");
        this.filter_date_type=val;
    }
   
  }
  
  viewworkorderpage(val:any,row_data:any)
  {
  
    console.log(this.searchwo_form.value);
      this.router.navigate(['/viewworkorder'], {
        queryParams: { data: JSON.stringify(val),formdata:JSON.stringify(this.searchwo_form.value),wo_data: JSON.stringify(row_data) },
      });
    
  } 

  // async viewworkorderpage(val) {
    
  //    const modal = await this.modalController.create({
  //     component: ViewworkorderPage,
  //     componentProps: {'workorderno': val },
  //     cssClass: 'custom-modal',

  //   });
  //   modal.onDidDismiss().then((modelData) => {
  //     if (modelData !== null) {
  //       this.modelData = modelData.data;
  //       console.log('Modal Data : ' + modelData.data);
        
  //     }
  //   });
  //   return await modal.present();
  // }

  
    // setTimeout(() => {
    //   this.authservice.dismissLoader();
    //   this.authservice.simpleLoader();
    // }, 1000);

    onSort(event:any) 
    {
          // event was triggered, start sort sequence
          // console.log('Sort Event', event);
          this.authservice.simpleLoader();
          // emulate a server request with a timeout
          setTimeout(() => {
          const rows = [...this.rows];
          // this is only for demo purposes, normally
          // your server would return the result for
          // you and you would just set the rows prop
          const sort = event.sorts[0];
          rows.sort((a, b) => {
          return a[sort.prop].localeCompare(b[sort.prop]) * (sort.dir === 'desc' ? -1 : 1);
          });
          
            this.rows = rows;
            this.authservice.simpleLoader();
          }, 1000);
      }
      backbutton()
      {
        this.router.navigate(['/tabsModule/tabs/home'], {
          queryParams: { data:'' },
        });
      }
 async scanChassis() {

  const loading = await this.loadingCtrl.create({
    message: 'Scanning chassis...',
    spinner: 'crescent',
    backdropDismiss: false
  });

  await loading.present();

  try {

    const chassis = await this.ocr.scanChassis();

    await loading.dismiss();

    if (
      chassis &&
      chassis !== 'Chassis number not found' &&
      chassis !== 'No image' &&
      chassis !== 'Scan failed'
    ) {

      // ✅ Already cleaned from service, no need to reprocess
      this.searchwo_form.patchValue({
        work_order: chassis
      });

      this.getfilterworkdata({
        target: { value: chassis }
      });

    } else {
      alert('Chassis not detected. Try closer & focus');
    }

  } catch (e) {
    await loading.dismiss();
    console.log(e);
    alert('Camera scan failed');
  }
}


AddNewWorkOrder(){
  if( this.searchwo_form.get('select_type')?.value=='CH')
  {
      if(!this.searchwo_form.get('work_order')?.value || this.searchwo_form.get('work_order')?.value.trim() === ''){  
        this.authservice.showToast('Please enter the chassis number', 'warning');
        return;
      }
  }
  else
  {
      this.authservice.showToast('Only chassis numbers are allowed', 'warning');
        return;
  }
 
  this.authservice.simpleLoader();

  this.authservice.selectdata('pri_get_equipment_details', {input_arr:[{equipment_id: this.searchwo_form.get('work_order')?.value.toUpperCase().trim(),user_id:this.userdtl[0]['User Id'],action:'NOWO'}]}).subscribe(
      (response: any) => {
        
          this.authservice.dismissLoader();
       
        if (response.result_cd == 'S') 
        {
         
          this.equipmentDetails = response.eq_out_data[0];
          this.router.navigate(['/tabsModule/tabs/newworkorder'],{
          queryParams: { data:JSON.stringify(this.equipmentDetails),equipment_id:JSON.stringify(this.searchwo_form.get('work_order')?.value.toUpperCase().trim()) },
        });
         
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

}
