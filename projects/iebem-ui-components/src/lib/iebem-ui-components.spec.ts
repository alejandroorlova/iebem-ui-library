import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IebemUiComponents } from './iebem-ui-components';

describe('IebemUiComponents', () => {
  let component: IebemUiComponents;
  let fixture: ComponentFixture<IebemUiComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IebemUiComponents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IebemUiComponents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
