import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrincipalClientesComponent } from './principal-clientes.component';

describe('PrincipalClientesComponent', () => {
  let component: PrincipalClientesComponent;
  let fixture: ComponentFixture<PrincipalClientesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrincipalClientesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrincipalClientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
