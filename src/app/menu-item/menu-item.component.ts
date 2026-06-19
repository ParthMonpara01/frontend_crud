import { Component, OnInit } from '@angular/core';
import { MenuItemService } from '../services/menu-item.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu-item',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './menu-item.component.html',
  styleUrl: './menu-item.component.css',
})
export class MenuItemComponent implements OnInit {
  menuItems: any[] = [];

  //Array for to Display New Added menu Items
  categories: any[] = [];

  selectedMenuItem: any = null;

  //Method to Edit Menu-Item
  editMenuItem(item: any) {
    this.selectedMenuItem = item;

    this.newMenuItem = {
      name: item.name,
      price: item.price,
      slogan: item.slogan,
      category: {
        id: item.category.id,
      },
    };
  }

  constructor(
    private menuItemService: MenuItemService,
    private http: HttpClient,
  ) {}

  newMenuItem = {
    name: '',
    price: 0,
    slogan: '',
    category: {
      id: 0,
    },
  };

  loadCategories() {
    this.http
      .get('http://localhost:8080/categories')
      .subscribe((response: any) => {
        console.log('Response:');
        console.log(response);

        this.categories = response.content || response;

        console.log('Categories:');
        console.log(this.categories);
      });
  }

  ngOnInit(): void {
    this.loadMenuItems();

    this.loadCategories();
    
  }

  loadMenuItems() {
    this.menuItemService.getAllMenuItems().subscribe((response: any) => {
      this.menuItems = response.content || response;

      console.log(this.menuItems);
    });
  }

  addMenuItem() {
    this.menuItemService.createMenuItem(this.newMenuItem).subscribe({
      next: (response) => {
        console.log('Menu Item Added');

        // Reload table
        this.loadMenuItems();

        // Clear form
        this.newMenuItem = {
          name: '',
          price: 0,
          slogan: '',
          category: {
            id: 0,
          },
        };
      },

      error: (error) => {
        console.log(error);
      },
    });
  }

  //Clear Form
  clearForm() {
    this.selectedMenuItem = null;

    this.newMenuItem = {
      name: '',
      price: 0,
      slogan: '',

      category: {
        id: 0,
      },
    };
  }

  //Update Menu Item
  updateMenuItem() {
    this.menuItemService
      .updateMenuItem(this.selectedMenuItem.id, this.newMenuItem)
      .subscribe({
        next: () => {
          alert('Menu Item Updated');

          this.loadMenuItems();

          this.clearForm();
        },

        error: (error) => {
          console.log(error);
        },
      });
  }

  //Delete Menu-Item
  deleteMenuItem(id: number) {
    const confirmed = confirm(
      'Are you sure you want to delete this Menu Item?',
    );

    if (!confirmed) {
      return;
    }
    this.menuItemService.deleteMenuItem(id).subscribe({
      next: () => {
        alert('Menu Item Deleted Successfully');

        this.loadMenuItems();
      },

      error: (error) => {
        console.log(error);
      },
    });
  }
}
