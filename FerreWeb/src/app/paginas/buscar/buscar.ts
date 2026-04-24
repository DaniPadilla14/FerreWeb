import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Productos } from '../../servicios/productos';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-buscar',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './buscar.html',
  styleUrl: './buscar.css',
})
export class Buscar {
  termino = '';
  resultados: any[] = [];
  sugerencias: string[] = [];
  totalProductos = 0;

  constructor(
    private route: ActivatedRoute,
    private productosService: Productos,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.termino = (params['q'] || '').trim();
      this.cargarResultados();
    });
  }

  private cargarResultados() {
    this.productosService.obtenerProductos().subscribe({
      next: (data: any[]) => {
        this.totalProductos = data.length;
        this.resultados = this.buscarProductos(data, this.termino);
        this.sugerencias = this.generarSugerencias(data, this.termino);
        this.cd.detectChanges();
      },
      error: err => {
        console.error('Error al buscar productos', err);
        this.resultados = [];
        this.sugerencias = [];
        this.cd.detectChanges();
      },
    });
  }

  private buscarProductos(productos: any[], termino: string): any[] {
    const terminoNormalizado = this.normalizarTexto(termino);

    if (!terminoNormalizado) {
      return productos.slice(0, 12);
    }

    return productos
      .map(producto => ({
        ...producto,
        _score: this.calcularScore(producto, terminoNormalizado),
      }))
      .filter(producto => producto._score > 0)
      .sort((a, b) => b._score - a._score || a.nombre.localeCompare(b.nombre))
      .map(({ _score, ...producto }) => producto);
  }

  private calcularScore(producto: any, termino: string): number {
    const nombre = this.normalizarTexto(producto.nombre);
    const marca = this.normalizarTexto(producto.marca);
    const descripcion = this.normalizarTexto(producto.descripcion);
    const categoria = this.normalizarTexto(producto.nombreCategoria);
    const proveedor = this.normalizarTexto(producto.nombreProvedor);

    let score = 0;

    if (nombre === termino) score += 120;
    else if (nombre.startsWith(termino)) score += 90;
    else if (nombre.includes(termino)) score += 70;

    if (marca === termino) score += 70;
    else if (marca.startsWith(termino)) score += 55;
    else if (marca.includes(termino)) score += 40;

    if (categoria === termino) score += 65;
    else if (categoria.includes(termino)) score += 35;

    if (proveedor === termino) score += 45;
    else if (proveedor.includes(termino)) score += 20;

    if (descripcion.includes(termino)) score += 15;

    const palabras = termino.split(' ').filter(Boolean);
    palabras.forEach(palabra => {
      if (nombre.includes(palabra)) score += 12;
      if (marca.includes(palabra)) score += 8;
      if (categoria.includes(palabra)) score += 7;
      if (descripcion.includes(palabra)) score += 4;
    });

    return score;
  }

  private generarSugerencias(productos: any[], termino: string): string[] {
    const terminoNormalizado = this.normalizarTexto(termino);

    if (!terminoNormalizado) {
      return [];
    }

    const candidatos = productos.flatMap(producto => [
      producto.nombre,
      producto.marca,
      producto.nombreCategoria,
    ]);

    return [...new Set(candidatos.filter(Boolean))]
      .filter(item => this.normalizarTexto(item).includes(terminoNormalizado))
      .slice(0, 5);
  }

  private normalizarTexto(valor: string | null | undefined): string {
    return (valor || '')
      .toString()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }
}
