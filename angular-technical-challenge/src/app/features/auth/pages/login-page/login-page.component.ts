import {Component} from '@angular/core';
import {MatCardModule} from "@angular/material/card";
import {LoginFormComponent} from "../../components/login-form/login-form.component";
import {CommonModule} from "@angular/common";
import {Router} from "@angular/router";
import {AuthService} from "../../services/auth/auth.service";
import {delay, map} from 'rxjs';
import {MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar';
import {CredencialLogin} from "../../interfaces/credencial.interface";
import {ClienteService} from "../../../clientes/services/cliente/cliente.service";


@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, LoginFormComponent, MatCardModule, MatSnackBarModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  constructor(private authService: AuthService, private router: Router, private snackBar: MatSnackBar, private clienteService: ClienteService) {
  }

  ngOnInit() {
    this.testarRequisicaoSemToken();
  }

  testarRequisicaoSemToken() {
    console.log('🔴 Testando requisição SEM token...');
    this.clienteService.listarClientes().subscribe({
      next: (clientes) => {
        console.log('✅ GET /clientes funcionou (rota pública):', clientes);
      },
      error: (error) => {
        console.error('❌ Erro na requisição:', error);
      }
    });
  }

  login(credentials: CredencialLogin) {
    this.verifyUser({
      email: credentials.email,
      password: credentials.senha
    });
  }

  private verifyUser(credentials: { email: string; password: string }) {
    this.authService.verifyUser(credentials.email, credentials.password).subscribe({
      next: (result) => {
        if (!result.success) {
          this.snackBar.open('Usuário ou senha inválidos', 'Fechar', { duration: 3000 });
          return;
        }
        this.processLogin();
      },
      error: (error) => {
        console.error('Erro ao verificar usuário:', error);
        alert('Erro ao tentar realizar login');
      }
    });
  }

  private processLogin() {
    this.authService.login().pipe(
      delay(500),
      map((res: any) => this.handleToken(res))
    ).subscribe({
      next: (token) => this.onLoginSuccess(token),
      error: (err: any) => this.onLoginError(err)
    });
  }

  private handleToken(res: any): string {
    const token = res.token;
    if (!token) {
      throw new Error('Token não recebido');
    }
    const tokenEncoded = btoa(token);
    const expireDate = new Date();
    expireDate.setDate(expireDate.getDate() + 1);
    document.cookie = `token=${tokenEncoded};expires=${expireDate.toUTCString()};path=/`;

    return token;
  }

  private onLoginSuccess(token: string) {
    if (token) {
      this.snackBar.open('Login realizado', 'Fechar', { duration: 3000 });
      this.router.navigate(['/clientes']);
    }
  }

  private onLoginError(err: any) {
    console.error('Erro inesperado:', err);
    this.snackBar.open('Erro inesperado', 'Fechar', { duration: 3000 });
    alert('Erro inesperado ao realizar login');
  }
}

