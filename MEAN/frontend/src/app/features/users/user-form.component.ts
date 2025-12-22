import { Component } from '@angular/core';
import { UserService } from '../../shared/services/user.service';

@Component({
  selector: 'app-user-form',
  template: `
    <form (ngSubmit)="onSubmit()" style="margin-bottom:24px">
      <h2>Create User</h2>
      <input [(ngModel)]="name" name="name" placeholder="Name" required style="margin-right:8px" />
      <input [(ngModel)]="email" name="email" placeholder="Email" required style="margin-right:8px" />
      <button type="submit">Add</button>
      <div *ngIf="message" style="margin-top:8px">{{ message }}</div>
    </form>
  `,
})
export class UserFormComponent {
  name = '';
  email = '';
  message = '';
  constructor(private userService: UserService) {}
  onSubmit() {
    this.userService.createUser({ name: this.name, email: this.email }).subscribe({
      next: () => {
        this.message = 'User created!';
        this.name = '';
        this.email = '';
      },
      error: () => {
        this.message = 'Error creating user';
      },
    });
  }
}
