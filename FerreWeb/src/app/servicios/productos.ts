import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Productos {
  private apiUrl = 'http://localhost:8080/api/productos';

  constructor(private http: HttpClient) {}

  obtenerProductos() {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map((productos) =>
        productos.map((p) => ({
          ...p,
          imagen: 'http://localhost:8080/api/productos/imagen/' + p.imagen,
        })),
      ),
    );
  }

  obtenerProducto(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map((p) => ({
        ...p,
        imagen: 'http://localhost:8080/api/productos/imagen/' + p.imagen,
      })),
    );
  }

  eliminarProducto(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  crearProducto(producto: any) {
    return this.http.post(this.apiUrl, producto);
  }

  actualizarProducto(id: number, producto: any) {
    return this.http.put(`${this.apiUrl}/${id}`, producto);
  }
}
