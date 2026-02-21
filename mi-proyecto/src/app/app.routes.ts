import { Routes } from '@angular/router';
import {Catalogo} from './componentes/catalogo/catalogo';
export const routes: Routes = [
  { path: '', component: Catalogo },
  {path: '**', redirectTo: '' }
];