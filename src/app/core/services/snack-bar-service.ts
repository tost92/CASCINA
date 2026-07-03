import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface ToastEvent {
  message: string;
  type: 'success' | 'danger' | 'warning' | 'info';
}

@Injectable({ providedIn: 'root' })
export class SnackbarService {
  private readonly toastSubject = new Subject<ToastEvent>();
  toast$ = this.toastSubject.asObservable();

  success(message: string) {
    this.toastSubject.next({ message, type: 'success' });
  }

  error(message: string) {
    this.toastSubject.next({ message, type: 'danger' });
  }

  info(message: string) {
    this.toastSubject.next({ message, type: 'info' });
  }

  warning(message: string) {
    this.toastSubject.next({ message, type: 'warning' });
  }
}
