import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LoginRequest, LoginService } from '../../core/services/login-service';
import { Router } from '@angular/router';
import { ListaUtentiImpianti } from '../../core/services/lista-utenti-impianti';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login implements OnInit {
  fb = inject(FormBuilder);
  loginService = inject(LoginService);
  router = inject(Router);
  form!: FormGroup;
  listaUtentiService = inject(ListaUtentiImpianti);

  ngOnInit(): void {
    this.loginService.logout();
    this.generateFormLogin();
  }
  generateFormLogin() {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const loginFormValue = this.form.getRawValue() as {
      email: string;
      password: string;
    };

    const loginPayload: LoginRequest = {
      utente: loginFormValue.email,
      password: loginFormValue.password,
      accesso: 'MDC',
    };

    this.loginService.getLogin(loginPayload).subscribe({
      next: (response) => {
        const isValid = !!response?.success;
        this.loginService.getValidateByLogin(isValid);

        if (!isValid) {
          console.error('Login failed: credentials not valid');
          return;
        }

        if (this.loginService.redirectUrl) {
          const target = this.loginService.redirectUrl;
          this.loginService.redirectUrl = undefined;
          this.router.navigateByUrl(target);
          return;
        }
        this.listaUtentiService.payLoadLogin.set(loginFormValue.email);
        this.router.navigate(['/feature-pages'], {
        });

      },
      error: (error) => {
        console.error('Login failed:', error);
      },
    });
  }
}
