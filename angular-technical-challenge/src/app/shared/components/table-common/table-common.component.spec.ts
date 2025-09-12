import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableCommonComponent } from './table-common.component';

describe('TableCommonComponent', () => {
  let component: TableCommonComponent;
  let fixture: ComponentFixture<TableCommonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableCommonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableCommonComponent);
    component = fixture.componentInstance;
    component.dataSource = { data: [] } as any;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // #ngOnChanges
  describe('#ngOnChanges', () => {
    it('deve setar sort e paginator e atualizar dados se dataSource mudou e matSort/matPaginator definidos', () => {
      const sort = {} as any;
      const paginator = { page: { subscribe: () => {} } } as any;
      component.dataSource = { data: [], sort: null, paginator: null } as any;
      (component as any).matSort = sort;
      (component as any).matPaginator = paginator;
      spyOn(component, 'updateCurrentPageData');
      const changes = { dataSource: { currentValue: component.dataSource } } as any;
      component.ngOnChanges(changes);
      expect(component.dataSource.sort).toBe(sort);
      expect(component.dataSource.paginator).toBe(paginator);
      expect(component.updateCurrentPageData).toHaveBeenCalled();
    });
    it('deve apenas atualizar dados se dataSource mudou mas matSort/matPaginator não definidos', () => {
      component.dataSource = { data: [], sort: null, paginator: null } as any;
      (component as any).matSort = undefined;
      (component as any).matPaginator = undefined;
      spyOn(component, 'updateCurrentPageData');
      const changes = { dataSource: { currentValue: component.dataSource } } as any;
      component.ngOnChanges(changes);
      expect(component.updateCurrentPageData).toHaveBeenCalled();
    });
    it('não deve fazer nada se dataSource não mudou', () => {
      spyOn(component, 'updateCurrentPageData');
      const changes = { outro: { currentValue: 1 } } as any;
      component.ngOnChanges(changes);
      expect(component.updateCurrentPageData).not.toHaveBeenCalled();
    });
    it('não deve fazer nada se dataSource mudou mas está undefined', () => {
      component.dataSource = undefined as any;
      spyOn(component, 'updateCurrentPageData');
      const changes = { dataSource: { currentValue: undefined } } as any;
      component.ngOnChanges(changes);
      expect(component.updateCurrentPageData).not.toHaveBeenCalled();
    });
  });

  // #ngAfterViewInit
  describe('#ngAfterViewInit', () => {
    it('deve setar sort e paginator e atualizar dados se dataSource, matSort e matPaginator definidos', () => {
      const sort = {} as any;
      const paginator = { page: { subscribe: () => {} } } as any;
      component.dataSource = { data: [], sort: null, paginator: null } as any;
      (component as any).matSort = sort;
      (component as any).matPaginator = paginator;
      spyOn(component, 'updateCurrentPageData');
      component.ngAfterViewInit();
      expect(component.dataSource.sort).toBe(sort);
      expect(component.dataSource.paginator).toBe(paginator);
      expect(component.updateCurrentPageData).toHaveBeenCalled();
    });
    it('deve apenas atualizar dados se dataSource definido mas matSort/matPaginator não definidos', () => {
      component.dataSource = { data: [], sort: null, paginator: null } as any;
      (component as any).matSort = undefined;
      (component as any).matPaginator = undefined;
      spyOn(component, 'updateCurrentPageData');
      component.ngAfterViewInit();
      expect(component.updateCurrentPageData).toHaveBeenCalled();
    });
    it('não deve fazer nada se dataSource não definido', () => {
      component.dataSource = undefined as any;
      spyOn(component, 'updateCurrentPageData');
      component.ngAfterViewInit();
      expect(component.updateCurrentPageData).not.toHaveBeenCalled();
    });
  });

  // #updateCurrentPageData
  describe('#updateCurrentPageData', () => {
    it('deve atualizar currentPageData corretamente com paginator', () => {
      const data = Array.from({ length: 10 }, (_, i) => ({ id: i }));
      component.dataSource = { data, paginator: { pageIndex: 1, pageSize: 5 }, sort: null } as any;
      component.updateCurrentPageData();
      expect(component.currentPageData.length).toBe(5);
      expect(component.currentPageData[0].id).toBe(5);
    });
    it('deve atualizar currentPageData corretamente sem paginator', () => {
      const data = [{ id: 1 }, { id: 2 }];
      component.dataSource = { data } as any;
      component.updateCurrentPageData();
      expect(component.currentPageData.length).toBe(2);
    });
    it('deve definir currentPageData como [] se não houver dataSource', () => {
      component.dataSource = undefined as any;
      component.updateCurrentPageData();
      expect(component.currentPageData).toEqual([]);
    });
  });

  // #editar
  describe('#editar', () => {
    it('deve emitir editarItem ao chamar editar', () => {
      spyOn(component.editarItem, 'emit');
      const elemento = { id: 1 };
      component.editar(elemento);
      expect(component.editarItem.emit).toHaveBeenCalledWith(elemento);
    });
  });

  // #deletar
  describe('#deletar', () => {
    it('deve emitir deletarItem ao chamar deletar', () => {
      spyOn(component.deletarItem, 'emit');
      const elemento = { id: 2 };
      component.deletar(elemento);
      expect(component.deletarItem.emit).toHaveBeenCalledWith(elemento);
    });
  });

  // #detalhar
  describe('#detalhar', () => {
    it('deve emitir detalharItem ao chamar detalhar', () => {
      spyOn(component.detalharItem, 'emit');
      const elemento = { id: 3 };
      component.detalhar(elemento);
      expect(component.detalharItem.emit).toHaveBeenCalledWith(elemento);
    });
  });

  // #getMainField
  describe('#getMainField', () => {
    it('deve retornar mainField se definido', () => {
      component.mainField = 'nome';
      expect(component.getMainField()).toBe('nome');
    });
    it('deve retornar campo possível se mainField não definido', () => {
      component.mainField = '';
      component.displayedColumns = ['id', 'nome', 'acoes'];
      expect(component.getMainField()).toBe('nome');
    });
    it('deve retornar primeiro campo diferente de id e acoes', () => {
      component.mainField = '';
      component.displayedColumns = ['id', 'descricao', 'acoes'];
      expect(component.getMainField()).toBe('descricao');
    });
    it('deve retornar o primeiro displayedColumn se não houver outros', () => {
      component.mainField = '';
      component.displayedColumns = ['id'];
      expect(component.getMainField()).toBe('id');
    });
  });

  // #mobileTotalPages
  describe('#mobileTotalPages', () => {
    it('deve retornar o total de páginas mobile corretamente', () => {
      component.dataSource = { data: Array(12) } as any;
      component.mobilePageSize = 5;
      expect(component.mobileTotalPages).toBe(3);
    });
  });

  // #mobileCurrentPageData
  describe('#mobileCurrentPageData', () => {
    it('deve retornar os dados da página mobile atual', () => {
      component.dataSource = { data: [1, 2, 3, 4, 5, 6] } as any;
      component.mobilePageIndex = 1;
      component.mobilePageSize = 2;
      expect(component.mobileCurrentPageData).toEqual([3, 4]);
    });
  });

  // #goToMobilePage
  describe('#goToMobilePage', () => {
    it('deve atualizar mobilePageIndex se página válida', () => {
      component.dataSource = { data: Array(10) } as any;
      component.mobilePageSize = 5;
      component.mobilePageIndex = 0;
      component.goToMobilePage(1);
      expect(component.mobilePageIndex).toBe(1);
    });
    it('não deve atualizar mobilePageIndex se página inválida', () => {
      component.dataSource = { data: Array(10) } as any;
      component.mobilePageSize = 5;
      component.mobilePageIndex = 0;
      component.goToMobilePage(-1);
      expect(component.mobilePageIndex).toBe(0);
    });
  });

  // #nextMobilePage
  describe('#nextMobilePage', () => {
    it('deve avançar para próxima página mobile', () => {
      component.dataSource = { data: Array(10) } as any;
      component.mobilePageSize = 5;
      component.mobilePageIndex = 0;
      component.nextMobilePage();
      expect(component.mobilePageIndex).toBe(1);
    });
  });

  // #prevMobilePage
  describe('#prevMobilePage', () => {
    it('deve voltar para página mobile anterior', () => {
      component.dataSource = { data: Array(10) } as any;
      component.mobilePageSize = 5;
      component.mobilePageIndex = 1;
      component.prevMobilePage();
      expect(component.mobilePageIndex).toBe(0);
    });
  });

  // #checkScreen
  describe('#checkScreen', () => {
    it('deve definir isMobile como true se largura <= 900', () => {
      spyOnProperty(window, 'innerWidth').and.returnValue(800);
      component.checkScreen();
      expect(component.isMobile).toBeTrue();
    });
    it('deve definir isMobile como false se largura > 900', () => {
      spyOnProperty(window, 'innerWidth').and.returnValue(1200);
      component.checkScreen();
      expect(component.isMobile).toBeFalse();
    });
  });
});
