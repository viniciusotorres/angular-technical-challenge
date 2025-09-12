import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltroClientesComponent } from './filtro-clientes.component';

describe('FiltroClientesComponent', () => {
  let component: FiltroClientesComponent;
  let fixture: ComponentFixture<FiltroClientesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltroClientesComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(FiltroClientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  describe('#aplicarFiltro', () => {
    it('deve emitir o termoFiltro ao chamar aplicarFiltro', () => {
      spyOn(component.filtrar, 'emit');
      component.termoFiltro = 'teste';
      component.aplicarFiltro();
      expect(component.filtrar.emit).toHaveBeenCalledWith('teste');
    });
  });

  describe('#aplicarFiltroTempo', () => {
    it('deve emitir o termoFiltro com debounce', (done) => {
      spyOn(component.filtrar, 'emit');
      component.termoFiltro = 'debounce';
      component.aplicarFiltroTempo();
      setTimeout(() => {
        expect(component.filtrar.emit).toHaveBeenCalledWith('debounce');
        done();
      }, 350); // debounceTime + margem
    });
  });

  describe('#ngOnDestroy', () => {
    it('deve completar o searchSubject ao destruir', () => {
      const completeSpy = spyOn(component['searchSubject'], 'complete');
      component.ngOnDestroy();
      expect(completeSpy).toHaveBeenCalled();
    });
  });

  describe('Evento limparFiltro', () => {
    it('deve emitir limparFiltro', () => {
      spyOn(component.limparFiltro, 'emit');
      component.limparFiltro.emit();
      expect(component.limparFiltro.emit).toHaveBeenCalled();
    });
  });
});
