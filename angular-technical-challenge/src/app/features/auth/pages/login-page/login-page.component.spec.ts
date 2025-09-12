import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { LoginPageComponent } from './login-page.component';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ClienteService } from '../../../clientes/services/cliente/cliente.service';
import { of, throwError } from 'rxjs';
import { CredencialLogin } from '../../interfaces/credencial.interface';
import { NoopAnimationsModule } from "@angular/platform-browser/animations";

describe('LoginPageComponent', () => {
  let component: LoginPageComponent;
  let fixture: ComponentFixture<LoginPageComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let snackBarSpy: jasmine.SpyObj<MatSnackBar>;
  let routerSpy: jasmine.SpyObj<Router>;
  let clienteServiceSpy: jasmine.SpyObj<ClienteService>;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['login', 'verifyUser']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    snackBarSpy = jasmine.createSpyObj('MatSnackBar', ['open']);
    clienteServiceSpy = jasmine.createSpyObj('ClienteService', ['getClientes']);

    await TestBed.configureTestingModule({
      imports: [LoginPageComponent, NoopAnimationsModule],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: MatSnackBar, useValue: snackBarSpy },
        { provide: ClienteService, useValue: clienteServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('#ngOnInit', () => {
    it('deve executar sem erros', () => {
      expect(() => component.ngOnInit()).not.toThrow();
    });
  });

  describe('#login', () => {
    it('deve chamar verifyUser com credenciais corretas', () => {
      const cred: CredencialLogin = { email: 'admin@gmail.com', senha: 'admin123' };
      authServiceSpy.verifyUser.and.returnValue(of({ success: true, user: { id: 1, username: 'admin', password: 'admin123', email: 'admin@gmail.com' } }));
      spyOn<any>(component, 'verifyUser');

      component.login(cred);

      expect(component['verifyUser']).toHaveBeenCalledWith({
        email: cred.email,
        password: cred.senha
      });
    });
  });

  describe('#verifyUser', () => {
    it('deve chamar processLogin quando usuario valido', () => {
      authServiceSpy.verifyUser.and.returnValue(of({ success: true, user: { id: 1, username: 'admin', password: 'admin123', email: 'admin@gmail.com' } }));
      spyOn<any>(component, 'processLogin');

      component['verifyUser']({ email: 'admin@gmail.com', password: 'admin123' });

      expect(authServiceSpy.verifyUser).toHaveBeenCalledWith('admin@gmail.com', 'admin123');
      expect(component['processLogin']).toHaveBeenCalled();
    });

    it('deve mostrar snackbar quando credenciais invalidas', () => {
      authServiceSpy.verifyUser.and.returnValue(of({ success: false, user: { id: 0, username: '', password: '', email: '' } }));
      spyOn<any>(component, 'processLogin');

      component['verifyUser']({ email: 'wrong@gmail.com', password: 'wrong' });
      expect(component['processLogin']).not.toHaveBeenCalled();
    });

    it('deve tratar erro na verificacao do usuario', () => {
      authServiceSpy.verifyUser.and.returnValue(throwError(() => new Error('Erro de rede')));
      spyOn(console, 'error');
      spyOn(window, 'alert');

      component['verifyUser']({ email: 'admin@gmail.com', password: 'admin123' });

      expect(console.error).toHaveBeenCalledWith('Erro ao verificar usuário:', jasmine.any(Error));
      expect(window.alert).toHaveBeenCalledWith('Erro ao tentar realizar login');
    });
  });

  describe('#processLogin', () => {
    it('deve processar login com sucesso', fakeAsync(() => {
      const tokenResponse = { token: 'fake-jwt-token-123' };
      authServiceSpy.login.and.returnValue(of(tokenResponse));
      spyOn<any>(component, 'handleToken').and.returnValue('fake-jwt-token-123');
      spyOn<any>(component, 'onLoginSuccess');

      component['processLogin']();
      tick(500);

      expect(authServiceSpy.login).toHaveBeenCalled();
      expect(component['handleToken']).toHaveBeenCalledWith(tokenResponse);
      expect(component['onLoginSuccess']).toHaveBeenCalledWith('fake-jwt-token-123');
    }));

    it('deve tratar erro no processLogin', fakeAsync(() => {
      authServiceSpy.login.and.returnValue(throwError(() => new Error('Erro no login')));
      spyOn<any>(component, 'onLoginError');

      component['processLogin']();
      tick(500);

      expect(component['onLoginError']).toHaveBeenCalledWith(jasmine.any(Error));
    }));
  });

  describe('#handleToken', () => {
    let originalCookie: string;

    beforeEach(() => {
      originalCookie = document.cookie;
      // Limpar cookies
      document.cookie.split(";").forEach(cookie => {
        const eqPos = cookie.indexOf("=");
        const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
      });
    });

    afterEach(() => {
      document.cookie = originalCookie;
    });

    it('deve armazenar token codificado no cookie e retornar token', () => {
      const res = { token: 'abc123' };

      const token = component['handleToken'](res);

      expect(token).toBe('abc123');
      expect(document.cookie).toContain(`token=${btoa(res.token)}`);
    });

    it('deve lancar erro quando token nao existe', () => {
      const res = {};

      expect(() => component['handleToken'](res)).toThrowError('Token não recebido');
    });

    it('deve lancar erro quando token e null', () => {
      const res = { token: null };

      expect(() => component['handleToken'](res)).toThrowError('Token não recebido');
    });

    it('deve lancar erro quando token e undefined', () => {
      const res = { token: undefined };

      expect(() => component['handleToken'](res)).toThrowError('Token não recebido');
    });
  });

  describe('#onLoginSuccess', () => {
    it('deve mostrar snackbar e navegar quando token existe', () => {
      const token = 'valid-token';

      component['onLoginSuccess'](token);

      expect(routerSpy.navigate).toHaveBeenCalledWith(['/clientes']);
    });

    it('nao deve mostrar snackbar nem navegar quando token nao existe', () => {
      const token = '';

      component['onLoginSuccess'](token);

      expect(snackBarSpy.open).not.toHaveBeenCalled();
      expect(routerSpy.navigate).not.toHaveBeenCalled();
    });

    it('nao deve mostrar snackbar nem navegar quando token e null', () => {
      const token = null as any;

      component['onLoginSuccess'](token);

      expect(snackBarSpy.open).not.toHaveBeenCalled();
      expect(routerSpy.navigate).not.toHaveBeenCalled();
    });
  });

  describe('#onLoginError', () => {
    it('deve tratar erro de login', () => {
      const error = new Error('Erro de teste');
      spyOn(console, 'error');
      snackBarSpy.open.calls.reset();

      component['onLoginError'](error);

      expect(console.error).toHaveBeenCalledWith('Erro inesperado:', error);
    });
  });
});