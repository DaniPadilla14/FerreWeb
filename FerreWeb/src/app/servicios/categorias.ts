import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root',
})
export class Categorias {
  private apiUrl = "http://localhost:8080/api/categorias";

  constructor(private http:HttpClient){} 

  obtenerCategorias(){
    return this.http.get<any[]>(this.apiUrl);
  }

  eliminarCategoria(id:number){
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  crearCategoria(categoria:any){
    return this.http.post(this.apiUrl, categoria);
  }

  actualizarCategoria(id:number, categoria:any){
    return this.http.put(`${this.apiUrl}/${id}`, categoria);
  }
  
} 
