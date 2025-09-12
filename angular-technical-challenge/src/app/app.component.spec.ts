import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppComponent } from './app.component';
import { NotificacaoService } from './shared/services/notificacao/notificacao.service';
import { AuthService } from './features/auth/services/auth/auth.service';
import { ConfirmacaoService } from './shared/services/confirmacao/confirmacao.service';
import { of } from 'rxjs';

describe('AppComponent', () => {
  let component: AppComponent;
  let fixture: any;
  let mockNotificacaoService: jasmine.SpyObj<NotificacaoService>;
  let mockAuthService: jasmine.SpyObj<AuthService>;
  let mockConfirmacaoService: jasmine.SpyObj<ConfirmacaoService>;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const notificacaoSpy = jasmine.createSpyObj('NotificacaoService', ['showSuccess']);
    const authSpy = jasmine.createSpyObj('AuthService', ['logout', 'estaLogado']);
    const confirmacaoSpy = jasmine.createSpyObj('ConfirmacaoService', ['confirmLogout']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        { provide: NotificacaoService, useValue: notificacaoSpy },
        { provide: AuthService, useValue: authSpy },
        { provide: ConfirmacaoService, useValue: confirmacaoSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    mockNotificacaoService = TestBed.inject(NotificacaoService) as jasmine.SpyObj<NotificacaoService>;
    mockAuthService = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    mockConfirmacaoService = TestBed.inject(ConfirmacaoService) as jasmine.SpyObj<ConfirmacaoService>;
    mockRouter = TestBed.inject(Router) as jasmine.SpyObj<Router>;
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar sidenavOpened como false', () => {
    expect(component.sidenavOpened).toBeFalse();
  });

  describe('#logout', () => {
    it('deve realizar logout quando confirmado', () => {
      mockConfirmacaoService.confirmLogout.and.returnValue(of(true));
      
      component.logout();
      
      expect(mockConfirmacaoService.confirmLogout).toHaveBeenCalled();
      expect(mockAuthService.logout).toHaveBeenCalled();
      expect(mockNotificacaoService.showSuccess).toHaveBeenCalledWith('Logout realizado com sucesso!');
    });

    it('nao deve realizar logout quando nao confirmado', () => {
      mockConfirmacaoService.confirmLogout.and.returnValue(of(false));
      
      component.logout();
      
      expect(mockConfirmacaoService.confirmLogout).toHaveBeenCalled();
      expect(mockAuthService.logout).not.toHaveBeenCalled();
      expect(mockNotificacaoService.showSuccess).not.toHaveBeenCalled();
    });
  });

  describe('#irParaSePagina', () => {
    it('deve fechar sidenav e navegar para nao-encontrado', () => {
      component.sidenavOpened = true;
      
      component.irParaSePagina();
      
      expect(component.sidenavOpened).toBeFalse();
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/nao-encontrado']);
    });
  });

  describe('#irParaClientes', () => {
    it('deve fechar sidenav e navegar para clientes', () => {
      component.sidenavOpened = true;
      
      component.irParaClientes();
      
      expect(component.sidenavOpened).toBeFalse();
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/clientes']);
    });
  });

  describe('#estaLogado', () => {
    it('deve retornar true quando usuario esta logado', () => {
      mockAuthService.estaLogado.and.returnValue(true);
      
      const resultado = component.estaLogado();
      
      expect(resultado).toBeTrue();
      expect(mockAuthService.estaLogado).toHaveBeenCalled();
    });

    it('deve retornar false quando usuario nao esta logado', () => {
      mockAuthService.estaLogado.and.returnValue(false);
      
      const resultado = component.estaLogado();
      
      expect(resultado).toBeFalse();
      expect(mockAuthService.estaLogado).toHaveBeenCalled();
    });
  });
});