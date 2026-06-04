import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { FormControl, FormGroup, Validators,FormBuilder } from '@angular/forms';
import { AlertController, ModalController, NavParams } from '@ionic/angular';
import { AuthService } from '../auth.service';

import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-changepostatus',
  
  templateUrl: './changepostatus.component.html',
  styleUrls: ['./changepostatus.component.scss'],
})
export class ChangepostatusComponent implements OnInit {
  userdtl:any;
  updateWorkOrderstatus_form:FormGroup;
  modaldata: { [key: string]: any; };
  itemsdata: any=[];
  reasonsdata: any=[];
  constructor(private fb: FormBuilder,public modalController: ModalController,
     private authservice: AuthService,  private navParams: NavParams,
     public alertCtrl: AlertController,) { }

  ngOnInit() {
  
     this.modaldata =this.navParams.data;
     console.log(this.modaldata.rowdata);
     this.itemsdata.push(this.modaldata.rowdata);
     console.log(this.itemsdata)
       this.int();
  }

  async closeModel(val)
   {
    const close: string = val;
    await this.modalController.dismiss(close);
   }
   int()
  {
     this.updateWorkOrderstatus_form= this.fb.group({
        reason       :  new FormControl(' ', Validators.required),
        comments    :  new FormControl('', Validators.required),
       })
   }
   
   ionViewDidEnter()
  {
    

  }
  ionViewWillEnter()
  {
    this.getReasons();
    this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
  }
  getReasons()
  {
      this.authservice.simpleLoader();
       var object={input_arr:[{
        action:'reasons',
        category:'REASON'
       }]}
          this.authservice.selectdata('pri_get_data_from_refecodes', object).subscribe(
          (resp: any) => { 
            
              this.authservice.dismissLoader();
            
           this.reasonsdata=resp[0].result_data;
           this.reasonsdata.unshift({Code:' ',Desc:'Select',Value:'Select'});
           this.updateWorkOrderstatus_form.get('reason').setValue(' ');
          //  console.log(this.reasonsdata);
            
            },
          (error) => {
                
                  this.authservice.dismissLoader();
                
          }
        );
  }
  UpdateWorkOrderstatus(value)
  {
      if(this.updateWorkOrderstatus_form.get('reason').value==' ')
      {
         this.authservice.showToast('Please select Reason code','warning');
         return;
      }
      this.delete_img_alert(value);
  }
  async delete_img_alert(formdata)
   {
   
    const alert = await this.alertCtrl.create({
      cssClass: 'my-custom-class',
      message: 'Do you want to change the Work order Status from Complete to Pending ?',
      subHeader: 'Work order Status Change',
      
      buttons: [
        {
          text: "Yes",
          handler: (data) => {
            this.saveData(formdata);
          },
        },
        
        {
          text: 'No',
          handler: (data) => {
           
            
          
          },
        },
      ],
      
    });
    
    await alert.present();
   }
   saveData(formdata)
   {
    this.authservice.simpleLoader();
    let data = {
    
      input_arr : [{
        
        wo_number    : this.itemsdata[0]['WO Number']  ,
        comments     : this.updateWorkOrderstatus_form.get('comments').value,
        reason_code  : this.updateWorkOrderstatus_form.get('reason').value,
        user_id      : this.userdtl[0]['User Id'],
        old_status   : 'C',
        new_status   : 'P'
         }]
          }
        
      this.authservice.selectdata('pri_change_workorder_status', data).subscribe(
      (response:any) => {
        
          this.authservice.dismissLoader();
       

          if (response[0].result_cd === 'S')
            {
              this.authservice.showToast(response[0].result_txt ,"success");
              this.closeModel('close');
              
            }
            else
            {
              this.authservice.showToast(response[0].result_txt,"warning"); 
            }
        
      },
      error => {
       
          this.authservice.dismissLoader();
        
        });
   }
}
