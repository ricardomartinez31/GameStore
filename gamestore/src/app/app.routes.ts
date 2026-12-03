import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Videojuegos } from './pages/videojuegos/videojuegos';
import { Clientes } from './pages/clientes/clientes';
import { Ventas } from './pages/ventas/ventas';
import { Historial } from './pages/historial/historial';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'videojuegos', component: Videojuegos },
  { path: 'clientes', component: Clientes },
  { path: 'ventas', component: Ventas },
  { path: 'historial', component: Historial },
  { path: '**', redirectTo: '' }
];
