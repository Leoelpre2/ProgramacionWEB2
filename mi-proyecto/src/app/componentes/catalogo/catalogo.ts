import { Component, inject, signal, computed} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProductsService } from '../../servicios/product.service';
import { ProductCardComponent } from '../product-card/product-card';
import { Producto } from '../../modelos/product.model';
import { CarritoService } from '../../servicios/carrito.service';
@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [ProductCardComponent, CarritoService],
  templateUrl: './catalogo.html',
  styleUrls: ['./catalogo.css'],
})
export class Catalogo {

  products = signal<Producto[]>([]);
  inStockCount = computed(() => this.products().filter(p => p.stock).length);
  constructor(
    private productsService: ProductsService,
    private carritoService: CarritoService){
      this.productsService.getAll().subscribe({
        next: (data) => this.products.set(data),
        error: (err) => console.error('Error al cargar productos', err)
      });
    } 

  agregar(producto: Producto){
    this.carritoService.agregar(producto);  
  }
  
}

