import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColumnUi } from './column-ui';

describe('ColumnUi', () => {
  let component: ColumnUi;
  let fixture: ComponentFixture<ColumnUi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColumnUi],
    }).compileComponents();

    fixture = TestBed.createComponent(ColumnUi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
