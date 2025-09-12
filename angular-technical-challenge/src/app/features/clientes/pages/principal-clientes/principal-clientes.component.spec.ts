import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrincipalClientesComponent } from './principal-clientes.component';

import { of } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ClienteService } from '../../services/cliente/cliente.service';
import { NotificacaoService } from '../../../../shared/services/notificacao/notificacao.service';
import { ConfirmacaoService } from '../../../../shared/services/confirmacao/confirmacao.service';
import { Cliente } from '../../interfaces/cliente.interface';

describe('PrincipalClientesComponent', () => {
  let component: PrincipalClientesComponent;
  let fixture: ComponentFixture<PrincipalClientesComponent>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let clienteServiceSpy: jasmine.SpyObj<ClienteService>;
  let notificacaoServiceSpy: jasmine.SpyObj<NotificacaoService>;
  let confirmacaoServiceSpy: jasmine.SpyObj<ConfirmacaoService>;

  const mockCliente: Cliente = {
    id: 1,
    nome: 'Cliente Teste',
    email: 'teste@email.com',
    telefone: '123456',
    cnpj: '123456789',
    dataCriacao: '',
    dataAtualizacao: ''
  };

  beforeEach(async () => {
    dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    clienteServiceSpy = jasmine.createSpyObj('ClienteService', ['listarClientes', 'deletarCliente', 'cadastrarCliente', 'atualizarCliente']);
    clienteServiceSpy.listarClientes.and.returnValue(of([]));
    notificacaoServiceSpy = jasmine.createSpyObj('NotificacaoService', ['showSuccess', 'showError']);
    confirmacaoServiceSpy = jasmine.createSpyObj('ConfirmacaoService', ['confirmDelete', 'confirmSave']);

    await TestBed.configureTestingModule({
      imports: [PrincipalClientesComponent],
      providers: [
        { provide: MatDialog, useValue: dialogSpy },
        { provide: ClienteService, useValue: clienteServiceSpy },
        { provide: NotificacaoService, useValue: notificacaoServiceSpy },
        { provide: ConfirmacaoService, useValue: confirmacaoServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(PrincipalClientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  describe('#onFiltrar', () => {
    it('deve atualizar termoPesquisa', () => {
      component.onFiltrar('abc');
      expect(component.termoPesquisa).toBe('abc');
    });
  });

  describe('#onLimparFiltro', () => {
    it('deve limpar termoPesquisa', () => {
      component.termoPesquisa = 'teste';
      component.onLimparFiltro();
      expect(component.termoPesquisa).toBe('');
    });
  });

  describe('#detalhar', () => {
    it('deve abrir o dialog DetalhesClienteComponent', () => {
      dialogSpy.open.and.returnValue({ afterClosed: () => of(true) } as any);
      component.detalhar(mockCliente);
      expect(dialogSpy.open).toHaveBeenCalled();
    });
  });

  describe('#deletar', () => {
    it('deve chamar auxiliarDeletar se confirmado', () => {
      spyOn<any>(component, 'auxiliarDeletar');
      confirmacaoServiceSpy.confirmDelete.and.returnValue(of(true));
      component.deletar(mockCliente);
      expect(component['auxiliarDeletar']).toHaveBeenCalledWith(mockCliente.id);
    });
    it('não deve chamar auxiliarDeletar se não confirmado', () => {
      spyOn<any>(component, 'auxiliarDeletar');
      confirmacaoServiceSpy.confirmDelete.and.returnValue(of(false));
      component.deletar(mockCliente);
      expect(component['auxiliarDeletar']).not.toHaveBeenCalled();
    });

  });
  describe('#cadastrarCliente', () => {
    it('deve abrir o dialog FormClienteComponent e cadastrar cliente se confirmado', () => {
      const novoCliente = {
        id: 2,
        nome: 'Novo Cliente',
        email: 'novo@email.com',
        telefone: '999999',
        cnpj: '987654321',
        dataCriacao: '',
        dataAtualizacao: ''
      };
      const dialogRefSpy = { afterClosed: () => of(novoCliente) };
      dialogSpy.open.and.returnValue(dialogRefSpy as any);
      confirmacaoServiceSpy.confirmSave.and.returnValue(of(true));
      spyOn<any>(component, 'auxiliarCadastrar');
      component.cadastrarCliente();
      expect(dialogSpy.open).toHaveBeenCalled();
      expect(confirmacaoServiceSpy.confirmSave).toHaveBeenCalled();
      expect(component['auxiliarCadastrar']).toHaveBeenCalledWith(novoCliente);
    });
    it('não deve cadastrar cliente se não confirmado', () => {
      const dialogRefSpy = { afterClosed: () => of({ nome: 'Novo Cliente' }) };
      dialogSpy.open.and.returnValue(dialogRefSpy as any);
      confirmacaoServiceSpy.confirmSave.and.returnValue(of(false));
      spyOn<any>(component, 'auxiliarCadastrar');
      component.cadastrarCliente();
      expect(component['auxiliarCadastrar']).not.toHaveBeenCalled();
    });
    it('não deve cadastrar cliente se dialog fechado sem resultado', () => {
      const dialogRefSpy = { afterClosed: () => of(undefined) };
      dialogSpy.open.and.returnValue(dialogRefSpy as any);
      spyOn<any>(component, 'auxiliarCadastrar');
      component.cadastrarCliente();
      expect(component['auxiliarCadastrar']).not.toHaveBeenCalled();
    });
  });

  describe('#editar', () => {
    it('deve abrir o dialog FormClienteComponent e editar cliente se confirmado', () => {
      const dialogRefSpy = { afterClosed: () => of({ ...mockCliente, nome: 'Editado' }) };
      dialogSpy.open.and.returnValue(dialogRefSpy as any);
      confirmacaoServiceSpy.confirmSave.and.returnValue(of(true));
      spyOn<any>(component, 'auxiliarEditar');
      component.editar(mockCliente);
      expect(dialogSpy.open).toHaveBeenCalled();
      expect(confirmacaoServiceSpy.confirmSave).toHaveBeenCalled();
      expect(component['auxiliarEditar']).toHaveBeenCalledWith({ ...mockCliente, nome: 'Editado' });
    });
    it('não deve editar cliente se não confirmado', () => {
      const dialogRefSpy = { afterClosed: () => of({ ...mockCliente, nome: 'Editado' }) };
      dialogSpy.open.and.returnValue(dialogRefSpy as any);
      confirmacaoServiceSpy.confirmSave.and.returnValue(of(false));
      spyOn<any>(component, 'auxiliarEditar');
      component.editar(mockCliente);
      expect(component['auxiliarEditar']).not.toHaveBeenCalled();
    });
    it('não deve editar cliente se dialog fechado sem resultado', () => {
      const dialogRefSpy = { afterClosed: () => of(undefined) };
      dialogSpy.open.and.returnValue(dialogRefSpy as any);
      spyOn<any>(component, 'auxiliarEditar');
      component.editar(mockCliente);
      expect(component['auxiliarEditar']).not.toHaveBeenCalled();
    });
  });

  describe('#auxiliarDeletar', () => {
    it('deve deletar cliente e mostrar sucesso', () => {
  clienteServiceSpy.deletarCliente.and.returnValue(of(void 0));
      component.listaClientes = { listarClientes: jasmine.createSpy('listarClientes') } as any;
      component['auxiliarDeletar'](mockCliente.id);
      expect(clienteServiceSpy.deletarCliente).toHaveBeenCalledWith(mockCliente.id);
      expect(component.listaClientes.listarClientes).toHaveBeenCalled();
      expect(notificacaoServiceSpy.showSuccess).toHaveBeenCalledWith('Cliente deletado com sucesso!');
    });
    it('deve mostrar erro ao falhar', () => {
      clienteServiceSpy.deletarCliente.and.returnValue({ subscribe: (obj: any) => obj.error('erro') } as any);
      component.listaClientes = { listarClientes: jasmine.createSpy('listarClientes') } as any;
      spyOn(console, 'error');
      component['auxiliarDeletar'](mockCliente.id);
      expect(notificacaoServiceSpy.showError).toHaveBeenCalledWith('Erro ao deletar cliente');
      expect(console.error).toHaveBeenCalled();
    });
  });

  describe('#auxiliarCadastrar', () => {
    it('deve cadastrar cliente e mostrar sucesso', () => {
      clienteServiceSpy.cadastrarCliente.and.returnValue(of(mockCliente));
      component.listaClientes = { listarClientes: jasmine.createSpy('listarClientes') } as any;
      component['auxiliarCadastrar'](mockCliente);
      expect(clienteServiceSpy.cadastrarCliente).toHaveBeenCalledWith(mockCliente);
      expect(component.listaClientes.listarClientes).toHaveBeenCalled();
      expect(notificacaoServiceSpy.showSuccess).toHaveBeenCalledWith('Cliente cadastrado com sucesso!');
    });
    it('deve mostrar erro ao falhar', () => {
      clienteServiceSpy.cadastrarCliente.and.returnValue({ subscribe: (obj: any) => obj.error('erro') } as any);
      component.listaClientes = { listarClientes: jasmine.createSpy('listarClientes') } as any;
      spyOn(console, 'error');
      component['auxiliarCadastrar'](mockCliente);
      expect(notificacaoServiceSpy.showError).toHaveBeenCalledWith('Erro ao cadastrado cliente');
      expect(console.error).toHaveBeenCalled();
    });
  });

  describe('#auxiliarEditar', () => {
    it('deve editar cliente e mostrar sucesso', () => {
      clienteServiceSpy.atualizarCliente.and.returnValue(of(mockCliente));
      component.listaClientes = { listarClientes: jasmine.createSpy('listarClientes') } as any;
      component['auxiliarEditar'](mockCliente);
      expect(clienteServiceSpy.atualizarCliente).toHaveBeenCalledWith(mockCliente.id, mockCliente);
      expect(component.listaClientes.listarClientes).toHaveBeenCalled();
      expect(notificacaoServiceSpy.showSuccess).toHaveBeenCalledWith('Cliente atualizado com sucesso!');
    });
    it('deve mostrar erro ao falhar', () => {
      clienteServiceSpy.atualizarCliente.and.returnValue({ subscribe: (obj: any) => obj.error('erro') } as any);
      component.listaClientes = { listarClientes: jasmine.createSpy('listarClientes') } as any;
      spyOn(console, 'error');
      component['auxiliarEditar'](mockCliente);
      expect(notificacaoServiceSpy.showError).toHaveBeenCalledWith('Erro ao atualizar cliente');
      expect(console.error).toHaveBeenCalled();
    });
  });
});
