import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComicBalloon } from './comic-balloon';

describe('ComicBalloon', () => {
  let component: ComicBalloon;
  let fixture: ComponentFixture<ComicBalloon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComicBalloon],
    }).compileComponents();

    fixture = TestBed.createComponent(ComicBalloon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
