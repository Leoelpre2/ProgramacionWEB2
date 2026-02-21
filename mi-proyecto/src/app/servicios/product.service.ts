import { Injectable } from '@angular/core';
import { Producto } from '../modelos/product.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private readonly products: Producto[] = [
    {
      id: 1,
      nombre: 'Audífonos Bluetooth',
      precio: 599,
      imagenUrl: 'https://picsum.photos/seed/headphones/400/300',
      categoria: 'Audio',
      descripcion: 'Audífonos inalámbricos para uso diario.',
      enStock: true,
    },
  ];

  getAll(): Producto[] {
    return this.products;
  }
}
