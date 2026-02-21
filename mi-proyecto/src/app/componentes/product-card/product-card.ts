import { Component, Input } from '@angular/core';
import { Producto } from '../../modelos/product.model';
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCardComponent {
  @Input({required: true}) producto!: Producto;
}
