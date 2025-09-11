import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginFormComponent } from './login-form.component';
import { CredencialLogin } from '../../interfaces/credencial.interface';
import { By } from '@angular/platform-browser';
import {NoopAnimationsModule} from "@angular/platform-browser/animations";

describe('LoginFormComponent', () => {
  let component: LoginFormComponent;
  let fixture: ComponentFixture<LoginFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginFormComponent, NoopAnimationsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('formulário deve iniciar vazio e inválido', () => {
    const form = component.loginForm;
    expect(form.value.email).toBe('');
    expect(form.value.senha).toBe('');
    expect(form.valid).toBeFalse();
  });

  describe('#onSubmit', () => {
    it('não deve emitir se o formulário for inválido', () => {
      spyOn(component.submitForm, 'emit');

      component.loginForm.controls['email'].setValue('');
      component.loginForm.controls['senha'].setValue('');
      component.onSubmit();

      expect(component.submitForm.emit).not.toHaveBeenCalled();
    });

    it('deve emitir credenciais quando o formulário for válido', () => {
      spyOn(component.submitForm, 'emit');

      const mockCredenciais: CredencialLogin = {
        email: 'admin@gmail.com',
        senha: 'admin'
      };

      component.loginForm.controls['email'].setValue(mockCredenciais.email);
      component.loginForm.controls['senha'].setValue(mockCredenciais.senha);

      component.onSubmit();

      expect(component.submitForm.emit).toHaveBeenCalledWith(mockCredenciais);
    });
  });
});
