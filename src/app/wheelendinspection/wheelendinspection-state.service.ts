import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface WheelendInspectionState {
  equipmentDetails?: any;
  equipmentId?: string;
  chassisNumber?: string;
  basicInspection?: boolean;
  detailedInspection?: boolean;
  equipmentSize?: string;
  tireSizeCode?: string;
  tireTypeCode?: string;
  insp_type?: string;
}

@Injectable({ providedIn: 'root' })
export class WheelendInspectionStateService {
  private state$ = new BehaviorSubject<WheelendInspectionState | null>(null);

  setState(state: WheelendInspectionState) {
    this.state$.next(state);
  }

  getState(): WheelendInspectionState | null {
    return this.state$.getValue();
  }

  getStateObservable(): Observable<WheelendInspectionState | null> {
    return this.state$.asObservable();
  }

  clear() {
    this.state$.next(null);
  }
}
