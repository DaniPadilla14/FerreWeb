import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth } from '../../servicios/auth';
import { FormsModule } from '@angular/forms';
import { SCarrito } from '../../servicios/s-carrito';

@Component({
  selector: 'app-navegacion',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './navegacion.html',
  styleUrl: './navegacion.css',
})
export class Navegacion {
  constructor(
    private router: Router,
    private auth: Auth,
    private sCarrito: SCarrito,
  ) {}

  rol: string | null = null;
  nombreUsuario: string | null = null;
  termino = '';
  cantidadCarrito = 0;
  temaOscuro = false;

  ngOnInit() {
    this.temaOscuro = localStorage.getItem('cliente-tema') === 'oscuro';
    this.aplicarTema();

    const usuario = localStorage.getItem('usuario');

    if (usuario) {
      const usuarioObj = JSON.parse(usuario);
      this.nombreUsuario = usuarioObj.nombre;
      this.rol = usuarioObj.rol;
    }

    this.auth.usuario$.subscribe(() => {
      const usuarioActual = localStorage.getItem('usuario');

      if (usuarioActual) {
        const usuarioObj = JSON.parse(usuarioActual);
        this.nombreUsuario = usuarioObj.nombre;
        this.rol = usuarioObj.rol;
      } else {
        this.nombreUsuario = null;
        this.rol = null;
      }
    });

    this.sCarrito.carritoCantidad$.subscribe(cantidad => {
      this.cantidadCarrito = cantidad;
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  buscar() {
    if (this.termino.trim() !== '') {
      this.router.navigate(['/buscar'], {
        queryParams: { q: this.termino },
      });
    }
  }

  alternarTema() {
    this.temaOscuro = !this.temaOscuro;
    localStorage.setItem('cliente-tema', this.temaOscuro ? 'oscuro' : 'claro');
    this.aplicarTema();
  }

  private aplicarTema() {
    document.body.classList.toggle('dark-theme', this.temaOscuro);
  }
}
