import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalhesClienteComponent } from './detalhes-cliente.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Cliente } from '../../interfaces/cliente.interface';

describe('DetalhesClienteComponent', () => {
  let component: DetalhesClienteComponent;
  let fixture: ComponentFixture<DetalhesClienteComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<DetalhesClienteComponent>>;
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
    dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      imports: [DetalhesClienteComponent],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: mockCliente },
        { provide: MatDialogRef, useValue: dialogRefSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DetalhesClienteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  describe('#close', () => {
    it('deve chamar dialogRef.close()', () => {
      component.close();
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });
});
