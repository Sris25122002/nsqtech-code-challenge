import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../../services/auth';
import { RecordService } from '../../services/record';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  user: any = {};
  records: any[] = [];
  users: any[] = [];
  loading = false;

  newUser: any = {
    name: '',
    userId: '',
    password: '',
    role: 'General User'
  };

  constructor(
    private auth: AuthService,
    private recordService: RecordService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getUser();

    if (!this.user.userId) {
      this.router.navigate(['/']);
      return;
    }

    this.loadRecords();

    if (this.user.role === 'Admin') {
      this.loadUsers();
    }
  }

  loadRecords() {
    this.loading = true;

    this.recordService.getRecords(3000).subscribe((res: any) => {
      this.records = res;
      this.loading = false;
    });
  }

  loadUsers() {
    this.userService.getUsers().subscribe((res: any) => {
      this.users = res;
    });
  }

  addUser() {
    this.userService.addUser(this.newUser).subscribe(() => {
      this.loadUsers();
      this.newUser = {
        name: '',
        userId: '',
        password: '',
        role: 'General User'
      };
    });
  }

  deleteUser(id: number) {
    this.userService.deleteUser(id).subscribe(() => {
      this.loadUsers();
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}