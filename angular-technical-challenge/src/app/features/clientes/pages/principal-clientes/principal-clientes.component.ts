import { Component } from '@angular/core';
import {ListaClientesComponent} from "../../components/lista-clientes/lista-clientes.component";
import {FiltroClientesComponent} from "../../components/filtro-clientes/filtro-clientes.component";
import {TableCommonComponent} from "../../../../shared/components/table-common/table-common.component";
import {Cliente} from "../../interfaces/cliente.interface";
import {MatDialog} from "@angular/material/dialog";
import {DetalhesClienteComponent} from "../detalhes-cliente/detalhes-cliente.component";
import {MatIcon} from "@angular/material/icon";
import {MatButtonModule} from "@angular/material/button";

@Component({
  selector: 'app-principal-clientes',
  standalone: true,
  imports: [
    ListaClientesComponent,
    FiltroClientesComponent,
    MatButtonModule,
    MatIcon
  ],
  templateUrl: './principal-clientes.component.html',
  styleUrl: './principal-clientes.component.scss'
})
export class PrincipalClientesComponent {
  termoPesquisa: string = '';

  constructor(private dialog: MatDialog) {}


  onFiltrar(termo: string): void {
    this.termoPesquisa = termo;
  }

  onLimparFiltro(): void {
    this.termoPesquisa = '';
  }

  editar(cliente: Cliente): void {
    console.log('editar', cliente);
  }

  deletar(cliente: Cliente): void {
    console.log('deletar', cliente);
  }

  detalhar(cliente: Cliente): void {
    this.dialog.open(DetalhesClienteComponent, {
      width: '400px',
      data: cliente
    });  }
}
