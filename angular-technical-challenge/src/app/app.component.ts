import {Component} from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatListModule} from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatButtonModule} from "@angular/material/button";
import {NotificacaoService} from "./shared/services/notificacao/notificacao.service";
import {AuthService} from "./features/auth/services/auth/auth.service";
import {ConfirmacaoService} from "./shared/services/confirmacao/confirmacao.service";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    MatSlideToggleModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatToolbarModule,
    MatButtonModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  sidenavOpened = false;

  constructor(
    private notificacaoService: NotificacaoService,
    private authService: AuthService,
    private confirmacaoService: ConfirmacaoService,
    private router: Router) {
  }

  logout() {
    this.confirmacaoService.confirmLogout().subscribe(confirmado => {
      if (confirmado) {
        this.authService.logout();
        this.notificacaoService.showSuccess('Logout realizado com sucesso!');
      }
    });
  }

  irParaSePagina(): void {
    this.sidenavOpened = false;
    this.router.navigate(['/nao-encontrado']);
  }

  irParaClientes(): void {
    this.sidenavOpened = false;
    this.router.navigate(['/clientes']);
  }

  estaLogado(): boolean {
    return this.authService.estaLogado();
  }
}
