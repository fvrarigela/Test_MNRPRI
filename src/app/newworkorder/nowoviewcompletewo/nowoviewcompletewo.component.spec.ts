import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { NowoviewcompletewoComponent } from './nowoviewcompletewo.component';

describe('NowoviewcompletewoComponent', () => {
  let component: NowoviewcompletewoComponent;
  let fixture: ComponentFixture<NowoviewcompletewoComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ NowoviewcompletewoComponent ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(NowoviewcompletewoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
