import { Component } from '@angular/core';
import { Productos } from '../../servicios/productos';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Proveedores } from '../../servicios/proveedores';
import { Categorias } from '../../servicios/categorias';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gestion-productos',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './gestion-productos.html',
  styleUrl: './gestion-productos.css',
})

export class GestionProductos {

  mensajeExito: string = '';
  mensajeError: string = '';
  erroresFormulario: Record<string, string> = {};

  productos: any[] = [];
  productosFiltrados: any[] = [];
  categorias: any = [];
  proveedores: any = [];
  categoriasFiltro: string[] = [];

  mostrarFormulario = false;
  modoEdicion = false;
  productoEditandoId: number | null = null;

  nuevoProducto: any = this.crearProductoVacio();

  selectedFile: File | null = null;

  constructor(
    private productosService: Productos,
    private cd: ChangeDetectorRef,
    private categoriasService: Categorias,
    private proveedoresService: Proveedores,
  ) {}

  ngOnInit() {
    this.cargarProductos();
    this.cargarCategorias();
    this.cargarProveedores();
  }

  cargarProductos() {
    this.productosService.obtenerProductos().subscribe({
      next: (data: any[]) => {
        this.productos = data;
        this.productosFiltrados = [...data];
        this.categoriasFiltro = [...new Set(data.map((p) => p.nombreCategoria).filter(Boolean))];
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar productos', err);
        this.mensajeError = 'No se pudieron cargar los productos.';
        this.cd.detectChanges();
      },
    });
  }

  cargarCategorias() {
    this.categoriasService.obtenerCategorias().subscribe({
      next: (data: any) => {
        this.categorias = data;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar categorias', err);
      },
    });
  }

