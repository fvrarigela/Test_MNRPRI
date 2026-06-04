// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-completeviewworkorder',
//   templateUrl: './completeviewworkorder.page.html',
//   styleUrls: ['./completeviewworkorder.page.scss'],
// })
// export class CompleteviewworkorderPage implements OnInit {

//   constructor() { }

//   ngOnInit() {
//   }

// }

import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ModalController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';
import { AuthService } from '../auth.service';
import {UpdateviewworkorderPage } from '../updateviewworkorder/updateviewworkorder.page';
import{ ShowimagePage } from '../showimage/showimage.page';
@Component({
  selector: 'app-completeviewworkorder',
  templateUrl: './completeviewworkorder.page.html',
  styleUrls: ['./completeviewworkorder.page.scss'],
})

export class CompleteviewworkorderPage implements OnInit {
  @ViewChildren("excludechks") excludechks: QueryList<ElementRef>
  @ViewChild(DatatableComponent) table: DatatableComponent;
  workorderno:any;
  WorkOrderHeaderData:any;
  WorkorderLineItemsData:any;
  WorkOrderItemParts:any;
  ColumnMode = ColumnMode;
  ComExcData:any;
  modelData:any;
  chekeditem:any=0;
  tempWorkorderLineItemsData:any;
  userdtl:any;
  auto_exculde:any=[];
  call_auto_exclude:boolean=false;
  completedisable:boolean=false;
  constructor( private modalController: ModalController,
     private router: Router,private route: ActivatedRoute,
     private authservice: AuthService, public alertCtrl: AlertController,
     public translate: TranslateService,) { }

  ngOnInit() {
  
  
    // this.getWorkOrderItemExcludeComp();
  }

  ionViewWillEnter()
  {
    this.call_auto_exclude=true;
    // alert('will enter');
     this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
    this.route.queryParams.subscribe((params) => {
      if (params && params['data']) {
        this.workorderno= JSON.parse(params['data']);
      }
    });
  
   
    this.getWorkOrderheader(this.workorderno);
    this.getWorkOrderLineItems(this.workorderno);
    this.getWorkOrderItemParts(this.workorderno);
    
    
  }

  getWorkOrderheader(val)
  {
    var object=
    {
      "wo_nbr": val,  
    }

      this.authservice.selectdata('pri_get_wo_hearder', object).subscribe(
        (resp: any) => { 
          this.WorkOrderHeaderData = [];
          this.WorkOrderHeaderData = resp[0]['wo_data'];
        },
        (error) => {
        
        }
      );
  }

  getWorkOrderLineItems(val)
  {
    this.authservice.simpleLoader();
    var object=
      {
        "wo_nbr": val,  
      }

      this.authservice.selectdata('pri_get_wo_lineitems', object).subscribe(
        (resp: any) => { 
          // setTimeout(() => {
            this.authservice.dismissLoader();
          // }, 1000);
          this.WorkorderLineItemsData =  resp[0]['wo_item_data'];
          
       
          
        },
        (error) =>
         { 
          // setTimeout(() => {
            this.authservice.dismissLoader();
          // }, 1000);
        }
      );
    }

  getWorkOrderItemParts(workorderno)
  {
    var object=
      {
        "wo_nbr": workorderno,
      }
      
     this.authservice.selectdata('pri_get_wo_item_parts', object).subscribe(
        (resp: any) => { 
          this.WorkOrderItemParts= resp[0] ['wo_part_data'];
        },
        (error) => {
        
        }
      );
  }

 
  async img_modal(row)
  { 
//     console.log(row);
//     if(row['Image1'] !=  '' && row['Image2'] !=  '' && row['Image3'] !=  '')
//      {
//         alert();
//      }
//      else
//      {
// console.log( this.workorderno);
        const modal = await this.modalController.create({
          component: ShowimagePage,
          componentProps: {'itemdata': row ,'workorderno': this.workorderno,wo_type:'YESWO'},
          cssClass: 'custom-modal',

        });
        modal.onDidDismiss().then((modelData) => {
            if (modelData !== null) 
            {
              // alert('modal');
              this.getWorkOrderLineItems(this.workorderno);

            }
        });
        return await modal.present();
    //  }
}


}
