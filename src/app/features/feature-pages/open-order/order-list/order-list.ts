import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ListaUtentiImpianti } from '../../../../core/services/lista-utenti-impianti';
import type { OrderListPayload } from '../../../../core/services/lista-utenti-impianti';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
export interface OrdiniResponse {
  righe?: OrdineList[];
}
export interface OrdineList {
  societa?: string;
  cod_for?: string;
  desc_for?: string;
  num_riga?: string;
  data_ordine?: string;
  articolo_descr1?: string;
  articolo_qta?: string;
  classe_art?: string;
  classe_art_descr1?: string;
  classe_art_descr2?: string;
  codice?: string;
  codice_forn?: string;
  fornitore?: string;
  gruppo_merc_acquisti?: string;
  impianto?: string;
  importo_totale?: string;
  importo_unitario?: string;
  importo?: string;
  numero_doc?: string;
  sottogruppo_merc_acquisti?: string;
  um_art?: string;
  tipo_doc?: string;
}
@Component({
  selector: 'app-order-list',
  imports: [CommonModule],
  templateUrl: './order-list.html',
  styleUrls: ['./order-list.scss'],
})
export class OrderList implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly listaUtentiImpianti = inject(ListaUtentiImpianti);
  ordini: OrdineList[] = [];
  private payloadParam: OrderListPayload | null = null;
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const payload = this.listaUtentiImpianti.payLoadList() ?? this.getPayloadFromQueryParams();
    if (payload) {
      this.payloadParam = payload;
      this.listaUtentiImpianti.payLoadList.set(payload);
      this.getListaOrdiniUtente(payload);
    }
  }

  private getPayloadFromQueryParams(): OrderListPayload | null {
    const query = this.route.snapshot.queryParamMap;
    const societa = query.get('societa');
    const tipo_doc = query.get('tipo_doc');
    const numero_doc = query.get('numero_doc');
    const utente = query.get('utente');

    if (!societa || !tipo_doc || !numero_doc) {
      return null;
    }

    return {
      societa,
      tipo_doc,
      numero_doc,
      utente,
    };
  }

  getListaOrdiniUtente(payload: OrderListPayload) {
    this.listaUtentiImpianti.getOrdiniAperti(payload).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response: OrdiniResponse | OrdineList[]) => {
        console.log('Response ricevuta:', response);
        this.ordini = Array.isArray(response) ? response : (response.righe ?? []);
      },
      error: (error) => {
        console.error('Errore nella richiesta:', error);
        // Gestisci l'errore qui
      },
    });
  }

  onBack(): void {
    this.listaUtentiImpianti.payLoadList.set(null);
    this.router.navigate(['/orders-page']);
  }
}
