import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private api = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  getUsers() {
    return this.http.get(`${this.api}/users`);
  }

  addUser(user: any) {
    return this.http.post(`${this.api}/users`, user);
  }

  deleteUser(id: number) {
    return this.http.delete(`${this.api}/users/${id}`);
  }
}