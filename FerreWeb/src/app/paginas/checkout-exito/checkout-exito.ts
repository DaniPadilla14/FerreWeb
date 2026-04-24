import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SCarrito } from '../../servicios/s-carrito';
import { VentaRegistrada, VentasAdmin } from '../../servicios/ventas-admin';

@Component({
  selector: 'app-checkout-exito',
  imports: [CommonModule, RouterLink],
  templateUrl: './checkout-exito.html',
  styleUrl: './checkout-exito.css',
})
export class CheckoutExito {
  ventaConfirmada: VentaRegistrada | null = null;

  constructor(
    private sCarrito: SCarrito,
    private ventasAdmin: VentasAdmin,
  ) {
    this.ventaConfirmada = this.ventasAdmin.confirmarVentaPendiente();
    this.sCarrito.limpiarCarrito();
  }
}
