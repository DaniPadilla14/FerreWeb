import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private apiUrl = 'http://localhost:8080/api/auth/login';
  private registerUrl = 'http://localhost:8080/api/auth/register';

  //observable para escuchar cambios de usuario
  private usuarioSubject = new BehaviorSubject<string | null>(localStorage.getItem('nombre'));
  usuario$ = this.usuarioSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(datos: any): Observable<any> {
    return this.http.post(this.apiUrl, datos);
  }

  setUsuario(usuario: any) {
    localStorage.setItem('usuario', JSON.stringify(usuario));
    localStorage.setItem('id', usuario.idUsuario);
    localStorage.setItem('rol', usuario.rol);
    localStorage.setItem('nombre', usuario.nombre ?? '');

    if (usuario.token) {
      localStorage.setItem('token', usuario.token);
    }

    this.usuarioSubject.next(usuario.nombre);
  }

  logout() {
    localStorage.removeItem('usuario');
    localStorage.removeItem('token');
    localStorage.removeItem('id');
    localStorage.removeItem('rol');
    localStorage.removeItem('nombre');

    this.usuarioSubject.next(null);
  }

  register(datos: any): Observable<any> {
    return this.http.post(this.registerUrl, datos);
  }
}
