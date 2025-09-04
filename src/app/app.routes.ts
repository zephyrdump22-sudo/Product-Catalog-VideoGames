import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductlistComponent } from './productlist/productlist.component';
import { ProductdetailsComponent } from './productdetails/productdetails.component';

export const appRoutes: Routes = [
  { path: '', component: HomeComponent },   // Home route
  { path: 'products', component: ProductlistComponent },
  { path: 'product/:id', component: ProductdetailsComponent }
];
