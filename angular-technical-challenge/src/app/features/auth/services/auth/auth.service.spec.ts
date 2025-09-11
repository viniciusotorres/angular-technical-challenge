import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Router } from '@angular/router';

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

      const req = httpMock.expectOne(`${service['apiUrl']}/auth`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('#verifyUser', () => {
    it('deve retornar usuário quando encontrado', () => {
      const mockUsers = [
        { id: 1, username: 'admin', password: 'admin123', email: 'admin@gmail.com' }
      ];

      service.verifyUser('admin@gmail.com', 'admin123').subscribe(res => {
        expect(res.success).toBeTrue();
        expect(res.user).toEqual(mockUsers[0]);
      });

      const req = httpMock.expectOne(
        `${service['apiUrl']}/users?email=admin@gmail.com&password=admin123`
      );
      expect(req.request.method).toBe('GET');
      req.flush(mockUsers);
    });

    it('deve retornar success false quando usuário não encontrado', () => {
      service.verifyUser('x@y.com', '123').subscribe(res => {
        expect(res.success).toBeFalse();
        expect(res.user).toBeNull();
      });

      const req = httpMock.expectOne(
        `${service['apiUrl']}/users?email=x@y.com&password=123`
      );
      req.flush([]); // nenhum usuário
    });
  });

  describe('#logout', () => {
    it('deve limpar cookie e navegar para /auth', () => {
      document.cookie = 'token=fake-jwt-token-123';
      service.logout();

      expect(document.cookie).not.toContain('token=fake-jwt-token-123');
      expect(routerSpy.navigate).toHaveBeenCalledWith(['/auth']);
    });
  });
});
