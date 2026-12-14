import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Product {
  id: number;
  title: string;
  description: string;
  price: string;
  category: string;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {
  products: Product[] = [
    {
      id: 1,
      title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
      description: 'Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday',
      price: '$109.95',
      category: "men's clothing"
    },
    {
      id: 2,
      title: 'Mens Casual Premium Slim Fit T-Shirts',
      description: 'Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight and soft fabric for breathable and comfortable wearing.',
      price: '$22.30',
      category: "men's clothing"
    },
    {
      id: 3,
      title: 'Mens Cotton Jacket',
      description: 'Great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors.',
      price: '$55.99',
      category: "men's clothing"
    },
    {
      id: 4,
      title: 'Mens Casual Slim Fit',
      description: 'The color could be slightly different between the screen and in practice. Please note that body builds vary by person.',
      price: '$15.99',
      category: "men's clothing"
    },
    {
      id: 5,
      title: "John Hardy Women's Legends Gold & Silver Dragon Nagas Bracelet",
      description: "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl.",
      price: '$695.00',
      category: 'jewelery'
    },
    {
      id: 6,
      title: 'Solid Gold Petite Micropavé',
      description: 'Satisfaction Guaranteed. Return or exchange any order within 30 days. Designed and sold by Hafez Center in the United States.',
      price: '$168.00',
      category: 'jewelery'
    }
  ];
}