import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MenuItemCategoryService {
  private apiUrl = 'http://localhost:8080/categories';

  constructor(private http: HttpClient) {}

  getAllCategories() {
    return this.http.get(this.apiUrl);
  }

  createCategory(category: any) {
    return this.http.post('http://localhost:8080/categories', category);
  }

  deleteCategory(id: number) {
    return this.http.delete(`http://localhost:8080/categories/${id}`);
  }
  getCategoryById(id: number) {
    return this.http.get(`http://localhost:8080/categories/${id}`);
  }

  updateCategory(id: number, category: any) {
    return this.http.put(`http://localhost:8080/categories/${id}`, category);
  }

  getCategoriesPagination(page: number, size: number) {
    return this.http.get(
      `http://localhost:8080/categories/pagination?page=${page}&size=${size}`,
    );
  }
}
