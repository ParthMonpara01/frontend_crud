import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MenuItemCategoryService }
from '../services/menu-item-category.service';

@Component({
  selector: 'app-menu-item-category-edit',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl:
    './menu-item-category-edit.component.html',
  styleUrl:
    './menu-item-category-edit.component.css'
})
export class MenuItemCategoryEditComponent
implements OnInit {

  category: any = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoryService:
      MenuItemCategoryService
  ) {}

  ngOnInit(): void {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.categoryService
        .getCategoryById(id)
        .subscribe((response: any) => {

          this.category = response;

        });

  }

  updateCategory() {

  this.categoryService
      .updateCategory(
        this.category.id,
        this.category
      )
      .subscribe({

        next: () => {

          alert(
            'Category Updated Successfully'
          );

          this.router.navigate(
            ['/categories']
          );

        },

        error: (error) => {

          console.log(error);

        }

      });

}
}