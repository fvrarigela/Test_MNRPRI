import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ModalController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';
import { AuthService } from '../../auth.service';
import { NowoitemsComponent } from '../nowoitems/nowoitems.component';
import { ShowimagePage } from '../../showimage/showimage.page';
import { th } from 'date-fns/locale';


@Component({
  selector: 'app-nowoview',
  templateUrl: './nowoview.component.html',
  styleUrls: ['./nowoview.component.scss'],
})
export class NowoviewComponent implements OnInit {
@ViewChildren("excludechks") excludechks: QueryList<ElementRef>
@ViewChild(DatatableComponent) table: DatatableComponent;
workorderno:any;
WorkOrderHeaderData:any;
WorkorderLineItemsData:any;
ColumnMode = ColumnMode;
modelData:any;
chekeditem:any=0;
userdtl:any;
auto_exculde:any=[];
data_fromsearch: any;
  constructor( private modalController: ModalController,
     private router: Router,private route: ActivatedRoute,
     private authservice: AuthService, public alertCtrl: AlertController,
     public translate: TranslateService,) { }

  ngOnInit() {}
  ionViewWillEnter()
  {
     this.WorkorderLineItemsData = [];
     this.userdtl = JSON.parse(localStorage.getItem('userlogin')?? '[{}]');
     this.route.queryParams.subscribe((params) => {
      if (params && params['data']) {
        this.workorderno= JSON.parse(params['data']);
      }
    });
  
    this.getWorkOrderheader(this.workorderno);
    this.getWorkOrderLineItems(this.workorderno);
   
  }

   getWorkOrderheader(val:any)
  {
    var object=[
    {
      "wo_nbr": val,  
    }];
     this.authservice.selectdata('pri_nowo_workorder_details', {input_arr: object}).subscribe(
        (resp: any) => { 
          this.WorkOrderHeaderData = [];
          this.WorkOrderHeaderData = resp['search_data'];
        },
        (error) => {
        
        }
      );
  }

