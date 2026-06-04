import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ModalController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';
import { AuthService } from '../../auth.service';

import{ ShowimagePage } from '../../showimage/showimage.page';

@Component({
  selector: 'app-nowoviewcompletewo',
  templateUrl: './nowoviewcompletewo.component.html',
  styleUrls: ['./nowoviewcompletewo.component.scss'],
})
export class NowoviewcompletewoComponent implements OnInit {
@ViewChild(DatatableComponent) table: DatatableComponent;
  workorderno:any;
  WorkOrderHeaderData:any;
  WorkorderLineItemsData:any;
 
  ColumnMode = ColumnMode;
  ComExcData:any;
  modelData:any;

  userdtl:any;
 
  constructor( private modalController: ModalController,
     private router: Router,private route: ActivatedRoute,
     private authservice: AuthService, public alertCtrl: AlertController,
     public translate: TranslateService,) { }

  ngOnInit() {
  
  
    // this.getWorkOrderItemExcludeComp();
  }

  ionViewWillEnter()
  {
    
    // alert('will enter');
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
          this.WorkorderLineItemsData =  resp['search_data'];
          
          for (let i = 0; i < this.WorkorderLineItemsData.length; i++)
          {
             this.WorkorderLineItemsData[i].index = i;
             console.log(i);
             if(i==(this.WorkorderLineItemsData.length-1))
             {
              console.log('compelte calling')
             // this.ComplteValidation();
             }
          }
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
              // alert('modal');
              this.getWorkOrderLineItems(this.workorderno);

            }
        });
        return await modal.present();
    //  }
}

}
