import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotificacaoService } from './notificacao.service';

describe('NotificacaoService', () => {
  let service: NotificacaoService;


  let snackBarSpy: jasmine.SpyObj<MatSnackBar>;

  beforeEach(() => {
    snackBarSpy = jasmine.createSpyObj('MatSnackBar', ['open']);
    TestBed.configureTestingModule({
      providers: [
        NotificacaoService,
        { provide: MatSnackBar, useValue: snackBarSpy }
      ]
    });
    service = TestBed.inject(NotificacaoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('#showSuccess', () => {
    it('deve exibir snackbar de sucesso', () => {
      service.showSuccess('mensagem', 1234);
      expect(snackBarSpy.open).toHaveBeenCalledWith('mensagem', 'Fechar', jasmine.objectContaining({
        duration: 1234,
        panelClass: ['success-snackbar']
      }));
    });
  });

  describe('#showError', () => {
    it('deve exibir snackbar de erro', () => {
      service.showError('erro', 2222);
      expect(snackBarSpy.open).toHaveBeenCalledWith('erro', 'Fechar', jasmine.objectContaining({
        duration: 2222,
        panelClass: ['error-snackbar']
      }));
    });
  });

  describe('#showWarning', () => {
    it('deve exibir snackbar de aviso', () => {
      service.showWarning('aviso', 3333);
      expect(snackBarSpy.open).toHaveBeenCalledWith('aviso', 'Fechar', jasmine.objectContaining({
        duration: 3333,
        panelClass: ['warning-snackbar']
      }));
    });
  });

  describe('#showInfo', () => {
    it('deve exibir snackbar de informação', () => {
      service.showInfo('info', 4444);
      expect(snackBarSpy.open).toHaveBeenCalledWith('info', 'Fechar', jasmine.objectContaining({
        duration: 4444,
        panelClass: ['info-snackbar']
      }));
    });
  });
});
