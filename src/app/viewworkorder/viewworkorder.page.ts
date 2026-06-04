import { Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ModalController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';
import { AuthService } from '../auth.service';
import {UpdateviewworkorderPage } from '../updateviewworkorder/updateviewworkorder.page';
import{ ShowimagePage } from '../showimage/showimage.page';


@Component({
  selector: 'app-viewworkorder',
  templateUrl: './viewworkorder.page.html',
  styleUrls: ['./viewworkorder.page.scss'],
})
export class ViewworkorderPage implements OnInit {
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
  data_fromsearch: any;
  wo_data: any;
  constructor( private modalController: ModalController,
     private router: Router,private route: ActivatedRoute,
     private authservice: AuthService, public alertCtrl: AlertController,
     public translate: TranslateService,) { }

  ngOnInit() {
  
    // this.route.queryParams.subscribe((params) => {
    //   if (params && params['data']) {
    //     this.workorderno= JSON.parse(params['data']);
    //     this.data_fromsearch=JSON.parse(params['formdata']);
    //   }
    // });
  
    // this.getComExcData();
    // this.getWorkOrderheader(this.workorderno);
    // this.getWorkOrderLineItems(this.workorderno);
    // this.getWorkOrderItemParts(this.workorderno);
    
  }

  ionViewWillEnter()
  {
    // this.authservice.simpleLoader();
    this.call_auto_exclude=true;
    // alert('will enter');
     this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
     this.route.queryParams.subscribe((params) => {
      if (params && params['data']) {
        this.workorderno= JSON.parse(params['data']);
        this.data_fromsearch=JSON.parse(params['formdata']);
        this.wo_data=JSON.parse(params['wo_data']);
      }
    });
  
    this.getComExcData();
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
          this.WorkorderLineItemsData = [];
          this.WorkorderLineItemsData =  resp[0]['wo_item_data'];
          
          for (let i = 0; i < this.WorkorderLineItemsData.length; i++)
          {
             this.WorkorderLineItemsData[i].index = i;
             console.log(i);
             if(i==(this.WorkorderLineItemsData.length-1))
             {
              console.log('compelte calling')
              this.ComplteValidation();
             }
          }

          if( this.call_auto_exclude==true)
          {
            this.updateExcludeCheck();
            this.call_auto_exclude=false;
          }
        //   setTimeout(() => {
        //     console.log('compelte calling')
        //  this.ComplteValidation();
        // }, 100);
          // console.log(this.WorkorderLineItemsData);
        },
        (error) => {
          this.authservice.dismissLoader();
          // setTimeout(() => {
          //   this.authservice.dismissLoader();
          // }, 1000);
         }
      );
  }

  getWorkOrderItemParts(workorderno)
  {
    var object=
      {
        "wo_nbr": workorderno,
        // "wo_nbr":'LAXVCYIAIMZ403963A'
      }
      
     this.authservice.selectdata('pri_get_wo_item_parts', object).subscribe(
        (resp: any) => { 
          this.WorkOrderItemParts= resp[0] ['wo_part_data'];
        },
        (error) => {
        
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
 
  getComExcData()
  {
      var object = {}
     this.authservice.selectdata('pri_get_wo_item_exclude_comp', object).subscribe(
        (resp: any) => { 
          this.ComExcData=[];
         this.ComExcData = resp[0]['comp_exc_data'];
        },
        (error) => {
        
        }
      );
  }

  async updateviewworkorderpage(inv) {

    // alert('updateviewworkorderpage open modal');
    
     const modal = await this.modalController.create({
      component: UpdateviewworkorderPage,
      componentProps: {'workorderno': this.workorderno, 'invno': inv ,'wo_data': this.wo_data },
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
                message: 'Do you want to unexclude this item ?',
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
            message: 'Do you want to exclude this item ?',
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

  Auto_Excludelineitem()
  {
    
    var dataarray=[];
    for(let j = 0; j < this.auto_exculde.length; j++)
    {  
      dataarray.push( {
        'wo_nbr'       : this.workorderno,
        'item_nbr'     : this.auto_exculde[j]['Item No'],
        'comments'     : '',
        'image1'       : '' ,
        'image2'       : '' ,
        'image3'       : '' ,
        'image4'       : '' ,
        'report_file'  : '',
        'active_flag'  : 'Y',
        "user_id"      : this.userdtl[0]['User Id'],
        'grade'        : '',
        'action'       : this.auto_exculde[j]['Action'],
        'exclude_flag' :'Y'

      })

  }
  
    let data ={

      "workorder_data" :dataarray
    }
    console.log(data);
  this.authservice.selectdata('pri_create_wo_lineitems', data).subscribe(
    (response:any) => {
      

      if (response[0].result_cd === 'S') 
      {
        this.getWorkOrderLineItems(this.workorderno);
        // this.authservice.showToast(this.translate.instant("updatedyourchangessuccessfully"),"success");
      
      }
      
    },
    error => {
      // setTimeout(() => {
      //   this.WorkorderLineItemsData[val]['Exclude Flag'] = excludeflag;
        
      //  }, 50);
      
      
      });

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
      
      // setTimeout(() => {
        this.authservice.dismissLoader();
      // }, 1000);
      if (response[0].result_cd === 'S') 
      {
        this.getWorkOrderLineItems(this.workorderno);
        this.authservice.showToast(this.translate.instant("updatedyourchangessuccessfully"),"success");
      
      }else{
       

      }
      
    },
    error => {
      this.authservice.dismissLoader();
      // setTimeout(() => {
      //   this.authservice.dismissLoader();
      // }, 1000);
      
      });

  }

updateExcludeCheck()
{
    
    if(this.ComExcData.length>0)
    {
          for(let j = 0; j < this.ComExcData.length; j++)
          {
            console.log(this.ComExcData[j]['Code']);
              for(let i = 0; i < this.WorkorderLineItemsData.length; i++)
                {
                  if(this.WorkorderLineItemsData[i]['Component'].split("-")[0].trim() === this.ComExcData[j]['Code'])
                  {
                    // this.WorkorderLineItemsData[i].auto_exclude_flag = 'Y';
                    this.auto_exculde.push(this.WorkorderLineItemsData[i]);
                    
                  } 
                }
          }
    }

  
      if(this.auto_exculde.length>0)
      {
        this.Auto_Excludelineitem();
      }
    

    //  for (let i = 0; i < this.ComExcData.length; i++)
    //     {
    //        console.log(this.ComExcData[i]['Code']);
    //       //  var index = this.WorkorderLineItemsData.findIndex(x =>  x['Component'].split("-")[0].trim() === "KTW");
    //       //  var index = this.WorkorderLineItemsData.findIndex(x =>  x['Component'].split("-")[0].trim() === this.ComExcData[i]['Code']);
    //       console.log(index);
    //     }
    
}

ComplteValidation()
  {
    
   var index = this.WorkorderLineItemsData.findIndex(x => ( x['Exclude Flag'] != "Y"  && x['Grade']==null ));
    
    if(index == -1)
      {
        this.completedisable=false;
          setTimeout(() => {
            this.authservice.dismissLoader();
          }, 1000);

      }
      else
      {
        setTimeout(() => {
          this.authservice.dismissLoader();
        }, 1000);
        setTimeout(() => {
        this.completedisable=true;
      }, 10);
    
    }
    // this.completedisable=false;
    // for(let i = 0; i < this.WorkorderLineItemsData.length; i++)
    // {
    //   if(this.WorkorderLineItemsData[i]['Exclude Flag']!='Y' && this.WorkorderLineItemsData[i]['Grade']==null )
    //   {
        
    //      this.completedisable=true;
    //      setTimeout(() => {
    //       this.authservice.dismissLoader();
    //     }, 1000);
        
    //      break;
        
    //   }
    //   else
    //   {
    //     setTimeout(() => {
    //       this.authservice.dismissLoader();
    //     }, 1000);
    //   } 
    // }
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
            
            this.completedisable=false;
            if(resp[0]['result_cd']=="S")
            {
              this.getPriReports();
              
            }
            else
            {
              setTimeout(() => {
                this.authservice.dismissLoader();
              }, 1000);
              this.authservice.showToast(resp[0]['result_txt'],"warning");
            }
          
          },
          (error) => {
            setTimeout(() => {
              this.authservice.dismissLoader();
            }, 1000);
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
              this.router.navigate(['/tabsModule/tabs/completepri']);
              setTimeout(() => {
                this.authservice.dismissLoader();
              }, 1000);
            }

          );

      }, 100);

    },
    (error) => {
      
    }
  );
  
}
  
