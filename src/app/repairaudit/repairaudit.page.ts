import { formatDate } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { IonDatetime } from '@ionic/angular';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { format, parseISO } from 'date-fns';
import { AuthService } from '../auth.service';
@Component({
  selector: 'app-repairaudit',
  templateUrl: './repairaudit.page.html',
  styleUrls: ['./repairaudit.page.scss'],
})
export class RepairauditPage implements OnInit {
  @ViewChild(IonDatetime) repairauditfromdateTime: IonDatetime;
  @ViewChild(IonDatetime) repairaudittodateTime: IonDatetime;
  current:any;
  repairaudit_form: FormGroup;
  showtoDate: boolean;
  showfromDate: boolean;
  showPicker=false;
  dateValue= format(new Date(), 'yyyy-MM-dd' ) + 'T09:00:00.000Z';
  formatedstring="";
  poolcodedata=[];
  vendorcodedata=[];
  audit_data=[];
  display_from_date:any;
  display_to_date:any;
  heading:any;
  spltype="";
  ColumnMode = ColumnMode;
  fromdateSelectValue:any;
  todateSelectValue:any;
  isDrp_Dwn_Enable: boolean;
  vendor_filter=[];
  pool_filter=[];
  ispoolDrp_Dwn_Enable=false;
  mindate: String = new Date().toISOString();
  summary_rows=[];
  details_rows=[];
  showdatatable:boolean=true;
  userdtl:any;

  constructor(private fb: FormBuilder,private authservice: AuthService) { }

  ngOnInit() {
    this.int()
    // this.settoday();
    this.search_type("PL");
    this.search_type("VD");
    
  }
  

  ionViewWillEnter() 
  {
    this.int();
    this.repairaudit_form.get('pristatus').setValue('A');
    this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
    this.heading = "Repair Audit Summary(PRI)";
    this.spltype='pri_report_repair_audit_summary';
    this.showtoDate = false;
    this.showfromDate=false;
    // this.display_to_date = format(new Date(), 'MM-dd-yyyy HH:mm:ss');
    // this.display_from_date = format(new Date(), 'MM-dd-yyyy HH:mm:ss');
    // this.repairaudit_form.get('to_date').setValue( this.display_to_date);
    // this.repairaudit_form.get('from_date').setValue(this.display_from_date);
    var date =new Date();
    date.setDate(date.getDate() - 5);
    this.fromdateSelectValue=date.toISOString();
  //  ----form date-----
    this.display_from_date = format(new Date(this.fromdateSelectValue), 'MM-dd-yyyy');
    this.repairaudit_form.get('from_date').setValue(this.display_from_date);

  //  -----todate-----
    this.todateSelectValue = new Date().toISOString();
    this.display_to_date = format(new Date( this.todateSelectValue), 'MM-dd-yyyy');
    this.repairaudit_form.get('to_date').setValue(this.display_to_date);

    // [Validators.required,]
    // let previous_month = new Date().setMonth(new Date().getMonth() - 1);
  
  }

  
  int(){
    this.repairaudit_form = this.fb.group({
       pristatus:new FormControl(),
       from_date:new FormControl(''),
       to_date:new FormControl(''),
       pool:new FormControl(''),
       vendor:new FormControl(''),

    });
   }
  //  settoday(){
  //    this.formatedstring= format(parseISO(format(new Date(), 'yyyy-MM-dd' ) + 'T09:00:00.000Z'),'HH:mm, MMM d,yyyy')
  //  }
  //  todateChange(val){
  //    console.log(val);
  //    this.dateValue=val;
  //    this.formatedstring= format(parseISO(val), 'HH:mm, MMM d,yyyy');
  //  }


   search_type(val){
    
    // this.authservice.simpleLoader();
    var object=
    {
      "search_type":val,
    }
   
 this.authservice.selectdata('pri_repair_history_search_type', object).subscribe(
    (resp: any) => 
    { 
     
      if(val=="PL")
      {
        console.log(resp);
        this.poolcodedata =[];
        this.poolcodedata = resp[0].search_data;
        // console.log(this.poolcodedata);
      }
      else
      {
        this.vendorcodedata =[];
        this.vendorcodedata = resp[0].search_data;
        // console.log(this.vendorcodedata);
      }
      // setTimeout(() => {
      //   this.authservice.dismissLoader();
      // }, 1000);
    },
    (error) => {
      // setTimeout(() => {
      //   this.authservice.dismissLoader();
      // }, 1000);
    }
  );
  }

