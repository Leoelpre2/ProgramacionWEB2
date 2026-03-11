import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Producto } from '../../modelos/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css'],
})
export class ProductCardComponent {
  @Input({required: true}) producto!: Producto;
  @Output() add = new EventEmitter<Producto>();

  onAdd(){
    this.add.emit(this.producto);
  }
}
