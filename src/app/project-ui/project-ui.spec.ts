import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectUi } from './project-ui';

describe('ProjectUi', () => {
  let component: ProjectUi;
  let fixture: ComponentFixture<ProjectUi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectUi],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectUi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
