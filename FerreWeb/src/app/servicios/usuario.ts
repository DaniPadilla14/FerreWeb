import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Usuario {
  
  private apiUrl = 'http://localhost:8080/api/usuarios'; 

  constructor(private http: HttpClient) {}

  getUsuarios(): Observable<any[]> {
    const token = localStorage.getItem('token');

    return this.http.get<any[]>(this.apiUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  getUsuarioById(id: number): Observable<any> {
    const token = localStorage.getItem('token');

    return this.http.get(`${this.apiUrl}/${id}`, {
      headers: {
        Authorization: `Bearer ${token}` // 🔥
      }
    });
  }

  actualizarUsuario(id: number, usuario: any): Observable<any> {
    const token = localStorage.getItem('token');

    return this.http.put(`${this.apiUrl}/${id}`, usuario, {
      headers: {
        Authorization: `Bearer ${token}` // 🔥
      }
    });
  }

}
