import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { FormClienteComponent } from './form-cliente.component';
import { Cliente, ClienteFormData } from '../../interfaces/cliente.interface';

describe('FormClienteComponent', () => {
  let component: FormClienteComponent;
  let fixture: ComponentFixture<FormClienteComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<FormClienteComponent>>;
  let mockData: ClienteFormData;

  const clienteMock: Cliente = {
    id: 1,
    nome: 'João Silva',
    email: 'joao@email.com',
    telefone: '(11) 99999-9999',
    cnpj: '12.345.678/0001-90',
    dataCriacao: '2023-01-01T10:00:00Z',
    dataAtualizacao: '2023-01-01T10:00:00Z'
  };

  beforeEach(async () => {
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    mockData = { isEdit: false };

    await TestBed.configureTestingModule({
      imports: [
        FormClienteComponent,
        ReactiveFormsModule,
        NoopAnimationsModule
      ],
      providers: [
        FormBuilder,
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: mockData }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FormClienteComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('constructor', () => {
    it('should initialize component in create mode when isEdit is false', () => {
      expect(component.isEdit).toBe(false);
      expect(component.clienteForm).toBeDefined();
    });

    it('should initialize component in edit mode when isEdit is true', () => {
      const editData: ClienteFormData = { isEdit: true, cliente: clienteMock };
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [
          FormClienteComponent,
          ReactiveFormsModule,
          NoopAnimationsModule
        ],
        providers: [
          FormBuilder,
          { provide: MatDialogRef, useValue: mockDialogRef },
          { provide: MAT_DIALOG_DATA, useValue: editData }
        ]
      });
      fixture = TestBed.createComponent(FormClienteComponent);
      component = fixture.componentInstance;

      expect(component.isEdit).toBe(true);
    });

    it('should handle undefined data gracefully', () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [
          FormClienteComponent,
          ReactiveFormsModule,
          NoopAnimationsModule
        ],
        providers: [
          FormBuilder,
          { provide: MatDialogRef, useValue: mockDialogRef },
          { provide: MAT_DIALOG_DATA, useValue: null }
        ]
      });
      fixture = TestBed.createComponent(FormClienteComponent);
      component = fixture.componentInstance;

      expect(component.isEdit).toBe(false);
    });
  });

  describe('#ngOnInit', () => {
    it('should populate form when in edit mode with client data', () => {
      component.isEdit = true;
      component.data = { isEdit: true, cliente: clienteMock };
      spyOn(component as any, 'populateForm');

      component.ngOnInit();

      expect(component['populateForm']).toHaveBeenCalledWith(clienteMock);
    });

    it('should not populate form when not in edit mode', () => {
      component.isEdit = false;
      component.data = { isEdit: false };
      spyOn(component as any, 'populateForm');

      component.ngOnInit();

      expect(component['populateForm']).not.toHaveBeenCalled();
    });

    it('should not populate form when in edit mode but no client data', () => {
      component.isEdit = true;
      component.data = { isEdit: true };
      spyOn(component as any, 'populateForm');

      component.ngOnInit();

      expect(component['populateForm']).not.toHaveBeenCalled();
    });
  });

  describe('#createForm', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should create form with all required fields', () => {
      expect(component.clienteForm.get('nome')).toBeTruthy();
      expect(component.clienteForm.get('email')).toBeTruthy();
      expect(component.clienteForm.get('telefone')).toBeTruthy();
      expect(component.clienteForm.get('cnpj')).toBeTruthy();
    });

    it('should set nome field as required with min and max length validators', () => {
      const nomeControl = component.clienteForm.get('nome');

      nomeControl?.setValue('');
      expect(nomeControl?.hasError('required')).toBeTruthy();

      nomeControl?.setValue('a');
      expect(nomeControl?.hasError('minlength')).toBeTruthy();

      nomeControl?.setValue('a'.repeat(101));
      expect(nomeControl?.hasError('maxlength')).toBeTruthy();

      nomeControl?.setValue('João Silva');
      expect(nomeControl?.valid).toBeTruthy();
    });

    it('should set email field as required with email validator', () => {
      const emailControl = component.clienteForm.get('email');

      emailControl?.setValue('');
      expect(emailControl?.hasError('required')).toBeTruthy();

      emailControl?.setValue('email-inválido');
      expect(emailControl?.hasError('email')).toBeTruthy();

      emailControl?.setValue('joao@email.com');
      expect(emailControl?.valid).toBeTruthy();
    });

    it('should set telefone field as required with pattern validator', () => {
      const telefoneControl = component.clienteForm.get('telefone');

      telefoneControl?.setValue('');
      expect(telefoneControl?.hasError('required')).toBeTruthy();

      telefoneControl?.setValue('11999999999');
      expect(telefoneControl?.hasError('pattern')).toBeTruthy();

      telefoneControl?.setValue('(11) 99999-9999');
      expect(telefoneControl?.valid).toBeTruthy();
    });

    it('should set cnpj field as optional with pattern validator', () => {
      const cnpjControl = component.clienteForm.get('cnpj');

      cnpjControl?.setValue('');
      expect(cnpjControl?.valid).toBeTruthy();

      cnpjControl?.setValue('12345678000190');
      expect(cnpjControl?.hasError('pattern')).toBeTruthy();

      cnpjControl?.setValue('12.345.678/0001-90');
      expect(cnpjControl?.valid).toBeTruthy();
    });
  });

  describe('#populateForm', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should populate all form fields with client data', () => {
      component['populateForm'](clienteMock);

      expect(component.clienteForm.get('nome')?.value).toBe(clienteMock.nome);
      expect(component.clienteForm.get('email')?.value).toBe(clienteMock.email);
      expect(component.clienteForm.get('telefone')?.value).toBe(clienteMock.telefone);
      expect(component.clienteForm.get('cnpj')?.value).toBe(clienteMock.cnpj);
    });

    it('should populate form with partial client data', () => {
      const partialClient: Partial<Cliente> = {
        nome: 'João Silva',
        email: 'joao@email.com'
      };

      component['populateForm'](partialClient as Cliente);

      expect(component.clienteForm.get('nome')?.value).toBe(partialClient.nome);
      expect(component.clienteForm.get('email')?.value).toBe(partialClient.email);
      expect(component.clienteForm.get('telefone')?.value).toBeNull();
      expect(component.clienteForm.get('cnpj')?.value).toBeNull();
    });
  });

  describe('#formatTelefone', () => {
    let mockEvent: jasmine.SpyObj<Event>;
    let mockInput: jasmine.SpyObj<HTMLInputElement>;

    beforeEach(() => {
      fixture.detectChanges();
      mockInput = jasmine.createSpyObj('HTMLInputElement', [], { value: '' });
      mockEvent = jasmine.createSpyObj('Event', [], { target: mockInput });
    });

    it('should format telefone with 11 digits correctly', () => {
      mockInput.value = '11999998888';

      component.formatTelefone(mockEvent);

      expect(mockInput.value).toBe('(11) 99999-8888');
    });

    it('should format telefone with 10 digits correctly', () => {
      mockInput.value = '1133334444';

      component.formatTelefone(mockEvent);

      expect(mockInput.value).toBe('(11) 3333-4444');
    });

    it('should handle partial telefone input', () => {
      mockInput.value = '119999';

      component.formatTelefone(mockEvent);

      expect(mockInput.value).toBe('(11) 9999');
    });

    it('should limit telefone to 11 digits', () => {
      mockInput.value = '119999888887777';

      component.formatTelefone(mockEvent);

      expect(mockInput.value).toBe('(11) 99999-8888');
    });

    it('should remove non-numeric characters', () => {
      mockInput.value = '11abc999def99888';

      component.formatTelefone(mockEvent);

      expect(mockInput.value).toBe('(11) 99999-9888');
    });

    it('should set form control value without emitting event', () => {
      const telefoneControl = component.clienteForm.get('telefone');
      spyOn(telefoneControl!, 'setValue');
      mockInput.value = '11999998888';

      component.formatTelefone(mockEvent);

      expect(telefoneControl!.setValue).toHaveBeenCalledWith('(11) 99999-8888', { emitEvent: false });
    });
  });

  describe('#formatCnpj', () => {
    let mockEvent: jasmine.SpyObj<Event>;
    let mockInput: jasmine.SpyObj<HTMLInputElement>;

    beforeEach(() => {
      fixture.detectChanges();
      mockInput = jasmine.createSpyObj('HTMLInputElement', [], { value: '' });
      mockEvent = jasmine.createSpyObj('Event', [], { target: mockInput });
    });

    it('should format CNPJ with 14 digits correctly', () => {
      mockInput.value = '12345678000190';

      component.formatCnpj(mockEvent);

      expect(mockInput.value).toBe('12.345.678/0001-90');
    });

    it('should handle partial CNPJ input', () => {
      mockInput.value = '123456';

      component.formatCnpj(mockEvent);

      expect(mockInput.value).toBe('12.345.6');
    });

    it('should limit CNPJ to 14 digits', () => {
      mockInput.value = '123456780001901234';

      component.formatCnpj(mockEvent);

      expect(mockInput.value).toBe('12.345.678/0001-90');
    });

    it('should remove non-numeric characters', () => {
      mockInput.value = '12abc345def678000190';

      component.formatCnpj(mockEvent);

      expect(mockInput.value).toBe('12.345.678/0001-90');
    });

    it('should set form control value without emitting event', () => {
      const cnpjControl = component.clienteForm.get('cnpj');
      spyOn(cnpjControl!, 'setValue');
      mockInput.value = '12345678000190';

      component.formatCnpj(mockEvent);

      expect(cnpjControl!.setValue).toHaveBeenCalledWith('12.345.678/0001-90', { emitEvent: false });
    });
  });

  describe('#getErrorMessage', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should return required error message for nome field', () => {
      const nomeControl = component.clienteForm.get('nome');
      nomeControl?.setValue('');
      nomeControl?.markAsTouched();

      const errorMessage = component.getErrorMessage('nome');

      expect(errorMessage).toBe('Nome é obrigatório');
    });

    it('should return email error message for invalid email', () => {
      const emailControl = component.clienteForm.get('email');
      emailControl?.setValue('email-inválido');
      emailControl?.markAsTouched();

      const errorMessage = component.getErrorMessage('email');

      expect(errorMessage).toBe('Digite um e-mail válido');
    });

    it('should return minlength error message', () => {
      const nomeControl = component.clienteForm.get('nome');
      nomeControl?.setValue('a');
      nomeControl?.markAsTouched();

      const errorMessage = component.getErrorMessage('nome');

      expect(errorMessage).toBe('Nome deve ter pelo menos 2 caracteres');
    });

    it('should return maxlength error message', () => {
      const nomeControl = component.clienteForm.get('nome');
      nomeControl?.setValue('a'.repeat(101));
      nomeControl?.markAsTouched();

      const errorMessage = component.getErrorMessage('nome');

      expect(errorMessage).toBe('Nome deve ter no máximo 100 caracteres');
    });

    it('should return pattern error message for telefone', () => {
      const telefoneControl = component.clienteForm.get('telefone');
      telefoneControl?.setValue('11999999999');
      telefoneControl?.markAsTouched();

      const errorMessage = component.getErrorMessage('telefone');

      expect(errorMessage).toBe('Formato válido: (11) 99999-9999');
    });

    it('should return pattern error message for cnpj', () => {
      const cnpjControl = component.clienteForm.get('cnpj');
      cnpjControl?.setValue('12345678000190');
      cnpjControl?.markAsTouched();

      const errorMessage = component.getErrorMessage('cnpj');

      expect(errorMessage).toBe('Formato válido: 12.345.678/0001-90');
    });

    it('should return empty string when field is valid', () => {
      const nomeControl = component.clienteForm.get('nome');
      nomeControl?.setValue('João Silva');
      nomeControl?.markAsTouched();

      const errorMessage = component.getErrorMessage('nome');

      expect(errorMessage).toBe('');
    });

    it('should return empty string when field is not touched', () => {
      const nomeControl = component.clienteForm.get('nome');
      nomeControl?.setValue('');

      const errorMessage = component.getErrorMessage('nome');

      expect(errorMessage).toBe('');
    });
  });

  describe('#getFieldLabel', () => {
    it('should return correct label for nome field', () => {
      const label = component['getFieldLabel']('nome');
      expect(label).toBe('Nome');
    });

    it('should return correct label for email field', () => {
      const label = component['getFieldLabel']('email');
      expect(label).toBe('E-mail');
    });

    it('should return correct label for telefone field', () => {
      const label = component['getFieldLabel']('telefone');
      expect(label).toBe('Telefone');
    });

    it('should return correct label for cnpj field', () => {
      const label = component['getFieldLabel']('cnpj');
      expect(label).toBe('CNPJ');
    });

    it('should return field name when label not found', () => {
      const label = component['getFieldLabel']('unknownField');
      expect(label).toBe('unknownField');
    });
  });

  describe('#onSubmit', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should close dialog with client data when form is valid for create mode', () => {
      component.clienteForm.patchValue({
        nome: 'João Silva',
        email: 'joao@email.com',
        telefone: '(11) 99999-9999',
        cnpj: '12.345.678/0001-90'
      });
      component.isEdit = false;
      spyOn(Date.prototype, 'toISOString').and.returnValue('2023-01-01T10:00:00Z');

      component.onSubmit();

      expect(mockDialogRef.close).toHaveBeenCalledWith({
        nome: 'João Silva',
        email: 'joao@email.com',
        telefone: '(11) 99999-9999',
        cnpj: '12.345.678/0001-90',
        dataCriacao: '2023-01-01T10:00:00Z',
        dataAtualizacao: '2023-01-01T10:00:00Z'
      });
    });

    it('should close dialog with client data when form is valid for edit mode', () => {
      component.clienteForm.patchValue({
        nome: 'João Silva Editado',
        email: 'joao.editado@email.com',
        telefone: '(11) 88888-8888',
        cnpj: ''
      });
      component.isEdit = true;
      component.data = { isEdit: true, cliente: clienteMock };
      spyOn(Date.prototype, 'toISOString').and.returnValue('2023-01-02T10:00:00Z');

      component.onSubmit();

      expect(mockDialogRef.close).toHaveBeenCalledWith({
        id: clienteMock.id,
        nome: 'João Silva Editado',
        email: 'joao.editado@email.com',
        telefone: '(11) 88888-8888',
        cnpj: undefined,
        dataCriacao: clienteMock.dataCriacao,
        dataAtualizacao: '2023-01-02T10:00:00Z'
      });
    });

    it('should mark form as touched when form is invalid', () => {
      spyOn(component as any, 'markFormGroupTouched');
      component.clienteForm.patchValue({
        nome: '',
        email: 'email-inválido',
        telefone: '',
        cnpj: ''
      });

      component.onSubmit();

      expect(component['markFormGroupTouched']).toHaveBeenCalled();
      expect(mockDialogRef.close).not.toHaveBeenCalled();
    });

    it('should handle empty cnpj correctly', () => {
      component.clienteForm.patchValue({
        nome: 'João Silva',
        email: 'joao@email.com',
        telefone: '(11) 99999-9999',
        cnpj: ''
      });
      component.isEdit = false;

      component.onSubmit();

      expect(mockDialogRef.close).toHaveBeenCalledWith(jasmine.objectContaining({
        cnpj: undefined
      }));
    });
  });

  describe('#markFormGroupTouched', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should mark all form controls as touched', () => {
      const controls = component.clienteForm.controls;

      component['markFormGroupTouched']();

      Object.keys(controls).forEach(key => {
        expect(controls[key].touched).toBeTruthy();
      });
    });
  });

  describe('#onCancel', () => {
    it('should close dialog without data', () => {
      component.onCancel();

      expect(mockDialogRef.close).toHaveBeenCalledWith();
    });
  });
});
