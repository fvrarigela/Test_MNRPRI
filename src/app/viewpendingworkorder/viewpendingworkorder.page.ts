

// import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
// import { ActivatedRoute, Router } from '@angular/router';
// import { AlertController, ModalController } from '@ionic/angular';
// import { TranslateService } from '@ngx-translate/core';
// import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';
// import { AuthService } from '../auth.service';
// import {UpdateviewworkorderPage } from '../updateviewworkorder/updateviewworkorder.page';


// @Component({
//     selector: 'app-viewpendingworkorder',
//     templateUrl: './viewpendingworkorder.page.html',
//     styleUrls: ['./viewpendingworkorder.page.scss'],
//   })

// export class ViewpendingworkorderPage implements OnInit {
//   @ViewChildren("excludechks") excludechks: QueryList<ElementRef>
//   @ViewChild(DatatableComponent) table: DatatableComponent;
//   workorderno:any;
//   WorkOrderHeaderData:any;
//   WorkorderLineItemsData:any;
//   WorkOrderItemParts:any;
//   ColumnMode = ColumnMode;
//   ComExcData:any;
//   modelData:any;
//   chekeditem:any=0;
//   tempWorkorderLineItemsData:any;
//   userdtl:any;
//   completedisable:boolean=false;
//   constructor( private modalController: ModalController,
//      private router: Router,private route: ActivatedRoute,
//      private authservice: AuthService, public alertCtrl: AlertController,
//      public translate: TranslateService,) { }

//   ngOnInit() {
  
//     this.route.queryParams.subscribe((params) => {
//       if (params && params['data']) {
//         this.workorderno= JSON.parse(params['data']);
//       }
//     });
  
   
//     this.getWorkOrderheader(this.workorderno);
//     this.getWorkOrderLineItems(this.workorderno);
  
//   }

//   ionViewWillEnter()
//   {
//     this.authservice.simpleLoader();
//      this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
//   }

//   getWorkOrderheader(val)
//   {
//     var object=
//     {
//       "wo_nbr": val,  
//     }

//       this.authservice.selectdata('pri_get_wo_hearder', object).subscribe(
//         (resp: any) => { 
//           this.WorkOrderHeaderData = [];
//           this.WorkOrderHeaderData = resp[0]['wo_data'];
//         },
//         (error) => {
        
//         }
//       );
//   }

//   getWorkOrderLineItems(val)
//   {
//     var object=
//       {
//         "wo_nbr": val,  
//       }

//       this.authservice.selectdata('pri_get_wo_lineitems', object).subscribe(
//         (resp: any) => {
//           setTimeout(() => {
//             this.authservice.dismissLoader();
//           }, 1000); 
//           this.WorkorderLineItemsData =  resp[0]['wo_item_data'];
         
//           for (let i = 0; i < this.WorkorderLineItemsData.length; i++)
//           {
//              this.WorkorderLineItemsData[i].index = i;
            
//           }
//          this.ComplteValidation();

         
//           // console.log(this.WorkorderLineItemsData);
//         },
//         (error) => {

//           setTimeout(() => {
//             this.authservice.dismissLoader();
//           }, 1000);
          
//          }
//       );
//     }

 

//   getWorkOrderItemExcludeComp(val)
//   {
//       var object=
//       {
//         "wo_nbr":val, 
//       }
//      this.authservice.selectdata('pri_get_wo_item_exclude_comp', object).subscribe(
//         (resp: any) => { 
          
//         },
//         (error) => {
        
//         }
//       );
//   }
 





//    async updateviewworkorderpage(inv) {
    
//      const modal = await this.modalController.create({
//       component: UpdateviewworkorderPage,
//       componentProps: {'workorderno': this.workorderno, 'invno': inv },
//       cssClass: 'custom-modal',

//     });
//     modal.onDidDismiss().then((modelData) => {
//       if (modelData !== null) {
//         this.modelData = modelData.data;
//         if(modelData.data=='update')
//         {
//           this.getWorkOrderLineItems(this.workorderno);
//           this.getWorkOrderheader(this.workorderno);
//         }
       
//         console.log('Modal Data : ' + modelData.data);
        
//       }
//     });
//     return await modal.present();
//   }

//   async exclude_alert(val)
//    {
//       console.log(val);

//       if( this.WorkorderLineItemsData[val]['Exclude Flag'] == 'Y')
//       { 
// //  --------------unExcluded-------------
//           setTimeout(() => {
//             this.WorkorderLineItemsData[val]['Exclude Flag'] = 'N';
            
//           }, 50);
//          const alert = await this.alertCtrl.create({
//                 cssClass: 'my-custom-class',
//                 message: 'Do you want to unexclude this item ',
//                 subHeader: 'Unexclude Item',
//                 buttons: [
//                   {
//                     text: "Yes",
//                     handler: (data) => {
//                       this.Excludelineitem(val,'N');
                      
