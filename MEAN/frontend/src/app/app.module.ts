import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { UserListComponent } from './features/users/user-list.component';
import { UserFormComponent } from './features/users/user-form.component';

@NgModule({
  declarations: [AppComponent, UserListComponent, UserFormComponent],
  imports: [BrowserModule, HttpClientModule],
  bootstrap: [AppComponent],
})
export class AppModule {}
