import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaClientesComponent } from './lista-clientes.component';

import { of, throwError } from 'rxjs';
import { ClienteService } from '../../services/cliente/cliente.service';
import { Cliente } from '../../interfaces/cliente.interface';

describe('ListaClientesComponent', () => {
  let component: ListaClientesComponent;
  let fixture: ComponentFixture<ListaClientesComponent>;
  let clienteServiceSpy: jasmine.SpyObj<ClienteService>;

  const mockClientes: Cliente[] = [
    { id: 1, nome: 'Ana', email: 'ana@email.com', telefone: '1111', cnpj: '123', dataCriacao: '', dataAtualizacao: '' },
    { id: 2, nome: 'Beto', email: 'beto@email.com', telefone: '2222', cnpj: '456', dataCriacao: '', dataAtualizacao: '' }
  ];

  beforeEach(async () => {
    clienteServiceSpy = jasmine.createSpyObj('ClienteService', ['listarClientes']);
      clienteServiceSpy.listarClientes.and.returnValue(of([]));


    await TestBed.configureTestingModule({
      imports: [ListaClientesComponent],
      providers: [
        { provide: ClienteService, useValue: clienteServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ListaClientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  describe('#listarClientes', () => {
    it('deve popular clientesOriginais e dataSource.data ao listar', () => {
      clienteServiceSpy.listarClientes.and.returnValue(of(mockClientes));
      component.listarClientes();
      expect(component.clientesOriginais.length).toBe(2);
      expect(component.dataSource.data.length).toBe(2);
    });

    it('deve tratar erro ao listar clientes', () => {
      spyOn(console, 'error');
      clienteServiceSpy.listarClientes.and.returnValue(throwError(() => new Error('erro')));
      component.listarClientes();
      expect(console.error).toHaveBeenCalled();
    });
  });

  describe('#aplicarFiltro', () => {
    beforeEach(() => {
      component.clientesOriginais = mockClientes;
    });

    it('deve mostrar todos clientes se termoPesquisa vazio', () => {
      component.termoPesquisa = '';
      (component as any).aplicarFiltro();
      expect(component.dataSource.data.length).toBe(2);
    });

    it('deve filtrar clientes pelo nome', () => {
      component.termoPesquisa = 'ana';
      (component as any).aplicarFiltro();
      expect(component.dataSource.data.length).toBe(1);
      expect(component.dataSource.data[0].nome).toBe('Ana');
    });
  });

  describe('#editar', () => {
    it('deve emitir editarItem', () => {
      spyOn(component.editarItem, 'emit');
      const cliente = mockClientes[0];
      component.editar(cliente);
      expect(component.editarItem.emit).toHaveBeenCalledWith(cliente);
    });
  });

  describe('#deletar', () => {
    it('deve emitir deletarItem', () => {
      spyOn(component.deletarItem, 'emit');
      const cliente = mockClientes[0];
      component.deletar(cliente);
      expect(component.deletarItem.emit).toHaveBeenCalledWith(cliente);
    });
  });

  describe('#detalhar', () => {
    it('deve emitir detalharItem', () => {
      spyOn(component.detalharItem, 'emit');
      const cliente = mockClientes[0];
      component.detalhar(cliente);
      expect(component.detalharItem.emit).toHaveBeenCalledWith(cliente);
    });
  });
});
