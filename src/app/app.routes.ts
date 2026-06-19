import { Routes } from '@angular/router';
import { MenuItemComponent } from './menu-item/menu-item.component';
import { MenuItemEditComponent } from './menu-item-edit/menu-item-edit.component';
import { MenuItemCategoryComponent } from './menu-item-category/menu-item-category.component';
import { MenuItemCategoryEditComponent } from './menu-item-category-edit/menu-item-category-edit.component';

export const routes: Routes = [
  {
    path: '',
    component: MenuItemComponent,
  },
  {
  path: 'edit-category/:id',
  component: MenuItemCategoryEditComponent
},

  {
    path: 'categories',
    component: MenuItemCategoryComponent,
  },
  {
    path: 'menu-item-edit/:id',
    component: MenuItemEditComponent,
  },
];