//                     },
//                   },
//                   {
//                     text: 'Cancel',
//                     handler: (data) => {
                      
//                       setTimeout(() => {
//                         this.WorkorderLineItemsData[val]['Exclude Flag'] = 'Y';
                        
//                        }, 50);
                    
//                     },
//                   },
//                 ],
//               });
//               await alert.present();



//       }
//       else
//       {
// //  --------------Excluded-------------

//         setTimeout(() => {
//           this.WorkorderLineItemsData[val]['Exclude Flag'] = 'Y';
          
//          }, 50);
    
  
//           const alert = await this.alertCtrl.create({
//             cssClass: 'my-custom-class',
//             message: 'Do you want to exclude this item ',
//             subHeader: 'Exclude Item',
//             buttons: [
//               {
//                 text: "Yes",
//                 handler: (data) => {
//                   this.Excludelineitem(val,'Y');
                  
//                 },
//               },
//               {
//                 text: 'Cancel',
//                 handler: (data) => {
                  
//                   this.WorkorderLineItemsData[val]['Exclude Flag']="N";
                 
//                 },
//               },
//             ],
//           });
//           await alert.present();

//       }
      
     
//     }


//     Excludelineitem(val,excludeflag)
//     {
     
//       this.authservice.simpleLoader();
//       let data ={
  
//         "workorder_data" : [{
//           'wo_nbr'       : this.workorderno,
//           'item_nbr'     : this.WorkorderLineItemsData[val]['Item No'],
//           'comments'     : '',
//           'image1'       : '' ,
//           'image2'       : '' ,
//           'image3'       : '' ,
//           'report_file'  : '',
//           'active_flag'  : 'Y',
//           "user_id"      : this.userdtl[0]['User Id'],
//           'grade'        : '',
//           'action'       :'insert',
//           'exclude_flag' :excludeflag
  
//         }]
//       }
     
//     this.authservice.selectdata('pri_create_wo_lineitems', data).subscribe(
//       (response:any) => {
       
  
//         if (response[0].result_cd === 'S') 
//         {
//           this.getWorkOrderLineItems(this.workorderno);
//           this.authservice.showToast(this.translate.instant("updatedyourchangessuccessfully"),"success");
        
//         }
        
//       },
//       error => {

//         setTimeout(() => {
//           this.authservice.dismissLoader();
//         }, 1000);
//         // setTimeout(() => {
//         //   this.WorkorderLineItemsData[val]['Exclude Flag'] = excludeflag;
          
//         //  }, 50);
       
       
//         });
  
//     }





//    ComplteValidation()
//    {
     
//     var index = this.WorkorderLineItemsData.findIndex(x => ( x['Exclude Flag'] != "Y"  && x['Grade']==null ));
   
//        if(index == -1)
//        {
//          this.completedisable=false;
//            setTimeout(() => {
//              this.authservice.dismissLoader();
//            }, 1000);
   
//        }
//        else
//        {
//          setTimeout(() => {
//            this.authservice.dismissLoader();
//          }, 1000);
//          this.completedisable=true;
      
//       }
//      // this.completedisable=false;
//      // for(let i = 0; i < this.WorkorderLineItemsData.length; i++)
//      // {
//      //   if(this.WorkorderLineItemsData[i]['Exclude Flag']!='Y' && this.WorkorderLineItemsData[i]['Grade']==null )
//      //   {
         
//      //      this.completedisable=true;
//      //      setTimeout(() => {
//      //       this.authservice.dismissLoader();
//      //     }, 1000);
         
//      //      break;
         
//      //   }
//      //   else
//      //   {
//      //     setTimeout(() => {
//      //       this.authservice.dismissLoader();
//      //     }, 1000);
//      //   } 
//      // }
//    }
   
//    CompleteLineItems()
//    {
//      this.completedisable=true;
//    var data= 
//       {
//        "work_order_nbr":this.workorderno,
//        "user_id":this.userdtl[0]['User Id'],
//        }
   
//        this.authservice.selectdata('pri_complete_work_order', data).subscribe(
//          (resp: any) => { 
//            // this.WorkOrderHeaderData = [];
//            // this.WorkOrderHeaderData = resp[0]['wo_data'];
//            this.completedisable=false;
//            if(resp[0]['result_cd']=="S")
//            {
//              this.authservice.showToast(resp[0]['result_txt'],"success");
//              this.router.navigate(['/tabsModule/tabs/completepri']);
//            }
//            else
//            {
//              this.authservice.showToast(resp[0]['result_txt'],"warning");
//            }
          
