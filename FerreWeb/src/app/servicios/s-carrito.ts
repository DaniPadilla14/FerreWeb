import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class SCarrito {
  private readonly storageKey = 'ferreweb-carrito';
  carrito: any[] = [];
  private carritoCantidadSubject = new BehaviorSubject<number>(0);
  carritoCantidad$ = this.carritoCantidadSubject.asObservable();

  constructor() {
    this.carrito = this.cargarCarrito();
    this.actualizarCantidadCarrito();
  }

  agregarProducto(producto: any) {
    const productoKey = this.obtenerProductoKey(producto);
    const productoExistente = this.carrito.find(
      (item) => this.obtenerProductoKey(item) === productoKey,
    );

    if (productoExistente) {
      productoExistente.cantidad += producto.cantidad;
    } else {
      this.carrito.push({ ...producto });
    }

    this.guardarCarrito();
  }

  obtenerCarrito() {
    return this.carrito;
  }

  actualizarCantidad(index: number, cantidad: number) {
    if (!this.carrito[index]) {
      return;
    }

    this.carrito[index].cantidad = Math.max(1, cantidad);
    this.guardarCarrito();
  }

  eliminarProducto(index: number) {
    this.carrito.splice(index, 1);
    this.guardarCarrito();
  }

  limpiarCarrito() {
    this.carrito = [];
    localStorage.removeItem(this.storageKey);
    this.actualizarCantidadCarrito();
  }

  private guardarCarrito() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.carrito));
    this.actualizarCantidadCarrito();
  }

  private cargarCarrito() {
    const carritoGuardado = localStorage.getItem(this.storageKey);
    return carritoGuardado ? JSON.parse(carritoGuardado) : [];
  }

  private obtenerProductoKey(producto: any) {
    return producto?.idProducto ?? producto?.id ?? producto?.sku ?? null;
  }

  private actualizarCantidadCarrito() {
    const total = this.carrito.reduce(
      (acumulado, producto) => acumulado + (Number(producto.cantidad) || 0),
      0,
    );

    this.carritoCantidadSubject.next(total);
  }
}
