import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';
import { environment } from '../../../../../environments/environments';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(() => {
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        AuthService,
        { provide: Router, useValue: routerSpy }
      ]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);

    // Limpar cookies antes de cada teste
    document.cookie.split(";").forEach(cookie => {
      const eqPos = cookie.indexOf("=");
      const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();
      document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
    });
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('#login', () => {
    it('deve chamar GET /auth e retornar resposta', () => {
      const mockResponse = { token: 'fake-jwt-token-123' };

      service.login().subscribe(res => {
        expect(res).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${environment.urlApi}/auth`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('deve tratar erro na requisicao de login', () => {
      const errorMessage = 'Erro no servidor';

      service.login().subscribe({
        next: () => fail('deveria ter dado erro'),
        error: (error) => {
          expect(error.status).toBe(500);
        }
      });

      const req = httpMock.expectOne(`${environment.urlApi}/auth`);
      req.flush(errorMessage, { status: 500, statusText: 'Internal Server Error' });
    });
  });

  describe('#verifyUser', () => {
    it('deve retornar success true quando usuario encontrado', () => {
      const mockUsers = [
        { id: 1, username: 'admin', password: 'admin123', email: 'admin@gmail.com' }
      ];

      service.verifyUser('admin@gmail.com', 'admin123').subscribe(res => {
        expect(res.success).toBeTrue();
        expect(res.user).toEqual(mockUsers[0]);
      });

      const req = httpMock.expectOne(
        `${environment.urlApi}/users?email=admin@gmail.com&password=admin123`
      );
      expect(req.request.method).toBe('GET');
      req.flush(mockUsers);
    });

    it('deve retornar success false quando usuario nao encontrado', () => {
      service.verifyUser('x@y.com', '123').subscribe(res => {
        expect(res.success).toBeFalse();
        expect(res.user).toBeNull();
      });

      const req = httpMock.expectOne(
        `${environment.urlApi}/users?email=x@y.com&password=123`
      );
      req.flush([]); // nenhum usuário
    });

    it('deve retornar success false quando array de usuarios e null', () => {
      service.verifyUser('test@test.com', 'test').subscribe(res => {
        expect(res.success).toBeFalse();
        expect(res.user).toBeNull();
      });

      const req = httpMock.expectOne(
        `${environment.urlApi}/users?email=test@test.com&password=test`
      );
      req.flush(null);
    });

    it('deve tratar erro na requisicao e retornar success false', () => {
      spyOn(console, 'error');

      service.verifyUser('error@test.com', 'error').subscribe(res => {
        expect(res.success).toBeFalse();
        expect(res.user).toBeNull();
      });

      const req = httpMock.expectOne(
        `${environment.urlApi}/users?email=error@test.com&password=error`
      );
      req.flush('Erro no servidor', { status: 500, statusText: 'Internal Server Error' });

      expect(console.error).toHaveBeenCalledWith('Erro ao verificar usuário:', jasmine.any(Object));
    });
  });

  describe('#logout', () => {
    it('deve limpar cookie e navegar para /auth', () => {
      document.cookie = 'token=fake-jwt-token-123;path=/';
      expect(document.cookie).toContain('token=fake-jwt-token-123');

      service.logout();

      expect(document.cookie).not.toContain('token=fake-jwt-token-123');
      expect(routerSpy.navigate).toHaveBeenCalledWith(['/auth']);
    });

    it('deve navegar mesmo sem cookie existente', () => {
      service.logout();

      expect(routerSpy.navigate).toHaveBeenCalledWith(['/auth']);
    });
  });

  describe('#estaLogado', () => {
    it('deve retornar true quando token existe', () => {
      document.cookie = 'token=abc123;path=/';

      const resultado = service.estaLogado();

      expect(resultado).toBeTrue();
    });

    it('deve retornar false quando token nao existe', () => {
      const resultado = service.estaLogado();

      expect(resultado).toBeFalse();
    });

    it('deve retornar false quando token e string vazia', () => {
      document.cookie = 'token=;path=/';

      const resultado = service.estaLogado();

      expect(resultado).toBeFalse();
    });

    it('deve retornar true quando token existe com outros cookies', () => {
      document.cookie = 'outro=valor;path=/';
      document.cookie = 'token=xyz789;path=/';
      document.cookie = 'mais=cookie;path=/';

      const resultado = service.estaLogado();

      expect(resultado).toBeTrue();
    });
  });

  describe('#pegarToken', () => {
    it('deve retornar token quando existe', () => {
      document.cookie = 'token=meutoken123;path=/';

      const token = service['pegarToken']();

      expect(token).toBe('meutoken123');
    });

    it('deve retornar null quando token nao existe', () => {
      const token = service['pegarToken']();

      expect(token).toBeNull();
    });

    it('deve retornar token correto entre multiplos cookies', () => {
      document.cookie = 'primeiro=valor1;path=/';
      document.cookie = 'token=tokenCorreto;path=/';
      document.cookie = 'ultimo=valor3;path=/';

      const token = service['pegarToken']();

      expect(token).toBe('tokenCorreto');
    });

    it('deve retornar null quando token e string vazia', () => {
      document.cookie = 'token=;path=/';
      const token = service['pegarToken']();
      expect(token).toBeNull();
    });

    it('deve funcionar com espacos nos cookies', () => {
      document.cookie = ' token = espacosToken ; path=/';
      const token = service['pegarToken']();
      expect(token).toBe('espacosToken');
    });
  });

  describe('Cenarios de integracao', () => {
    it('deve verificar fluxo completo: verifyUser -> login -> estaLogado -> logout', () => {
      const mockUsers = [
        { id: 1, username: 'admin', password: 'admin123', email: 'admin@gmail.com' }
      ];

      service.verifyUser('admin@gmail.com', 'admin123').subscribe(res => {
        expect(res.success).toBeTrue();
      });

      const verifyReq = httpMock.expectOne(
        `${environment.urlApi}/users?email=admin@gmail.com&password=admin123`
      );
      verifyReq.flush(mockUsers);

      const mockLoginResponse = { token: 'integration-token' };

      service.login().subscribe(res => {
        expect(res.token).toBe('integration-token');
      });

      const loginReq = httpMock.expectOne(`${environment.urlApi}/auth`);
      loginReq.flush(mockLoginResponse);

      document.cookie = 'token=integration-token;path=/';

      expect(service.estaLogado()).toBeTrue();

      service.logout();
      expect(service.estaLogado()).toBeFalse();
      expect(routerSpy.navigate).toHaveBeenCalledWith(['/auth']);
    });
  });
});