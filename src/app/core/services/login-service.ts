import { Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginRequest {
  utente: string;
  password: string;
  accesso: string;
}

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  url = environment.baseUrl;
  redirectUrl: string | undefined;
  readonly userDetailsSubject = signal<any>(null);
  constructor(private readonly http: HttpClient) {}

  getLogin(login: LoginRequest): Observable<any> {
    return this.http.post(this.url + 'auth/login', login);
  }

  getValidateByLogin(verify: boolean): void {
    this.userDetailsSubject.set(verify);
  }

  logout(): void {
    this.userDetailsSubject.set(false);
    this.redirectUrl = undefined;
  }
}
