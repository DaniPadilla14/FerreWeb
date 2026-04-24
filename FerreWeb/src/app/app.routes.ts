import { Routes } from '@angular/router';
import { Home } from './paginas/home/home';
import { CHElectricas } from './paginas/c-h-electricas/c-h-electricas';
import { CHManuales } from './paginas/c-h-manuales/c-h-manuales';
import { CHMaquinaria } from './paginas/c-h-maquinaria/c-h-maquinaria';
import { CHFijacion } from './paginas/c-h-fijacion/c-h-fijacion';
import { CHMateriales } from './paginas/c-h-materiales/c-h-materiales';
import { Carrito } from './componentes/carrito/carrito';
import { PanelAdmin } from './componentes/panel-admin/panel-admin'; 
import { MisPedidos } from './paginas/mis-pedidos/mis-pedidos';
import { GestionProductos } from './componentes/gestion-productos/gestion-productos'; 
import { GestionCategorias } from './componentes/gestion-categorias/gestion-categorias';
import { GestionProveedores } from './componentes/gestion-proveedores/gestion-proveedores';
import { Jardineria } from './paginas/jardineria/jardineria';
import { DetalleProducto } from './paginas/detalle-producto/detalle-producto';
import { Buscar } from './paginas/buscar/buscar';
import { CheckoutExito } from './paginas/checkout-exito/checkout-exito';
import { CheckoutCancelado } from './paginas/checkout-cancelado/checkout-cancelado';
import { Sucursales } from './paginas/sucursales/sucursales';
import { Acceso } from './paginas/acceso/acceso';
import { CuentaUsuario } from './paginas/cuenta-usuario/cuenta-usuario';
import { GestionUsuarios } from './componentes/gestion-usuarios/gestion-usuarios';
import { MisDirecciones } from './paginas/mis-direcciones/mis-direcciones';

export const routes: Routes = [  
  { path: '', redirectTo: 'paginaPrincipal', pathMatch: 'full' },
  { path: 'paginaPrincipal', component: Home },    
  { path: 'c-h-electricas', component: CHElectricas },
  { path: 'c-h-manuales', component: CHManuales },
  { path: 'jardineria', component: Jardineria },
  { path: 'c-h-fijacion', component: CHFijacion },
  { path: 'c-h-materiales', component: CHMateriales },
  { path: 'carritoCompras', component: Carrito },
  { path: 'acceso', component: Acceso },
  { path: 'login', component: Acceso }, 
  { path: 'panelAdmin', component: PanelAdmin }, 
  { path: 'mis-pedidos', component: MisPedidos}, 
  { path: 'registro', component: Acceso}, 
  { path: 'gestion-productos', component: GestionProductos}, 
  { path: 'gestion-categorias', component: GestionCategorias}, 
  { path: 'gestion-proveedores', component: GestionProveedores}, 
  { path: 'gestion-usuarios', component: GestionUsuarios}, 
  { path: 'detalle-producto/:id', component: DetalleProducto },
  { path: 'buscar', component: Buscar },
  { path: 'sucursales', component: Sucursales },
  { path: 'mis-direcciones', component: MisDirecciones },
  { path: 'checkout/exito', component: CheckoutExito },
  { path: 'checkout/cancelado', component: CheckoutCancelado },
  { path: 'cuenta-usuario', component: CuentaUsuario }
];
