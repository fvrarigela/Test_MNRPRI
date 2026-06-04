import { formatDate } from '@angular/common';
import { Component, OnInit, ViewChild,ChangeDetectorRef  } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IonDatetime, NavController,ModalController } from '@ionic/angular';
import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';
import { format, parseISO } from 'date-fns';
import { AuthService } from '../auth.service';
import { ChangepostatusComponent } from '../changepostatus/changepostatus.component';
import { NowochangepostatusComponent } from '../newworkorder/nowochangepostatus/nowochangepostatus.component';

@Component({
  selector: 'app-completepri',
  templateUrl: './completepri.page.html',
  styleUrls: ['./completepri.page.scss'],
})
export class CompletepriPage implements OnInit {
  @ViewChild(IonDatetime) comfromdateTime: IonDatetime;
  @ViewChild(IonDatetime) comtodateTime: IonDatetime;
  rows:any = [];
  WorkorderLineItemsData=[];
  vendorcodedata=[];
  completepri_form: FormGroup;
  display_from_date:any;
  display_to_date:any;
  vendor_filter=[];
  ColumnMode = ColumnMode;
  isDrp_Dwn_Enable: boolean;
  fromdateSelectValue:any;
  todateSelectValue:any;
  mindate: String = new Date().toISOString();
  userdtl:any;
  modelData: any;
  page_from: string;
  
 
  constructor(private fb: FormBuilder,private authservice: AuthService,private router: Router, 
    public navCtrl: NavController,public modalController: ModalController,private cdr: ChangeDetectorRef,
  private route: ActivatedRoute) {
    
   }

  ngOnInit() 
  {
    this.int();
    this.page_from='';
   // this.search_type("VD");
       this.route.queryParams.subscribe((params:any) => {
      if (params && params['page_from'] === 'nowo') {
       this.page_from= 'nowo';
      }
    });
   
  }

  int(){
    this.completepri_form = this.fb.group({
      
       from_date:new FormControl(''),
       to_date:new FormControl(''),
       vendor:new FormControl(''),

    });
   }

   
  ionViewWillEnter()
  {
   //this.int();
   this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
   this.rows = [];
   var date =new Date();
   date.setDate(date.getDate() - 5);
   this.fromdateSelectValue=date.toISOString();
 //  ----form date-----
   this.display_from_date = format(new Date(this.fromdateSelectValue), 'MM-dd-yyyy');
   this.completepri_form.get('from_date').setValue(this.display_from_date);

   //  -----todate-----
   this.todateSelectValue = new Date().toISOString();
   this.display_to_date = format(new Date( this.todateSelectValue), 'MM-dd-yyyy');
   this.completepri_form.get('to_date').setValue(this.display_to_date);
   if(this.page_from=='nowo' || this.page_from=='yeswo')
   {
    this.get_complete_pris(this.completepri_form);
   }
  }

  search_type(val)
  {
    var object=
      {
        "search_type":val,
      }
   
    this.authservice.selectdata('pri_repair_history_search_type', object).subscribe(
        (resp: any) => 
        { 
            this.vendorcodedata =[];
            this.vendorcodedata = resp[0].search_data;
        },
        (error) => {
        
        }
      );
  }

  todate_cancel(){
    this.comtodateTime.cancel(true);
  }

  todate_select(event:any){
    this.comtodateTime.confirm(true);
  }

  fromdate_cancel(){
   
    this.comfromdateTime.cancel(true);
  }

  fromdate_select(event:any){
   
    this.comfromdateTime.confirm(true);
  }

  changetodate(value) 
  {
    this.todateSelectValue=value;
    this.display_to_date = format(new Date(value), 'MM-dd-yyyy');
    this.completepri_form.get('to_date').setValue(this.display_to_date);
  }
  changefromdate(value) 
  {
    this.fromdateSelectValue=value;
    this.display_from_date = format(new Date(value), 'MM-dd-yyyy');
    this.completepri_form.get('from_date').setValue(this.display_from_date);
   
  }

  getfiltervendor(val)
  {
    var vendor_val = val.target.value;
    
   if(vendor_val.length==0)
   {
    this.isDrp_Dwn_Enable = false;
    this.vendor_filter=[];

   }
   else
   {
    const temp = this.vendorcodedata.filter((vendor:any) => {
      return vendor['Result Name'].toLowerCase().indexOf(vendor_val.toLowerCase()) == 0;
    });
   
    this.vendor_filter=temp;
    // console.log(this.selecttype_filter.length);
    // this.isbuttonDisable=false;
       if (this.vendor_filter.length !== 0) 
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
     this.completepri_form.get('vendor')?.setValue(item['Result Name']);
     this.isDrp_Dwn_Enable = false;
   }

   get_complete_pris(obj){
    // console.log(obj);
    this.authservice.simpleLoader();
  
        var object =
        {
          "vendor_id":(obj.value.vendor).split('-')[0].trim(),
          "fromdate":obj.value.from_date,
          "todate":obj.value.to_date,
          "user_id":this.userdtl[0]['User Id']
          
        }
   

        this.authservice.selectdata('pri_get_completed_pris', object).subscribe(
            (resp: any) => { 
             
              // this.rows=[];
              // this.rows = resp[0]['pri_data'];
              if(resp[0]['pri_data']==null)
              {
                this.rows=[];
              }
              else
              {
                this.rows = [...resp[0]['pri_data']];
              }
              this.cdr.detectChanges(); // Force UI update
              setTimeout(() => {
                this.authservice.dismissLoader();
              }, 500);
              
             
            },
            (error) => {
             
                this.authservice.dismissLoader();
             
            }
          );
  }

  viewcompleteWorkOrderpage(val:any, row_data:any)
  {
    if(row_data['PRI Type']=='NOWO')
    {
      this.router.navigate(['/newworkorder/nowocompleteviewworkorder'], {
        queryParams: { data: JSON.stringify(val),wo_data: JSON.stringify(row_data) },
      });
    }
    else{
     this.router.navigate(['/completeviewworkorder'], {
       queryParams: { data: JSON.stringify(val) },
     });
    }
  }
  

  viewPdf(val)
  {
    console.log(val);
    window.open(this.authservice.pdfurl+val) ;

  }

 async  onCheckboxChange(row: any) {
   if(row['PRI Type']=='NOWO')
   {
      const modal = await this.modalController.create({
            component: NowochangepostatusComponent,
            componentProps: {'rowdata': row },
            cssClass: 'custom-modal',
      
          });
          modal.onDidDismiss().then((modelData) => {
            if (modelData !== null) {
              this.modelData = modelData.data;
              console.log('Modal Data : ' + modelData.data);
              this.get_complete_pris(this.completepri_form);
              
            }
          });
          return await modal.present();
    
   }
   else
   {
      //alert(`Selected: ${row.Vendor}`);
      const modal = await this.modalController.create({
            component: ChangepostatusComponent,
            componentProps: {'rowdata': row },
            cssClass: 'custom-modal',
      
          });
          modal.onDidDismiss().then((modelData) => {
            if (modelData !== null) {
              this.modelData = modelData.data;
              console.log('Modal Data : ' + modelData.data);
              this.get_complete_pris(this.completepri_form);
              
            }
          });
          return await modal.present();
   }
  
  }
 
}
