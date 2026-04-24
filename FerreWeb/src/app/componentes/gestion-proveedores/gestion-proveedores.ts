import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proveedores } from '../../servicios/proveedores';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gestion-proveedores',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestion-proveedores.html',
  styleUrl: './gestion-proveedores.css',
})
export class GestionProveedores {
  mensajeExito: string = '';
  mensajeError: string = '';
  erroresFormulario: Record<string, string> = {};

  mostrarFormulario = false;
  modoEdicion = false;
  proveedorEditandoId: number | null = null;
  proveedores: any = [];
  nuevoProveedor: any = this.crearProveedorVacio();

  constructor(
    private cd: ChangeDetectorRef,
    private proveedoresService: Proveedores,
  ) {}

  ngOnInit() {
    this.cargarProveedores();
  }

  cargarProveedores() {
    this.proveedoresService.obtenerProveedores().subscribe({
      next: (data: any[]) => {
        this.proveedores = data;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar proveedores', err);
      },
    });
  }

  guardarProveedor() {
    this.erroresFormulario = this.validarFormulario();

    if (Object.keys(this.erroresFormulario).length > 0) {
      this.mensajeError = 'Completa los campos obligatorios.';
      this.mensajeExito = '';
      return;
    }

    const peticion = this.modoEdicion && this.proveedorEditandoId !== null
      ? this.proveedoresService.actualizarProveedor(this.proveedorEditandoId, this.nuevoProveedor)
      : this.proveedoresService.crearProveedor(this.nuevoProveedor);

    peticion.subscribe({
      next: (proveedorGuardado: any) => {
        this.mensajeExito = this.modoEdicion
          ? 'Proveedor actualizado correctamente'
          : 'Proveedor agregado correctamente';
        this.mensajeError = '';

        if (this.modoEdicion) {
          this.proveedores = this.proveedores.map((proveedor: any) =>
            proveedor.idProvedor === proveedorGuardado.idProvedor ? proveedorGuardado : proveedor,
          );
        } else {
          this.proveedores = [proveedorGuardado, ...this.proveedores];
        }

        this.cerrarFormulario();
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.mensajeError = err?.error?.message || 'Error al guardar proveedor';
        this.mensajeExito = '';
      },
    });
  }

  editarProveedor(item: any) {
    this.modoEdicion = true;
    this.proveedorEditandoId = item.idProvedor;
    this.mostrarFormulario = true;
    this.mensajeError = '';
    this.erroresFormulario = {};
    this.nuevoProveedor = {
      nombre: item.nombre,
      correo: item.correo,
      telefono: item.telefono,
      direccion: item.direccion,
    };
  }

  eliminar(id: number) {
    if (confirm('¿Seguro que deseas eliminar este proveedor?')) {
      this.proveedoresService.eliminarProveedor(id).subscribe(() => {
        this.mensajeExito = 'Se ha eliminado al proveedor correctamente';
        this.proveedores = this.proveedores.filter((proveedor: any) => proveedor.idProvedor !== id);
        this.cd.detectChanges();
      });
    }
  }

  abrirFormulario() {
    this.modoEdicion = false;
    this.proveedorEditandoId = null;
    this.mostrarFormulario = true;
    this.mensajeError = '';
    this.erroresFormulario = {};
    this.nuevoProveedor = this.crearProveedorVacio();
  }

  cerrarFormulario() {
    this.mostrarFormulario = false;
    this.modoEdicion = false;
    this.proveedorEditandoId = null;
    this.nuevoProveedor = this.crearProveedorVacio();
    this.erroresFormulario = {};
  }

  limpiarError(campo: string) {
    delete this.erroresFormulario[campo];
  }

  tieneError(campo: string) {
    return this.erroresFormulario[campo];
  }

  get textoBotonGuardar() {
    return this.modoEdicion ? 'Actualizar Proveedor' : 'Guardar Proveedor';
  }

  private validarFormulario() {
    const errores: Record<string, string> = {};

    if (!this.nuevoProveedor.nombre?.trim()) {
      errores['nombre'] = 'El nombre es obligatorio.';
    }

    if (!this.nuevoProveedor.telefono?.trim()) {
      errores['telefono'] = 'El teléfono es obligatorio.';
    }

    if (!this.nuevoProveedor.correo?.trim()) {
      errores['correo'] = 'El correo es obligatorio.';
    }

    if (!this.nuevoProveedor.direccion?.trim()) {
      errores['direccion'] = 'La dirección es obligatoria.';
    }

    return errores;
  }

  private crearProveedorVacio() {
    return {
      nombre: '',
      correo: '',
      telefono: '',
      direccion: '',
    };
  }
}
