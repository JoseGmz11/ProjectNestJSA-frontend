import { Routes } from '@angular/router';
import { ListaProducto} from './producto/lista-producto'
import { EditarProducto } from './producto/editar-producto';
import { CrearProducto } from './producto/crear-producto';
import { DetalleProducto } from './producto/detalle-producto';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { authGuard } from './guards/auth-guard';
import { NuevaVenta } from './venta/nueva-venta/nueva-venta';
import { ListaVenta } from './venta/lista-venta/lista-venta';
import { ListaCliente } from './cliente/lista-cliente/lista-cliente';
import { Dashboard } from './dashboard/dashboard/dashboard';

export const routes: Routes = [
  { path: 'login', component: Login},
  { path: 'registro', component: Register},

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'productos', component: ListaProducto, canActivate: [authGuard] },
  
  { path: 'detalle/:id', component: DetalleProducto, canActivate: [authGuard] },
  { path: 'nuevo', component: CrearProducto, canActivate: [authGuard] },
  { path: 'editar/:id', component: EditarProducto, canActivate: [authGuard] },

  { path: 'nueva-venta', component: NuevaVenta, canActivate: [authGuard] },
  { path: 'ventas', component: ListaVenta, canActivate: [authGuard] },
  
  { path: 'clientes', component: ListaCliente, canActivate: [authGuard] },
  
  { path: '**', redirectTo: 'dashboard', pathMatch: 'full' },
];
