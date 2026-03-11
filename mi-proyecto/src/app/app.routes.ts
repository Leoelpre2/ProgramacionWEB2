import { Routes } from '@angular/router';
import {Catalogo} from './componentes/catalogo/catalogo';
import { CarritoComponent } from './componentes/carrito/carrito';
export const routes: Routes = [
  { path: '', component: Catalogo },
  { path: 'carrito', component: CarritoComponent },
  {path: '**', redirectTo: '' }
];