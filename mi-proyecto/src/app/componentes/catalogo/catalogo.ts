import { Component} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductsService } from '../../servicios/product.service';
import { ProductCardComponent } from '../product-card/product-card';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.css'],
})
export class Catalogo {
  // Signal con el arreglo de productos (valor inicial: [])
  constructor(private productsService: ProductsService) {
    const products = toSignal(this.productsService.getAll(), { initialValue: [] });
  } 
}
