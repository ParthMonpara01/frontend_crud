import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuItemCategoryEditComponent } from './menu-item-category-edit.component';

describe('MenuItemComponentEditComponent', () => {
  let component: MenuItemCategoryEditComponent;
  let fixture: ComponentFixture<MenuItemCategoryEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuItemCategoryEditComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuItemCategoryEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
