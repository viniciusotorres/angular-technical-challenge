import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfirmationCommonComponent } from './confirmation-common.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ConfirmationDialogData } from '../../interfaces/confirmation-dialog.interface';

describe('ConfirmationCommonComponent', () => {
  let component: ConfirmationCommonComponent;
  let fixture: ComponentFixture<ConfirmationCommonComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<ConfirmationCommonComponent>>;
  const dialogData: ConfirmationDialogData = {
    title: 'Confirmação',
    message: 'Tem certeza?',
    type: 'warning'
  };

  beforeEach(async () => {
    dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);
    await TestBed.configureTestingModule({
      imports: [ConfirmationCommonComponent],
      providers: [
        { provide: MatDialogRef, useValue: dialogRefSpy },
        { provide: MAT_DIALOG_DATA, useValue: dialogData }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmationCommonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  describe('#onCancel', () => {
    it('deve fechar o dialog retornando false', () => {
      component.onCancel();
      expect(dialogRefSpy.close).toHaveBeenCalledWith(false);
    });
  });

  describe('#onConfirm', () => {
    it('deve fechar o dialog retornando true', () => {
      component.onConfirm();
      expect(dialogRefSpy.close).toHaveBeenCalledWith(true);
    });
  });

  describe('#getIcon', () => {
    it('deve retornar "warning" para type warning', () => {
      component.data.type = 'warning';
      expect(component.getIcon()).toBe('warning');
    });
    it('deve retornar "error" para type danger', () => {
      component.data.type = 'danger';
      expect(component.getIcon()).toBe('error');
    });
    it('deve retornar "check_circle" para type success', () => {
      component.data.type = 'success';
      expect(component.getIcon()).toBe('check_circle');
    });
    it('deve retornar "info" para type info ou valor padrão', () => {
      component.data.type = 'info';
      expect(component.getIcon()).toBe('info');
      component.data.type = undefined as any;
      expect(component.getIcon()).toBe('info');
    });
  });

  describe('#getButtonColor', () => {
    it('deve retornar "warn" para type danger', () => {
      component.data.type = 'danger';
      expect(component.getButtonColor()).toBe('warn');
    });
    it('deve retornar "primary" para type success', () => {
      component.data.type = 'success';
      expect(component.getButtonColor()).toBe('primary');
    });
    it('deve retornar "primary" para type warning', () => {
      component.data.type = 'warning';
      expect(component.getButtonColor()).toBe('primary');
    });
    it('deve retornar "primary" para type info ou valor padrão', () => {
      component.data.type = 'info';
      expect(component.getButtonColor()).toBe('primary');
      component.data.type = undefined as any;
      expect(component.getButtonColor()).toBe('primary');
    });
  });
});
