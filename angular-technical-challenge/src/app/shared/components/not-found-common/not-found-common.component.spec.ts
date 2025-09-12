import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NotFoundCommonComponent } from './not-found-common.component';
import { Router } from '@angular/router';

describe('NotFoundCommonComponent', () => {
  let component: NotFoundCommonComponent;
  let fixture: ComponentFixture<NotFoundCommonComponent>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    await TestBed.configureTestingModule({
      imports: [NotFoundCommonComponent],
      providers: [
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NotFoundCommonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  describe('#irParaClientes', () => {
    it('deve navegar para /clientes', () => {
      component.irParaClientes();
      expect(routerSpy.navigate).toHaveBeenCalledWith(['/clientes']);
    });
  });
});
