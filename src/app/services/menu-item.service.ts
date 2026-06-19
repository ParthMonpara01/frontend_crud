import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MenuItemService {
  private apiUrl = 'http://localhost:8080/menu-items/pagination';

  constructor(private http: HttpClient) {}

  getAllMenuItems() {
    return this.http.get(this.apiUrl);
  }

  createMenuItem(menuItem: any) {
    return this.http.post('http://localhost:8080/menu-items', menuItem);
  }

  updateMenuItem(id: number, menuItem: any) {
    return this.http.put(`http://localhost:8080/menu-items/${id}`, menuItem);
  }

  deleteMenuItem(id: number) {
    return this.http.delete(`http://localhost:8080/menu-items/${id}`);
  }

  getMenuItemById(id: number) {

  return this.http.get(
    `http://localhost:8080/menu-items/${id}`
  );

}
}
