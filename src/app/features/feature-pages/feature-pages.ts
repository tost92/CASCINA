import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { ListaUtentiImpianti } from '../../core/services/lista-utenti-impianti';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LoginService } from '../../core/services/login-service';
import { SnackbarService } from '../../core/services/snack-bar-service';
export interface ListaImpianti {
  codice: string;
  descrizione: string;
}

@Component({
  selector: 'app-feature-pages',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './feature-pages.html',
  styleUrl: './feature-pages.scss',
})
export class FeaturePages implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  fb = inject(FormBuilder);
  today = new Date().toISOString().split('T')[0];
  loginResponse: unknown;
  items: ListaImpianti[] = [];
  loading = false;
  selectedCodice: string | null = null;
  form!: FormGroup;
  utente: string | null = null;
  private readonly loginService = inject(LoginService);
  private readonly snackbarService = inject(SnackbarService);
  constructor(private readonly listaUtentiImpianti: ListaUtentiImpianti) {}

  ngOnInit(): void {
    this.generateForm();


    this.utente = this.listaUtentiImpianti.payLoadLogin();

    if (!this.utente) {
      this.loginResponse = null;
      this.items = [];
      return;
    }

    this.form.patchValue({
      utente: this.utente,
    });

    this.getListaUtenti(this.utente);
  }

  generateForm() {
    this.form = this.fb.group({
      startDate: [null, Validators.required],
      endDate: [null, Validators.required],
      impianto: [null, Validators.required],
      utente: [null, Validators.required],
    });
  }

  getListaUtenti(utente: string): void {
    this.loading = true;
    this.listaUtentiImpianti
      .getListaUtentiImpianti(utente)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.items = Array.isArray(response)
            ? response
            : ((response as { data?: ListaImpianti[] }).data ?? []);
          this.loading = false;
          console.log('Lista utenti impianti:', response);
        },
        error: (error) => {
          this.loading = false;
          this.items = [];
          console.error('Errore durante la richiesta:', error);
        },
      });
  }

  onSelectItem(item: ListaImpianti): void {
    this.form.patchValue({
      impianto: item.codice,
    });
    this.selectedCodice = item.codice;
  }

  isDateRangeInvalid(): boolean {
    const startDate = this.form?.value?.startDate as string | null;
    const endDate = this.form?.value?.endDate as string | null;

    if (!startDate || !endDate) {
      return false;
    }

    if (startDate > this.today || endDate > this.today) {
      return false;
    }

    return new Date(startDate) > new Date(endDate);
  }

  isFutureDateSelected(): boolean {
    const startDate = this.form?.value?.startDate as string | null;
    const endDate = this.form?.value?.endDate as string | null;

    return (
      (!!startDate && startDate > this.today) ||
      (!!endDate && endDate > this.today)
    );
  }

  canConfirmSelection(): boolean {
    return (
      !!this.selectedCodice &&
      this.form.valid &&
      !this.isDateRangeInvalid() &&
      !this.isFutureDateSelected()
    );
  }

  onConfirmSelection(): void {
    if (!this.canConfirmSelection()) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      utente: this.form.value.utente ?? this.utente,
      impianto: this.form.value.impianto,
      startDate: this.form.value.startDate,
      endDate: this.form.value.endDate,
    };
    this.listaUtentiImpianti.payLodaOrder.set(payload);
    this.router.navigate(['/orders-page'], {});
  }

  onBack(): void {
    this.loginService.logout();
    this.router.navigate(['/login']);
  }

  resetForm(): void {
    this.form.reset();
    this.selectedCodice = null;
    this.form.patchValue({
      utente: this.utente,
    });
  }
}
