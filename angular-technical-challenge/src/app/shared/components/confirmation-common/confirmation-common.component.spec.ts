import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmationCommonComponent } from './confirmation-common.component';

describe('ConfirmationCommonComponent', () => {
  let component: ConfirmationCommonComponent;
  let fixture: ComponentFixture<ConfirmationCommonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmationCommonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfirmationCommonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
