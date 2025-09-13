import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { ProfileComponent } from './components/profile/profile.component';
import { AuthSliderComponent } from './components/auth-slider/auth-slider.component';
import { LibraryListComponent } from './components/library-list/library-list.component';
import { MyBooksComponent } from './components/my-books/my-books.component';
import { UsersComponent } from './components/users/users.component';
export const routes: Routes = [{path:"", component:HomeComponent},
{path:'login', component:AuthSliderComponent},
{path:'profile', component:ProfileComponent},
{path:'libraries', component:LibraryListComponent},
{path:'my-books', component:MyBooksComponent},
{path:'users', component:UsersComponent}];