//          },
//          (error) => {
//            this.completedisable=false;
//          }
//        );
   
   
//    }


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
    selector: 'app-viewpendingworkorder',
    templateUrl: './viewpendingworkorder.page.html',
    styleUrls: ['./viewpendingworkorder.page.scss'],
  })

export class ViewpendingworkorderPage implements OnInit {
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
  call_auto_exclude:boolean;
  completedisable:boolean;
  constructor( private modalController: ModalController,
     private router: Router,private route: ActivatedRoute,
     private authservice: AuthService, public alertCtrl: AlertController,
     public translate: TranslateService,) { }

  ngOnInit() {
  
   
  
  }

  ionViewWillEnter()
  {
    // this.authservice.simpleLoader();
    this.call_auto_exclude=true;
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
  
    var object=
      {
        "wo_nbr": val,  
      }

      this.authservice.selectdata('pri_get_wo_lineitems', object).subscribe(
        (resp: any) => { 
         
            // this.authservice.dismissLoader();
          
          this.WorkorderLineItemsData = [];
          this.WorkorderLineItemsData =  resp[0]['wo_item_data'];
          
          for (let i = 0; i < this.WorkorderLineItemsData.length; i++)
          {
             this.WorkorderLineItemsData[i].index = i;
          }

          if( this.call_auto_exclude==true)
          {
            
          
            this.call_auto_exclude=false;
          }
          
         this.ComplteValidation();
       
          // console.log(this.WorkorderLineItemsData);
        },
        (error) => {
         
            // this.authservice.dismissLoader();
         
         }
      );
  }

  getWorkOrderItemParts(workorderno)
  {
    this.authservice.simpleLoader();
    var object=
      {
        "wo_nbr": workorderno,
        // "wo_nbr":'LAXVCYIAIMZ403963A'
      }
      
     this.authservice.selectdata('pri_get_wo_item_parts', object).subscribe(
        (resp: any) => { 
        
            this.authservice.dismissLoader();
           
          this.WorkOrderItemParts= resp[0] ['wo_part_data'];
        },
        (error) => {
         
            this.authservice.dismissLoader();
            
        }
      );
  }

  getWorkOrderItemExcludeComp(val)
  {
      var object=
      {
        "wo_nbr":val, 
      }
     this.authservice.selectdata('pri_get_wo_item_exclude_comp', object).subscribe(
        (resp: any) => { 
          
        },
        (error) => {
        
        }
      );
  }

