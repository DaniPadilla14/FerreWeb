import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../servicios/auth';
import { VentaRegistrada, VentasAdmin } from '../../servicios/ventas-admin';

type ProductoResumen = {
  nombre: string;
  unidades: number;
  total: number;
};

@Component({
  selector: 'app-panel-admin',
  imports: [CommonModule, RouterLink],
  templateUrl: './panel-admin.html',
  styleUrl: './panel-admin.css',
})
export class PanelAdmin {
  nombre: string | null = '';
  ventasHoy: VentaRegistrada[] = [];
  totalVendidoHoy = 0;
  pedidosHoy = 0;
  productosVendidosHoy = 0;
  ticketPromedioHoy = 0;
  ultimaActualizacion = new Date();
  productosDestacados: ProductoResumen[] = [];

  readonly modulos = [
    {
      icono: 'P',
      titulo: 'Gestion de Productos',
      etiqueta: 'Inventario',
      descripcion: 'Administra inventario, altas, precios y visibilidad del catalogo.',
      ruta: '/gestion-productos',
      accion: 'Administrar',
      destacado: true,
    },
    {
      icono: 'C',
      titulo: 'Gestion de Categorias',
      etiqueta: 'Catalogo',
      descripcion: 'Ordena familias de productos para mantener una navegacion clara en tienda.',
      ruta: '/gestion-categorias',
      accion: 'Administrar',
    },
    {
      icono: 'R',
      titulo: 'Gestion de Proveedores',
      etiqueta: 'Abastecimiento',
      descripcion: 'Mantiene contactos, relacion comercial y seguimiento operativo.',
      ruta: '/gestion-proveedores',
      accion: 'Administrar',
    },
    {
      icono: 'U',
      titulo: 'Gestion de Usuarios',
      etiqueta: 'Clientes',
      descripcion: 'Administra cuentas, permisos y accesos al sistema.',
      ruta: '/gestion-usuarios',
      accion: 'Administrar',
    },
  ];

  constructor(
    private auth: Auth,
    private router: Router,
    private ventasAdmin: VentasAdmin,
  ) {}

  ngOnInit() {
    this.nombre = localStorage.getItem('nombre');
    this.cargarVentasHoy();
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  refrescarPanel() {
    this.cargarVentasHoy();
  }

  get hayVentasHoy(): boolean {
    return this.ventasHoy.length > 0;
  }

  get estadoDelDia(): string {
    if (!this.hayVentasHoy) {
      return 'Sin ventas registradas por ahora';
    }

    if (this.totalVendidoHoy >= 5000) {
      return 'Jornada fuerte de ventas';
    }

    if (this.totalVendidoHoy >= 1500) {
      return 'Movimiento comercial estable';
    }

    return 'Actividad inicial del dia';
  }

  private cargarVentasHoy() {
    const resumen = this.ventasAdmin.obtenerResumenVentasHoy();
    this.ventasHoy = resumen.ventas;
    this.totalVendidoHoy = resumen.totalVendido;
    this.pedidosHoy = resumen.pedidos;
    this.productosVendidosHoy = resumen.productos;
    this.ticketPromedioHoy = this.pedidosHoy
      ? Number((this.totalVendidoHoy / this.pedidosHoy).toFixed(2))
      : 0;
    this.productosDestacados = this.calcularProductosDestacados(this.ventasHoy);
    this.ultimaActualizacion = new Date();
  }

  private calcularProductosDestacados(ventas: VentaRegistrada[]): ProductoResumen[] {
    const acumulado = new Map<string, ProductoResumen>();

    ventas.forEach(venta => {
      venta.items.forEach(item => {
        const existente = acumulado.get(item.nombre);

        if (existente) {
          existente.unidades += item.cantidad;
          existente.total += item.subtotal;
          return;
        }

        acumulado.set(item.nombre, {
          nombre: item.nombre,
          unidades: item.cantidad,
          total: item.subtotal,
        });
      });
    });

    return [...acumulado.values()]
      .sort((a, b) => b.unidades - a.unidades || b.total - a.total)
      .slice(0, 4);
  }
}
