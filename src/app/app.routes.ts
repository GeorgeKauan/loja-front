import { Routes } from '@angular/router';
import { InicioComponent } from './inicio';
import { ProdutoDetalheComponent } from './produto-detalhe';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: InicioComponent },
  { path: 'produto/:id', component: ProdutoDetalheComponent }
];
