import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Vivero } from './vivero';

describe('Vivero', () => {
  let component: Vivero;
  let fixture: ComponentFixture<Vivero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vivero],
    }).compileComponents();

    fixture = TestBed.createComponent(Vivero);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
