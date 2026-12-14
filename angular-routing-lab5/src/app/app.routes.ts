import { Routes } from '@angular/router';
import { ProductListComponent } from './components/product-list/product-list.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { ProductUpdatesComponent } from './components/product-updates/product-updates.component';
import { ProductOffersComponent } from './components/product-offers/product-offers.component';

export const routes: Routes = [
  { path: 'home', component: ProductListComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'product-updates', component: ProductUpdatesComponent },
  { path: 'product-offers', component: ProductOffersComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', redirectTo: 'home' }
];