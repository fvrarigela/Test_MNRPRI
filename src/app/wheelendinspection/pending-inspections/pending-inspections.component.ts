import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController, NavController } from '@ionic/angular';
import { ColumnMode, DatatableComponent } from '@swimlane/ngx-datatable';
import { from } from 'rxjs';
import { AuthService } from '../../auth.service';

import { TranslateService } from '@ngx-translate/core';
import { WheelendInspectionStateService } from './../wheelendinspection-state.service';
@Component({
  selector: 'app-pending-inspections',
  templateUrl: './pending-inspections.component.html',
  styleUrls: ['./pending-inspections.component.scss'],
})
export class PendingInspectionsComponent implements OnInit {
rows:any=[];
userdtl: any;

  @ViewChild(DatatableComponent) table: DatatableComponent;
  @Input() getInspections: boolean = false;
  ColumnMode = ColumnMode;
  chassis_data: any;
  equipmentDetails: any;
  constructor(private authservice: AuthService,public modalController: ModalController,
    private router: Router, public navCtrl: NavController,private route: ActivatedRoute,
    public translate: TranslateService, private stateService: WheelendInspectionStateService) { }

  ngOnInit() {
    this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
    console.log('user data',this.userdtl[0]['User Id']);
    console.log('user data',this.userdtl);
    if(this.getInspections)
    {
      setTimeout(() => {
        this.getPendingInspections_by_user();
      }, 100);
    }
  }
  ngAfterViewInit() {
  setTimeout(() => {
    this.table.recalculate();
    window.dispatchEvent(new Event('resize'));
  }, 300);
}
    ionViewWillEnter() 
    {
       this.userdtl = JSON.parse(localStorage.getItem('userlogin'));
       const nav = this.router.getCurrentNavigation();
       this.chassis_data = nav?.extras?.state ?? (history.state || {});
       this.equipmentDetails = this.chassis_data['equipmentDetails'] ?? null;
       this.getPendingInspections();
    }

  getPendingInspections()
  {
  // this.authservice.simpleLoader();
      this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', 
        {input_arr:[{'action': 'pending_inspections',
                      equipment_id:this.chassis_data.equipmentId.toUpperCase().trim(),
                    }
                      ]}).subscribe(
        (response: any) => {
          //this.authservice.dismissLoader();
          
         if(response?.search_data!=null)
         {
              if(response && response?.search_data.length>0)
              {
                  this.rows=response.search_data;
              }
              else
                {
                  this.rows=[];
                  this.router.navigate(['/wheelendinspection/details'], { state: { equipmentDetails: this.equipmentDetails, equipmentId: this.chassis_data.equipmentId,insp_type: this.chassis_data.insp_type,type:'O' } });
                }
         }
         else
        {
          this.rows=[];
          this.router.navigate(['/wheelendinspection/details'], { state: { equipmentDetails: this.equipmentDetails, equipmentId: this.chassis_data.equipmentId,insp_type: this.chassis_data.insp_type,type:'O' } });
        }
        },
        (error) => {
          setTimeout(() => {
          this.authservice.dismissLoader();
          this.router.navigate(['/wheelendinspection/details'], { state: { equipmentDetails: this.equipmentDetails, equipmentId: this.chassis_data.equipmentId,insp_type: this.chassis_data.insp_type,type:'O' } });
          }, 1000);
        }
      );
  }
  gotoDetails(index:any)
  {
    var equipmentdata=this.rows[index];
    var equipmentId=equipmentdata['Equipment'];
    var insp_type=equipmentdata['Insp Type'];
    this.router.navigate(['/wheelendinspection/details'], { state: { equipmentDetails: equipmentdata, equipmentId: equipmentId,insp_type: insp_type,type:'P' } });
  }

   getPendingInspections_by_user()
  {
      this.authservice.simpleLoader();
      this.authservice.selectdata('pri_get_wheel_end_insp_basic_details', 
        {input_arr:[{'action': 'pending_inspections_by_user',
                      'user_id':this.userdtl[0]['User Id']
                    }
                      ]}).subscribe(
        (response: any) => {
         if(response?.search_data!=null)
         {
          debugger;
              this.authservice.dismissLoader();
              if(response && response?.search_data.length>0)
              {
                  this.rows = [...response.search_data];
                  
                  setTimeout(() => {
                    if (this.table) {
                      this.table.recalculate();
                      window.dispatchEvent(new Event('resize'));
                    }
                  }, 0);
              }
              else
             {
                  this.rows=[];
             }
         }
         else
        {
          this.rows=[];
          this.authservice.dismissLoader();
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