updateFilename(filenameg) {
    let inpuObj = {
      wo_nbr:this.workorderno,
      file_name:filenameg,
      user_id:this.userdtl[0]['User Id']
    };
    this.authservice.selectdata("pri_update_report_file_name", inpuObj).subscribe(
    (resp: any) => {
      setTimeout(() => {
        this.authservice.dismissLoader();
      }, 1000);
      this.authservice.showToast(resp[0]['result_txt'],"success");
      this.router.navigate(['/tabsModule/tabs/completepri']);
        
        },
        (error) => {
      
          setTimeout(() => {
            this.authservice.dismissLoader();
          }, 1000);
        }
    );
}

getrowclass(row)
  {
    console.log(row['Grade'] != null);
    return row['Grade'] != null ? 'gadedrow' : 'notgadedrow'

}

async img_modal(row)
  { 

    console.log(row);
    console.log(row['Image1'] ==  '' && row['Image2'] ==  '' && row['Image3'] ==  '');
    // if(row['Image1'] ==  '' && row['Image2'] ==  '' && row['Image3'] ==  '')
    //  {
        
    //  }
    //  else
    //  {
        const modal = await this.modalController.create({
          component: ShowimagePage,
          componentProps: {'itemdata': row ,'workorderno': this.workorderno},
          cssClass: 'custom-modal',

        });
        modal.onDidDismiss().then((modelData) => {
            if (modelData !== null) 
            {
              this.getWorkOrderLineItems(this.workorderno);
            }
        });
        return await modal.present();
    //  }
}
backbutton()
{
  // alert('back button method called'+JSON.stringify(this.data_fromsearch));
  this.router.navigate(['/searchwo'], {
    queryParams: { data: JSON.stringify(this.data_fromsearch) },
  });

}
}
