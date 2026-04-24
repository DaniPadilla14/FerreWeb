import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Usuario } from '../../servicios/usuario';

@Component({
  selector: 'app-gestion-usuarios',
  imports: [CommonModule, RouterLink],
  templateUrl: './gestion-usuarios.html',
  styleUrl: './gestion-usuarios.css',
})
export class GestionUsuarios {
  usuarios: any[] = [];
  clientes: any[] = [];
  mensajeError = '';

  constructor(
    private usuarioService: Usuario,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.cargarUsuarios();
  }

  get totalClientes(): number {
    return this.clientes.length;
  }

  private cargarUsuarios() {
    this.usuarioService.getUsuarios().subscribe({
      next: (data: any[]) => {
        this.usuarios = Array.isArray(data) ? data : [];
        this.clientes = this.usuarios.filter(usuario =>
          (usuario.rol ?? '').toString().trim().toLowerCase() === 'cliente',
        );
        this.mensajeError = '';
        this.cd.detectChanges();
      },
      error: err => {
        console.error('Error al cargar usuarios', err);
        this.mensajeError =
          err?.status === 401
            ? 'Tu sesion no tiene permiso o el token no esta disponible.'
            : 'No se pudo cargar la lista de clientes.';
        this.cd.detectChanges();
      },
    });
  }
}
