import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from '../../../../shared/services/base/base.service';
import { Cliente } from '../../interfaces/cliente.interface';
import {environment} from "../../../../../environments/environments";

@Injectable({
  providedIn: 'root'
})
export class ClienteService extends BaseService<Cliente> {
  constructor(protected override http: HttpClient) {
    super(http, `${environment.urlApi}/clientes`);
  }

  listarClientes() {
    return this.listar();
  }

  buscarClientePorId(id: number) {
    return this.buscarPorId(id);
  }

  cadastrarCliente(cliente: Cliente) {
    return this.cadastrar(cliente);
  }

  atualizarCliente(id: number, cliente: Cliente) {
    return this.atualizar(id, cliente);
  }

  deletarCliente(id: number) {
    return this.deletar(id);
  }
}
