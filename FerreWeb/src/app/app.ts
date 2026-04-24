import { Component, signal } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Navegacion } from './componentes/navegacion/navegacion';
import { Titulo } from './componentes/titulo/titulo';
import { Piepagina } from './componentes/piepagina/piepagina';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, Navegacion, Titulo, Piepagina],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('FerreWeb');
  currentUrl = '';

  constructor(private router: Router) {
    this.aplicarTemaGuardado();

    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.currentUrl = event.url;
      }
    });
  }

  mostrarLayoutCliente(): boolean {
    return !(
      this.currentUrl.startsWith('/panelAdmin') ||
      this.currentUrl.startsWith('/gestion-productos') ||
      this.currentUrl.startsWith('/gestion-usuarios') ||
      this.currentUrl.startsWith('/gestion-categorias') ||
      this.currentUrl.startsWith('/gestion-proveedores') ||
      this.currentUrl.startsWith('/acceso') ||
      this.currentUrl.startsWith('/login') ||
      this.currentUrl.startsWith('/registro')
    );
  }

  private aplicarTemaGuardado() {
    const temaGuardado = localStorage.getItem('cliente-tema') || 'claro';
    document.body.classList.toggle('dark-theme', temaGuardado === 'oscuro');
  }
}
