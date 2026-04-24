import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Direccion } from '../../servicios/direccion';

@Component({
  selector: 'app-mis-direcciones',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './mis-direcciones.html',
  styleUrl: './mis-direcciones.css',
})
export class MisDirecciones {
  usuarioId = 0;
  direcciones: any[] = [];
  direccionForm = this.crearDireccionVacia();
  direccionEditandoId: number | null = null;
  mostrarFormulario = false;
  guardando = false;
  cargando = false;
  mensajeExito = '';
  mensajeError = '';

  constructor(
    private direccionService: Direccion,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    const data = localStorage.getItem('usuario');

    if (!data) {
      this.mensajeError = 'No fue posible identificar al usuario actual.';
      return;
    }

    const usuarioLocal = JSON.parse(data);
    this.usuarioId = Number(usuarioLocal.idUsuario ?? 0);

    if (!this.usuarioId) {
      this.mensajeError = 'No fue posible identificar al usuario actual.';
      return;
    }

    this.cargarDirecciones();
  }

  get totalDirecciones(): number {
    return this.direcciones.length;
  }

  get direccionPrincipal(): any | null {
    return this.direcciones.find(direccion => direccion.esPrincipal) ?? this.direcciones[0] ?? null;
  }

  get tituloFormulario(): string {
    return this.direccionEditandoId !== null ? 'Editar direccion' : 'Nueva direccion';
  }

  abrirFormularioNuevaDireccion() {
    this.direccionEditandoId = null;
    this.direccionForm = this.crearDireccionVacia();
    this.mensajeError = '';
    this.mostrarFormulario = true;
  }

  editarDireccion(direccion: any) {
    this.direccionEditandoId = direccion.id;
    this.direccionForm = {
      calle: direccion.calle ?? '',
      numero: direccion.numero ?? '',
      colonia: direccion.colonia ?? '',
      ciudad: direccion.ciudad ?? '',
      estado: direccion.estado ?? '',
      codigoPostal: direccion.codigoPostal ?? '',
      referencia: direccion.referencia ?? '',
      esPrincipal: Boolean(direccion.esPrincipal),
    };
    this.mensajeError = '';
    this.mostrarFormulario = true;
  }

  guardarDireccion() {
    if (!this.formularioValido()) {
      this.mensajeError = 'Completa los campos obligatorios de la direccion.';
      this.mensajeExito = '';
      return;
    }

    this.guardando = true;
    this.mensajeError = '';

    const payload = {
      usuarioId: this.usuarioId,
      ...this.direccionForm,
    };

    const peticion =
      this.direccionEditandoId !== null
        ? this.direccionService.actualizarDireccion(this.direccionEditandoId, payload)
        : this.direccionService.crearDireccion(payload);

    peticion.subscribe({
      next: () => {
        this.mensajeExito =
          this.direccionEditandoId !== null
            ? 'Direccion actualizada correctamente.'
            : 'Direccion guardada correctamente.';
        this.guardando = false;
        this.mostrarFormulario = false;
        this.direccionEditandoId = null;
        this.direccionForm = this.crearDireccionVacia();
        this.cargarDirecciones();
      },
      error: err => {
        console.error('Error al guardar direccion', err);
        this.guardando = false;
        this.mensajeExito = '';
        this.mensajeError =
          err?.status === 401
            ? 'Tu sesion no tiene permiso o el token no esta disponible.'
            : 'No se pudo guardar la direccion.';
        this.cd.detectChanges();
      },
    });
  }

  eliminarDireccion(id: number) {
    if (!confirm('Seguro que deseas eliminar esta direccion?')) {
      return;
    }

    this.direccionService.eliminarDireccion(id).subscribe({
      next: () => {
        this.mensajeExito = 'Direccion eliminada correctamente.';
        this.mensajeError = '';
        this.cargarDirecciones();
      },
      error: err => {
        console.error('Error al eliminar direccion', err);
        this.mensajeExito = '';
        this.mensajeError = 'No se pudo eliminar la direccion.';
        this.cd.detectChanges();
      },
    });
  }

  cancelarFormulario() {
    this.mostrarFormulario = false;
    this.direccionEditandoId = null;
    this.direccionForm = this.crearDireccionVacia();
    this.mensajeError = '';
  }

  formatearDireccion(direccion: any): string {
    const partes = [
      `${direccion.calle} ${direccion.numero}`.trim(),
      direccion.colonia,
      direccion.ciudad,
      direccion.estado,
      direccion.codigoPostal ? `CP ${direccion.codigoPostal}` : '',
    ];

    return partes.filter(Boolean).join(', ');
  }

  private cargarDirecciones() {
    this.cargando = true;

    this.direccionService.obtenerDireccionesPorUsuario(this.usuarioId).subscribe({
      next: data => {
        this.direcciones = Array.isArray(data) ? data : [];
        this.cargando = false;
        this.cd.detectChanges();
      },
      error: err => {
        console.error('Error al cargar direcciones', err);
        this.cargando = false;
        this.mensajeError =
          err?.status === 401
            ? 'Tu sesion no tiene permiso o el token no esta disponible.'
            : 'No se pudieron cargar tus direcciones.';
        this.cd.detectChanges();
      },
    });
  }

  private formularioValido(): boolean {
    return Boolean(
      this.direccionForm.calle?.trim() &&
        this.direccionForm.numero?.trim() &&
        this.direccionForm.ciudad?.trim() &&
        this.direccionForm.estado?.trim() &&
        this.direccionForm.codigoPostal?.trim(),
    );
  }

  private crearDireccionVacia() {
    return {
      calle: '',
      numero: '',
      colonia: '',
      ciudad: '',
      estado: '',
      codigoPostal: '',
      referencia: '',
      esPrincipal: false,
    };
  }
}
