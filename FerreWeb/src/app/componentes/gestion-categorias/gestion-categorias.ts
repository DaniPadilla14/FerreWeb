import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Categorias } from '../../servicios/categorias';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gestion-categorias',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestion-categorias.html',
  styleUrl: './gestion-categorias.css',
})
export class GestionCategorias {
  mensajeExito: string = '';
  mensajeError: string = '';
  erroresFormulario: Record<string, string> = {};

  mostrarFormulario = false;
  modoEdicion = false;
  categoriaEditandoId: number | null = null;
  categorias: any = [];
  nuevaCategoria: any = this.crearCategoriaVacia();

  constructor(
    private cd: ChangeDetectorRef,
    private categoriasService: Categorias,
  ) {}

  ngOnInit() {
    this.cargarCategorias();
  }

  cargarCategorias() {
    this.categoriasService.obtenerCategorias().subscribe({
      next: (data: any[]) => {
        this.categorias = data;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar categorias', err);
      },
    });
  }

  guardarCategoria() {
    this.erroresFormulario = this.validarFormulario();

    if (Object.keys(this.erroresFormulario).length > 0) {
      this.mensajeError = 'Completa los campos obligatorios.';
      this.mensajeExito = '';
      return;
    }

    const peticion = this.modoEdicion && this.categoriaEditandoId !== null
      ? this.categoriasService.actualizarCategoria(this.categoriaEditandoId, this.nuevaCategoria)
      : this.categoriasService.crearCategoria(this.nuevaCategoria);

    peticion.subscribe({
      next: (categoriaGuardada: any) => {
        this.mensajeExito = this.modoEdicion
          ? 'Categoría actualizada correctamente'
          : 'Categoría agregada correctamente';
        this.mensajeError = '';

        if (this.modoEdicion) {
          this.categorias = this.categorias.map((categoria: any) =>
            categoria.idCategoria === categoriaGuardada.idCategoria ? categoriaGuardada : categoria,
          );
        } else {
          this.categorias = [categoriaGuardada, ...this.categorias];
        }

        this.cerrarFormulario();
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.mensajeError = err?.error?.message || 'Error al guardar categoría';
        this.mensajeExito = '';
      },
    });
  }

  editarCategoria(item: any) {
    this.modoEdicion = true;
    this.categoriaEditandoId = item.idCategoria;
    this.mostrarFormulario = true;
    this.mensajeError = '';
    this.erroresFormulario = {};
    this.nuevaCategoria = {
      nombre: item.nombre,
    };
  }

  eliminar(id: number) {
    if (confirm('¿Seguro que deseas eliminar esta categoría?')) {
      this.categoriasService.eliminarCategoria(id).subscribe(() => {
        this.mensajeExito = 'Se ha eliminado la categoría correctamente';
        this.categorias = this.categorias.filter((categoria: any) => categoria.idCategoria !== id);
        this.cd.detectChanges();
      });
    }
  }

  abrirFormulario() {
    this.modoEdicion = false;
    this.categoriaEditandoId = null;
    this.mostrarFormulario = true;
    this.mensajeError = '';
    this.erroresFormulario = {};
    this.nuevaCategoria = this.crearCategoriaVacia();
  }

  cerrarFormulario() {
    this.mostrarFormulario = false;
    this.modoEdicion = false;
    this.categoriaEditandoId = null;
    this.nuevaCategoria = this.crearCategoriaVacia();
    this.erroresFormulario = {};
  }

  limpiarError(campo: string) {
    delete this.erroresFormulario[campo];
  }

  tieneError(campo: string) {
    return this.erroresFormulario[campo];
  }

  get textoBotonGuardar() {
    return this.modoEdicion ? 'Actualizar Categoría' : 'Guardar Categoría';
  }

  private validarFormulario() {
    const errores: Record<string, string> = {};

    if (!this.nuevaCategoria.nombre?.trim()) {
      errores['nombre'] = 'El nombre es obligatorio.';
    }

    return errores;
  }

  private crearCategoriaVacia() {
    return {
      nombre: '',
    };
  }
}
