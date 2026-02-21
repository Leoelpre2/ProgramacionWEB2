import { Component } from '@angular/core';
import { Producto } from '../../modelos/product.model';
import { ProductCardComponent } from '../product-card/product-card';
import { ProductsService } from '../../servicios/product.service';
@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {
  productos: Producto[] = [];

  constructor(private productsService: ProductsService) {
    this.productos = this.productsService.getAll();
  }
}
