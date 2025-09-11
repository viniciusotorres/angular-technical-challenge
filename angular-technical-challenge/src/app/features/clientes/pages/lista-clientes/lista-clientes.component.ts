import { Component } from '@angular/core';
import {AuthService} from "../../../auth/services/auth/auth.service";
import {MatButtonToggle} from "@angular/material/button-toggle";
import {MatIcon} from "@angular/material/icon";

@Component({
  selector: 'app-lista-clientes',
  standalone: true,
  imports: [
    MatButtonToggle,
    MatIcon
  ],
  templateUrl: './lista-clientes.component.html',
  styleUrl: './lista-clientes.component.scss'
})
export class ListaClientesComponent {

  constructor(private authService: AuthService) {
  }

  logout() {
    this.authService.logout();
  }

}
