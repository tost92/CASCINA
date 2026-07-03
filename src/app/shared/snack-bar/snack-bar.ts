import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SnackbarService } from '../../core/services/snack-bar-service';
export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'danger' | 'warning' | 'info';
}

@Component({
  selector: 'app-snack-bar',
  imports: [],
  templateUrl: './snack-bar.html',
  styleUrl: './snack-bar.scss',
})

export class SnackBar implements OnInit {
  private readonly snackbarService = inject(SnackbarService);
  private readonly destroyRef = inject(DestroyRef);
  readonly toasts = signal<ToastMessage[]>([]);

  private counter = 0;

  ngOnInit(): void {
    this.snackbarService.toast$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((event) => this.addToast(event.message, event.type));
  }

  addToast(message: string, type: ToastMessage['type'] = 'info') {
    const toast: ToastMessage = {
      id: ++this.counter,
      message,
      type,
    };

    this.toasts.update((current) => [...current, toast]);

    setTimeout(() => this.removeToast(toast.id), 3000);
  }

  removeToast(id: number) {
    this.toasts.update((current) => current.filter((t) => t.id !== id));
  }
}
