import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SCarrito } from '../../servicios/s-carrito';
import { FormsModule } from '@angular/forms';
import { StripeCheckout } from '../../servicios/stripe-checkout';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-carrito',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {
  productosCarrito: any[] = [];
  procesandoPago = false;
  errorPago = '';

  constructor(
    private sCarrito: SCarrito,
    private stripeCheckout: StripeCheckout,
  ) {
    this.sCarrito.carrito;
  }

  ngOnInit() {
    this.productosCarrito = this.sCarrito.obtenerCarrito();
  }

  eliminarProducto(index: number) {
    this.sCarrito.eliminarProducto(index);
  }

  calcularTotal(): number {
    return this.productosCarrito.reduce(
      (total, producto) => total + producto.precio * producto.cantidad,
      0,
    );
  }

  actualizarCantidad(index: number, cantidad: number) {
    this.sCarrito.actualizarCantidad(index, cantidad);
  }

  finalizarCompra() {
    if (!this.productosCarrito.length || this.procesandoPago) {
      return;
    }

    this.procesandoPago = true;
    this.errorPago = '';

    this.stripeCheckout.crearSesionCheckout(this.productosCarrito).subscribe({
      next: ({ checkoutUrl }) => {
        window.location.href = checkoutUrl;
      },
      error: (error) => {
        this.errorPago = error?.error?.message || error?.error?.error ||
          'No se pudo iniciar el pago con la API CRUD.';
        this.procesandoPago = false;
      },
    });
  }
}


