import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import { MatButtonToggle } from "@angular/material/button-toggle";
import { MatIcon } from "@angular/material/icon";
import { TableCommonComponent } from '../../../../shared/components/table-common/table-common.component';
import { ClienteService } from "../../services/cliente/cliente.service";
import { Cliente } from "../../interfaces/cliente.interface";
import { MatTableDataSource } from "@angular/material/table";
import { MatSort } from "@angular/material/sort";

@Component({
  selector: 'app-lista-clientes',
  standalone: true,
  imports: [
    TableCommonComponent
  ],
  templateUrl: './lista-clientes.component.html',
  styleUrl: './lista-clientes.component.scss'
})
export class ListaClientesComponent implements OnInit, AfterViewInit, OnChanges {
  @Input() termoPesquisa: string = '';

  @Output() editarItem = new EventEmitter<any>();
  @Output() deletarItem = new EventEmitter<any>();
  @Output() detalharItem = new EventEmitter<any>();

  dataSource = new MatTableDataSource<Cliente>();
  clientesOriginais: Cliente[] = [];

  columnLabels: Record<string, string> = {
    id: 'ID',
    nome: 'Nome',
    email: 'E-mail',
    telefone: 'Telefone',
    cnpj: 'CNPJ',
    dataCriacao: 'Dt. Criação',
    dataAtualizacao: 'Dt. Atualização'
  };

  columns = Object.keys(this.columnLabels);
  displayedColumns = [...this.columns, 'acoes'];

  @ViewChild(MatSort) sort!: MatSort;

  constructor(private clientesService: ClienteService) {
  }

  ngOnInit(): void {
    this.listarClientes();
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['termoPesquisa']) {
      this.aplicarFiltro();
    }
  }

  listarClientes(): void {
    this.clientesService.listarClientes().subscribe({
      next: (clientes: Cliente[]) => {
        this.clientesOriginais = clientes.map(cliente => ({
          ...cliente,
          dataCriacao: new Date(cliente.dataCriacao)
            .toLocaleString('pt-BR', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            }),
          dataAtualizacao: new Date(cliente.dataAtualizacao)
            .toLocaleString('pt-BR', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            }),

        }));
        this.dataSource.data = this.clientesOriginais;
        this.aplicarFiltro();
      },
      error: (err) => {
        console.error('Erro ao listar clientes:', err);
      }
    });
  }

  public aplicarFiltro(): void {
    if (!this.termoPesquisa || this.termoPesquisa.trim() === '') {
      this.dataSource.data = this.clientesOriginais;
    } else {
      const termoLowerCase = this.termoPesquisa.toLowerCase().trim();

      const clientesFiltrados = this.clientesOriginais.filter(cliente =>
        cliente.nome?.toLowerCase().includes(termoLowerCase) ||
        cliente.email?.toLowerCase().includes(termoLowerCase) ||
        cliente.telefone?.toLowerCase().includes(termoLowerCase) ||
        cliente.cnpj?.toLowerCase().includes(termoLowerCase) ||
        cliente.id?.toString().includes(termoLowerCase)
      );

      this.dataSource.data = clientesFiltrados;
    }
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  editar(cliente: Cliente): void {
    this.editarItem.emit(cliente);
  }

  deletar(cliente: Cliente): void {
    this.deletarItem.emit(cliente);
  }

  detalhar(cliente: Cliente): void {
    this.detalharItem.emit(cliente);
  }

}
