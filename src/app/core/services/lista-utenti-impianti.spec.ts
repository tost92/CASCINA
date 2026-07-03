import { TestBed } from '@angular/core/testing';

import { ListaUtentiImpianti } from './lista-utenti-impianti';

describe('ListaUtentiImpianti', () => {
  let service: ListaUtentiImpianti;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ListaUtentiImpianti);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