  getWorkOrderLineItems(val:any)
  {
    this.authservice.simpleLoader();
    var object=[
      {
        "wo_nbr": val,  
      }];

      this.authservice.selectdata('pri_nowo_workorder_line_item_details', {input_arr: object}).subscribe(
        (resp: any) => { 
          // setTimeout(() => {
            this.authservice.dismissLoader();
            // }, 1000);
          this.WorkorderLineItemsData = [];
          if(resp['search_data']!=null)
          {
              this.WorkorderLineItemsData =  resp['search_data'];
              
          }
        },
        (error) => {
          this.authservice.dismissLoader();
        
         }
      );
  }
  async updateviewworkorderpage(line_item_data:any)
  {
   
    const modal = await this.modalController.create({
        component: NowoitemsComponent,
        componentProps: {'workorderno': this.workorderno, 'wo_data': this.WorkOrderHeaderData, 'lineitems_data': line_item_data,action:'update'},
        cssClass: 'custom-modal',
  
      });
      modal.onDidDismiss().then((modelData) => {
        if (modelData !== null) {
          this.modelData = modelData.data;
          if(modelData.data=='update')
          {
            this.getWorkOrderLineItems(this.workorderno);
            this.getWorkOrderheader(this.workorderno);
          }
         
          // console.log('Modal Data : ' + modelData.data);
          
        }
      });
      return await modal.present();
  }

async AddNewLineItem()
{
  
  const modal = await this.modalController.create({
        component: NowoitemsComponent,
        componentProps: {'workorderno': this.workorderno, 'wo_data': this.WorkOrderHeaderData, 'lineitems_data': this.WorkorderLineItemsData,action:'insert'},
        cssClass: 'custom-modal',
  
      });
      modal.onDidDismiss().then((modelData) => {
        if (modelData !== null) {
          this.modelData = modelData.data;
          if(modelData.data=='update')
          {
            this.getWorkOrderLineItems(this.workorderno);
            this.getWorkOrderheader(this.workorderno);
          }
         
          // console.log('Modal Data : ' + modelData.data);
          
        }
      });
      return await modal.present();
}

// backbutton()
// {
//   // alert('back button method called'+JSON.stringify(this.data_fromsearch));
//   this.router.navigate(['/searchwo'], {
//     queryParams: { data: JSON.stringify(this.data_fromsearch) },
//   });

// }
  async CompleteLineItems()
{
   if(this.WorkorderLineItemsData?.length==0 || this.WorkorderLineItemsData==undefined||this.WorkorderLineItemsData==null)
   {
     // Handle the case when there are no line items
     this.alertCtrl.create({
       header: 'No Line Items',
       message: 'There are no line items to complete.',
       buttons: ['OK']
     }).then(alert => alert.present());
     return;
   }
   else
  {
      const alert = await this.alertCtrl.create({
      cssClass: 'my-custom-class',
      message: 'Do you want to complete the work order ?',
      subHeader: 'Complete Work Order',

      buttons: [
        {
          text: 'Yes',
          handler: (data) => {
            this.completeWorkorder();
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
}
completeWorkorder()
{
  if(this.WorkorderLineItemsData.length==0)
  {
      // Handle the case when there are no line items
      this.alertCtrl.create({
        header: 'No Line Items',
        message: 'There are no line items to complete.',
        buttons: ['OK']
      }).then(alert => alert.present());
      return;
  }
    var object=[
      {
        "wo_nbr": this.workorderno,  
        user_id:this.userdtl[0]['User Id'],
        status_code:'C',
      action:'update',
    }];
    this.authservice.message_txt("Saving the data...");
    this.authservice.selectdata('pri_nowo_workorder_create', {input_arr: object}).subscribe(
        (resp: any) => { 
             this.authservice.dismissLoader();
          if(resp.result_cd=='S')
          {
            this.authservice.showToast(resp.result_txt,'success');
            this.getPriReports();
            //this.router.navigate(['/completepri']);
          }
          else
          {
            this.authservice.showToast(resp.result_txt,'danger');
          }
        },
        (error) => {
             this.authservice.dismissLoader();
          this.authservice.showToast('Failed to complete work order','danger');
        }
      );  
}

getPriReports()
{
  var data= [{}];
   data= [{ "wo_nbr":this.workorderno,}];

  this.authservice.selectdata('pri_nowo_workorder_report', {input_arr: data}).subscribe(
    (resp: any) => {
      console.log(resp);


      var dataparam = {
        "wo nbr":this.workorderno,
        "action":"pri_report",
        "priwo_data":JSON.stringify(resp.wo_item_data),
        "image_url":this.authservice.API_URL                
        
        }
      setTimeout(() => {

        this.authservice.sentpdf('PRI_pdfgenerator.php',dataparam).subscribe((response: any) => {
          
          this.updateFilename(response["filename"]);
          
          },
            (error) => 
            {
              this.router.navigate(['/tabsModule/tabs/completepri']);
             
               
             
            }

          );

      }, 100);

    },
    (error) => {
      
    }
  );
  
}
  
updateFilename(filenameg:any) {
  this.authservice.simpleLoader();
    let inpuObj = [{
     "wo_nbr": this.workorderno,  
      user_id:this.userdtl[0]['User Id'],
      file_name:filenameg,
      action:'update_report'
    }];
    this.authservice.selectdata("pri_nowo_workorder_create", {input_arr: inpuObj}).subscribe(
    (resp: any) => {
     
        this.authservice.dismissLoader();
     
      this.authservice.showToast(resp.result_txt,"success");
      this.router.navigate(['/tabsModule/tabs/completepri'],{
        queryParams: { page_from: 'nowo' }
      });
        
        },
        (error) => {
      
         
            this.authservice.dismissLoader();
         
        }
    );
}

 async img_modal(row:any)
  { 
    
          const modal = await this.modalController.create({
            component: ShowimagePage,
            componentProps: {'itemdata': row ,'workorderno': this.workorderno,wo_type:'NOWO'},
            cssClass: 'custom-modal',

          });
          modal.onDidDismiss().then((modelData) => {
              if (modelData !== null) 
              {
                this.getWorkOrderLineItems(this.workorderno);
              }
          });
          return await modal.present();
     
  }

}
