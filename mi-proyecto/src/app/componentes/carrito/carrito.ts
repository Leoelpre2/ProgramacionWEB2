import { Component, computed } from '@angular/core';
import { CarritoService } from '../../servicios/carrito.service';
import{ Producto } from '../../modelos/product.model';
import {Signal} from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './carrito.html',
  styleUrls: ['./carrito.css'],
})
export class CarritoComponent {
  carrito: Signal<Producto[]>;
  total = computed(()=> this.carritoService.total());

  constructor(private carritoService: CarritoService) {
    this.carrito = this.carritoService.productos;
  }

  quitar(id: number) {
    this.carritoService.quitar(id);
  }

  vaciar() {
    this.carritoService.vaciar();
  }
  exportarXML() {
    this.carritoService.exportarXML();
  }
}
