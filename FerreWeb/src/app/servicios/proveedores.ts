import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Proveedores {
  
  private apiUrl = "http://localhost:8080/api/proveedores";

  constructor(private http:HttpClient){}

  obtenerProveedores(){
    return this.http.get<any[]>(this.apiUrl); 
  }

  eliminarProveedor(id:number){
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  crearProveedor(proveedor:any){
    return this.http.post(this.apiUrl, proveedor);
  }

  actualizarProveedor(id:number, proveedor:any){
    return this.http.put(`${this.apiUrl}/${id}`, proveedor);
  }


}
