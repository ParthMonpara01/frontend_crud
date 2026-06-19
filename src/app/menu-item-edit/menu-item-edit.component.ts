import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MenuItemService } from '../services/menu-item.service';
import { MenuItemCategoryService } from '../services/menu-item-category.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu-item-edit',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './menu-item-edit.component.html',
  styleUrl: './menu-item-edit.component.css',
})
export class MenuItemEditComponent {
  categories: any[] = [];
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private menuItemService: MenuItemService,
    private categoryService: MenuItemCategoryService,
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadMenuItem();
  }

  menuItem: any = {
    name: '',
    price: 0,
    slogan: '',
    category: {
      id: 0,
    },
  };

  loadMenuItem() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.menuItemService.getMenuItemById(id).subscribe((response) => {
      this.menuItem = response;

      console.log(this.menuItem);
    });
  }

  loadCategories() {
    this.categoryService.getAllCategories().subscribe((response: any) => {
      console.log('Categories Response:');
      console.log(response);

      this.categories = response.content || response;

      console.log('Categories Array:');
      console.log(this.categories);
    });
  }

  updateMenuItem() {
    this.menuItemService
      .updateMenuItem(this.menuItem.id, this.menuItem)
      .subscribe({
        next: (response) => {
          console.log(response);

          alert('Menu Item Updated Successfully');

          this.router.navigate(['/']);
        },

        error: (error) => {
          console.log(error);

          alert('Failed To Update Menu Item');
        },
      });
  }
}
