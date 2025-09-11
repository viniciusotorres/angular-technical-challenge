import {Component, ViewChild} from '@angular/core';
import {ListaClientesComponent} from "../../components/lista-clientes/lista-clientes.component";
import {FiltroClientesComponent} from "../../components/filtro-clientes/filtro-clientes.component";
import {TableCommonComponent} from "../../../../shared/components/table-common/table-common.component";
import {Cliente} from "../../interfaces/cliente.interface";
import {MatDialog} from "@angular/material/dialog";
import {DetalhesClienteComponent} from "../detalhes-cliente/detalhes-cliente.component";
import {MatIcon} from "@angular/material/icon";
import {MatButtonModule} from "@angular/material/button";
import {FormClienteComponent} from "../form-cliente/form-cliente.component";
import {ClienteService} from "../../services/cliente/cliente.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {NotificacaoService} from "../../../../shared/services/notificacao/notificacao.service";
import {ConfirmacaoService} from "../../../../shared/services/confirmacao/confirmacao.service";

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

  @ViewChild('listaClientes') listaClientes!: ListaClientesComponent;

  constructor(
    private dialog: MatDialog,
    private clientesService: ClienteService,
    private notificacaoService: NotificacaoService,
    private confirmacaoService: ConfirmacaoService) {
  }

  onFiltrar(termo: string): void {
    this.termoPesquisa = termo;
  }

  onLimparFiltro(): void {
    this.termoPesquisa = '';
  }

  deletar(cliente: Cliente): void {
    this.confirmacaoService.confirmDelete(`o cliente ${cliente.nome}`)
      .subscribe(result => {
        if (result) {
          this.auxiliarDeletar(cliente.id);
        }
      });
  }

  detalhar(cliente: Cliente): void {
    this.dialog.open(DetalhesClienteComponent, {
      width: '700px',
      maxWidth: '90vw',
      data: cliente,
      panelClass: 'custom-dialog-container'
    });
  }

  cadastrarCliente(): void {
    const dialogRef = this.dialog.open(FormClienteComponent, {
      width: '600px',
      maxWidth: '90vw',
      data: {isEdit: false},
      disableClose: true,
      panelClass: 'custom-dialog-container'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.confirmacaoService.confirmSave('Deseja cadastrar este cliente?')
          .subscribe(confirm => {
            if (confirm) {
              this.auxiliarCadastrar(result);
            }
          });
      }
    });
  }

  editar(cliente: Cliente): void {
    const dialogRef = this.dialog.open(FormClienteComponent, {
      width: '600px',
      maxWidth: '90vw',
      data: {
        cliente: cliente,
        isEdit: true
      },
      disableClose: true,
      panelClass: 'custom-dialog-container'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.confirmacaoService.confirmSave('Deseja salvar as alterações deste cliente?')
          .subscribe(confirm => {
            if (confirm) {
              this.auxiliarEditar(result);
            }
          });
      }
    });
  }

  private auxiliarDeletar(clienteId: number): void {
    this.clientesService.deletarCliente(clienteId).subscribe({
      next: () => {
        this.listaClientes.listarClientes();
        this.notificacaoService.showSuccess('Cliente deletado com sucesso!');
      },
      error: (error) => {
        this.notificacaoService.showError('Erro ao deletar cliente');
        console.error('Erro ao deletar cliente:', error);
      }
    });
  }

  private auxiliarCadastrar(cliente: Cliente): void {
    this.clientesService.cadastrarCliente(cliente).subscribe({
      next: (clienteCadastrado) => {
        this.listaClientes.listarClientes()
        this.notificacaoService.showSuccess('Cliente cadastrado com sucesso!')
      },
      error: (error) => {
        this.notificacaoService.showError('Erro ao cadastrado cliente');
        console.error('Erro ao cadastrar cliente:', error);
      }
    });
  }

  private auxiliarEditar(cliente: Cliente): void {
    this.clientesService.atualizarCliente(cliente.id, cliente).subscribe({
      next: (clienteCadastrado) => {
        this.listaClientes.listarClientes()

        this.notificacaoService.showSuccess('Cliente atualizado com sucesso!')
      },
      error: (error) => {
        this.notificacaoService.showError('Erro ao atualizar cliente');
        console.error('Erro ao cadastrar cliente:', error);
      }
    });

  }
}
