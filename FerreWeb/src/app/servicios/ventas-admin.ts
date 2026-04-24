import { Injectable } from '@angular/core';

type VentaItem = {
  idProducto: number | null;
  nombre: string;
  cantidad: number;
  precio: number;
  subtotal: number;
};

export type VentaRegistrada = {
  id: string;
  fechaIso: string;
  total: number;
  totalProductos: number;
  items: VentaItem[];
};

type ResumenVentas = {
  totalVendido: number;
  pedidos: number;
  productos: number;
  ventas: VentaRegistrada[];
};

@Injectable({
  providedIn: 'root',
})
export class VentasAdmin {
  private readonly ventasKey = 'ferreweb-ventas';
  private readonly pendienteKey = 'ferreweb-venta-pendiente';

  registrarVentaPendiente(items: any[]) {
    const venta = this.crearVenta(items);
    localStorage.setItem(this.pendienteKey, JSON.stringify(venta));
  }

  confirmarVentaPendiente(): VentaRegistrada | null {
    const pendienteRaw = localStorage.getItem(this.pendienteKey);

    if (!pendienteRaw) {
      return null;
    }

    const venta = JSON.parse(pendienteRaw) as VentaRegistrada;
    const ventas = this.obtenerVentas();
    const yaExiste = ventas.some(item => item.id === venta.id);

    if (!yaExiste) {
      ventas.unshift(venta);
      localStorage.setItem(this.ventasKey, JSON.stringify(ventas));
    }

    localStorage.removeItem(this.pendienteKey);
    return venta;
  }

  obtenerResumenVentasHoy(): ResumenVentas {
    const hoy = new Date().toISOString().slice(0, 10);
    const ventasHoy = this.obtenerVentas().filter(venta => venta.fechaIso.slice(0, 10) === hoy);

    return {
      totalVendido: Number(ventasHoy.reduce((acc, venta) => acc + venta.total, 0).toFixed(2)),
      pedidos: ventasHoy.length,
      productos: ventasHoy.reduce((acc, venta) => acc + venta.totalProductos, 0),
      ventas: ventasHoy,
    };
  }

  private crearVenta(items: any[]): VentaRegistrada {
    const ventaItems: VentaItem[] = items.map(item => {
      const cantidad = Number(item.cantidad) || 0;
      const precio = Number(item.precio) || 0;

      return {
        idProducto: item.idProducto ?? item.id ?? null,
        nombre: item.nombre ?? 'Producto',
        cantidad,
        precio,
        subtotal: Number((cantidad * precio).toFixed(2)),
      };
    });

    return {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
      fechaIso: new Date().toISOString(),
      total: Number(ventaItems.reduce((acc, item) => acc + item.subtotal, 0).toFixed(2)),
      totalProductos: ventaItems.reduce((acc, item) => acc + item.cantidad, 0),
      items: ventaItems,
    };
  }

  private obtenerVentas(): VentaRegistrada[] {
    const ventasRaw = localStorage.getItem(this.ventasKey);
    return ventasRaw ? JSON.parse(ventasRaw) : [];
  }
}
