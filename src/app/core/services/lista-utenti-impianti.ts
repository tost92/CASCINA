import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { ListaImpianti } from '../../features/feature-pages/feature-pages';
import { environment } from '../../../environments/environment.development';
import { Observable } from 'rxjs';

export interface OrderListPayload {
  societa?: string;
  tipo_doc?: string;
  numero_doc?: string;
  utente?: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class ListaUtentiImpianti {
  baseUrl = environment.baseUrl;
  payLoadLogin = signal<any>(null);
  payLodaOrder = signal<any>(null);
  payLoadList = signal<OrderListPayload | null>(null);


  constructor(private readonly http: HttpClient) {}

  getListaUtentiImpianti(utente: string): Observable<ListaImpianti[]> {
    return this.http.post<ListaImpianti[]>(
      this.baseUrl + 'ordini/impiantiutente',
      { utente: utente },
    );
  }

  getListaUtentiImpiantiByCodice(payload: any): Observable<any[]> {
    return this.http.post<any[]>(this.baseUrl + 'ordini/ordiniAperti', payload);
  }

  getOrdiniAperti(payload: any): Observable<any[]> {
    return this.http.post<any[]>(this.baseUrl + 'ordini/ordine', payload);
  }
}
