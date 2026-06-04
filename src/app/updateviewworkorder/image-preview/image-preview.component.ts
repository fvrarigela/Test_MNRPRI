import { Component, OnInit,Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
@Component({
  selector: 'app-image-preview',
  templateUrl: './image-preview.component.html',
  styleUrls: ['./image-preview.component.scss'],
})
export class ImagePreviewComponent implements OnInit {

  @Input() imageUrl: string;

  ngOnInit() {
    console.log('Image URL:', this.imageUrl);
  }

  constructor(private modalCtrl: ModalController) {}

  closeModel() {
    this.modalCtrl.dismiss();
  }
}


