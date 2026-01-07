import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjetFormComponent } from './projet-form.component';

describe('ProjetFormComponent', () => {
  let component: ProjetFormComponent;
  let fixture: ComponentFixture<ProjetFormComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjetFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjetFormComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
