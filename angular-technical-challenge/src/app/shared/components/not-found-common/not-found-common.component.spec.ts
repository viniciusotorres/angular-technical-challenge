import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotFoundCommonComponent } from './not-found-common.component';

describe('NotFoundCommonComponent', () => {
  let component: NotFoundCommonComponent;
  let fixture: ComponentFixture<NotFoundCommonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotFoundCommonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotFoundCommonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
