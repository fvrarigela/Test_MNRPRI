import { Component, OnInit,NgZone ,ViewChild} from '@angular/core';
import { ModalController, IonTextarea} from '@ionic/angular';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-comment-modal',
  templateUrl: './add-comment-modal.component.html',
  styleUrls: ['./add-comment-modal.component.scss'],
})
export class AddCommentModalComponent implements OnInit {
  @ViewChild('commentInput') commentInput:any;
  comment:any= '';
  addForm: FormGroup;
  constructor(private modalCtrl: ModalController, private fb: FormBuilder,private zone: NgZone) {
    this.addForm = this.fb.group({
      comments: [
        ''
      ],
    });
  }

  ngOnInit() {
    
  }
   int() {
      this.addForm = new FormGroup({
        comments: new FormControl('', Validators.required),
      });
      setTimeout(() => {
   this.addForm.get('comments')?.setValue(' ');
   this.commentInput.setFocus();
      
  }, 300);
    }
  
  noWhitespace()
  {
      return (control: AbstractControl)=> {
        if (control.value === null || control.value === undefined) {
          return null;
        }

        const value = control.value.toString();
        return value.trim().length === 0
          ? { whitespace: true }
          : null;
      }
  }
  close() {
    this.modalCtrl.dismiss();
  }
onCommentChange(ev: any) {
  const value = ev.target.value;

  this.zone.run(() => {
    this.addForm.patchValue({ comments: value });
    this.addForm.get('comments')?.markAsDirty();
    this.addForm.get('comments')?.updateValueAndValidity();
  });
}
  save() {

  if (this.addForm.invalid) {
    this.addForm.markAllAsTouched();
    return;
  }

  this.modalCtrl.dismiss({
    comment: this.addForm.value.comments
  });
}

}
