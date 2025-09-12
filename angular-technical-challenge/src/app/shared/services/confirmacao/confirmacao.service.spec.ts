import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmacaoService } from './confirmacao.service';

describe('ConfirmacaoService', () => {
  let service: ConfirmacaoService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ConfirmacaoService,
        {
          provide: MatDialog,
          useValue: {
            open: jasmine.createSpy('open').and.returnValue({ afterClosed: () => of(true) })
          }
        }
      ]
    });
    service = TestBed.inject(ConfirmacaoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('#confirm', () => {
    it('deve abrir o dialog e retornar Observable<boolean>', (done) => {
      const data = { title: 't', message: 'm', confirmText: 'ok', cancelText: 'c', type: 'info' as 'info' };
      service.confirm(data).subscribe(result => {
        expect(result).toBeTrue();
        done();
      });
    });
  });

  describe('#confirmDelete', () => {
    it('deve chamar confirm com mensagem de exclusão', (done) => {
      spyOn(service, 'confirm').and.callThrough();
      service.confirmDelete('teste').subscribe(result => {
        expect(service.confirm).toHaveBeenCalledWith(jasmine.objectContaining({
          title: 'Confirmar Exclusão',
          message: jasmine.stringMatching('teste'),
          confirmText: 'Excluir',
          cancelText: 'Cancelar',
          type: 'danger'
        }));
        expect(result).toBeTrue();
        done();
      });
    });
  });

  describe('#confirmSave', () => {
    it('deve chamar confirm com mensagem de salvar', (done) => {
      spyOn(service, 'confirm').and.callThrough();
      service.confirmSave('mensagem customizada').subscribe(result => {
        expect(service.confirm).toHaveBeenCalledWith(jasmine.objectContaining({
          title: 'Salvar Alterações',
          message: 'mensagem customizada',
          confirmText: 'Salvar',
          cancelText: 'Cancelar',
          type: 'success'
        }));
        expect(result).toBeTrue();
        done();
      });
    });
  });

  describe('#confirmLogout', () => {
    it('deve chamar confirm com mensagem de logout', (done) => {
      spyOn(service, 'confirm').and.callThrough();
      service.confirmLogout().subscribe(result => {
        expect(service.confirm).toHaveBeenCalledWith(jasmine.objectContaining({
          title: 'Sair do Sistema',
          message: jasmine.stringMatching('sair'),
          confirmText: 'Sair',
          cancelText: 'Cancelar',
          type: 'warning'
        }));
        expect(result).toBeTrue();
        done();
      });
    });
  });
});
