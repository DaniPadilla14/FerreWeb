import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../servicios/auth';
import { Usuario } from '../../servicios/usuario';

@Component({
  selector: 'app-cuenta-usuario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cuenta-usuario.html',
  styleUrls: ['./cuenta-usuario.css'],
})
export class CuentaUsuario {
  usuario: any = {};
  usuarioId: number = 0;
  mostrarContrasenia = false;
  mensajeExito = '';
  mensajeError = '';
  erroresFormulario: Record<string, string> = {};

  constructor(
    private usuarioService: Usuario,
    private auth: Auth,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    const data = localStorage.getItem('usuario');

    if (data) {
      const usuarioLocal = JSON.parse(data);
      this.usuarioId = usuarioLocal.idUsuario;

      this.usuarioService.getUsuarioById(this.usuarioId).subscribe({
        next: res => {
          this.usuario = res;
          this.mensajeError = '';
          this.cd.detectChanges();
        },
        error: err => {
          console.error('Error al obtener usuario', err);
          this.mensajeError =
            err?.status === 401
              ? 'Tu sesion no es valida o el token no esta disponible.'
              : 'No se pudo cargar la informacion de tu cuenta.';
          this.cd.detectChanges();
        },
      });
    } else {
      console.error('Usuario no encontrado en localStorage');
      this.mensajeError = 'No se encontro informacion de la sesion actual.';
    }
  }

  actualizarUsuario() {
    this.erroresFormulario = this.validarFormulario();
    this.mensajeExito = '';
    this.mensajeError = '';

    if (Object.keys(this.erroresFormulario).length > 0) {
      this.mensajeError = 'Corrige los campos marcados antes de guardar.';
      return;
    }

    if (!this.usuario.contrasenia) {
      delete this.usuario.contrasenia;
    }

    this.usuarioService.actualizarUsuario(this.usuarioId, this.usuario).subscribe({
      next: usuarioActualizado => {
        this.usuario = usuarioActualizado;
        this.mensajeExito = 'Tu cuenta se actualizo correctamente.';

        const usuarioLocal = JSON.parse(localStorage.getItem('usuario')!);
        usuarioLocal.nombre = usuarioActualizado.nombre;
        usuarioLocal.correo = usuarioActualizado.correo;
        usuarioLocal.telefono = usuarioActualizado.telefono;
        usuarioLocal.rol = usuarioActualizado.rol ?? usuarioLocal.rol;

        localStorage.setItem('usuario', JSON.stringify(usuarioLocal));
        this.auth.setUsuario(usuarioLocal);
        this.cd.detectChanges();
      },
      error: err => {
        console.error('Error al actualizar', err);
        this.mensajeError =
          err?.status === 401
            ? 'Tu sesion no es valida o expiro.'
            : err?.error?.message || 'No se pudo actualizar tu informacion.';
        this.cd.detectChanges();
      },
    });
  }

  limpiarError(campo: string) {
    delete this.erroresFormulario[campo];
  }

  private validarFormulario() {
    const errores: Record<string, string> = {};

    if (!this.usuario.nombre?.trim()) {
      errores['nombre'] = 'El nombre es obligatorio.';
    }

    if (
      this.usuario.correo?.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.usuario.correo.trim())
    ) {
      errores['correo'] = 'Ingresa un correo valido.';
    }

    if (
      this.usuario.telefono?.trim() &&
      !/^[0-9+\-\s()]{10,}$/.test(this.usuario.telefono.trim())
    ) {
      errores['telefono'] = 'Ingresa un telefono valido.';
    }

    if (this.usuario.contrasenia?.trim() && this.usuario.contrasenia.trim().length < 6) {
      errores['contrasenia'] = 'La contrasena debe tener al menos 6 caracteres.';
    }

    return errores;
  }
}
