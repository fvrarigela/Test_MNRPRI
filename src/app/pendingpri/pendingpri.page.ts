import { formatDate } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonDatetime, NavController } from '@ionic/angular';
import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';
import { format, parseISO } from 'date-fns';
import isValid from 'date-fns/esm/isValid';
import { AuthService } from '../auth.service';
import {NewworkorderComponent} from '../newworkorder/newworkorder/newworkorder.component';
import { NowoviewComponent } from '../newworkorder/nowoview/nowoview.component';
@Component({
  selector: 'app-pendingpri',
  templateUrl: './pendingpri.page.html',
  styleUrls: ['./pendingpri.page.scss'],
})
export class PendingpriPage implements OnInit {
  @ViewChild(IonDatetime) fromdateTime: IonDatetime;
  @ViewChild(IonDatetime) todateTime: IonDatetime;
  rows = [];
  WorkorderLineItemsData=[];
  vendorcodedata=[];
  pendingpri_form: FormGroup;
  display_from_date:any;
  display_to_date:any;
  isDrp_Dwn_Enable: boolean;
  vendor_filter=[];
  ColumnMode = ColumnMode;
  fromdateSelectValue:any;
  todateSelectValue:any;

  mindate: String = new Date().toISOString();
  userdtl:any;
  constructor(private fb: FormBuilder,private authservice: AuthService,private router: Router, public navCtrl: NavController,) {

   }

  ngOnInit() 
  {
    
    this.int();
    this.rows = [];
    this.search_type("VD");
  }

  ionViewWillEnter()
  {
   this.int();
   this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
   this.rows = [];
   var date =new Date();
   date.setDate(date.getDate() - 5);
   this.fromdateSelectValue=date.toISOString();
 //  ----form date-----
   this.display_from_date = format(new Date(this.fromdateSelectValue), 'MM-dd-yyyy');
   this.pendingpri_form.get('from_date')?.setValue(this.display_from_date);

   //  -----todate-----
   this.todateSelectValue = new Date().toISOString();
   this.display_to_date = format(new Date( this.todateSelectValue), 'MM-dd-yyyy');
   this.pendingpri_form.get('to_date')?.setValue(this.display_to_date);
  }

  int(){
    this.pendingpri_form = this.fb.group({
      
       from_date:new FormControl(''),
       to_date:new FormControl(''),
       vendor:new FormControl(''),

    });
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
    this.todateTime.cancel(true);
  }

  todate_select(){
    this.todateTime.confirm(true);
  }

  fromdate_cancel(){
   
    this.fromdateTime.cancel(true);
  }

  fromdate_select(){
   
    this.fromdateTime.confirm(true);
  }

  changetodatetime(value) 
  {
    this.todateSelectValue=value;
    this.display_to_date = format(new Date(value), 'MM-dd-yyyy');
    this.pendingpri_form.get('to_date')?.setValue(this.display_to_date);
  }
  changefromdatetime(value) 
  {
    this.fromdateSelectValue=value;
    this.display_from_date = format(new Date(value), 'MM-dd-yyyy');
    this.pendingpri_form.get('from_date')?.setValue(this.display_from_date);
   
  }
  get_pending_pris(obj){
   
    this.authservice.simpleLoader();
  
        var object =
        {
          "vendor_id":(obj.value.vendor).split('-')[0].trim(),
          "fromdate":obj.value.from_date,
          "todate":obj.value.to_date,
          "user_id":this.userdtl[0]['User Id']
        }
   

        this.authservice.selectdata('pri_get_pending_pris', object).subscribe(
            (resp: any) => { 
             
                this.authservice.dismissLoader();
             
              // this.rows=[];
              // this.rows = resp[0]['pri_data'];
              if(resp[0]['pri_data']==null)
              {
                this.rows=[];
              }
              else
              {
                this.rows=resp[0]['pri_data'];
              }
            
            
            },
            (error) => {
             
                this.authservice.dismissLoader();
             
            }
          );
  }

  viewPendingWorkOrderpage(val:any,row_data:any)
  {
    if(row_data['PRI Type']=='NOWO')
    {
      this.router.navigate(['/newworkorder/nowoviewworkorder'], {
        queryParams: { data: JSON.stringify(val),wo_data: JSON.stringify(row_data) },
      });
    }
    else{
    this.router.navigate(['/viewpendingworkorder'], {
      queryParams: { data: JSON.stringify(val) },
    });
  }
  }

  getfiltervendor(val)
  {
    var vendor_val = val.target.value;
    // console.log(vendor_val.length);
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
     this.pendingpri_form.get('vendor')?.setValue(item['Result Name']);
     this.isDrp_Dwn_Enable = false;
   }
  
}
