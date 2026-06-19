import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuItemCategoryService } from '../services/menu-item-category.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu-item-category',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './menu-item-category.component.html',
  styleUrl: './menu-item-category.component.css',
})
export class MenuItemCategoryComponent implements OnInit {
  newCategory = {
    name: '',
    description: '',
  };

  categories: any[] = [];
  currentPage = 0;

  pageSize = 5;

  totalPages = 0;

  constructor(private categoryService: MenuItemCategoryService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories() {
    this.categoryService
      .getCategoriesPagination(this.currentPage, this.pageSize)
      .subscribe((response: any) => {
        this.categories = response.content;

        this.totalPages = response.totalPages;
      });
  }

  addCategory() {
    console.log('Add Button Clicked');
    console.log(this.newCategory);
    this.categoryService.createCategory(this.newCategory).subscribe({
      next: () => {
        alert('Category Added Successfully');

        this.loadCategories();

        this.newCategory = {
          name: '',
          description: '',
        };
      },

      error: (error) => {
        console.log(error);
      },
    });
  }

  deleteCategory(id: number) {
    const confirmDelete = confirm(
      'Are you sure you want to delete this category?',
    );

    if (!confirmDelete) {
      return;
    }
    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        alert('Category Deleted');

        this.loadCategories();
      },

      error: (error) => {
        console.log('FULL ERROR OBJECT');
        console.log(error.error.message);
        alert(error.error.message);
      },
    });
  }

  previousPage() {

  if(this.currentPage > 0){

    this.currentPage--;

    this.loadCategories();

  }

}

nextPage() {

  if(
    this.currentPage <
    this.totalPages - 1
  ){

    this.currentPage++;

    this.loadCategories();

  }

}
}
