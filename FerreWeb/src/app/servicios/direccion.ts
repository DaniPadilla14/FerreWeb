import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Direccion {
  private apiUrl = 'http://localhost:8080/api/direcciones';

  constructor(private http: HttpClient) {}

  obtenerDireccionesPorUsuario(idUsuario: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/usuario/${idUsuario}`, {
      headers: this.getAuthHeaders(),
    });
  }

  crearDireccion(direccion: any): Observable<any> {
    return this.http.post(this.apiUrl, direccion, {
      headers: this.getAuthHeaders(),
    });
  }

  actualizarDireccion(id: number, direccion: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, direccion, {
      headers: this.getAuthHeaders(),
    });
  }

  eliminarDireccion(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders(),
    });
  }

  private getAuthHeaders() {
    const token = localStorage.getItem('token');

    return {
      Authorization: `Bearer ${token}`,
    };
  }
}
