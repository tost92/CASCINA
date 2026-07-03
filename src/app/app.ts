import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoadingService } from './core/services/loading.service';
import { SnackBar } from './shared/snack-bar/snack-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SnackBar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private readonly loadingService = inject(LoadingService);
  protected readonly isLoading = this.loadingService.isLoading;
  protected readonly title = signal('laCascina');
}
