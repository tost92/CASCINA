import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SnackbarService } from '../../../core/services/snack-bar-service';
import { ListaUtentiImpianti } from '../../../core/services/lista-utenti-impianti';
import type { OrderListPayload } from '../../../core/services/lista-utenti-impianti';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

interface Ordine {
  societa?: string;
  cod_for?: string;
  desc_for?: string;
  data_ordine?: string;
  tipo_doc?: string;
  numero_doc?: string;
  importo?: string;
  [key: string]: unknown;
}

@Component({
  selector: 'app-open-order',
  imports: [CommonModule, FormsModule],
  templateUrl: './open-order.html',
  styleUrl: './open-order.scss',
})
export class OpenOrder implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  ordini: Ordine[] = [];
  ordiniFiltrati: Ordine[] = [];
  fornitori: Map<string, string> = new Map();
  fornitoriOptions: Array<{ codice: string; descrizione: string }> = [];
  selectedFornitoreCodice = '';
  utente: string | null = null;
  selectedOrdine: Ordine | null = null;

  private readonly destroyRef = inject(DestroyRef);
  private readonly snackbarService = inject(SnackbarService);
  private readonly listaUtentiImpianti = inject(ListaUtentiImpianti);

  ngOnInit(): void {
    const payload = this.listaUtentiImpianti.payLodaOrder();
    if (!payload) {
      this.ordini = [];
      this.generateOrdiniForDesc(this.ordini);
      return;
    }

    this.utente = payload.utente ?? null;
    this.listaUtentiImpianti
      .getListaUtentiImpiantiByCodice(payload)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response: any) => {
          console.log('Risposta dalla richiesta:', response.ordini.length);
          if (response.ordini.length > 0) {
            this.ordini = response.ordini;
            this.generateOrdiniForDesc(this.ordini);
          } else {
            this.ordini = [];
            this.generateOrdiniForDesc(this.ordini);
            this.snackbarService.warning(
              'Nessun ordine trovato per i criteri selezionati.',
            );
          }
        },
        error: (error) => {
          console.error('Errore durante la richiesta:', error);
          this.ordini = [];
          this.generateOrdiniForDesc(this.ordini);
        },
      });
  }

  onFornitoreChange(codice: string): void {
    this.selectedFornitoreCodice = codice;
    this.applyFiltroFornitore();
  }

  private applyFiltroFornitore(): void {
    this.ordiniFiltrati = this.selectedFornitoreCodice
      ? this.ordini.filter(
          (ordine) => ordine.cod_for === this.selectedFornitoreCodice,
        )
      : [...this.ordini];
  }

  generateOrdiniForDesc(ordini: Ordine[]): void {
    this.fornitori.clear();

    ordini.forEach((ordine) => {
      const codiceFornitore = ordine?.cod_for;
      const descrizioneFornitore = ordine?.desc_for;

      if (!codiceFornitore || !descrizioneFornitore) {
        return;
      }

      if (!this.fornitori.has(codiceFornitore)) {
        this.fornitori.set(codiceFornitore, descrizioneFornitore);
      }
    });

    this.fornitoriOptions = Array.from(this.fornitori.entries()).map(
      ([codice, descrizione]) => ({ codice, descrizione }),
    );

    if (
      this.selectedFornitoreCodice &&
      !this.fornitori.has(this.selectedFornitoreCodice)
    ) {
      this.selectedFornitoreCodice = '';
    }

    this.applyFiltroFornitore();
  }

  seleziona(ordine: Ordine): void {
    this.selectedOrdine = ordine;

    const payload: OrderListPayload = {
      societa: ordine.societa,
      tipo_doc: ordine.tipo_doc,
      numero_doc: ordine.numero_doc,
      utente: this.utente,
    };
    this.listaUtentiImpianti.payLoadList.set(payload);
    this.router.navigate(['/order-list'], {
      queryParams: {
        societa: payload.societa,
        tipo_doc: payload.tipo_doc,
        numero_doc: payload.numero_doc,
        utente: payload.utente,
      },
    });
  }

  onBack(): void {
    this.listaUtentiImpianti.payLodaOrder.set(null);
    this.router.navigate(['/feature-pages']);
  }
}