  cargarProveedores() {
    this.proveedoresService.obtenerProveedores().subscribe({
      next: (data: any) => {
        this.proveedores = data;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar proveedores', err);
      },
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  guardarProducto() {
    this.erroresFormulario = this.validarFormularioProducto();

    if (Object.keys(this.erroresFormulario).length > 0) {
      this.mensajeError = 'Completa los campos obligatorios.';
      this.mensajeExito = '';
      return;
    }

    const formData = new FormData();

    formData.append('nombre', this.nuevoProducto.nombre);
    formData.append('marca', this.nuevoProducto.marca);
    formData.append('descripcion', this.nuevoProducto.descripcion);
    formData.append('precio', this.nuevoProducto.precio);
    formData.append('stock', this.nuevoProducto.stock);
    formData.append('idCategoria', this.nuevoProducto.idCategoria);
    formData.append('idProvedor', this.nuevoProducto.idProvedor);

    // 🔥 imagen opcional
    if (this.selectedFile) {
      formData.append('imagen', this.selectedFile);
    }

    let peticion;

    if (this.modoEdicion && this.productoEditandoId !== null) {
      peticion = this.productosService.actualizarProducto(
        this.productoEditandoId,
        formData
      );
    } else {
      peticion = this.productosService.crearProducto(formData);
    }

    peticion.subscribe({
      next: (productoGuardado: any) => {
        this.mensajeExito = this.modoEdicion
          ? 'Producto actualizado correctamente'
          : 'Producto agregado correctamente';
        this.mensajeError = '';

        setTimeout(() => {
  this.cargarProductos();
});

        this.cerrarFormulario();
      },
      error: (err) => {
        console.error(err);
        this.mensajeError = err?.error?.message || 'Error al guardar el producto';
        this.mensajeExito = '';
      },
    });
  }


  editarProducto(item: any) {
    this.modoEdicion = true;
    this.productoEditandoId = item.idProducto;
    this.mostrarFormulario = true;
    this.mensajeError = '';
    this.erroresFormulario = {};  

    this.nuevoProducto = {
      nombre: item.nombre,
      marca: item.marca,
      descripcion: item.descripcion,
      precio: item.precio,
      stock: item.stock,
      idCategoria: item.idCategoria,
      idProvedor: item.idProvedor,
    };

    this.selectedFile = null;
  }

  eliminar(id: number) {
    if (confirm('¿Seguro que deseas eliminar este producto?')) {
      this.productosService.eliminarProducto(id).subscribe(() => {
        this.mensajeExito = 'Se ha eliminado el producto correctamente';
        this.productos = this.productos.filter((producto) => producto.idProducto !== id);
        this.productosFiltrados = this.productosFiltrados.filter((producto) => producto.idProducto !== id);
        this.categoriasFiltro = [...new Set(this.productos.map((p) => p.nombreCategoria))];
      });
    }
  }

  filtrarCategoria(event: any) {
    const categoria = event.target.value;

    if (categoria === 'Todas') {
      this.productosFiltrados = this.productos;
    } else {
      this.productosFiltrados = this.productos.filter((p) => p.nombreCategoria === categoria);
    }
  }

  abrirFormulario() {
    this.modoEdicion = false;
    this.productoEditandoId = null;
    this.mostrarFormulario = true;
    this.mensajeError = '';
    this.erroresFormulario = {};
    this.nuevoProducto = this.crearProductoVacio();
  }

  cerrarFormulario() {
    this.mostrarFormulario = false;
    this.modoEdicion = false;
    this.productoEditandoId = null;
    this.nuevoProducto = this.crearProductoVacio();
    this.erroresFormulario = {};
  }

  limpiarError(campo: string) {
    delete this.erroresFormulario[campo];
  }

  tieneError(campo: string) {
    return this.erroresFormulario[campo];
  }

  get textoBotonGuardar() {
    return this.modoEdicion ? 'ACTUALIZAR PRODUCTO' : 'GUARDAR PRODUCTO';
  }

  private agregarProductoLocal(producto: any) {
    this.productos = [producto, ...this.productos];
    this.productosFiltrados = [producto, ...this.productosFiltrados];
    this.categoriasFiltro = [...new Set(this.productos.map((p) => p.nombreCategoria))];

  }

  private actualizarProductoLocal(productoActualizado: any) {
    this.productos = this.productos.map((producto) =>
      producto.idProducto === productoActualizado.idProducto ? productoActualizado : producto,
    );
    this.productosFiltrados = this.productosFiltrados.map((producto) =>
      producto.idProducto === productoActualizado.idProducto ? productoActualizado : producto,
    );
    this.categoriasFiltro = [...new Set(this.productos.map((p) => p.nombreCategoria))];

  }

  private validarFormularioProducto() {
    const errores: Record<string, string> = {};

    if (!this.nuevoProducto.nombre?.trim()) {
      errores['nombre'] = 'El nombre es obligatorio.';
    }

    if (!this.nuevoProducto.marca?.trim()) {
      errores['marca'] = 'La marca es obligatoria.';
    }

    if (!this.nuevoProducto.descripcion?.trim()) {
      errores['descripcion'] = 'La descripción es obligatoria.';
    }

    if (
      this.nuevoProducto.precio === null ||
      this.nuevoProducto.precio === '' ||
      Number(this.nuevoProducto.precio) <= 0
    ) {
      errores['precio'] = 'Ingresa un precio mayor a 0.';
    }

    if (
      this.nuevoProducto.stock === null ||
      this.nuevoProducto.stock === '' ||
      Number(this.nuevoProducto.stock) < 0
    ) {
      errores['stock'] = 'Ingresa un stock válido.';
    }

    if (!this.nuevoProducto.idCategoria) {
      errores['idCategoria'] = 'Selecciona una categoría.';
    }

    if (!this.nuevoProducto.idProvedor) {
      errores['idProvedor'] = 'Selecciona un proveedor.';
    }

    return errores;
  }

  private crearProductoVacio() {
    return {
      nombre: '',
      marca: '',
      descripcion: '',
      precio: null,
      stock: null,
      idCategoria: null,
      idProvedor: null,
    };
  }
}