  async updateviewworkorderpage(inv) {
    
     const modal = await this.modalController.create({
      component: UpdateviewworkorderPage,
      componentProps: {'workorderno': this.workorderno, 'invno': inv,wo_data:this.WorkOrderHeaderData[0] },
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

  async exclude_alert(val)
    {
      

      if( this.WorkorderLineItemsData[val]['Exclude Flag'] == 'Y')
      { 
  //  --------------unExcluded-------------
          setTimeout(() => {
            this.WorkorderLineItemsData[val]['Exclude Flag'] = 'N';
            
          }, 50);
          const alert = await this.alertCtrl.create({
                cssClass: 'my-custom-class',
                message: 'Do you want to unexclude this item ',
                subHeader: 'Unexclude Item',
                
                buttons: [
                  {
                    text: "Yes",
                    handler: (data) => {
                      alert.onDidDismiss();
                      this.Excludelineitem(val,'N');
                      
                    },
                  },
                  
                  {
                    text: 'Cancel',
                    handler: (data) => {
                      alert.onDidDismiss();
                      setTimeout(() => {
                        this.WorkorderLineItemsData[val]['Exclude Flag'] = 'Y';
                        
                        }, 50);
                    
                    },
                  },
                ],
                
              });
              
              await alert.present();



      }
      else
      {
  //  --------------Excluded-------------

        setTimeout(() => {
          this.WorkorderLineItemsData[val]['Exclude Flag'] = 'Y';
          
          }, 50);
    

          const alert = await this.alertCtrl.create({
            cssClass: 'my-custom-class',
            message: 'Do you want to exclude this item ',
            subHeader: 'Exclude Item',
            buttons: [
              {
                text: "Yes",
                handler: (data) => {
                  alert.onDidDismiss();
                  this.Excludelineitem(val,'Y');
                  
                },
              },
              {
                text: 'Cancel',
                handler: (data) => {
                  alert.onDidDismiss();
                  this.WorkorderLineItemsData[val]['Exclude Flag']="N";
                  
                },
              },
            ],
          

          });
          
          await alert.present();

      }
      
      
  }

  Excludelineitem(val,excludeflag)
  {
    console.log( this.WorkorderLineItemsData[val]);
    this.authservice.simpleLoader();
    let data ={

      "workorder_data" : [{
        'wo_nbr'       : this.workorderno,
        'item_nbr'     : this.WorkorderLineItemsData[val]['Item No'],
        'comments'     : '',
        'image1'       : '' ,
        'image2'       : '' ,
        'image3'       : '' ,
        'image4'       : '' ,
        'report_file'  : '',
        'active_flag'  : 'Y',
        "user_id"      : this.userdtl[0]['User Id'],
        'grade'        : '',
        'action'       : this.WorkorderLineItemsData[val]['Action'],
        'exclude_flag' :excludeflag

      }]
    }
    console.log(data);
  this.authservice.selectdata('pri_create_wo_lineitems', data).subscribe(
    (response:any) => {
      
      this.authservice.dismissLoader();
      if (response[0].result_cd === 'S') 
      {
        this.getWorkOrderLineItems(this.workorderno);
        this.authservice.showToast(this.translate.instant("updatedyourchangessuccessfully"),"success");
      
      }else{
     
         
       

      }
      
    },
    error => {
    
    this.authservice.dismissLoader();
 
      
      });

  }

  ComplteValidation()
  {
    
   var index = this.WorkorderLineItemsData.findIndex(x => ( x['Exclude Flag'] != "Y"  && x['Grade']==null ));
     if(index == -1)
      {
        this.completedisable=false;
          // setTimeout(() => {
          //   this.authservice.dismissLoader();
          // }, 1000);

      }
      else
      {
        // setTimeout(() => {
        //   this.authservice.dismissLoader();
        // }, 1000);
        this.completedisable=true;
    
      }
   
  }

CompleteLineItems()
  {
    this.completedisable=true;
    this.authservice.simpleLoader();
  var data= 
    {
      "work_order_nbr":this.workorderno,
      "user_id":this.userdtl[0]['User Id'],
      }

      this.authservice.selectdata('pri_complete_work_order', data).subscribe(
        (resp: any) => { 
         
            this.authservice.dismissLoader();
          
          // this.WorkOrderHeaderData = [];
          // this.WorkOrderHeaderData = resp[0]['wo_data'];
          this.completedisable=false;
          if(resp[0]['result_cd']=="S")
          {
            this.getPriReports();
            
          }
          else
          {
          
            this.authservice.showToast(resp[0]['result_txt'],"warning");
          }
        
        },
        (error) => {
         
            this.authservice.dismissLoader();
          
          this.completedisable=false;
        }
      );


}

getPriReports()
{
  var data= {}
   data= { "wo_nbr":this.workorderno,}

  this.authservice.selectdata('pri_get_wo_pri_report', data).subscribe(
    (resp: any) => {
      console.log(resp);


      var dataparam = {
        "wo nbr":this.workorderno,
        "action":"pri_report",
        "priwo_data":JSON.stringify(resp[0].wo_item_data),
        "image_url":this.authservice.API_URL                
        
        }
      setTimeout(() => {

        this.authservice.sentpdf('PRI_pdfgenerator.php',dataparam).subscribe((response: any) => {
          
          this.updateFilename(response["filename"]);
          
          },
            (error) => 
            {
              this.router.navigate(['/tabsModule/tabs/completepri'],{
                queryParams: { page_from: 'yeswo' },
              });
             
               
             
            }

          );

      }, 100);

    },
    (error) => {
      
    }
  );
  
}
  
updateFilename(filenameg) {
  this.authservice.simpleLoader();
    let inpuObj = {
      wo_nbr:this.workorderno,
      file_name:filenameg,
      user_id:this.userdtl[0]['User Id']
    };
    this.authservice.selectdata("pri_update_report_file_name", inpuObj).subscribe(
    (resp: any) => {
     
        this.authservice.dismissLoader();
     
      this.authservice.showToast(resp[0]['result_txt'],"success");
      this.router.navigate(['/tabsModule/tabs/completepri'],{
        queryParams: { page_from: 'yeswo' },
      });
        
        },
        (error) => {
      
         
            this.authservice.dismissLoader();
         
        }
    );
}

getrowclass(row)
{
  return row['Grade'] != null ? 'gadedrow' : 'notgadedrow';
}

  async img_modal(row)
  { 
    // console.log(row['Image1']);
    //   if(row['Image1'] !=  '' && row['Image2'] !=  '' && row['Image3'] !=  '')
    //   {
          
    //   }
    //   else
    //   {
          const modal = await this.modalController.create({
            component: ShowimagePage,
            componentProps: {'itemdata': row ,'workorderno': this.workorderno,wo_type:'YESWO'},
            cssClass: 'custom-modal',

          });
          modal.onDidDismiss().then((modelData) => {
              if (modelData !== null) 
              {
                this.getWorkOrderLineItems(this.workorderno);
              }
          });
          return await modal.present();
      // }
  }

}