  filterdata(obj){
  console.log(obj);
    this.authservice.simpleLoader();
   
    // this.authservice.simpleLoader();
    var object=
    {
      "status"    :obj.value.pristatus,
      "date_type" :"IV",
      "pool"      :(obj.value.pool).split('-')[0].trim(), 
      "vendor_id" :(obj.value.vendor).split('-')[0].trim(),
      "fromdate"  :obj.value.from_date,
      "todate"    :obj.value.to_date,
      "user_id":this.userdtl[0]['User Id']
    }

  


 this.authservice.selectdata(this.spltype , object).subscribe(
    (resp: any) => 
    { 
        
            this.authservice.dismissLoader();
        
    //  console.log(this.showdatatable);
          if(this.showdatatable)
          {
                this.summary_rows=[];
                
                if(resp[0].summary_data != null)
                {
                  this.summary_rows= resp[0].summary_data;
                 }
          }
          else
          {
                this.details_rows=[];
                if(resp[0].details_data != null)
                {
                  this.details_rows= resp[0].details_data;
                  // console.log( this.details_rows);
                }
           
          }
     
    },
    (error) => {
      
        this.authservice.dismissLoader();
      
    }
  );
  }

  todate_cancel(){
    this.repairaudittodateTime.cancel(true);
  }

  todate_select(){
    this.repairaudittodateTime.confirm(true);
  }

  fromdate_cancel(){
   
    this.repairauditfromdateTime.cancel(true);
  }

  fromdate_select(){
   
    this.repairauditfromdateTime.confirm(true);
  }

  changetodatetime(value) 
  {
    this.todateSelectValue=value;
    this.display_to_date = format(new Date(value), 'MM-dd-yyyy');
    this.repairaudit_form.get('to_date').setValue(this.display_to_date);
  }

  changefromdatetime(value) 
  {
     console.log(value);
    this.fromdateSelectValue=value;
    this.display_from_date = format(new Date(value), 'MM-dd-yyyy');
    this.repairaudit_form.get('from_date').setValue(this.display_from_date);
  }

  segmentChanged(val)
  {
    
      if(val=='details')
      {
        this.heading = "Repair Audit Deatils(PRI)";
        this.spltype='pri_report_repair_audit_details';
        this.details_rows=[];
         this.showdatatable=false;
      }
      else
      {
        this.heading = "Repair Audit Summary(PRI)";
        this.spltype='pri_report_repair_audit_summary';
        this.summary_rows=[];
        this.showdatatable=true;
      }
  }

  getfiltervendor(val)
  {
    var vendor_val = val.target.value;
    console.log(vendor_val.length);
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

  
  chooseItemvendor(item)
   {
     this.repairaudit_form.get('vendor').setValue(item['Result Name']);
     this.isDrp_Dwn_Enable = false;
   }

   getfilterpool(val)
   {

        var pool_val = val.target.value;
      
      if(pool_val.length==0)
      {
        this.ispoolDrp_Dwn_Enable = false;
        this.pool_filter=[];

      }
      else
      {
        const temp = this.poolcodedata.filter((pool:any) => {
          return pool['Result Name'].toLowerCase().indexOf(pool_val.toLowerCase()) == 0;
        });
      
        this.pool_filter=temp;
      
          if (this.pool_filter.length !== 0) 
            {
              this.ispoolDrp_Dwn_Enable = true;
            } 
            else 
            {
              this.ispoolDrp_Dwn_Enable = false;
            }

        }

   }
   chooseItempool(item)
   {
     this.repairaudit_form.get('pool').setValue(item['Result Name']);
     this.ispoolDrp_Dwn_Enable = false;
   }

   viewPdf(val)
   {
     window.open(this.authservice.pdfurl+val) ;
 
   }

}
