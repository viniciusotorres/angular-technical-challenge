import {ComponentFixture, TestBed, fakeAsync, tick} from '@angular/core/testing';
import {LoginPageComponent} from './login-page.component';
import {AuthService} from '../../services/auth/auth.service';
import {Router} from '@angular/router';
import {MatSnackBar} from '@angular/material/snack-bar';
import {of, throwError} from 'rxjs';
import {CredencialLogin} from '../../interfaces/credencial.interface';
import {NoopAnimationsModule} from "@angular/platform-browser/animations";

describe('LoginPageComponent', () => {
  let component: LoginPageComponent;
  let fixture: ComponentFixture<LoginPageComponent>;
  let authServiceSpy: any;
  let snackBarSpy: any;
  let routerSpy: any;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['login', 'verifyUser', 'logout']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    snackBarSpy = jasmine.createSpyObj('MatSnackBar', ['open']);

    await TestBed.configureTestingModule({
      imports: [LoginPageComponent, NoopAnimationsModule],
      providers: [
        {provide: AuthService, useValue: authServiceSpy},
        {provide: Router, useValue: routerSpy},
        {provide: MatSnackBar, useValue: snackBarSpy},
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('#login', () => {
    it('deve chamar verifyUser com credenciais', () => {
      const cred: CredencialLogin = {email: 'admin@gmail.com', senha: 'admin123'};
      authServiceSpy.verifyUser.and.returnValue(of({success: true, user: {email: 'admin@gmail.com'}}));
      authServiceSpy.login.and.returnValue(of({token: 'fake-jwt-token-123'}));

      component.login(cred);

      expect(authServiceSpy.verifyUser).toHaveBeenCalledWith(cred.email, cred.senha);
    });
  });

  describe('#verifyUser', () => {
    it('deve chamar processLogin se usuário válido', () => {
      authServiceSpy.verifyUser.and.returnValue(of({success: true, user: {}}));
      spyOn<any>(component, 'processLogin');

      component['verifyUser']({email: 'admin@gmail.com', password: 'admin123'});

      expect(component['processLogin']).toHaveBeenCalled();
    });
  });

  describe('#processLogin', () => {
    it('deve processar login e chamar onLoginSuccess', fakeAsync(() => {
      const tokenResponse = {token: 'fake-jwt-token-123'};
      authServiceSpy.login.and.returnValue(of(tokenResponse));
      spyOn<any>(component, 'onLoginSuccess');

      component['processLogin']();
      tick(500);

      expect(component['onLoginSuccess']).toHaveBeenCalledWith('fake-jwt-token-123');
    }));
  });

  describe('#handleToken', () => {
    it('deve armazenar token codificado no cookie', () => {
      const res = {token: 'abc123'};
      const token = component['handleToken'](res);

      expect(token).toBe('abc123');
      expect(document.cookie).toContain(`token=${btoa(res.token)}`);
    });
  });

});
