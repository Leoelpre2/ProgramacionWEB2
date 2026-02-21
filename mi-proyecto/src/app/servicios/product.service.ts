import { Injectable } from '@angular/core';
import { Producto } from '../modelos/product.model';
import { map, Observable } from 'rxjs';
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
    http: any;

  getAll(): Observable<Producto[]> {
    return this.http.get('/assets/productos.xml', { responseType: 'text' }).pipe(
      map((xmlText: string) => this.parseProductsXml(xmlText))
    );
  }
   private parseProductsXml(xmlText: string): Producto[] {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, 'application/xml');

    if (doc.getElementsByTagName('parsererror').length > 0) {
      return [];
    }

    const nodes = Array.from(doc.getElementsByTagName('product'));

    return nodes.map((node) => ({
      id: this.getNumber(node, 'id'),
      nombre: this.getText(node, 'nombre'),
      precio: this.getNumber(node, 'precio'),
      imagenUrl: this.getText(node, 'imagenUrl'),
      categoria: this.getText(node, 'categoria'),
      descripcion: this.getText(node, 'descripcion'),
      enStock: this.getBoolean(node, 'enStock'),
    }));
  }
    private getText(parent: Element, tag: string): string {
    return parent.getElementsByTagName(tag)[0]?.textContent?.trim() ?? '';
  }

  private getNumber(parent: Element, tag: string): number {
    const value = this.getText(parent, tag);
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }

  private getBoolean(parent: Element, tag: string): boolean {
    const value = this.getText(parent, tag).toLowerCase();
    return value === 'true' || value === '1' || value === 'yes';
  }


}
