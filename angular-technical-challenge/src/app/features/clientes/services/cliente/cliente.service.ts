import {Injectable} from '@angular/core';
import {BaseService} from "../../../../shared/services/base/base.service";
import {Cliente} from "../../interfaces/cliente.interface";
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../../../environments/environments";

@Injectable({
  providedIn: 'root'
})
export class ClienteService extends BaseService<Cliente> {
  constructor(protected override http: HttpClient,) {
    super(http, `${environment.urlApi}/clientes`);
  }

  listarClientes() {
    return this.listar('clientes');
  }

  buscarClientePorId(id: number) {
    return this.buscarPorId('cliente', id);
  }

  cadastrarCliente(cliente: Cliente) {
    return this.cadastrar('cliente', cliente);
  }

  atualizarCliente(id: number, cliente: Cliente) {
    return this.atualizar('cliente', id, cliente);
  }

  deletarCliente(id: number) {
    return this.deletar('cliente', id);
  }


}
