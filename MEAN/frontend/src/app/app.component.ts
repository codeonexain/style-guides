import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div style="max-width:600px;margin:2rem auto;font-family:sans-serif">
      <h1>MEAN Boilerplate</h1>
      <app-user-form></app-user-form>
      <app-user-list></app-user-list>
    </div>
  `,
})
export class AppComponent {}
